# History API (admin / client)

Audit lists live under routes wired in `clientHistory` and admin history modules. Clients expect:

- Paginated JSON: `{ events, total, limit, offset }` (optional `searchQ` when `q` query is sent)
- Sort keys such as `occurredAt` (see Frontend `useHistoryEvents`)

Apply latest Prisma migrations before testing history screens.

Filter params are additive—ship backend support before exposing new filters in admin tables.

Email and job history share pagination helpers—keep response shape consistent across admin routes.

Export large histories via pagination loops—avoid unbounded `limit` in scripts.

Job history endpoints should mirror event audit field names where possible.

*Last updated: 2026-12-22*