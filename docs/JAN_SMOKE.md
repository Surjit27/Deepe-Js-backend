# January smoke (Node)

1. `docker compose up -d` and `GET /health`.
2. `npx prisma migrate deploy` after pulling migrations.
3. Spot-check admin history list with `limit=20` and `offset=0`.

*Last updated: 2027-01-02*