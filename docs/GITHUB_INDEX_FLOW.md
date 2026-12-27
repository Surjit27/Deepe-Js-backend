# GitHub → index flow

1. Client connects GitHub OAuth / token (`clientGit` routes).
2. User starts index on a registered backend.
3. Node records run status and calls Python index job with repo metadata.
4. Frontend explorer polls Node for status and graph payload.

*Last updated: 2026-12-27*