# Security and Fraud Baseline

## Required Controls

- HTTP security headers via `helmet`.
- CORS restricted to storefront origin.
- Stripe webhooks signature validation.
- EasyPost webhook signature validation.
- Cloudflare Turnstile token verification for checkout initiation.
- Checkout endpoint rate limiting (in-memory baseline).
- Structured logs with sensitive field redaction.

## Fraud Workflow

1. Stripe Radar scores transactions.
2. `payment_intent.succeeded` events mapped to internal risk score.
3. Elevated/high risk orders route to manual review queue.
4. `charge.dispute.created` events trigger operations escalation.

## Hardening Backlog

- Upgrade to Redis-backed distributed rate limiting.
- Add admin RBAC and audit trail events.
- Add secret rotation policy (90 days).
- Add SIEM sink for security event stream.
