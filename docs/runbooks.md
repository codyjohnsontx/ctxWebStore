# Runbooks

## Incident: Checkout Failures

1. Validate commerce `/health` endpoint.
2. Inspect commerce logs for `/internal/checkout/session` errors.
3. Check Stripe dashboard for API failures and Radar blocks.
4. If widespread, enable status banner and pause paid campaigns.

## Incident: Webhook Signature Errors

1. Confirm webhook secret values match provider dashboard.
2. Validate reverse proxy preserves headers.
3. Replay failed events from Stripe/EasyPost dashboard.
4. Document outage window and affected order IDs.

## Incident: Elevated Disputes

1. Pull all `charge.dispute.created` events in last 7 days.
2. Identify SKU/category concentration and shipment method.
3. Tighten Radar rules and 3DS policy for flagged cohorts.
4. Review product page clarity (fitment/returns) for root cause.
