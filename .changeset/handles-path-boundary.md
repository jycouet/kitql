---
'@kitql/handles': minor
---

Match string paths on a segment boundary (`/api` no longer matches `/api-x`) in `handleProxies`, `handleCsrf` and `handleCors`; `handleProxies` rejects a target outside the `to` origin
