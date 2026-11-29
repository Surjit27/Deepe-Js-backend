# Docker commands (Node stack)

From `backend/` repository root:

```bash
docker compose up -d              # databases + API
docker compose logs -f api        # tail API
docker compose ps                 # health
npx prisma migrate deploy         # apply SQL migrations
```

Python worker runs **outside** this Compose file on port **4100** unless you add a service—see `Python-backend/README.md`.

*Last updated: 2026-11-29*