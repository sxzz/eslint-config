import { configPrettier, configPrettierOverrideRules } from './plugins.ts'
import type { Linter } from 'eslint'

/**
 * Rules conflicting with Prettier-compatible formatters,
 * same as `eslint-plugin-prettier/recommended`.
 */
export function getPrettierConflictRules(): Linter.RulesRecord {
  const rules: Linter.RulesRecord = {
    ...configPrettier.rules,
    ...configPrettierOverrideRules,
  }
  // Keep `vue/html-self-closing` configured in `sxzz/vue`
  delete rules['vue/html-self-closing']
  return rules
}

export async function importWithError<T = any>(pkg: string): Promise<T> {
  try {
    return await import(pkg)
  } catch {
    throw new Error(
      `Failed to import "${pkg}". Please install it with: npm i -D ${pkg}`,
    )
  }
}
