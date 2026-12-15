# @sxzz/eslint-config

[![npm version][npm-version-src]][npm-version-href]
[![npm downloads][npm-downloads-src]][npm-downloads-href]
[![Unit Test][unit-test-src]][unit-test-href]

A opinionated ESLint config preset for JavaScript, TypeScript, Vue, Astro,
and Oxfmt.

## Features

- Format with [Oxfmt](https://oxc.rs/docs/guide/usage/formatter), or Prettier if it's detected.
- Designed to work with TypeScript, Vue, Astro out-of-box.
- Support JSON(5), YAML, Markdown...
- Sort imports, `package.json`, `tsconfig.json`...
- [ESLint Flat config](https://eslint.org/docs/latest/use/configure/configuration-files-new), compose easily!
- Ignores common files like `dist`, `node_modules`, `coverage`, and files in `.gitignore`.
- Reasonable defaults, best practices, only one-line of config
- Reasonable strict, but with better code quality.

## Install

```bash
npm i -D @sxzz/eslint-config oxfmt
```

`oxfmt` is a required peer dependency.

Require Node.js `^22.23.0 || ^24.15.0 || >=26.0.0`, and ESLint >= 10.4.0.

### Optional Dependencies

| Feature  | Optional Dependency                  |
| -------- | ------------------------------------ |
| Astro    | `eslint-plugin-astro`                |
| UnoCSS   | `@unocss/eslint-plugin`              |
| Prettier | `prettier`, `eslint-plugin-prettier` |

## Usage

```js
import { sxzz } from '@sxzz/eslint-config'
export default sxzz(
  // Features: it'll detect installed dependency and enable necessary features automatically
  {
    oxfmt: true, // or `oxfmt/oxfmt` rule options
    prettier: false, // auto detection, format with Prettier instead of Oxfmt
    markdown: true,
    vue: true, // auto detection
    astro: false, // auto detection
    unocss: false, // auto detection
  },
  [/* your custom config */],
).removeRules('foo/bar') // see more in https://github.com/antfu/eslint-flat-config-utils
```

### Presets

```js
// eslint.config.js
import {
  presetJavaScript, // Ignore common files and include javascript support
  presetJsonc, // Includes basic json(c) file support and sorting json keys
  presetLangsExtensions, // Includes markdown, yaml + `presetJsonc` support
  presetBasic, // Includes `presetJavaScript` and typescript support

  // Includes
  // - `presetBasic` (JS+TS) support
  // - `presetLangsExtensions` (markdown, yaml, jsonc) support
  // - Astro support (`eslint-plugin-astro` is required)
  // - Vue support
  // - UnoCSS support (`uno.config.ts` is required)
  // - Oxfmt support (`oxfmt` is required)
  presetAll,
} from '@sxzz/eslint-config'

export default presetAll
```

See [preset.ts](./src/presets.ts) for more details.

### Format Options

Oxfmt is used by default. If Prettier is detected (installed, a Prettier config
file, or the `prettier` field in `package.json`), Prettier is used instead,
which requires `prettier` and `eslint-plugin-prettier`. Set `oxfmt: true` or
`prettier: true` to choose explicitly.

Oxfmt reads its own config file, the same one as the `oxfmt` CLI.
`@sxzz/eslint-config/oxfmt` provides a shared config, with Oxfmt's sorting
disabled since it's handled by ESLint rules:

```ts
// oxfmt.config.ts
export { default } from '@sxzz/eslint-config/oxfmt'
```

To override options, use `sxzz()`. `ignorePatterns` are appended to the
defaults:

```ts
// oxfmt.config.ts
import { sxzz } from '@sxzz/eslint-config/oxfmt'

export default sxzz({
  // your overrides
  ignorePatterns: ['src/generated.ts'],
})
```

`sortImports`, `sortPackageJson` and `sortTailwindcss` are also disabled in
ESLint regardless of the config file.

## Comparing to [`@antfu/eslint-config`](https://github.com/antfu/eslint-config)

Most of the rules are the same, but there are some differences:

- Use [Oxfmt](https://oxc.rs/docs/guide/usage/formatter) (or [Prettier](https://prettier.io/)) instead of [ESLint Stylistic](https://github.com/eslint-stylistic/eslint-stylistic).
- React and Svelte are not supported.
- Maybe stricter and simpler.

## Sponsors

<p align="center">
  <a href="https://cdn.jsdelivr.net/gh/sxzz/sponsors/sponsors.svg">
    <img src='https://cdn.jsdelivr.net/gh/sxzz/sponsors/sponsors.svg'/>
  </a>
</p>

## License

[MIT](./LICENSE) License © 2021-PRESENT [Kevin Deng](https://github.com/sxzz)

<!-- Badges -->

[npm-version-src]: https://img.shields.io/npm/v/@sxzz/eslint-config.svg
[npm-version-href]: https://npmjs.com/package/@sxzz/eslint-config
[npm-downloads-src]: https://img.shields.io/npm/dm/@sxzz/eslint-config
[npm-downloads-href]: https://www.npmcharts.com/compare/@sxzz/eslint-config?interval=30
[unit-test-src]: https://github.com/sxzz/eslint-config/actions/workflows/unit-test.yml/badge.svg
[unit-test-href]: https://github.com/sxzz/eslint-config/actions/workflows/unit-test.yml
