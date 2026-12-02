# Migrations guide (Node)

| Track | Tool | Schema |
|-------|------|--------|
| Portal tables | Prisma | `public` |
| Per-client business | SQL under `clientSchema/migrations` | tenant schemas |
| AI worker | **Never here** | use Python Alembic → `ai` |

Workflow: edit `prisma/schema.prisma` → `npx prisma migrate dev` (local) → commit SQL → `migrate deploy` in Docker.

Ship schema docs on `main` via PR merge or owner push—same as application migrations.

**Rollback:** do not delete applied migration folders; add a forward fix migration instead (especially on shared dev databases).

Merged doc edits use the same **`main`** branch as migration SQL.

Client-schema SQL files must ship in the **same PR** as any Node route that depends on them.

*Last updated: 2026-12-02*