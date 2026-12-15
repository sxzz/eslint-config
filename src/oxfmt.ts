import type { OxfmtConfig } from 'oxfmt'

/** `@sxzz`'s Oxfmt config, aligned with `@sxzz/prettier-config`. */
export const oxfmtConfig: OxfmtConfig & { ignorePatterns: string[] } = {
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
