# Server utilities (`src/lib`, `src/utils`)

| Module | Role |
|--------|------|
| `lib/httpError.js` | `httpError()`, `publicErrorMessage()` |
| `lib/requestLogFields.js` | Method/path for error logs |
| `lib/featureFlagKey.js` | Admin flag key validation |
| `lib/jobSchedule.js` | `recurrenceLabel` for job triggers API |
| `utils/offsetPagination.js` | Shared list limit/offset clamps |
| `utils/historyQuery.js` | Parses `limit`, `offset`, `sort`, `q` |

Rate limit middleware sets `Retry-After` on **429** responses.

*Last updated: 2026-12-22*