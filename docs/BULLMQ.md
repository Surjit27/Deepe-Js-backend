# BullMQ queues

Redis-backed workers handle async jobs (indexing, email, etc.). API must connect to the same `REDIS_URL` as workers.

If queues stall, restart API after Redis recovery and inspect failed job payloads in Redis insight tools.

*Last updated: 2026-12-10*