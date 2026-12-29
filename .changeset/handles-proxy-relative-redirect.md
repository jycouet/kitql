---
'@kitql/handles': patch
---

fix(handleProxies): a redirect handed to the client never points to the app by mistake: it goes back through the proxy path, or is an absolute url
