import cors from "cors";
import express from "express";
import helmet from "helmet";
import pinoHttp from "pino-http";
import Stripe from "stripe";
import { ProductSchema } from "@ctx/contracts";
import { env } from "./lib/env.js";
import { logger } from "./lib/logger.js";
import { catalog } from "./lib/catalog.js";
import { riskFromStripeOutcome } from "./lib/fraud.js";
import { rateLimit } from "./lib/rate-limit.js";
import { verifyTurnstileToken } from "./lib/turnstile.js";

const app = express();
const stripe = env.STRIPE_API_KEY ? new Stripe(env.STRIPE_API_KEY) : null;

app.use(helmet());
app.use(cors({ origin: env.CORS_ORIGIN, credentials: true }));
app.use(pinoHttp({ logger }));
app.use(
  express.json({
    limit: "1mb",
    verify: (req, _res, buf) => {
      if (req.originalUrl.startsWith("/webhooks/")) {
        (req as express.Request & { rawBody?: Buffer }).rawBody = buf;
      }
    }
  })
);

app.get("/health", (_req, res) => {
  res.status(200).json({ status: "ok", service: "commerce", timestamp: new Date().toISOString() });
});

app.get("/internal/products", (req, res) => {
  const brand = req.query.brand?.toString();
  const make = req.query.make?.toString();
  const model = req.query.model?.toString();
  const year = req.query.year ? Number(req.query.year) : undefined;

  const filtered = catalog.filter((product) => {
    const brandMatch = !brand || product.brand.toLowerCase() === brand.toLowerCase();

    const fitmentMatch =
      !make && !model && !year
        ? true
        : product.fitment.some((fit) => {
            const makeMatch = !make || fit.make.toLowerCase() === make.toLowerCase();
            const modelMatch = !model || fit.model.toLowerCase() === model.toLowerCase();
            const yearMatch = !year || (fit.year_start <= year && fit.year_end >= year);
            return makeMatch && modelMatch && yearMatch;
          });

    return brandMatch && fitmentMatch;
  });

  res.status(200).json({ data: filtered });
});

app.get("/internal/products/:slug", (req, res) => {
  const product = catalog.find((item) => item.slug === req.params.slug);
  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  const parsed = ProductSchema.safeParse(product);
  if (!parsed.success) {
    return res.status(500).json({ message: "Product contract validation failed" });
  }

  return res.status(200).json({ data: parsed.data });
});

app.get("/internal/search", async (req, res) => {
  const q = req.query.q?.toString().trim();
  if (!q) {
    return res.status(400).json({ message: "Query q is required" });
  }

  const useAlgolia =
    env.ALGOLIA_APP_ID && env.ALGOLIA_SEARCH_API_KEY && env.ALGOLIA_INDEX_NAME;

  if (useAlgolia) {
    try {
      const response = await fetch(
        `https://${env.ALGOLIA_APP_ID}-dsn.algolia.net/1/indexes/${env.ALGOLIA_INDEX_NAME}/query`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "X-Algolia-API-Key": env.ALGOLIA_SEARCH_API_KEY,
            "X-Algolia-Application-Id": env.ALGOLIA_APP_ID
          },
          body: JSON.stringify({ query: q })
        }
      );

      if (response.ok) {
        const payload = (await response.json()) as { hits?: unknown[] };
        return res.status(200).json({ data: payload.hits ?? [] });
      }
    } catch (error) {
      req.log.warn({ error }, "Algolia lookup failed, using local search fallback");
    }
  }

  const fallbackResults = catalog.filter((product) => {
    const haystack = `${product.title} ${product.description} ${product.category} ${product.brand}`.toLowerCase();
    return haystack.includes(q.toLowerCase());
  });

  return res.status(200).json({ data: fallbackResults });
});

app.get("/internal/pickup-slots", (_req, res) => {
  const now = new Date();
  const slots = Array.from({ length: 5 }).map((_, idx) => {
    const slotStart = new Date(now.getTime() + (idx + 1) * 60 * 60 * 1000 * 2);
    return {
      id: `satx-slot-${idx + 1}`,
      location: "CTX Motoworks San Antonio",
      starts_at: slotStart.toISOString(),
      ends_at: new Date(slotStart.getTime() + 60 * 60 * 1000).toISOString()
    };
  });

  res.status(200).json({ data: slots });
});

app.post(
  "/internal/checkout/session",
  rateLimit({ windowMs: 60_000, max: 20, prefix: "checkout-session" }),
  async (req, res) => {
    try {
      const { items, turnstileToken } = req.body as {
        items: { name: string; unit_amount: number; quantity: number }[];
        turnstileToken?: string;
      };

      const verified = await verifyTurnstileToken(turnstileToken);
      if (!verified) {
        return res.status(403).json({ message: "Bot verification failed" });
      }

      if (!stripe) {
        return res.status(501).json({ message: "Stripe not configured" });
      }

      if (!Array.isArray(items) || items.length === 0) {
        return res.status(400).json({ message: "No line items supplied" });
      }

      if (items.some((item) => item.quantity < 1 || item.unit_amount < 0)) {
        return res.status(400).json({ message: "Invalid line items supplied" });
      }

      const session = await stripe.checkout.sessions.create({
        mode: "payment",
        submit_type: "pay",
        line_items: items.map((item) => ({
          quantity: item.quantity,
          price_data: {
            currency: "usd",
            unit_amount: item.unit_amount,
            product_data: {
              name: item.name
            }
          }
        })),
        automatic_tax: { enabled: true },
        success_url: `${env.CORS_ORIGIN}/checkout?status=success`,
        cancel_url: `${env.CORS_ORIGIN}/checkout?status=cancelled`
      });

      return res.status(200).json({ id: session.id, url: session.url });
    } catch (error) {
      req.log.error({ error }, "Checkout session creation failed");
      return res.status(502).json({ message: "Failed to create checkout session" });
    }
  }
);

app.post("/webhooks/stripe", async (req, res): Promise<void> => {
  if (!stripe || !env.STRIPE_WEBHOOK_SECRET) {
    res.status(501).json({ message: "Stripe webhook not configured" });
    return;
  }

  const signature = req.headers["stripe-signature"];
  if (!signature || Array.isArray(signature)) {
    res.status(400).json({ message: "Missing stripe signature" });
    return;
  }

  const rawBody = (req as express.Request & { rawBody?: Buffer }).rawBody;
  if (!rawBody) {
    res.status(400).json({ message: "Missing raw request body" });
    return;
  }

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(rawBody, signature, env.STRIPE_WEBHOOK_SECRET);
  } catch (error) {
    req.log.error({ error }, "Invalid stripe signature");
    res.status(400).json({ message: "Invalid signature" });
    return;
  }

  switch (event.type) {
    case "checkout.session.completed": {
      req.log.info({ eventType: event.type }, "Checkout completed");
      break;
    }
    case "payment_intent.succeeded": {
      const paymentIntent = event.data.object as Stripe.PaymentIntent;
      const riskScore = riskFromStripeOutcome(paymentIntent.charges.data[0]?.outcome?.risk_level ?? null);
      req.log.info({ paymentIntentId: paymentIntent.id, riskScore }, "Payment succeeded");
      break;
    }
    case "charge.dispute.created": {
      const dispute = event.data.object as Stripe.Dispute;
      req.log.warn({ disputeId: dispute.id, amount: dispute.amount }, "Dispute created");
      break;
    }
    default:
      req.log.info({ eventType: event.type }, "Unhandled stripe event received");
  }

  res.status(200).json({ received: true });
});

app.post("/webhooks/easypost", (req, res) => {
  const signature = req.headers["x-easypost-signature"];
  const normalizedSignature = Array.isArray(signature) ? signature[0] : signature;

  if (env.EASYPOST_WEBHOOK_SECRET && normalizedSignature !== env.EASYPOST_WEBHOOK_SECRET) {
    return res.status(401).json({ message: "Invalid EasyPost signature" });
  }

  req.log.info({ body: req.body }, "EasyPost tracking update");
  return res.status(200).json({ received: true });
});

app.listen(env.PORT, () => {
  logger.info({ port: env.PORT }, "Commerce service listening");
});
