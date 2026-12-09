# @kitql/internals

## 0.11.8

### Patch Changes

- [#1407](https://github.com/jycouet/kitql/pull/1407) [`11e776d`](https://github.com/jycouet/kitql/commit/11e776d450b63f3ed104ca5e3f04e7d9e0ae7c37) Thanks [@jycouet](https://github.com/jycouet)! - Bump esrap to ^2.4.2

## 0.11.7

### Patch Changes

- [#1347](https://github.com/jycouet/kitql/pull/1347) [`4e646d7`](https://github.com/jycouet/kitql/commit/4e646d73163d9f80a410d4e9269a28960b9e7bc4) Thanks [@renovate](https://github.com/apps/renovate)! - fix: `getFilesUnder` returns the same order and `/` separators on every OS
- Updated dependencies [[`0eb1bb5`](https://github.com/jycouet/kitql/commit/0eb1bb55a3e323843d7e7ad01b54220f3b562181)]:
  - @kitql/helpers@0.9.0

## 0.11.6

### Patch Changes

- [#1357](https://github.com/jycouet/kitql/pull/1357) [`906366e`](https://github.com/jycouet/kitql/commit/906366e5c54a9e8678da72003382a10706bcc9c2) Thanks [@jycouet](https://github.com/jycouet)! - Use `^` ranges for dependencies (and bump them) so apps can dedupe

## 0.11.5

### Patch Changes

- [#1316](https://github.com/jycouet/kitql/pull/1316) [`c5e4eae`](https://github.com/jycouet/kitql/commit/c5e4eae2c5e4602f1bc42adfb2fe43e26cbe998a) Thanks [@jycouet](https://github.com/jycouet)! - `@kitql/*` dependencies are published as a `^` range instead of an exact version, so an app using several kitql packages (directly or through firstly) installs a single copy of each.

- [#1316](https://github.com/jycouet/kitql/pull/1316) [`c5e4eae`](https://github.com/jycouet/kitql/commit/c5e4eae2c5e4602f1bc42adfb2fe43e26cbe998a) Thanks [@jycouet](https://github.com/jycouet)! - `esrap`, `oxc-parser`, `oxc-walker` (internals) and `picomatch` (watch-and-run) are `^` ranges instead of exact pins, so they dedupe with the app's own copies (e.g. svelte's `esrap`). `esrap` moves to `^2.4.0` for its TypeScript printer fixes (decorators, `override`, abstract methods).

## 0.11.4

### Patch Changes

- [#1311](https://github.com/jycouet/kitql/pull/1311) [`ba5e5d0`](https://github.com/jycouet/kitql/commit/ba5e5d05b01f1128b873166fbdd4f2377bc524d2) Thanks [@jycouet](https://github.com/jycouet)! - `svelte` is now a peer dependency (was a dependency), avoiding a duplicate svelte copy in consumer apps.

## 0.11.3

### Patch Changes

- Updated dependencies [[`a07200f`](https://github.com/jycouet/kitql/commit/a07200fddc1341819be999d6b2670cecd1d882bc)]:
  - @kitql/helpers@0.8.15

## 0.11.2

### Patch Changes

- [#1268](https://github.com/jycouet/kitql/pull/1268) [`cbf01ac`](https://github.com/jycouet/kitql/commit/cbf01ac59ee816c60837c4e2c90c2cdf37d0448b) Thanks [@jycouet](https://github.com/jycouet)! - break the `@kitql/helpers` <-> `@kitql/eslint-config` workspace dependency cycle, and make sure `esrap` ships as a pinned version (no `pkg.pr.new` url)

- Updated dependencies [[`cbf01ac`](https://github.com/jycouet/kitql/commit/cbf01ac59ee816c60837c4e2c90c2cdf37d0448b)]:
  - @kitql/helpers@0.8.14

## 0.11.1

### Patch Changes

- [`45dd6ef`](https://github.com/jycouet/kitql/commit/45dd6efb5f84b4be43f4ed1ea8ab9878552021f9) Thanks [@jycouet](https://github.com/jycouet)! - bump deps (esrap, oxc-parser)

- Updated dependencies []:
  - @kitql/helpers@0.8.13

## 0.11.0

### Minor Changes

- [#1136](https://github.com/jycouet/kitql/pull/1136) [`6beba92`](https://github.com/jycouet/kitql/commit/6beba921bc4a46feb9985f219cd73fb6c3848d6a) Thanks [@jycouet](https://github.com/jycouet)! - rmv `babel` & `recast` in favor of `oxc`

### Patch Changes

- [#1181](https://github.com/jycouet/kitql/pull/1181) [`e89ca16`](https://github.com/jycouet/kitql/commit/e89ca1621950d61cfc54b75a12b6174ef975aa34) Thanks [@jycouet](https://github.com/jycouet)! - chore(remove): `eslint-plugin-unused-imports`, managed by https://github.com/typescript-eslint/typescript-eslint/releases/tag/v8.53.0

- Updated dependencies []:
  - @kitql/helpers@0.8.13

## 0.11.0-next.1

### Patch Changes

- [#1181](https://github.com/jycouet/kitql/pull/1181) [`e89ca16`](https://github.com/jycouet/kitql/commit/e89ca1621950d61cfc54b75a12b6174ef975aa34) Thanks [@jycouet](https://github.com/jycouet)! - chore(remove): `eslint-plugin-unused-imports`, managed by https://github.com/typescript-eslint/typescript-eslint/releases/tag/v8.53.0

- Updated dependencies []:
  - @kitql/helpers@0.8.13

## 0.11.0-next.0

### Minor Changes

- [#1136](https://github.com/jycouet/kitql/pull/1136) [`6beba92`](https://github.com/jycouet/kitql/commit/6beba921bc4a46feb9985f219cd73fb6c3848d6a) Thanks [@jycouet](https://github.com/jycouet)! - rmv `babel` & `recast` in favor of `oxc`

### Patch Changes

- Updated dependencies []:
  - @kitql/helpers@0.8.13

## 0.10.5

### Patch Changes

- Updated dependencies
  [[`26e0322`](https://github.com/jycouet/kitql/commit/26e0322b9dfb53002fbc9e2cfe22c38a4409cffd)]:
  - @kitql/helpers@0.8.13

## 0.10.5-next.0

### Patch Changes

- Updated dependencies
  [[`26e0322`](https://github.com/jycouet/kitql/commit/26e0322b9dfb53002fbc9e2cfe22c38a4409cffd)]:
  - @kitql/helpers@0.8.13-next.0

## 0.10.4

### Patch Changes

- [#936](https://github.com/jycouet/kitql/pull/936)
  [`6645614`](https://github.com/jycouet/kitql/commit/6645614e38ce3e144b0f98359a219c39341577d3)
  Thanks [@jycouet](https://github.com/jycouet)! - improve perf ast pasting & deprecate parseTs in
  favor of parse

- Updated dependencies []:
  - @kitql/helpers@0.8.12

## 0.10.4-next.0

### Patch Changes

- [#936](https://github.com/jycouet/kitql/pull/936)
  [`6645614`](https://github.com/jycouet/kitql/commit/6645614e38ce3e144b0f98359a219c39341577d3)
  Thanks [@jycouet](https://github.com/jycouet)! - improve perf ast pasting & deprecate parseTs in
  favor of parse

## 0.10.3

### Patch Changes

- [`bc9f819`](https://github.com/jycouet/kitql/commit/bc9f819766727c059e8436e10f6d7b142c55346b)
  Thanks [@jycouet](https://github.com/jycouet)! - update package.json and publish it on npm (MIT)

- Updated dependencies
  [[`bc9f819`](https://github.com/jycouet/kitql/commit/bc9f819766727c059e8436e10f6d7b142c55346b)]:
  - @kitql/helpers@0.8.12

## 0.10.2

### Patch Changes

- [#849](https://github.com/jycouet/kitql/pull/849)
  [`bb2dd0c`](https://github.com/jycouet/kitql/commit/bb2dd0c0bb95b9be44d5832457a56041372da70a)
  Thanks [@jycouet](https://github.com/jycouet)! - fix getFilesUnder that could fail "hard" on
  windows

## 0.10.2-next.0

### Patch Changes

- [#849](https://github.com/jycouet/kitql/pull/849)
  [`bb2dd0c`](https://github.com/jycouet/kitql/commit/bb2dd0c0bb95b9be44d5832457a56041372da70a)
  Thanks [@jycouet](https://github.com/jycouet)! - fix getFilesUnder that could fail "hard" on
  windows

## 0.10.1

### Patch Changes

- Updated dependencies
  [[`4e157a5`](https://github.com/jycouet/kitql/commit/4e157a5b4fc057054b5c014d022839f99a59a311),
  [`13cc0c6`](https://github.com/jycouet/kitql/commit/13cc0c609ade1aa6e094bb98c666e8ee6ae894bb)]:
  - @kitql/helpers@0.8.11

## 0.10.0-next.1

### Minor Changes

- [#761](https://github.com/jycouet/kitql/pull/761)
  [`74295f9`](https://github.com/jycouet/kitql/commit/74295f93ec37d4bf4770d33ed8d8300fe8ac06bc)
  Thanks [@github-actions](https://github.com/apps/github-actions)! - Bump internals to Svelte 5

## 0.9.11-next.0

### Patch Changes

- [#760](https://github.com/jycouet/kitql/pull/760)
  [`3d93a2a`](https://github.com/jycouet/kitql/commit/3d93a2ab41b7f65be382ccab126b36cc2346de90)
  Thanks [@jycouet](https://github.com/jycouet)! - internal using svelte 5

- [#760](https://github.com/jycouet/kitql/pull/760)
  [`3d93a2a`](https://github.com/jycouet/kitql/commit/3d93a2ab41b7f65be382ccab126b36cc2346de90)
  Thanks [@jycouet](https://github.com/jycouet)! - expose visit from recast

## 0.9.10

### Patch Changes

- [#731](https://github.com/jycouet/kitql/pull/731)
  [`1bd5ea8`](https://github.com/jycouet/kitql/commit/1bd5ea8c5dc08f995b16d015d23dd577a14a7cf6)
  Thanks [@jycouet](https://github.com/jycouet)! - bump internal usage of svelte

- [#736](https://github.com/jycouet/kitql/pull/736)
  [`ae8115d`](https://github.com/jycouet/kitql/commit/ae8115da293cd0475472c120410735cdff0f2948)
  Thanks [@jycouet](https://github.com/jycouet)! - add findFileOrUp

- Updated dependencies []:
  - @kitql/helpers@0.8.10

## 0.9.10-next.1

### Patch Changes

- [#736](https://github.com/jycouet/kitql/pull/736)
  [`ae8115d`](https://github.com/jycouet/kitql/commit/ae8115da293cd0475472c120410735cdff0f2948)
  Thanks [@jycouet](https://github.com/jycouet)! - add findFileOrUp

- Updated dependencies []:
  - @kitql/helpers@0.8.10

## 0.9.10-next.0

### Patch Changes

- [#731](https://github.com/jycouet/kitql/pull/731)
  [`1bd5ea8`](https://github.com/jycouet/kitql/commit/1bd5ea8c5dc08f995b16d015d23dd577a14a7cf6)
  Thanks [@jycouet](https://github.com/jycouet)! - bump internal usage of svelte

- Updated dependencies []:
  - @kitql/helpers@0.8.10

## 0.9.9

### Patch Changes

- Updated dependencies
  [[`53804e4`](https://github.com/jycouet/kitql/commit/53804e44e6ae3ba8e0de54a2de87cae4f4e32437)]:
  - @kitql/helpers@0.8.10

## 0.9.8

### Patch Changes

- [`18d7ad2`](https://github.com/jycouet/kitql/commit/18d7ad26b9a51e396a63edc8e452e5de49c66b1f)
  Thanks [@jycouet](https://github.com/jycouet)! - remove deps to node

## 0.9.7

### Patch Changes

- [`e164a1a`](https://github.com/jycouet/kitql/commit/e164a1a029b75ac827ebc89cc05e473e2d4f2965)
  Thanks [@jycouet](https://github.com/jycouet)! - now also exporting `getRelativePackagePath`... !

## 0.9.6

### Patch Changes

- [#710](https://github.com/jycouet/kitql/pull/710)
  [`aefdc49`](https://github.com/jycouet/kitql/commit/aefdc49fb2dced506e0e9b1d88c59f1ef8762e1e)
  Thanks [@jycouet](https://github.com/jycouet)! - add new function `getRelativePackagePath`

## 0.9.5

### Patch Changes

- [#629](https://github.com/jycouet/kitql/pull/629)
  [`f474d6f`](https://github.com/jycouet/kitql/commit/f474d6f7b4a1aefefb5eed9dce98bec226ea0310)
  Thanks [@jycouet](https://github.com/jycouet)! - bump internals

- Updated dependencies
  [[`f474d6f`](https://github.com/jycouet/kitql/commit/f474d6f7b4a1aefefb5eed9dce98bec226ea0310)]:
  - @kitql/helpers@0.8.9

## 0.9.4

### Patch Changes

- Updated dependencies
  [[`d6b5a08`](https://github.com/jycouet/kitql/commit/d6b5a08f5a15fa9db54818ce69221817b1a7d2bf),
  [`2aaacce`](https://github.com/jycouet/kitql/commit/2aaacce3fc4ce0792ac8850b84d99c133d3a5997)]:
  - @kitql/helpers@0.8.8

## 0.9.4-next.1

### Patch Changes

- Updated dependencies
  [[`d6b5a08`](https://github.com/jycouet/kitql/commit/d6b5a08f5a15fa9db54818ce69221817b1a7d2bf)]:
  - @kitql/helpers@0.8.8-next.1

## 0.9.4-next.0

### Patch Changes

- Updated dependencies
  [[`2aaacce`](https://github.com/jycouet/kitql/commit/2aaacce3fc4ce0792ac8850b84d99c133d3a5997)]:
  - @kitql/helpers@0.8.8-next.0

## 0.9.3

### Patch Changes

- Updated dependencies
  [[`34dfde6`](https://github.com/jycouet/kitql/commit/34dfde6ac2c590cc77d600f9ea963e48dc92d199)]:
  - @kitql/helpers@0.8.7

## 0.9.2

### Patch Changes

- [#554](https://github.com/jycouet/kitql/pull/554)
  [`86e6594`](https://github.com/jycouet/kitql/commit/86e65946ca7dfdba60cb31689b9fdd8f080a7181)
  Thanks [@jycouet](https://github.com/jycouet)! - fix dep, include svelte as parser

- Updated dependencies []:
  - @kitql/helpers@0.8.6

## 0.9.1

### Patch Changes

- [#551](https://github.com/jycouet/kitql/pull/551)
  [`365743e`](https://github.com/jycouet/kitql/commit/365743ec5f8b2fbbc5648e172c7352d672f1eaaa)
  Thanks [@jycouet](https://github.com/jycouet)! - fix internal imports

## 0.9.0

### Minor Changes

- [#549](https://github.com/jycouet/kitql/pull/549)
  [`54b4912`](https://github.com/jycouet/kitql/commit/54b491295df780ed30f5a039e4c78c95660fc87b)
  Thanks [@jycouet](https://github.com/jycouet)! - adding a global kitql fs

### Patch Changes

- [`47d9f4d`](https://github.com/jycouet/kitql/commit/47d9f4d80d8f57556ace922b73d3a771d2e09e1c)
  Thanks [@jycouet](https://github.com/jycouet)! - tweak readme to explain that "KitQL is nothing"

- Updated dependencies
  [[`47d9f4d`](https://github.com/jycouet/kitql/commit/47d9f4d80d8f57556ace922b73d3a771d2e09e1c)]:
  - @kitql/helpers@0.8.6

## 0.8.5

### Patch Changes

- Updated dependencies
  [[`dcc5b46`](https://github.com/jycouet/kitql/commit/dcc5b46c6142636258d56036193d29183d66bce9)]:
  - @kitql/helpers@0.8.5
