import { sxzz } from './src/index'

export default sxzz({
  // `prettier` is installed for type generation only
  oxfmt: true,
  vue: true,
  pnpm: true,
}).append(
  {
    files: ['src/**/*.ts'],
    rules: {
      'perfectionist/sort-objects': 'error',
    },
  },
  {
    files: ['**/*.md/*'],
    rules: {
      'perfectionist/sort-imports': 'off',
      'perfectionist/sort-named-imports': 'off',
    },
  },
  {
    ignores: ['src/typegen.ts'],
  },
)
