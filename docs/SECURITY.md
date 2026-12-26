# Security notes (local dev)

- Rotate **JWT_SECRET** only when you accept invalidating all sessions.
- **INTERNAL_API_KEY** must match Python—never commit real keys.
- Admin routes require **admin** role; client routes enforce tenant scope via session.
- Treat email provider secrets as server-only (masked in API responses).

Enable **two-factor** for admin accounts in shared dev databases when testing security flows.

Lock down **signup** rate limits before exposing home portal to the public internet.

Rotate provider test keys after demos—email and API token screens persist secrets.

Document impersonation exchange tokens as single-use and short-lived. Admin-only.

*Last updated: 2026-12-26*