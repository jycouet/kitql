# eslint-config-kitql

## 0.10.5

### Patch Changes

- [#1430](https://github.com/jycouet/kitql/pull/1430) [`25e11c4`](https://github.com/jycouet/kitql/commit/25e11c4a006062e6699462de80f8770e91dbbbbf) Thanks [@jycouet](https://github.com/jycouet)! - fix: ship its own TypeScript 6 so `kitql-lint` keeps working in TypeScript 7 projects

## 0.10.4

### Patch Changes

- [#1405](https://github.com/jycouet/kitql/pull/1405) [`9be9331`](https://github.com/jycouet/kitql/commit/9be933178537415c261d3b7f07f219a2763cc016) Thanks [@jycouet](https://github.com/jycouet)! - drop unused `eslint-config-prettier` and `@types/eslint` dependencies

## 0.10.3

### Patch Changes

- [#1374](https://github.com/jycouet/kitql/pull/1374) [`1b2665d`](https://github.com/jycouet/kitql/commit/1b2665d345a17d1984046a07f558e91f217aee6f) Thanks [@jycouet](https://github.com/jycouet)! - Bump eslint, typescript-eslint, eslint-plugin-svelte, globals, oxlint, oxlint-tsgolint, eslint-plugin-oxlint.
- Updated dependencies [[`0eb1bb5`](https://github.com/jycouet/kitql/commit/0eb1bb55a3e323843d7e7ad01b54220f3b562181)]:
  - @kitql/helpers@0.9.0

## 0.10.2

### Patch Changes

- [#1362](https://github.com/jycouet/kitql/pull/1362) [`b62eb37`](https://github.com/jycouet/kitql/commit/b62eb37b424befabbb3b21bb11e3f1268fdf6322) Thanks [@jycouet](https://github.com/jycouet)! - fix `kitql-lint -d`: compare to the merge-base with `origin/main`, chunk long file lists, keep non-ASCII paths and 8.3 cwd

## 0.10.1

### Patch Changes

- [#1357](https://github.com/jycouet/kitql/pull/1357) [`906366e`](https://github.com/jycouet/kitql/commit/906366e5c54a9e8678da72003382a10706bcc9c2) Thanks [@jycouet](https://github.com/jycouet)! - Use `^` ranges for dependencies (and bump them) so apps can dedupe

- [#1358](https://github.com/jycouet/kitql/pull/1358) [`3279238`](https://github.com/jycouet/kitql/commit/3279238e69841d0cd8212dfe2cdd44b31bda26a4) Thanks [@jycouet](https://github.com/jycouet)! - fix `kitql-lint -d` on Windows (double-quote diff files)

## 0.10.0

### Minor Changes

- [#1337](https://github.com/jycouet/kitql/pull/1337) [`0e05290`](https://github.com/jycouet/kitql/commit/0e05290a1c116509e22f6a8ec35967f7ec5d5de6) Thanks [@jycouet](https://github.com/jycouet)! - BREAKING: prettier is dropped, `kitql-lint` formats with `oxfmt` (every file type, incl. `.svelte`) and defaults to `eslint` + `oxfmt`. The shipped `.oxfmtrc.json` enables `svelte` and `sortTailwindcss`, and groups `remult`, `firstly` imports like the old prettier config. `kitql-lint` reads `oxfmt.config.ts` first, then `.oxfmtrc.json`. Peer dependencies are `^` ranges instead of exact versions.

### Patch Changes

- [#1339](https://github.com/jycouet/kitql/pull/1339) [`58b5887`](https://github.com/jycouet/kitql/commit/58b5887e28fc703adea760780e09eb352c851cbc) Thanks [@jycouet](https://github.com/jycouet)! - Turn off `unbound-method` in test files (`expect(mock.fn)` false positives).

## 0.9.3

### Patch Changes

- [#1333](https://github.com/jycouet/kitql/pull/1333) [`d8d6686`](https://github.com/jycouet/kitql/commit/d8d6686eae1e94b95220d5e69de633cb48df24e5) Thanks [@jycouet](https://github.com/jycouet)! - `kitql-lint -d` skips changed paths that are not files (e.g. a symlink to a directory), so eslint no longer fails the run on them.

## 0.9.2

### Patch Changes

- [#1316](https://github.com/jycouet/kitql/pull/1316) [`c5e4eae`](https://github.com/jycouet/kitql/commit/c5e4eae2c5e4602f1bc42adfb2fe43e26cbe998a) Thanks [@jycouet](https://github.com/jycouet)! - `@kitql/*` dependencies are published as a `^` range instead of an exact version, so an app using several kitql packages (directly or through firstly) installs a single copy of each.

## 0.9.1

### Patch Changes

- [#1310](https://github.com/jycouet/kitql/pull/1310) [`0bedea8`](https://github.com/jycouet/kitql/commit/0bedea871d20b527ff0a5eecf502c78d652ee206) Thanks [@jycouet](https://github.com/jycouet)! - `kitql-lint` only looks up config files (`.prettierrc.js`, `.oxfmtrc.json`, `.prettierignore`) for the selected tools, so no more noisy `"<file>" not found` logs for unused tools.

- [#1300](https://github.com/jycouet/kitql/pull/1300) [`a001ab1`](https://github.com/jycouet/kitql/commit/a001ab1994d9f994331536ef3bb2899c608e097f) Thanks [@jycouet](https://github.com/jycouet)! - New rule: ban `!import.meta.env.SSR`. Wrap server-only code in `if (import.meta.env.SSR) { ... } throw new Error(...)` instead, so Vite drops it (and its imports) from the client bundle.

## 0.9.0

### Minor Changes

- [#1253](https://github.com/jycouet/kitql/pull/1253) [`66e5138`](https://github.com/jycouet/kitql/commit/66e51380d1db9b37829f93e4e7fa31c4268bc8b0) Thanks [@jycouet](https://github.com/jycouet)! - add oxfmt support and richer oxlint ruleset
  - new `oxfmt` tool option for `kitql-lint` (when enabled, prettier auto-restricts to `.svelte` files since oxfmt can't parse them yet)
  - ship default `.oxfmtrc.json` with sortImports groups (kitql, sveltekit, aliases)
  - expand `.oxlintrc.json`: `@e18e/eslint-plugin` + `eslint-plugin-depend`, `correctness` category at error level, explicit e18e/\* rules, `@typescript-eslint/prefer-find` / `prefer-readonly` / `prefer-regexp-exec`, TS file overrides (`no-var`, `prefer-const`, `prefer-rest-params`, `prefer-spread`)
  - new eslint option `kitql({ oxlint: { enable: true } })` to integrate `eslint-plugin-oxlint` and skip rules already covered by oxlint
  - fix: `runOxc` now respects `--prefix` (so `-p pnpm` applies to oxlint too)

## 0.8.4

### Patch Changes

- Updated dependencies [[`a07200f`](https://github.com/jycouet/kitql/commit/a07200fddc1341819be999d6b2670cecd1d882bc)]:
  - @kitql/helpers@0.8.15

## 0.8.3

### Patch Changes

- [#1268](https://github.com/jycouet/kitql/pull/1268) [`cbf01ac`](https://github.com/jycouet/kitql/commit/cbf01ac59ee816c60837c4e2c90c2cdf37d0448b) Thanks [@jycouet](https://github.com/jycouet)! - break the `@kitql/helpers` <-> `@kitql/eslint-config` workspace dependency cycle, and make sure `esrap` ships as a pinned version (no `pkg.pr.new` url)

- Updated dependencies [[`cbf01ac`](https://github.com/jycouet/kitql/commit/cbf01ac59ee816c60837c4e2c90c2cdf37d0448b)]:
  - @kitql/helpers@0.8.14

## 0.8.2

### Patch Changes

- [#1251](https://github.com/jycouet/kitql/pull/1251) [`f6cfc04`](https://github.com/jycouet/kitql/commit/f6cfc043df6f274c1fd94c7ec477d7bacb1dbee1) Thanks [@jycouet](https://github.com/jycouet)! - bump deps (eslint v10, typescript-eslint, oxlint, oxlint-tsgolint, prettier-plugin-tailwindcss, @e18e/eslint-plugin, globals)

- Updated dependencies []:
  - @kitql/helpers@0.8.13

## 0.8.1

### Patch Changes

- [#1242](https://github.com/jycouet/kitql/pull/1242) [`7958d4f`](https://github.com/jycouet/kitql/commit/7958d4f3d30a1fa7f6a983790a95cb82b7c9e235) Thanks [@jycouet](https://github.com/jycouet)! - bump deps (eslint v10, typescript-eslint, oxlint, oxlint-tsgolint, prettier-plugin-tailwindcss)

- Updated dependencies []:
  - @kitql/helpers@0.8.13

## 0.8.0

### Minor Changes

- [#1226](https://github.com/jycouet/kitql/pull/1226) [`559b320`](https://github.com/jycouet/kitql/commit/559b320bf16b12bfceaba7cc9e7b1937aa8ff988) Thanks [@renovate](https://github.com/apps/renovate)! - [BREAKING]: update eslint to v10

### Patch Changes

- [`ebb6e62`](https://github.com/jycouet/kitql/commit/ebb6e62a218f88b522b9b5b143dba71d6792575c) Thanks [@jycouet](https://github.com/jycouet)! - bump all eslint deps

- [#1153](https://github.com/jycouet/kitql/pull/1153) [`c53e710`](https://github.com/jycouet/kitql/commit/c53e710040b6076b8d52f23183b8703b4d55b846) Thanks [@jycouet](https://github.com/jycouet)! - feat(eslint): add `svelteConfig` in `options`

- [#1181](https://github.com/jycouet/kitql/pull/1181) [`e89ca16`](https://github.com/jycouet/kitql/commit/e89ca1621950d61cfc54b75a12b6174ef975aa34) Thanks [@jycouet](https://github.com/jycouet)! - chore(remove): `eslint-plugin-unused-imports`, managed by https://github.com/typescript-eslint/typescript-eslint/releases/tag/v8.53.0

- [#1125](https://github.com/jycouet/kitql/pull/1125) [`3187486`](https://github.com/jycouet/kitql/commit/318748616aff38d2d752d90c052b77866f0e371d) Thanks [@jycouet](https://github.com/jycouet)! - - add new flag `--tools` to specify the tools to use (`eslint`, `prettier`, `oxlint`, `tsgolint`) (default: `eslint`, `prettier`)

  - [BREAKING] remove `--lint-only` & `--format-only` flags, use `--tools` instead

- [#1179](https://github.com/jycouet/kitql/pull/1179) [`82a2bdb`](https://github.com/jycouet/kitql/commit/82a2bdb77e2e9592930f7b62cfffce6c89e63dbe) Thanks [@jycouet](https://github.com/jycouet)! - bump deps

- [#1126](https://github.com/jycouet/kitql/pull/1126) [`b2dbbb2`](https://github.com/jycouet/kitql/commit/b2dbbb2800fa20d03c470d7d2116c92f29d01526) Thanks [@jycouet](https://github.com/jycouet)! - improve logging

- [`dd04428`](https://github.com/jycouet/kitql/commit/dd04428ebd73e7c36405722791b053fcef233388) Thanks [@jycouet](https://github.com/jycouet)! - in eslint rules, you can enable oxlint conf with `oxlint.enable`

- Updated dependencies []:
  - @kitql/helpers@0.8.13

## 1.0.0-next.8

### Major Changes

- [#1226](https://github.com/jycouet/kitql/pull/1226) [`559b320`](https://github.com/jycouet/kitql/commit/559b320bf16b12bfceaba7cc9e7b1937aa8ff988) Thanks [@renovate](https://github.com/apps/renovate)! - update eslint to v10

### Patch Changes

- Updated dependencies []:
  - @kitql/helpers@0.8.13

## 0.8.0-next.7

### Patch Changes

- [#1181](https://github.com/jycouet/kitql/pull/1181) [`e89ca16`](https://github.com/jycouet/kitql/commit/e89ca1621950d61cfc54b75a12b6174ef975aa34) Thanks [@jycouet](https://github.com/jycouet)! - chore(remove): `eslint-plugin-unused-imports`, managed by https://github.com/typescript-eslint/typescript-eslint/releases/tag/v8.53.0

- Updated dependencies []:
  - @kitql/helpers@0.8.13

## 0.8.0-next.6

### Patch Changes

- [#1179](https://github.com/jycouet/kitql/pull/1179) [`82a2bdb`](https://github.com/jycouet/kitql/commit/82a2bdb77e2e9592930f7b62cfffce6c89e63dbe) Thanks [@jycouet](https://github.com/jycouet)! - bump deps

- Updated dependencies []:
  - @kitql/helpers@0.8.13

## 0.8.0-next.5

### Patch Changes

- [#1153](https://github.com/jycouet/kitql/pull/1153) [`c53e710`](https://github.com/jycouet/kitql/commit/c53e710040b6076b8d52f23183b8703b4d55b846) Thanks [@jycouet](https://github.com/jycouet)! - feat(eslint): add `svelteConfig` in `options`

- Updated dependencies []:
  - @kitql/helpers@0.8.13

## 0.8.0-next.4

### Patch Changes

- [#1126](https://github.com/jycouet/kitql/pull/1126) [`b2dbbb2`](https://github.com/jycouet/kitql/commit/b2dbbb2800fa20d03c470d7d2116c92f29d01526) Thanks [@jycouet](https://github.com/jycouet)! - improve logging

- Updated dependencies []:
  - @kitql/helpers@0.8.13

## 0.8.0-next.3

### Patch Changes

- [#1125](https://github.com/jycouet/kitql/pull/1125) [`3187486`](https://github.com/jycouet/kitql/commit/318748616aff38d2d752d90c052b77866f0e371d) Thanks [@jycouet](https://github.com/jycouet)! - - add new flag `--tools` to specify the tools to use (`eslint`, `prettier`, `oxlint`, `tsgolint`) (default: `eslint`, `prettier`)

  - [BREAKING] remove `--lint-only` & `--format-only` flags, use `--tools` instead

- [`dd04428`](https://github.com/jycouet/kitql/commit/dd04428ebd73e7c36405722791b053fcef233388) Thanks [@jycouet](https://github.com/jycouet)! - in eslint rules, you can enable oxlint conf with `oxlint.enable`

- Updated dependencies []:
  - @kitql/helpers@0.8.13

## 0.8.0-next.2

### Patch Changes

- [`ebb6e62`](https://github.com/jycouet/kitql/commit/ebb6e62a218f88b522b9b5b143dba71d6792575c)
  Thanks [@jycouet](https://github.com/jycouet)! - bump all eslint deps

- Updated dependencies []:
  - @kitql/helpers@0.8.13

## 0.8.0-next.1

### Patch Changes

- [#1101](https://github.com/jycouet/kitql/pull/1101)
  [`a1df92f`](https://github.com/jycouet/kitql/commit/a1df92f80185e0ddd562951cf5be5e434fa9ba89)
  Thanks [@jycouet](https://github.com/jycouet)! - `--oxt` for type-aware

- Updated dependencies []:
  - @kitql/helpers@0.8.13

## 0.8.0-next.0

### Minor Changes

- [#1099](https://github.com/jycouet/kitql/pull/1099)
  [`8dfa8c6`](https://github.com/jycouet/kitql/commit/8dfa8c6c3957cd1a9fb51d77d02ffc9751aa33b8)
  Thanks [@jycouet](https://github.com/jycouet)! - starting the transition to `oxc` (adding a flag
  `--ox`)

### Patch Changes

- Updated dependencies []:
  - @kitql/helpers@0.8.13

## 0.7.3

### Patch Changes

- [`6267502`](https://github.com/jycouet/kitql/commit/62675020a4148fcea7a80e65d98ce063a7fcc63a)
  Thanks [@jycouet](https://github.com/jycouet)! - follow deps bumps

- Updated dependencies []:
  - @kitql/helpers@0.8.13

## 0.7.2

### Patch Changes

- [#1068](https://github.com/jycouet/kitql/pull/1068)
  [`02c8d43`](https://github.com/jycouet/kitql/commit/02c8d43753ee670262fecc63304a5a281c7e3f1d)
  Thanks [@jycouet](https://github.com/jycouet)! - switch new default to =>
  `pnpmCatalogs.enable: false`

- [#1068](https://github.com/jycouet/kitql/pull/1068)
  [`02c8d43`](https://github.com/jycouet/kitql/commit/02c8d43753ee670262fecc63304a5a281c7e3f1d)
  Thanks [@jycouet](https://github.com/jycouet)! - update svelte config

- Updated dependencies []:
  - @kitql/helpers@0.8.13

## 0.7.1

### Patch Changes

- [#1055](https://github.com/jycouet/kitql/pull/1055)
  [`5b1f273`](https://github.com/jycouet/kitql/commit/5b1f273f4484d5946e749f0922ae70055683c2df)
  Thanks [@jycouet](https://github.com/jycouet)! - bump internal eslint versions

- Updated dependencies []:
  - @kitql/helpers@0.8.13

## 0.7.0

### Minor Changes

- [#969](https://github.com/jycouet/kitql/pull/969)
  [`7893d79`](https://github.com/jycouet/kitql/commit/7893d7981017869cd6ee559904946889acbfee86)
  Thanks [@jycouet](https://github.com/jycouet)! - [BREAKING] switch .prettierrc.mjs to
  .prettierrc.js

### Patch Changes

- [`2b8b163`](https://github.com/jycouet/kitql/commit/2b8b163d28e5aeb99e36a1592601af51ff484bdd)
  Thanks [@jycouet](https://github.com/jycouet)! - bump packages

- [`ca9c377`](https://github.com/jycouet/kitql/commit/ca9c377f305f96e1217dad395ac30a7e53f27a9c)
  Thanks [@jycouet](https://github.com/jycouet)! - bump (eslint & prettier)

- [#950](https://github.com/jycouet/kitql/pull/950)
  [`4411443`](https://github.com/jycouet/kitql/commit/44114438a83bbc3d6dec8f45d7b0b443727c1d05)
  Thanks [@github-actions](https://github.com/apps/github-actions)! - bump eslint deps

- [#1025](https://github.com/jycouet/kitql/pull/1025)
  [`ed4bab3`](https://github.com/jycouet/kitql/commit/ed4bab3a2e632f6a76e61f515d048307543243f5)
  Thanks [@jycouet](https://github.com/jycouet)! - linting bumps

- Updated dependencies
  [[`26e0322`](https://github.com/jycouet/kitql/commit/26e0322b9dfb53002fbc9e2cfe22c38a4409cffd)]:
  - @kitql/helpers@0.8.13

## 0.7.0-next.5

### Patch Changes

- [#1025](https://github.com/jycouet/kitql/pull/1025)
  [`ed4bab3`](https://github.com/jycouet/kitql/commit/ed4bab3a2e632f6a76e61f515d048307543243f5)
  Thanks [@jycouet](https://github.com/jycouet)! - linting bumps

- Updated dependencies []:
  - @kitql/helpers@0.8.13-next.0

## 0.7.0-next.4

### Patch Changes

- [`ca9c377`](https://github.com/jycouet/kitql/commit/ca9c377f305f96e1217dad395ac30a7e53f27a9c)
  Thanks [@jycouet](https://github.com/jycouet)! - bump (eslint & prettier)

- Updated dependencies []:
  - @kitql/helpers@0.8.13-next.0

## 0.7.0-next.3

### Patch Changes

- [`2b8b163`](https://github.com/jycouet/kitql/commit/2b8b163d28e5aeb99e36a1592601af51ff484bdd)
  Thanks [@jycouet](https://github.com/jycouet)! - bump packages

- Updated dependencies []:
  - @kitql/helpers@0.8.13-next.0

## 0.7.0-next.2

### Minor Changes

- [#969](https://github.com/jycouet/kitql/pull/969)
  [`7893d79`](https://github.com/jycouet/kitql/commit/7893d7981017869cd6ee559904946889acbfee86)
  Thanks [@jycouet](https://github.com/jycouet)! - [BREAKING] switch .prettierrc.mjs to
  .prettierrc.js

### Patch Changes

- Updated dependencies []:
  - @kitql/helpers@0.8.13-next.0

## 0.6.1-next.1

### Patch Changes

- Updated dependencies
  [[`26e0322`](https://github.com/jycouet/kitql/commit/26e0322b9dfb53002fbc9e2cfe22c38a4409cffd)]:
  - @kitql/helpers@0.8.13-next.0

## 0.6.1-next.0

### Patch Changes

- [#950](https://github.com/jycouet/kitql/pull/950)
  [`4411443`](https://github.com/jycouet/kitql/commit/44114438a83bbc3d6dec8f45d7b0b443727c1d05)
  Thanks [@github-actions](https://github.com/apps/github-actions)! - bump eslint deps

- Updated dependencies []:
  - @kitql/helpers@0.8.12

## 0.6.0

### Minor Changes

- [#933](https://github.com/jycouet/kitql/pull/933)
  [`7454ebe`](https://github.com/jycouet/kitql/commit/7454ebe227238f602468bbbd2166add47fb3da52)
  Thanks [@jycouet](https://github.com/jycouet)! - BREAKING - new eslint-plugin-pnpm config (check
  https://www.npmjs.com/package/eslint-plugin-pnpm if you want custom things)

### Patch Changes

- [`f43abdf`](https://github.com/jycouet/kitql/commit/f43abdf6667c226b1a5b568d95c702c261a2addf)
  Thanks [@jycouet](https://github.com/jycouet)! - update kitql pref with import order aliases

- Updated dependencies []:
  - @kitql/helpers@0.8.12

## 0.6.0-next.0

### Minor Changes

- [#933](https://github.com/jycouet/kitql/pull/933)
  [`7454ebe`](https://github.com/jycouet/kitql/commit/7454ebe227238f602468bbbd2166add47fb3da52)
  Thanks [@jycouet](https://github.com/jycouet)! - BREAKING - new eslint-plugin-pnpm config (check
  https://www.npmjs.com/package/eslint-plugin-pnpm if you want custom things)

### Patch Changes

- Updated dependencies []:
  - @kitql/helpers@0.8.12

## 0.5.8

### Patch Changes

- [#913](https://github.com/jycouet/kitql/pull/913)
  [`df812ed`](https://github.com/jycouet/kitql/commit/df812ed944b66a02ea88992cf6cbd0a3b56c83e4)
  Thanks [@jycouet](https://github.com/jycouet)! - pnpmCatalogs gets now a full config

- Updated dependencies []:
  - @kitql/helpers@0.8.12

## 0.5.7

### Patch Changes

- [`6c1cb48`](https://github.com/jycouet/kitql/commit/6c1cb48e0a7439480169350b984d2c82144f660e)
  Thanks [@jycouet](https://github.com/jycouet)! - adding time took in fail mode as well

- Updated dependencies []:
  - @kitql/helpers@0.8.12

## 0.5.6

### Patch Changes

- [#910](https://github.com/jycouet/kitql/pull/910)
  [`a8ffa68`](https://github.com/jycouet/kitql/commit/a8ffa68469a5901642b4c40b961e71421a2c9f6c)
  Thanks [@jycouet](https://github.com/jycouet)! - export named config : { kitql }

- Updated dependencies []:
  - @kitql/helpers@0.8.12

## 0.5.5

### Patch Changes

- [#898](https://github.com/jycouet/kitql/pull/898)
  [`b9449a7`](https://github.com/jycouet/kitql/commit/b9449a7e4752e9c2cf7a7693e1c19edb44d78465)
  Thanks [@jycouet](https://github.com/jycouet)! - bump to eslint-plugin-pnpm-catalogs 0.1.0

- [#907](https://github.com/jycouet/kitql/pull/907)
  [`254ac81`](https://github.com/jycouet/kitql/commit/254ac81ba097d0a2c27bf5629ad835b0814cdd8c)
  Thanks [@jycouet](https://github.com/jycouet)! - prettier switch default from space to tab

- [#896](https://github.com/jycouet/kitql/pull/896)
  [`9fe9484`](https://github.com/jycouet/kitql/commit/9fe94845762ace702e7e0f5771ba867902ebbb5f)
  Thanks [@jycouet](https://github.com/jycouet)! - add a diff option (-d) to eslint & prettier only
  diff against main!

- Updated dependencies []:
  - @kitql/helpers@0.8.12

## 0.5.5-next.0

### Patch Changes

- [#896](https://github.com/jycouet/kitql/pull/896)
  [`9fe9484`](https://github.com/jycouet/kitql/commit/9fe94845762ace702e7e0f5771ba867902ebbb5f)
  Thanks [@jycouet](https://github.com/jycouet)! - add a diff option (-d) to eslint & prettier only
  diff against main!

- Updated dependencies []:
  - @kitql/helpers@0.8.12

## 0.5.4

### Patch Changes

- [#893](https://github.com/jycouet/kitql/pull/893)
  [`6cc6ba6`](https://github.com/jycouet/kitql/commit/6cc6ba6d8769643562811d003f0ab6ca667d185f)
  Thanks [@jycouet](https://github.com/jycouet)! - add eslint-plugin-pnpm-catalogs by default

- [#893](https://github.com/jycouet/kitql/pull/893)
  [`6cc6ba6`](https://github.com/jycouet/kitql/commit/6cc6ba6d8769643562811d003f0ab6ca667d185f)
  Thanks [@jycouet](https://github.com/jycouet)! - add --eslint-only and --prettier-only options +
  time it took in console

- Updated dependencies []:
  - @kitql/helpers@0.8.12

## 0.5.3

### Patch Changes

- [`bc9f819`](https://github.com/jycouet/kitql/commit/bc9f819766727c059e8436e10f6d7b142c55346b)
  Thanks [@jycouet](https://github.com/jycouet)! - update package.json and publish it on npm (MIT)

- Updated dependencies
  [[`bc9f819`](https://github.com/jycouet/kitql/commit/bc9f819766727c059e8436e10f6d7b142c55346b)]:
  - @kitql/helpers@0.8.12

## 0.5.2

### Patch Changes

- [#875](https://github.com/jycouet/kitql/pull/875)
  [`56932da`](https://github.com/jycouet/kitql/commit/56932da7c135ca06bf954392071880fba0d2273c)
  Thanks [@jycouet](https://github.com/jycouet)! - fix: prettier exit code is now handled correctly

- Updated dependencies []:
  - @kitql/helpers@0.8.11

## 0.5.1

### Patch Changes

- Updated dependencies
  [[`4e157a5`](https://github.com/jycouet/kitql/commit/4e157a5b4fc057054b5c014d022839f99a59a311),
  [`13cc0c6`](https://github.com/jycouet/kitql/commit/13cc0c609ade1aa6e094bb98c666e8ee6ae894bb)]:
  - @kitql/helpers@0.8.11

## 0.5.0

### Minor Changes

- [#802](https://github.com/jycouet/kitql/pull/802)
  [`4e72b36`](https://github.com/jycouet/kitql/commit/4e72b365ff034db24ec3e78da38fca1b784c696b)
  Thanks [@jycouet](https://github.com/jycouet)! - switch .prettierrc.cjs to .prettierrc.mjs (and
  use type module)

### Patch Changes

- Updated dependencies []:
  - @kitql/helpers@0.8.10

## 0.5.0-next.0

### Minor Changes

- [#802](https://github.com/jycouet/kitql/pull/802)
  [`4e72b36`](https://github.com/jycouet/kitql/commit/4e72b365ff034db24ec3e78da38fca1b784c696b)
  Thanks [@jycouet](https://github.com/jycouet)! - switch .prettierrc.cjs to .prettierrc.mjs (and
  use type module)

### Patch Changes

- Updated dependencies []:
  - @kitql/helpers@0.8.10

## 0.4.0

### Minor Changes

- [#733](https://github.com/jycouet/kitql/pull/733)
  [`8aee9fa`](https://github.com/jycouet/kitql/commit/8aee9fae8d8440a39c85afa3852e4767479c267b)
  Thanks [@jycouet](https://github.com/jycouet)! - Bump to eslint 9 and prettier 3

### Patch Changes

- Updated dependencies []:
  - @kitql/helpers@0.8.10

## 0.4.0-next.6

### Patch Changes

- [`6f047c7`](https://github.com/jycouet/kitql/commit/6f047c78afcf389651697e754d42dfff18c22976)
  Thanks [@jycouet](https://github.com/jycouet)! - fix
  https://github.com/sweepline/eslint-plugin-unused-imports/issues/100

- Updated dependencies []:
  - @kitql/helpers@0.8.10

## 0.4.0-next.5

### Patch Changes

- [`cb77e9f`](https://github.com/jycouet/kitql/commit/cb77e9f63c0871daf7ff616fe184ef4c38af024f)
  Thanks [@jycouet](https://github.com/jycouet)! - if no prettierignore eslint is still working

- Updated dependencies []:
  - @kitql/helpers@0.8.10

## 0.4.0-next.4

### Patch Changes

- [`d6eef51`](https://github.com/jycouet/kitql/commit/d6eef511acf4e1b5dd088fd6960c7e5385cd657f)
  Thanks [@jycouet](https://github.com/jycouet)! - add some spin

- Updated dependencies []:
  - @kitql/helpers@0.8.10

## 0.4.0-next.3

### Patch Changes

- [`d728bba`](https://github.com/jycouet/kitql/commit/d728bba8c9e649f0e22ffc5ee99a1b582bf57225)
  Thanks [@jycouet](https://github.com/jycouet)! - deploy all files in eslint

- Updated dependencies []:
  - @kitql/helpers@0.8.10

## 0.4.0-next.2

### Patch Changes

- [#736](https://github.com/jycouet/kitql/pull/736)
  [`ae8115d`](https://github.com/jycouet/kitql/commit/ae8115da293cd0475472c120410735cdff0f2948)
  Thanks [@jycouet](https://github.com/jycouet)! - improve default config thx to inspector

- Updated dependencies []:
  - @kitql/helpers@0.8.10

## 0.4.0-next.1

### Patch Changes

- [`390db25`](https://github.com/jycouet/kitql/commit/390db257aa2c9081c10c971c95dc7878654f5721)
  Thanks [@jycouet](https://github.com/jycouet)! - add unused-imports back

- Updated dependencies []:
  - @kitql/helpers@0.8.10

## 0.4.0-next.0

### Minor Changes

- [#733](https://github.com/jycouet/kitql/pull/733)
  [`8aee9fa`](https://github.com/jycouet/kitql/commit/8aee9fae8d8440a39c85afa3852e4767479c267b)
  Thanks [@jycouet](https://github.com/jycouet)! - Bump to eslint 9 and prettier 3

### Patch Changes

- Updated dependencies []:
  - @kitql/helpers@0.8.10

## 0.3.7

### Patch Changes

- [#721](https://github.com/jycouet/kitql/pull/721)
  [`dabca51`](https://github.com/jycouet/kitql/commit/dabca5188a1a8ab08c1d0dee7ad671f94b9d83ad)
  Thanks [@jycouet](https://github.com/jycouet)! - bump eslint svelte

- Updated dependencies
  [[`53804e4`](https://github.com/jycouet/kitql/commit/53804e44e6ae3ba8e0de54a2de87cae4f4e32437)]:
  - @kitql/helpers@0.8.10

## 0.3.6

### Patch Changes

- [`19739f4`](https://github.com/jycouet/kitql/commit/19739f43e7a3f5d2dc9d16acdde506edbcad8fe4)
  Thanks [@jycouet](https://github.com/jycouet)! - revert version bump

## 0.3.5

### Patch Changes

- [#707](https://github.com/jycouet/kitql/pull/707)
  [`2667600`](https://github.com/jycouet/kitql/commit/2667600bea6d3e84b31352ee57ae35cec7701ddc)
  Thanks [@jycouet](https://github.com/jycouet)! - rmv default graphql rules & plugin

## 0.3.4

### Patch Changes

- [`ad9ce9e`](https://github.com/jycouet/kitql/commit/ad9ce9e69badfc08cb554c667829e9574fb6c230)
  Thanks [@jycouet](https://github.com/jycouet)! - rename remult-kit to firstly

## 0.3.3

### Patch Changes

- [#677](https://github.com/jycouet/kitql/pull/677)
  [`82b16f8`](https://github.com/jycouet/kitql/commit/82b16f8a1430f2bd2ca131b714304d7c9dea73d1)
  Thanks [@jycouet](https://github.com/jycouet)! - add prefix (default to "none")

## 0.3.2

### Patch Changes

- [#629](https://github.com/jycouet/kitql/pull/629)
  [`f474d6f`](https://github.com/jycouet/kitql/commit/f474d6f7b4a1aefefb5eed9dce98bec226ea0310)
  Thanks [@jycouet](https://github.com/jycouet)! - bump internals

- Updated dependencies
  [[`f474d6f`](https://github.com/jycouet/kitql/commit/f474d6f7b4a1aefefb5eed9dce98bec226ea0310)]:
  - @kitql/helpers@0.8.9

## 0.3.1

### Patch Changes

- [#615](https://github.com/jycouet/kitql/pull/615)
  [`4f1b749`](https://github.com/jycouet/kitql/commit/4f1b74934cde97056767ee74836c2e4517f5c259)
  Thanks [@jycouet](https://github.com/jycouet)! - bump dep

## 0.3.0

### Minor Changes

- [#610](https://github.com/jycouet/kitql/pull/610)
  [`d96f6da`](https://github.com/jycouet/kitql/commit/d96f6daa54dd5e16f18ee82932609dc8cbbc5fe2)
  Thanks [@jycouet](https://github.com/jycouet)! - let's have a working state

## 0.2.0

### Minor Changes

- [#503](https://github.com/jycouet/kitql/pull/503)
  [`ad174be`](https://github.com/jycouet/kitql/commit/ad174beb299f8615bba09ac8dab307cbcc13b194)
  Thanks [@renovate](https://github.com/apps/renovate)! - bump to latest and update config with new
  defaults

## 0.1.1

### Patch Changes

- [#599](https://github.com/jycouet/kitql/pull/599)
  [`5a2f362`](https://github.com/jycouet/kitql/commit/5a2f3623798a101e86ff4b65f4f639c6206b2ab2)
  Thanks [@jycouet](https://github.com/jycouet)! - add option to format by file/dir/glob with arg
  `-g`

## 0.1.0

### Minor Changes

- [#568](https://github.com/jycouet/kitql/pull/568)
  [`2aaacce`](https://github.com/jycouet/kitql/commit/2aaacce3fc4ce0792ac8850b84d99c133d3a5997)
  Thanks [@jycouet](https://github.com/jycouet)! - bump to an actual working state

### Patch Changes

- [#574](https://github.com/jycouet/kitql/pull/574)
  [`d6b5a08`](https://github.com/jycouet/kitql/commit/d6b5a08f5a15fa9db54818ce69221817b1a7d2bf)
  Thanks [@jycouet](https://github.com/jycouet)! - tweak rules to have better default

- Updated dependencies
  [[`d6b5a08`](https://github.com/jycouet/kitql/commit/d6b5a08f5a15fa9db54818ce69221817b1a7d2bf),
  [`2aaacce`](https://github.com/jycouet/kitql/commit/2aaacce3fc4ce0792ac8850b84d99c133d3a5997)]:
  - @kitql/helpers@0.8.8

## 0.1.0-next.1

### Patch Changes

- [#574](https://github.com/jycouet/kitql/pull/574)
  [`d6b5a08`](https://github.com/jycouet/kitql/commit/d6b5a08f5a15fa9db54818ce69221817b1a7d2bf)
  Thanks [@jycouet](https://github.com/jycouet)! - tweak rules to have better default

- Updated dependencies
  [[`d6b5a08`](https://github.com/jycouet/kitql/commit/d6b5a08f5a15fa9db54818ce69221817b1a7d2bf)]:
  - @kitql/helpers@0.8.8-next.1

## 0.1.0-next.0

### Minor Changes

- [#568](https://github.com/jycouet/kitql/pull/568)
  [`2aaacce`](https://github.com/jycouet/kitql/commit/2aaacce3fc4ce0792ac8850b84d99c133d3a5997)
  Thanks [@jycouet](https://github.com/jycouet)! - bump to an actual working state

### Patch Changes

- Updated dependencies
  [[`2aaacce`](https://github.com/jycouet/kitql/commit/2aaacce3fc4ce0792ac8850b84d99c133d3a5997)]:
  - @kitql/helpers@0.8.8-next.0

## 0.0.3

### Patch Changes

- [#554](https://github.com/jycouet/kitql/pull/554)
  [`86e6594`](https://github.com/jycouet/kitql/commit/86e65946ca7dfdba60cb31689b9fdd8f080a7181)
  Thanks [@jycouet](https://github.com/jycouet)! - First deploy to the world

## 0.0.2

### Patch Changes

- [#442](https://github.com/jycouet/kitql/pull/442)
  [`9f047fd`](https://github.com/jycouet/kitql/commit/9f047fdb99073cd1d1b2f02727330759b1dc25df)
  Thanks [@jycouet](https://github.com/jycouet)! - add types in package.json for cjs
