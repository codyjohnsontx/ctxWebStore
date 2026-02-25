# Architecture

## Services

- `apps/storefront` (Next.js): customer-facing UI, attribution capture, checkout trigger.
- `apps/commerce` (Node API): product/catalog interfaces, pickup slots, Stripe/EasyPost webhooks, Algolia search endpoint.
- `packages/contracts`: shared product/order/fitment contracts.

## Data Flow

1. DealerSpike CTA links to storefront with UTM params:
   - `utm_source=dealerspike&utm_medium=referral&utm_campaign=ctx_nav`
2. Next.js middleware captures attribution into `ctx_attribution` cookie.
3. Storefront fetches catalog and pickup data from commerce API.
4. Checkout request is posted to commerce API.
5. Commerce API creates Stripe Checkout Session with Stripe Tax enabled.
6. Stripe webhooks update order and fraud events.
7. EasyPost webhooks update shipment/tracking status.
8. Search uses Algolia when configured, with local catalog fallback in development.

## Boundaries

- Motorcycle sales are outside this platform.
- Marketplace channels (including eBay) are not integrated.
- ERP/DMS sync is deferred to phase 2.
