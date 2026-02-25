# Sanity Content Model (Phase 1)

## Dataset

- `production`

## Document: `homepage`

Fields:
- `heroKicker` (string)
- `heroTitle` (string)
- `heroBody` (text)

## Query Used by Storefront

- `*[_type == "homepage"][0]{heroKicker,heroTitle,heroBody}`

## Fallback Behavior

If Sanity variables are not configured or the query fails, storefront uses hardcoded hero defaults.
