# Node ↔ Python integration

| Step | Owner |
|------|--------|
| Portal JWT, job record in `public` | Node |
| BullMQ enqueue `index-backend` / decode | Node worker in API process |
| HTTP `POST /jobs/index`, `/jobs/decode` | Python (internal key) |
| `GraphSnapshot` JSON response | Python → Node persists for UI |

Align payload fields with `Python-backend/app/contracts/jobs.py` before shipping UI changes.

*Last updated: 2026-12-25*