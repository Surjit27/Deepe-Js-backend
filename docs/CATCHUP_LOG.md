# Documentation catch-up log

Daily doc pass for days without commits. Cross-repo dates should stay aligned with sibling `docs/CATCHUP_LOG.md` files.


## 2026-12-29

- `docker compose pull` then `docker compose up -d` after time away—verify Postgres on mapped port from `.env`.

## 2026-12-30

- After `git pull`, run `npx prisma migrate deploy` before hitting `/api/health`.

## 2026-12-31

- Low-traffic: see [HOLIDAY_OPS.md](./HOLIDAY_OPS.md); ensure Redis volume survives restarts if BullMQ jobs matter.

## 2027-01-01

- Smoke admin **feature flags** route once; confirm [FEATURE_FLAGS.md](./FEATURE_FLAGS.md) matches live handlers.

## 2027-01-02

- Run [JAN_SMOKE.md](./JAN_SMOKE.md); spot-check history API `limit` / `offset` on a large tenant.
