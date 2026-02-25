# Deployment

## Environments

- `dev`: local docker postgres/redis + next + commerce API.
- `staging`: production-like environment with test Stripe keys.
- `prod`: Vercel storefront + managed API runtime + managed Postgres/Redis.

## Runtime Requirements

- Node.js 20+
- PostgreSQL 16+
- Redis 7+

## Secrets

- Stripe API key and webhook secret
- EasyPost webhook secret
- Turnstile secret key
- DB/Redis URLs

## Release Gates

- CI passes: lint, typecheck, tests, build.
- Stripe webhook endpoint verified in staging.
- DealerSpike UTM attribution verified.
