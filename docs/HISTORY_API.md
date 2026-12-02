# History API (admin / client)

Audit lists live under routes wired in `clientHistory` and admin history modules. Clients expect:

- Paginated JSON: `{ events, total }`
- Sort keys such as `occurredAt` (see Frontend `useHistoryEvents`)

Apply latest Prisma migrations before testing history screens.

*Last updated: 2026-12-02*