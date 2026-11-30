# Migrations guide (Node)

| Track | Tool | Schema |
|-------|------|--------|
| Portal tables | Prisma | `public` |
| Per-client business | SQL under `clientSchema/migrations` | tenant schemas |
| AI worker | **Never here** | use Python Alembic → `ai` |

Workflow: edit `prisma/schema.prisma` → `npx prisma migrate dev` (local) → commit SQL → `migrate deploy` in Docker.

*Last updated: 2026-11-30*