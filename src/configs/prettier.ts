import { getPrettierConflictRules, importWithError } from '../utils.ts'
import type { Config } from '../types.ts'

export const prettier = async (): Promise<Config[]> => {
  // CJS module, exposed as `default` when imported from ESM
  const pluginPrettier = await importWithError<{
    default: typeof import('eslint-plugin-prettier')
  }>('eslint-plugin-prettier')
  return [
    {
      name: 'sxzz/prettier',
      plugins: {
        prettier: pluginPrettier.default,
      },
      rules: {
        ...getPrettierConflictRules(),
        'prettier/prettier': 'warn',
      },
    },
  ]
}
