---
'@kitql/handles': minor
---

`handleCsrf` also covers cross-site requests without content type, `text/ping` and `application/x-sveltekit-formdata`, like SvelteKit. `handleProxies` follows redirects within the `to` origin only, a redirect to another origin goes back to the client
