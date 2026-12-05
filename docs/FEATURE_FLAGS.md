# Feature flags API

Admin CRUD under feature-flag routes; client read model at `GET /api/client/feature-flags` (enabled + `navPath`).

Persisted via Prisma after `restore feature flags` migrations—see repository `featureFlags` modules.

Bulk-disable flags only in dev—production should toggle per `navPath` to avoid locking out support.

*Last updated: 2026-12-05*