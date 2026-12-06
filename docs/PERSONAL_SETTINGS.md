# Personal settings API

`GET/PATCH` personal settings for the authenticated user. Validates payload shape server-side; audit events may be emitted on update.

Keep field names stable when extending—Frontend admin section binds directly to API keys.

Validate enums server-side even when the admin UI only offers dropdowns.

*Last updated: 2026-12-06*