# Two-factor authentication

TOTP secrets live on the user row; verify-login endpoint exchanges `pendingToken` + code for a full JWT.

Rotate secrets only through the enrollment flow—raw secrets are not returned after setup.

Backup codes (if enabled later) should be documented in admin security UX copy.

*Last updated: 2026-12-09*