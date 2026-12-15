import { pluginOxfmt } from '../plugins.ts'
import { getPrettierConflictRules } from '../utils.ts'
import type { Config } from '../types.ts'
import type { OxfmtRuleOptions } from 'eslint-plugin-oxfmt'

/**
 * Oxfmt support, formats with the Oxfmt config file.
 * `options` are passed inline to `oxfmt/oxfmt` and take precedence over it.
 */
export const oxfmt = (options: OxfmtRuleOptions = {}): Config[] => [
  {
    name: 'sxzz/oxfmt',
    plugins: {
      oxfmt: pluginOxfmt,
    },
    rules: {
      // Oxfmt is Prettier-compatible, so the same stylistic rules conflict with it
      ...getPrettierConflictRules(),
      'oxfmt/oxfmt': [
        'warn',
        {
          // Sorting is handled by ESLint rules, e.g. `sxzz/sort/imports`,
          // `sxzz/sort/package.json` and `unocss/order`
          sortImports: false,
          sortPackageJson: false,
          sortTailwindcss: false,
          ...options,
        },
      ],
    },
  },
]
