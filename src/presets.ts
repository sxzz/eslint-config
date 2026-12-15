import {
  FlatConfigComposer,
  type Arrayable,
  type Awaitable,
} from 'eslint-flat-config-utils'
import {
  astro,
  baseline,
  command,
  comments,
  deMorgan,
  e18e,
  ignores,
  imports,
  javascript,
  jsdoc,
  jsonc,
  markdown,
  node,
  oxfmt,
  pnpm,
  prettier,
  regexp,
  sortImports,
  sortPackageJson,
  sortPnpmWorkspace,
  sortTsconfig,
  specialCases,
  typescript,
  unicorn,
  unocss,
  vue,
  yml,
  type BaselineOptions,
} from './configs/index.ts'
import {
  hasAstro,
  hasPnpmWorkspace,
  hasPrettier,
  hasUnocss,
  hasVue,
} from './env.ts'
import type { ConfigNames } from './typegen.ts'
import type { Config } from './types.ts'
import type { Linter } from 'eslint'
import type { OxfmtRuleOptions } from 'eslint-plugin-oxfmt'

/** Ignore common files and include javascript support */
export const presetJavaScript = (): Config[] => [
  ...ignores(),
  ...javascript(),
  ...comments(),
  ...imports(),
  ...unicorn(),
  ...node(),
  ...jsdoc(),
  ...regexp(),
  ...deMorgan(),
  ...e18e(),
]
/** Includes basic json(c) file support and sorting json keys */
export const presetJsonc = (): Config[] => [
  ...jsonc(),
  ...sortPackageJson(),
  ...sortTsconfig(),
  ...sortPnpmWorkspace(),
]
/** Includes markdown, yaml + `presetJsonc` support */
export const presetLangsExtensions = (): Config[] => [
  ...markdown(),
  ...yml(),
  ...presetJsonc(),
]
/** Includes `presetJavaScript` and typescript support */
export const presetBasic = (): Config[] => [
  ...presetJavaScript(),
  ...typescript(),
  ...sortImports(),
]
/**
 * Includes
 * - `presetBasic` (JS+TS) support
 * - `presetLangsExtensions` (markdown, yaml, jsonc) support
 * - Astro support (`eslint-plugin-astro` is required)
 * - Vue support
 * - UnoCSS support (`uno.config.ts` is required)
 * - Oxfmt support (`oxfmt` is required)
 */
export const presetAll = async (): Promise<Config[]> => [
  ...presetBasic(),
  ...presetLangsExtensions(),
  ...(await astro()),
  ...vue(),
  ...(await unocss()),
  ...oxfmt(),
  ...command(),
  ...(await pnpm()),
  ...baseline(),
  ...specialCases(),
]

/// keep-sorted
export interface Options {
  /** Astro support. Auto-enable if detected. */
  astro?: boolean
  /** @default true */
  baseline?: boolean | BaselineOptions
  /** @default true */
  command?: boolean
  /** markdown support. @default true */
  markdown?: boolean
  /**
   * Oxfmt support. Requires `oxfmt`.
   * Formats with the Oxfmt config file, pass an object to set `oxfmt/oxfmt` rule options.
   * @default true, or false if Prettier is enabled
   */
  oxfmt?: boolean | OxfmtRuleOptions
  /** pnpm support. Auto-enable if `pnpm-workspace.yaml` is found. */
  pnpm?: boolean
  /**
   * Prettier support, replaces Oxfmt.
   * Requires `prettier` and `eslint-plugin-prettier`.
   * Auto-enable if Prettier is installed or configured, unless `oxfmt` is set.
   */
  prettier?: boolean
  /** UnoCSS support. Auto-enable if detected. */
  unocss?: boolean
  /** Vue support. Auto-enable if detected. */
  vue?: boolean
}

/** `@sxzz`'s preset. */
export function sxzz(
  options: Options = {},
  ...userConfigs: Awaitable<
    Arrayable<Config> | FlatConfigComposer<any, any> | Linter.Config[]
  >[]
): FlatConfigComposer<Config, ConfigNames> {
  const {
    astro: enableAstro = hasAstro(),
    baseline: enableBaseline = true,
    command: enableCommand = true,
    markdown: enableMarkdown = true,
    oxfmt: oxfmtOption,
    pnpm: enablePnpm = hasPnpmWorkspace(),
    prettier: enablePrettier = !oxfmtOption && hasPrettier(),
    unocss: enableUnocss = hasUnocss(),
    vue: enableVue = hasVue(),
  } = options
  const enableOxfmt = oxfmtOption ?? !enablePrettier

  const configs: Awaitable<Config[]>[] = [presetBasic(), yml(), presetJsonc()]
  if (enableAstro) {
    configs.push(astro())
  }
  if (enableBaseline) {
    configs.push(
      baseline(typeof enableBaseline === 'object' ? enableBaseline : {}),
    )
  }
  if (enableVue) {
    configs.push(vue())
  }
  if (enableMarkdown) {
    configs.push(markdown())
  }
  if (enableUnocss) {
    configs.push(unocss())
  }
  if (enablePrettier) {
    configs.push(prettier())
  }
  if (enableOxfmt) {
    configs.push(oxfmt(typeof enableOxfmt === 'object' ? enableOxfmt : {}))
  }
  if (enableCommand) {
    configs.push(command())
  }
  if (enablePnpm) {
    configs.push(pnpm())
  }
  configs.push(specialCases())

  const composer = new FlatConfigComposer<Config, ConfigNames>(
    ...configs,
    ...(userConfigs as any),
  )
  return composer
}
