---
'@kitql/postgres': patch
---

fix: `drop` from the main checkout needs `--db` (main's db is shared), `clone` says when `--force` replaces an existing db, a failed `restore` leaves no empty db behind
