# End-of-year smoke (Node API)

1. `docker compose up -d` — Postgres, Redis, API healthy.
2. `GET /health` returns OK.
3. Throttle test: rapid anonymous requests to a rate-limited route should return **429** with `Retry-After`.
4. `GET /api/admin/history` with `limit` and `offset` respects clamps (max 200).
5. Feature flag create rejects invalid keys (`400`).

*Last updated: 2026-12-23*