import type { OxfmtConfig } from 'oxfmt'

/** `@sxzz`'s Oxfmt config, aligned with `@sxzz/prettier-config`. */
const config: OxfmtConfig & { ignorePatterns: string[] } = {
  // Build outputs are left to `.gitignore`, which Oxfmt respects
  ignorePatterns: [
    '**/.changeset/**',
    '**/__snapshots__',
    '**/CHANGELOG*.md',
    '**/*.min.*',
    '**/LICENSE*',
  ],
  printWidth: 80,
  semi: false,
  singleQuote: true,
  // Sorting is handled by `@sxzz/eslint-config`
  sortImports: false,
  sortPackageJson: false,
  sortTailwindcss: false,
  trailingComma: 'all',
}

/**
 * `@sxzz`'s Oxfmt config with overrides.
 * `ignorePatterns` are appended to the defaults instead of replacing them.
 */
export function sxzz(options: OxfmtConfig = {}): OxfmtConfig {
  return {
    ...config,
    ...options,
    ignorePatterns: [
      ...config.ignorePatterns,
      ...(options.ignorePatterns ?? []),
    ],
  }
}

/** @deprecated Use the default export, or `sxzz()` to override options. */
export const oxfmtConfig: OxfmtConfig & { ignorePatterns: string[] } = config

// Lets `oxfmt.config.ts` re-export it directly
// eslint-disable-next-line import/no-default-export
export default config
