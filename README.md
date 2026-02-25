# CTX Motoworks Web Store

Owned ecommerce platform for CTX Motoworks (parts, apparel, accessories only).

## Monorepo Layout

- `apps/storefront`: Next.js storefront (App Router)
- `apps/commerce`: Commerce API + webhook handlers (Medusa-oriented integration layer)
- `packages/contracts`: Shared TypeScript interfaces and validation schemas
- `infra`: local/dev infrastructure assets
- `docs`: operations, security, and deployment documentation

## Stack

- Storefront: Next.js + TypeScript
- Commerce core: Medusa-compatible API layer
- Database: PostgreSQL
- Cache: Redis
- Payments/Fraud: Stripe + Radar
- Tax: Stripe Tax
- Shipping: EasyPost
- Search: Algolia
- CMS: Sanity
- Bot protection: Cloudflare Turnstile + WAF

## Quickstart

1. Copy environment templates:
   - `cp .env.example .env`
   - `cp apps/storefront/.env.example apps/storefront/.env.local`
   - `cp apps/commerce/.env.example apps/commerce/.env`
2. Start local services:
   - `docker compose -f infra/docker-compose.dev.yml up -d`
3. Install dependencies:
   - `npm install`
4. Run apps:
   - `npm run dev`

## Implemented Baseline

- Standalone storefront for parts/apparel/accessories (no motorcycles).
- DealerSpike UTM attribution middleware and tracking endpoint.
- Product list/detail, fitment filters, cart, checkout handoff.
- Stripe Checkout session endpoint with Stripe Tax enabled.
- Stripe and EasyPost webhook endpoints with signature checks.
- Fraud risk normalization helper for Radar outcomes.
- Pickup slot API and storefront pickup flow.
- Algolia-backed search endpoint with local fallback.
- Sanity-backed homepage content with fallback defaults.

## Environment Variables

### `apps/storefront/.env.local`

- `NEXT_PUBLIC_SITE_URL`
- `NEXT_PUBLIC_COMMERCE_URL`
- `NEXT_PUBLIC_TURNSTILE_SITE_KEY`
- `NEXT_PUBLIC_SANITY_PROJECT_ID`
- `NEXT_PUBLIC_SANITY_DATASET`
- `NEXT_PUBLIC_SANITY_API_VERSION`

### `apps/commerce/.env`

- `PORT`
- `CORS_ORIGIN`
- `STRIPE_API_KEY`
- `STRIPE_WEBHOOK_SECRET`
- `EASYPOST_WEBHOOK_SECRET`
- `TURNSTILE_SECRET_KEY`
- `ALGOLIA_APP_ID`
- `ALGOLIA_SEARCH_API_KEY`
- `ALGOLIA_INDEX_NAME`
- `POSTGRES_URL`
- `REDIS_URL`

## Notes

- Motorcycle sales are intentionally out of scope.
- No eBay dependencies or integrations are included.
- DealerSpike referral contract is enforced through UTM tracking middleware.
