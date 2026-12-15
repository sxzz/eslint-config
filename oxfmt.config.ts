import { defineConfig } from 'oxfmt'
import { oxfmtConfig } from './src/oxfmt.ts'

export default defineConfig({
  ...oxfmtConfig,
  ignorePatterns: [...oxfmtConfig.ignorePatterns, 'src/typegen.ts'],
})
