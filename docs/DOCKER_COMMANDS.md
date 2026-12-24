# Docker commands (Node stack)

From `backend/` repository root:

```bash
docker compose up -d              # databases + API
docker compose logs -f api        # tail API
docker compose ps                 # health
npx prisma migrate deploy         # apply SQL migrations
docker compose restart api        # after .env changes without full down
docker compose logs postgres      # migration connection issues
```

Python worker runs **outside** this Compose file on port **4100** unless you add a service—see `Python-backend/README.md`.

| Inspect DB | `docker compose exec postgres psql -U postgres -d deepe` |

Restart Redis container if BullMQ jobs stop dequeuing without API errors.

See [HOLIDAY_OPS.md](./HOLIDAY_OPS.md) when pausing the stack over a break.

*Last updated: 2026-12-11*