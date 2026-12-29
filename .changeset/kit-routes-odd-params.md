---
'vite-plugin-kit-routes': patch
---

fix: optional params keep `0`, folders with an escaped `?`, `#`, `%`, `/`, `\` or `` ` `` give a valid url, and an empty string works as a search param default
