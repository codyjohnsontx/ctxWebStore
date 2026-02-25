# DealerSpike Integration Contract

## CTA

- Label: `Shop Parts & Apparel`
- Target: `https://<ctx-store-domain>/`
- Same-tab navigation.

## Required UTM Parameters

- `utm_source=dealerspike`
- `utm_medium=referral`
- `utm_campaign=ctx_nav`

## Validation

- Storefront middleware captures only this exact UTM combination.
- Attribution cookie: `ctx_attribution` (JSON payload, 90-day TTL).

## Analytics KPI

- Sessions and conversion rate segmented by `dealerspike/ctx_nav` source.
