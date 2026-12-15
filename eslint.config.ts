import { sxzz } from './src/index'

export default sxzz({
  // `prettier` is installed for type generation only
  oxfmt: true,
  vue: true,
  pnpm: true,
  baseline: {
    ignoreFeatures: ['top-level-await'],
  },
}).append(
  {
    files: ['package.json'],
    rules: {
      // aliased to `typescript@7`, alongside `typescript@6`
      'e18e/ban-dependencies': [
        'error',
        { allowed: ['@typescript/native-preview'] },
      ],
    },
  },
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
