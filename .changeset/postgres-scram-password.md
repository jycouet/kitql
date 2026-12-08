---
'@kitql/postgres': minor
---

Require a random per-server password (`scram-sha-256`) instead of `trust`. An existing server switches on its next `kitql-pg up`, which updates the checkout `.env` `DATABASE_URL` (other worktrees: `kitql-pg url`)
