# Testing Checklist

## Functional

- Browse products and apply fitment filters.
- View product detail and add/remove from cart.
- Guest checkout via Stripe success/cancel flows.
- Shipping and store pickup selection both work.

## Reliability

- Commerce health endpoint returns OK under load.
- Checkout session endpoint handles malformed payloads.
- Product endpoint returns 404 for unknown slug.

## Security/Fraud

- Stripe webhook rejects invalid signature.
- EasyPost webhook rejects invalid signature.
- Turnstile failure blocks checkout session creation.

## Analytics

- DealerSpike UTM cookie set only for required values.
- Referral attribution available for conversion reporting.
