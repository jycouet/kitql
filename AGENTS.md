# kitql

pnpm monorepo: `packages/*` (published to npm) + `docs` (Astro Starlight, kitql.dev). Versions live in the `pnpm-workspace.yaml` catalogs.

## Checks

- Build first: packages import each other's `dist`, and `kitql-lint` itself imports `@kitql/helpers`. Like CI, per package: `pnpm -F "<name>..." build`, then `lint:full`, `check`, `test:ci`.
- `@kitql/handles` e2e tests call httpbin.org: a 429 there is the service, rerun.
- A user-facing change to a published package carries a changeset; it also picks the packages of the preview release on the PR.

## Packages

- `@kitql/helpers` is under every other package: `esm-env` stays its only dependency.
- `all-in` is private and frozen; `@kitql/sveltekit` is deprecated in favour of firstly. Leave both as they are.
- Published packages support SvelteKit 2 and 3 (`svelte-dep` catalog); the repo itself builds and tests on one Kit version.
- A build rewrites the package's `package.json` through `scripts/packageJsonFormat.js`: commit that diff, change the shape in that script.

## Release

CI opens the release PR on push to main; merging it publishes. npm auth is trusted publishing (OIDC, `id-token: write`), no `NPM_TOKEN`. `changesets/action` v2 requires `@changesets/cli` v3: bump them together and check the action's input names against its changelog.
