# Node backend — env checklist

Copy from `.env.example` and verify before first boot:

| Variable | Used for |
|----------|-----------|
| `DATABASE_URL` | Prisma → Postgres `public` |
| `MONGO_URI` | Code snapshots |
| `REDIS_URL` | BullMQ queues |
| `JWT_SECRET` | Portal sessions |
| `INTERNAL_API_KEY` | Calls to Python `:4100` |
| `PYTHON_BACKEND_URL` | Base URL for worker |
| `AI_WORKER_*` | Optional provider keys proxied from Node |
| `CORS_ORIGIN` / allowed origins | Local Vite `http://*.localhost:5173` |
| `CLIENT_SCHEMA` | Tenant schema naming for migrations |
| `PORT` | API listen (default **4000** in dev) |
| `NODE_ENV` | `development` vs `production` logging + error surfaces |

After edits: `docker compose up -d` and `npx prisma migrate deploy`.

| `LOG_LEVEL` | Optional verbosity for Docker API logs |

| `REDIS_URL` | Required for BullMQ—see [BULLMQ.md](./BULLMQ.md) |

*Last updated: 2026-12-10*