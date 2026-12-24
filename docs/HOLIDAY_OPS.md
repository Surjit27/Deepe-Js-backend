# Holiday / low-traffic ops (Node)

Keep **Postgres + Redis** healthy; API can idle. Before shutting laptops:

- `docker compose stop` is fine; data volumes persist.
- After long downtime: `docker compose up -d` then `npx prisma migrate deploy` if migrations landed on `main`.

*Last updated: 2026-12-24*