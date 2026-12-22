# Scheduler / jobs API

BullMQ-backed scheduling exposed to the client portal. Enqueue paths should be idempotent where users click “Run” repeatedly.

Document cron strings in API validation errors for easier admin support.

Public job trigger JSON includes **`recurrenceLabel`** (human-readable) alongside `recurrence`.

*Last updated: 2026-12-22*