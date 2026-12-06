# Two-factor authentication

TOTP secrets live on the user row; verify-login endpoint exchanges `pendingToken` + code for a full JWT.

Rotate secrets only through the enrollment flow—raw secrets are not returned after setup.

*Last updated: 2026-12-06*