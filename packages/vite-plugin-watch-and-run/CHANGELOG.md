# @kitql/vite-plugin-watch-and-run

## 1.8.6

### Patch Changes

- [#1426](https://github.com/jycouet/kitql/pull/1426) [`a1ebde6`](https://github.com/jycouet/kitql/commit/a1ebde6a4776cdb06969ce064c2cf6eb9b2ee2e2) Thanks [@jycouet](https://github.com/jycouet)! - fix: `watch` globs match `\` paths on Windows

- [#1437](https://github.com/jycouet/kitql/pull/1437) [`67b0b9d`](https://github.com/jycouet/kitql/commit/67b0b9d17925d1b7bec67c9848cb3e6eaece9bc0) Thanks [@jycouet](https://github.com/jycouet)! - fix: `watch` globs match in a project under a dot folder (e.g. a worktree in `~/.worktrees`)

## 1.8.5

### Patch Changes

- Updated dependencies [[`0eb1bb5`](https://github.com/jycouet/kitql/commit/0eb1bb55a3e323843d7e7ad01b54220f3b562181)]:
  - @kitql/helpers@0.9.0

## 1.8.4

### Patch Changes

- [#1357](https://github.com/jycouet/kitql/pull/1357) [`906366e`](https://github.com/jycouet/kitql/commit/906366e5c54a9e8678da72003382a10706bcc9c2) Thanks [@jycouet](https://github.com/jycouet)! - Use `^` ranges for dependencies (and bump them) so apps can dedupe

## 1.8.3

### Patch Changes

- [#1316](https://github.com/jycouet/kitql/pull/1316) [`c5e4eae`](https://github.com/jycouet/kitql/commit/c5e4eae2c5e4602f1bc42adfb2fe43e26cbe998a) Thanks [@jycouet](https://github.com/jycouet)! - `@kitql/*` dependencies are published as a `^` range instead of an exact version, so an app using several kitql packages (directly or through firstly) installs a single copy of each.

- [#1316](https://github.com/jycouet/kitql/pull/1316) [`c5e4eae`](https://github.com/jycouet/kitql/commit/c5e4eae2c5e4602f1bc42adfb2fe43e26cbe998a) Thanks [@jycouet](https://github.com/jycouet)! - `esrap`, `oxc-parser`, `oxc-walker` (internals) and `picomatch` (watch-and-run) are `^` ranges instead of exact pins, so they dedupe with the app's own copies (e.g. svelte's `esrap`). `esrap` moves to `^2.4.0` for its TypeScript printer fixes (decorators, `override`, abstract methods).

## 1.8.2

### Patch Changes

- Updated dependencies [[`a07200f`](https://github.com/jycouet/kitql/commit/a07200fddc1341819be999d6b2670cecd1d882bc)]:
  - @kitql/helpers@0.8.15

## 1.8.1

### Patch Changes

- Updated dependencies [[`cbf01ac`](https://github.com/jycouet/kitql/commit/cbf01ac59ee816c60837c4e2c90c2cdf37d0448b)]:
  - @kitql/helpers@0.8.14

## 1.8.0

### Minor Changes

- [#1193](https://github.com/jycouet/kitql/pull/1193) [`b925b6c`](https://github.com/jycouet/kitql/commit/b925b6c50f432c11b81ea43cd020d66edaf0e863) Thanks [@jycouet](https://github.com/jycouet)! - fix glob support by extracting base paths for chokidar and replacing micromatch with picomatch

### Patch Changes

- [#1181](https://github.com/jycouet/kitql/pull/1181) [`e89ca16`](https://github.com/jycouet/kitql/commit/e89ca1621950d61cfc54b75a12b6174ef975aa34) Thanks [@jycouet](https://github.com/jycouet)! - chore(remove): `eslint-plugin-unused-imports`, managed by https://github.com/typescript-eslint/typescript-eslint/releases/tag/v8.53.0

- Updated dependencies []:
  - @kitql/helpers@0.8.13

## 1.8.0-next.1

### Minor Changes

- [#1193](https://github.com/jycouet/kitql/pull/1193) [`b925b6c`](https://github.com/jycouet/kitql/commit/b925b6c50f432c11b81ea43cd020d66edaf0e863) Thanks [@jycouet](https://github.com/jycouet)! - fix glob support by extracting base paths for chokidar and replacing micromatch with picomatch

## 1.7.6-next.0

### Patch Changes

- [#1181](https://github.com/jycouet/kitql/pull/1181) [`e89ca16`](https://github.com/jycouet/kitql/commit/e89ca1621950d61cfc54b75a12b6174ef975aa34) Thanks [@jycouet](https://github.com/jycouet)! - chore(remove): `eslint-plugin-unused-imports`, managed by https://github.com/typescript-eslint/typescript-eslint/releases/tag/v8.53.0

- Updated dependencies []:
  - @kitql/helpers@0.8.13

## 1.7.5

### Patch Changes

- Updated dependencies
  [[`26e0322`](https://github.com/jycouet/kitql/commit/26e0322b9dfb53002fbc9e2cfe22c38a4409cffd)]:
  - @kitql/helpers@0.8.13

## 1.7.5-next.0

### Patch Changes

- Updated dependencies
  [[`26e0322`](https://github.com/jycouet/kitql/commit/26e0322b9dfb53002fbc9e2cfe22c38a4409cffd)]:
  - @kitql/helpers@0.8.13-next.0

## 1.7.4

### Patch Changes

- [`bc9f819`](https://github.com/jycouet/kitql/commit/bc9f819766727c059e8436e10f6d7b142c55346b)
  Thanks [@jycouet](https://github.com/jycouet)! - update package.json and publish it on npm (MIT)

- Updated dependencies
  [[`bc9f819`](https://github.com/jycouet/kitql/commit/bc9f819766727c059e8436e10f6d7b142c55346b)]:
  - @kitql/helpers@0.8.12

## 1.7.3

### Patch Changes

- Updated dependencies
  [[`4e157a5`](https://github.com/jycouet/kitql/commit/4e157a5b4fc057054b5c014d022839f99a59a311),
  [`13cc0c6`](https://github.com/jycouet/kitql/commit/13cc0c609ade1aa6e094bb98c666e8ee6ae894bb)]:
  - @kitql/helpers@0.8.11

## 1.7.2

### Patch Changes

- [#801](https://github.com/jycouet/kitql/pull/801)
  [`50da081`](https://github.com/jycouet/kitql/commit/50da081607f041431006a3f250009c8603a98d4d)
  Thanks [@kerryj89](https://github.com/kerryj89)! - watch support path outside of current directory

- Updated dependencies []:
  - @kitql/helpers@0.8.10

## 1.7.2-next.0

### Patch Changes

- [#801](https://github.com/jycouet/kitql/pull/801)
  [`50da081`](https://github.com/jycouet/kitql/commit/50da081607f041431006a3f250009c8603a98d4d)
  Thanks [@kerryj89](https://github.com/kerryj89)! - watch support path outside of current directory

- Updated dependencies []:
  - @kitql/helpers@0.8.10

## 1.7.1

### Patch Changes

- [#721](https://github.com/jycouet/kitql/pull/721)
  [`dabca51`](https://github.com/jycouet/kitql/commit/dabca5188a1a8ab08c1d0dee7ad671f94b9d83ad)
  Thanks [@jycouet](https://github.com/jycouet)! - bump micromatch to fix 2 moderate severity
  vulnerabilities

- Updated dependencies
  [[`53804e4`](https://github.com/jycouet/kitql/commit/53804e44e6ae3ba8e0de54a2de87cae4f4e32437)]:
  - @kitql/helpers@0.8.10

## 1.7.0

### Minor Changes

- [`aeb2577`](https://github.com/jycouet/kitql/commit/aeb2577b214a5b8513db01ef2ad2f02d81313d72)
  Thanks [@jycouet](https://github.com/jycouet)! - fix: vite plugin type to use PluginOption

## 1.6.1

### Patch Changes

- [#629](https://github.com/jycouet/kitql/pull/629)
  [`f474d6f`](https://github.com/jycouet/kitql/commit/f474d6f7b4a1aefefb5eed9dce98bec226ea0310)
  Thanks [@jycouet](https://github.com/jycouet)! - bump internals

- Updated dependencies
  [[`f474d6f`](https://github.com/jycouet/kitql/commit/f474d6f7b4a1aefefb5eed9dce98bec226ea0310)]:
  - @kitql/helpers@0.8.9

## 1.6.0

### Minor Changes

- [#574](https://github.com/jycouet/kitql/pull/574)
  [`d6b5a08`](https://github.com/jycouet/kitql/commit/d6b5a08f5a15fa9db54818ce69221817b1a7d2bf)
  Thanks [@jycouet](https://github.com/jycouet)! - bump to vite 5

### Patch Changes

- Updated dependencies
  [[`d6b5a08`](https://github.com/jycouet/kitql/commit/d6b5a08f5a15fa9db54818ce69221817b1a7d2bf),
  [`2aaacce`](https://github.com/jycouet/kitql/commit/2aaacce3fc4ce0792ac8850b84d99c133d3a5997)]:
  - @kitql/helpers@0.8.8

## 1.6.0-next.1

### Minor Changes

- [#574](https://github.com/jycouet/kitql/pull/574)
  [`d6b5a08`](https://github.com/jycouet/kitql/commit/d6b5a08f5a15fa9db54818ce69221817b1a7d2bf)
  Thanks [@jycouet](https://github.com/jycouet)! - bump to vite 5

### Patch Changes

- Updated dependencies
  [[`d6b5a08`](https://github.com/jycouet/kitql/commit/d6b5a08f5a15fa9db54818ce69221817b1a7d2bf)]:
  - @kitql/helpers@0.8.8-next.1

## 1.5.2-next.0

### Patch Changes

- Updated dependencies
  [[`2aaacce`](https://github.com/jycouet/kitql/commit/2aaacce3fc4ce0792ac8850b84d99c133d3a5997)]:
  - @kitql/helpers@0.8.8-next.0

## 1.5.1

### Patch Changes

- Updated dependencies
  [[`34dfde6`](https://github.com/jycouet/kitql/commit/34dfde6ac2c590cc77d600f9ea963e48dc92d199)]:
  - @kitql/helpers@0.8.7

## 1.5.0

### Minor Changes

- [#545](https://github.com/jycouet/kitql/pull/545)
  [`635dc31`](https://github.com/jycouet/kitql/commit/635dc312e13404afc8527289a242ed7e2d5a71b8)
  Thanks [@jycouet](https://github.com/jycouet)! - switched to named export

### Patch Changes

- [`47d9f4d`](https://github.com/jycouet/kitql/commit/47d9f4d80d8f57556ace922b73d3a771d2e09e1c)
  Thanks [@jycouet](https://github.com/jycouet)! - tweak readme to explain that "KitQL is nothing"

- Updated dependencies
  [[`47d9f4d`](https://github.com/jycouet/kitql/commit/47d9f4d80d8f57556ace922b73d3a771d2e09e1c)]:
  - @kitql/helpers@0.8.6

## 1.4.5

### Patch Changes

- Updated dependencies
  [[`dcc5b46`](https://github.com/jycouet/kitql/commit/dcc5b46c6142636258d56036193d29183d66bce9)]:
  - @kitql/helpers@0.8.5

## 1.4.4

### Patch Changes

- [#472](https://github.com/jycouet/kitql/pull/472)
  [`d52c197`](https://github.com/jycouet/kitql/commit/d52c19735a4702398dab9dc5592ce0b4cf98a939)
  Thanks [@jycouet](https://github.com/jycouet)! - add absolutePath in second param of run as info

## 1.4.4-next.0

### Patch Changes

- [#472](https://github.com/jycouet/kitql/pull/472)
  [`d52c197`](https://github.com/jycouet/kitql/commit/d52c19735a4702398dab9dc5592ce0b4cf98a939)
  Thanks [@jycouet](https://github.com/jycouet)! - add absolutePath in second param of run as info

## 1.4.3

### Patch Changes

- [#442](https://github.com/jycouet/kitql/pull/442)
  [`9f047fd`](https://github.com/jycouet/kitql/commit/9f047fdb99073cd1d1b2f02727330759b1dc25df)
  Thanks [@jycouet](https://github.com/jycouet)! - add types in package.json for cjs

- Updated dependencies
  [[`9f047fd`](https://github.com/jycouet/kitql/commit/9f047fdb99073cd1d1b2f02727330759b1dc25df)]:
  - @kitql/helpers@0.8.4

## 1.4.2

### Patch Changes

- [#432](https://github.com/jycouet/kitql/pull/432)
  [`8e75e6d`](https://github.com/jycouet/kitql/commit/8e75e6d8f649e183d96577ed0280a9960ec13c0c)
  Thanks [@jycouet](https://github.com/jycouet)! - add cjs option

- Updated dependencies
  [[`94dc048`](https://github.com/jycouet/kitql/commit/94dc0487f5777535292b462bda514900e4a02578),
  [`c056a39`](https://github.com/jycouet/kitql/commit/c056a395d118b0882fe8f3981b7f49532b0101b1),
  [`8e75e6d`](https://github.com/jycouet/kitql/commit/8e75e6d8f649e183d96577ed0280a9960ec13c0c)]:
  - @kitql/helpers@0.8.3

## 1.4.2-next.2

### Patch Changes

- Updated dependencies
  [[`c056a39`](https://github.com/jycouet/kitql/commit/c056a395d118b0882fe8f3981b7f49532b0101b1)]:
  - @kitql/helpers@0.8.3-next.2

## 1.4.2-next.1

### Patch Changes

- Updated dependencies
  [[`94dc048`](https://github.com/jycouet/kitql/commit/94dc0487f5777535292b462bda514900e4a02578)]:
  - @kitql/helpers@0.8.3-next.1

## 1.4.2-next.0

### Patch Changes

- [#432](https://github.com/jycouet/kitql/pull/432)
  [`8e75e6d`](https://github.com/jycouet/kitql/commit/8e75e6d8f649e183d96577ed0280a9960ec13c0c)
  Thanks [@jycouet](https://github.com/jycouet)! - add cjs option

- Updated dependencies
  [[`8e75e6d`](https://github.com/jycouet/kitql/commit/8e75e6d8f649e183d96577ed0280a9960ec13c0c)]:
  - @kitql/helpers@0.8.3-next.0

## 1.4.1

### Patch Changes

- [#403](https://github.com/jycouet/kitql/pull/403)
  [`3d4c5bc`](https://github.com/jycouet/kitql/commit/3d4c5bcaa1950489d029a8d3859c7ede85b4edc3)
  Thanks [@jycouet](https://github.com/jycouet)! - watch can look at an array of globs now

## 1.4.0

### Minor Changes

- [#399](https://github.com/jycouet/kitql/pull/399)
  [`7b0edf3`](https://github.com/jycouet/kitql/commit/7b0edf3c378f8c1494b360197834f45cdfe60636)
  Thanks [@jycouet](https://github.com/jycouet)! - remove quiet args in favor of logs to have a more
  granular control.

### Patch Changes

- Updated dependencies
  [[`7b0edf3`](https://github.com/jycouet/kitql/commit/7b0edf3c378f8c1494b360197834f45cdfe60636)]:
  - @kitql/helpers@0.8.3

## 1.3.2

### Patch Changes

- Updated dependencies
  [[`a4ee7d6`](https://github.com/jycouet/kitql/commit/a4ee7d60868bf90fe180495156a5bcaf55dd697e)]:
  - @kitql/helpers@0.8.2

## 1.3.1

### Patch Changes

- [#395](https://github.com/jycouet/kitql/pull/395)
  [`6a9ee8f`](https://github.com/jycouet/kitql/commit/6a9ee8f272ae3c7bea955fed36765373c18c5856)
  Thanks [@jycouet](https://github.com/jycouet)! - update doc link in npm

- Updated dependencies
  [[`6a9ee8f`](https://github.com/jycouet/kitql/commit/6a9ee8f272ae3c7bea955fed36765373c18c5856)]:
  - @kitql/helpers@0.8.1

## 1.3.0

### Minor Changes

- [#382](https://github.com/jycouet/kitql/pull/382)
  [`55a08b1`](https://github.com/jycouet/kitql/commit/55a08b1d9010f425c44568ec06939e7a0db220fa)
  Thanks [@jycouet](https://github.com/jycouet)! - add viteDevServer in run() args

- Updated dependencies
  [[`2cd7b4d`](https://github.com/jycouet/kitql/commit/2cd7b4d97694035974cfdb838138339fccc1daf3),
  [`2bc230a`](https://github.com/jycouet/kitql/commit/2bc230ab57566ab480fd1d945197f4ca86f091b0),
  [`e6ae461`](https://github.com/jycouet/kitql/commit/e6ae4610268c403c0526ec73bd91961f8dd819ea)]:
  - @kitql/helpers@0.8.0

## 1.3.0-exp.3

### Patch Changes

- Updated dependencies
  [[`2cd7b4d`](https://github.com/jycouet/kitql/commit/2cd7b4d97694035974cfdb838138339fccc1daf3)]:
  - @kitql/helper@0.8.0-exp.2

## 1.3.0-exp.2

### Patch Changes

- [#384](https://github.com/jycouet/kitql/pull/384)
  [`e6ae461`](https://github.com/jycouet/kitql/commit/e6ae4610268c403c0526ec73bd91961f8dd819ea)
  Thanks [@jycouet](https://github.com/jycouet)! - export default

- Updated dependencies
  [[`e6ae461`](https://github.com/jycouet/kitql/commit/e6ae4610268c403c0526ec73bd91961f8dd819ea)]:
  - @kitql/helper@0.8.0-exp.1

## 1.3.0-exp.1

### Patch Changes

- [#382](https://github.com/jycouet/kitql/pull/382)
  [`55a08b1`](https://github.com/jycouet/kitql/commit/55a08b1d9010f425c44568ec06939e7a0db220fa)
  Thanks [@jycouet](https://github.com/jycouet)! - add viteDevServer in run() args

## 1.3.0-exp.0

### Minor Changes

- [#374](https://github.com/jycouet/kitql/pull/374)
  [`2bc230a`](https://github.com/jycouet/kitql/commit/2bc230ab57566ab480fd1d945197f4ca86f091b0)
  Thanks [@jycouet](https://github.com/jycouet)! - new way to release & internal refacto

### Patch Changes

- Updated dependencies
  [[`2bc230a`](https://github.com/jycouet/kitql/commit/2bc230ab57566ab480fd1d945197f4ca86f091b0)]:
  - @kitql/helper@0.8.0-exp.0

## 1.2.1

### Patch Changes

- Updated dependencies
  [[`e67c053`](https://github.com/jycouet/kitql/commit/e67c053b132a8b14169650de973b617bd2f517f9)]:
  - @kitql/helper@0.7.1

## 1.2.0

### Minor Changes

- [#363](https://github.com/jycouet/kitql/pull/363)
  [`53c60d0`](https://github.com/jycouet/kitql/commit/53c60d01026730c573339896093a5e5a056cafe8)
  Thanks [@jycouet](https://github.com/jycouet)! - add shell option

### Patch Changes

- Updated dependencies
  [[`53c60d0`](https://github.com/jycouet/kitql/commit/53c60d01026730c573339896093a5e5a056cafe8),
  [`53c60d0`](https://github.com/jycouet/kitql/commit/53c60d01026730c573339896093a5e5a056cafe8)]:
  - @kitql/helper@0.7.0

## 1.1.3

### Patch Changes

- [#346](https://github.com/jycouet/kitql/pull/346)
  [`8a01237`](https://github.com/jycouet/kitql/commit/8a01237e5d0ea5edb52e79b72296e887accd53d4)
  Thanks [@jycouet](https://github.com/jycouet)! - bump dep

## 1.1.2

### Patch Changes

- [`8ce86e2`](https://github.com/jycouet/kitql/commit/8ce86e2b60e5702c80e0aa8c7d263f33bf914baa)
  Thanks [@jycouet](https://github.com/jycouet)! - bump dep

## 1.1.1

### Patch Changes

- [`0fde173`](https://github.com/jycouet/kitql/commit/0fde1736404df0836b1d59eedea5982a4bf18292)
  Thanks [@jycouet](https://github.com/jycouet)! - bump graphql ecosystem version

- Updated dependencies
  [[`0fde173`](https://github.com/jycouet/kitql/commit/0fde1736404df0836b1d59eedea5982a4bf18292)]:
  - @kitql/helper@0.6.1

## 1.1.0

### Minor Changes

- [#215](https://github.com/jycouet/kitql/pull/215)
  [`6261921`](https://github.com/jycouet/kitql/commit/6261921157c3581258fa12c1a57fd450f5b26547)
  Thanks [@jycouet](https://github.com/jycouet)! - update with sveltekit next.483 & import form
  @kitql/all-in

- [#226](https://github.com/jycouet/kitql/pull/226)
  [`e326e66`](https://github.com/jycouet/kitql/commit/e326e669b006a4a4dad5223e129dac4cbf9be232)
  Thanks [@jycouet](https://github.com/jycouet)! - bump vite version

- [#263](https://github.com/jycouet/kitql/pull/263)
  [`2e8385d`](https://github.com/jycouet/kitql/commit/2e8385de17ee0644adf2a078b19dab191115e1d2)
  Thanks [@jycouet](https://github.com/jycouet)! - format message update with correct space

- Updated dependencies
  [[`9794890`](https://github.com/jycouet/kitql/commit/9794890736297fcf9d9a25c93bf71a1cbf889efa),
  [`a07b0e8`](https://github.com/jycouet/kitql/commit/a07b0e854d47540fb2169c69a08f39367609653e),
  [`6261921`](https://github.com/jycouet/kitql/commit/6261921157c3581258fa12c1a57fd450f5b26547),
  [`e575c28`](https://github.com/jycouet/kitql/commit/e575c28a6af90beef015368e5da7205da63987ac)]:
  - @kitql/helper@0.6.0

## 1.1.0-next.5

### Patch Changes

- [#263](https://github.com/jycouet/kitql/pull/263)
  [`2e8385d`](https://github.com/jycouet/kitql/commit/2e8385de17ee0644adf2a078b19dab191115e1d2)
  Thanks [@jycouet](https://github.com/jycouet)! - format message update with correct space

## 1.1.0-next.4

### Patch Changes

- Updated dependencies
  [[`e575c28`](https://github.com/jycouet/kitql/commit/e575c28a6af90beef015368e5da7205da63987ac)]:
  - @kitql/helper@0.6.0-next.3

## 1.1.0-next.3

### Patch Changes

- Updated dependencies
  [[`9794890`](https://github.com/jycouet/kitql/commit/9794890736297fcf9d9a25c93bf71a1cbf889efa)]:
  - @kitql/helper@0.6.0-next.2

## 1.1.0-next.2

### Patch Changes

- [#226](https://github.com/jycouet/kitql/pull/226)
  [`e326e66`](https://github.com/jycouet/kitql/commit/e326e669b006a4a4dad5223e129dac4cbf9be232)
  Thanks [@jycouet](https://github.com/jycouet)! - bump vite version

## 1.1.0-next.1

### Patch Changes

- Updated dependencies
  [[`a07b0e8`](https://github.com/jycouet/kitql/commit/a07b0e854d47540fb2169c69a08f39367609653e)]:
  - @kitql/helper@0.6.0-next.1

## 1.1.0-next.0

### Minor Changes

- [#215](https://github.com/jycouet/kitql/pull/215)
  [`6261921`](https://github.com/jycouet/kitql/commit/6261921157c3581258fa12c1a57fd450f5b26547)
  Thanks [@jycouet](https://github.com/jycouet)! - update with sveltekit next.483 & import form
  @kitql/all-in

### Patch Changes

- Updated dependencies
  [[`6261921`](https://github.com/jycouet/kitql/commit/6261921157c3581258fa12c1a57fd450f5b26547)]:
  - @kitql/helper@0.6.0-next.0

## 1.0.3

### Patch Changes

- Updated dependencies
  [[`62e6a61`](https://github.com/jycouet/kitql/commit/62e6a6120f4e08ff9fc1e1a473021ee98831b86f),
  [`62e6a61`](https://github.com/jycouet/kitql/commit/62e6a6120f4e08ff9fc1e1a473021ee98831b86f)]:
  - @kitql/helper@0.5.0

## 1.0.2

### Patch Changes

- Updated dependencies
  [[`1abe98d`](https://github.com/jycouet/kitql/commit/1abe98d53d07e0ea55f600526bc68a87764a546c)]:
  - @kitql/helper@0.4.0

## 1.0.1

### Patch Changes

- [#207](https://github.com/jycouet/kitql/pull/207)
  [`411e9dd`](https://github.com/jycouet/kitql/commit/411e9dd158ac6aea6c61c1ed8366827868a635c4)
  Thanks [@jycouet](https://github.com/jycouet)! - add formatError option

## 1.0.0

### Major Changes

- [#203](https://github.com/jycouet/kitql/pull/203)
  [`c92b5ed`](https://github.com/jycouet/kitql/commit/c92b5edd42d31e789209db2c2f839249b432f37f)
  Thanks [@jycouet](https://github.com/jycouet)! - rename package to be independent

## 0.4.2

### Patch Changes

- [#186](https://github.com/jycouet/kitql/pull/186)
  [`3bb1347`](https://github.com/jycouet/kitql/commit/3bb13476f1951cf9b101fa4f6ad28d80bfc4f917)
  Thanks [@jycouet](https://github.com/jycouet)! - fix: typing - watch is an optional parameter

* [#186](https://github.com/jycouet/kitql/pull/186)
  [`3bb1347`](https://github.com/jycouet/kitql/commit/3bb13476f1951cf9b101fa4f6ad28d80bfc4f917)
  Thanks [@jycouet](https://github.com/jycouet)! - fix: delete event doesn't exist, it's unlink

## 0.4.1

### Patch Changes

- [#184](https://github.com/jycouet/kitql/pull/184)
  [`64fdc09`](https://github.com/jycouet/kitql/commit/64fdc09a052a9b9ea38d081910f13267522b71a1)
  Thanks [@jycouet](https://github.com/jycouet)! - fix: typing - watch is an optional parameter

## 0.4.0

### Minor Changes

- [#171](https://github.com/jycouet/kitql/pull/171)
  [`e5b19b1`](https://github.com/jycouet/kitql/commit/e5b19b11af441b3efbc2f71cb91aad99658ef0b1)
  Thanks [@Giovannini](https://github.com/Giovannini)! - BREAKING: ADD, CHANGE, DELETE were renamed
  add, change, delete

## 0.3.7

### Patch Changes

- [`cef5c74`](https://github.com/jycouet/kitql/commit/cef5c741d70d403bbb840e61afedf958586a2307)
  Thanks [@jycouet](https://github.com/jycouet)! - bump codegen tools

- Updated dependencies
  [[`cef5c74`](https://github.com/jycouet/kitql/commit/cef5c741d70d403bbb840e61afedf958586a2307)]:
  - @kitql/helper@0.3.5

## 0.3.6

### Patch Changes

- [`f2057f7`](https://github.com/jycouet/kitql/commit/f2057f76bb6a9caa90b28af83f4e99b83617d638)
  Thanks [@jycouet](https://github.com/jycouet)! - color update

## 0.3.5

### Patch Changes

- cd96d71: add prefix log for tools watched

## 0.3.4

### Patch Changes

- Updated dependencies [b2c579d]
  - @kitql/helper@0.3.4

## 0.3.3

### Patch Changes

- Updated dependencies [cb0cf80]
  - @kitql/helper@0.3.3

## 0.3.2

### Patch Changes

- Updated dependencies [0b1f77a]
- Updated dependencies [0b1f77a]
- Updated dependencies [a60d651]
  - @kitql/helper@0.3.2

## 0.3.1

### Patch Changes

- 55b0742: bump
- Updated dependencies [55b0742]
  - @kitql/helper@0.3.1

## 0.3.0

### Minor Changes

- ed558f9: refactoring to remove comp library - KitQLInfo is in All-In directly

### Patch Changes

- Updated dependencies [ed558f9]
  - @kitql/helper@0.3.0

## 0.2.0

### Minor Changes

- f8a035e: align version number

### Patch Changes

- Updated dependencies [f8a035e]
  - @kitql/helper@0.2.0

## 0.1.7

### Patch Changes

- Updated dependencies [f50f856]
  - @kitql/helper@0.1.7

## 0.1.6

### Patch Changes

- Updated dependencies [76831f7]
- Updated dependencies [b2abf8d]
- Updated dependencies [35025cd]
  - @kitql/helper@0.1.6

## 0.1.5

### Patch Changes

- Updated dependencies [8440bfb]
  - @kitql/helper@0.1.5

## 0.1.4

### Patch Changes

- 12a4180: rmv pino dep
- Updated dependencies [12a4180]
  - @kitql/helper@0.1.4

## 0.1.3

### Patch Changes

- Updated dependencies [b9c5527]
  - @kitql/helper@0.1.3

## 0.1.2

### Patch Changes

- 73474d8: new option to watch only ADD / CHANGE / DELETE
- Updated dependencies [73474d8]
  - @kitql/helper@0.1.2

## 0.1.1

### Patch Changes

- 5672916: Very first bump. KitQL is ready to be used.

## 0.1.0

### Minor Changes

- First bump version. KitQL is ready to be used.
