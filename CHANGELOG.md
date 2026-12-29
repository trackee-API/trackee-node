# Changelog

## Unreleased

- Breaking change. Use reports for manual and recurring checks. Removed trackers, scans, notifications, snapshots, legacy brand analytics, alerts and recommendations endpoints.
- Added report overview, prompt history, answer filters, discovery, integrations and Content resources.
- Updated model surcharges and billing examples. Deploy the reports API before upgrading.

## 0.2.0 — 2026-12-29

- Read per-model credit surcharges from `models.list()` through `modelSurcharges`.
- Use Grok in live visibility checks and raw prompt runs. Save prompt history with an optional `brandId`.
- Update credit estimates in the documentation for groups of three engines, model tiers and web search.
- Mark legacy tracker endpoints as retired. Use the reports API for recurring checks.

## 0.1.0 — 2026-09-20

- Initial TypeScript SDK generated from Trackee's public OpenAPI contract.
- Isolated clients, environment configuration, typed errors, cancellation, and configurable timeouts.
- Read request retries with Retry-After support; explicit opt-in for other methods.
- ESM and CommonJS builds with TypeScript declarations and no runtime dependencies.

### Known security issues

- Automatic redirects can forward the `x-access-key` header to a different origin. A transport fix is pending.
- Development dependencies have outstanding audit advisories. These dependencies are not installed by SDK consumers.
