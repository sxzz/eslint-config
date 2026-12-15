import { GLOB_SRC } from '../globs.ts'
import { pluginUnicorn } from '../plugins.ts'
import type { Config } from '../types.ts'

const filenameCaseIgnore = [
  /^[A-Z]+\..*$/,
  /^[a-z]{2}-[A-Z]{2}$/, // zh-CN, en-US, etc.
  /import_map\.json/,
]

export const unicorn = (): Config[] => [
  {
    ...pluginUnicorn.configs.unopinionated,
    files: [GLOB_SRC],
    name: 'sxzz/unicorn/unopinionated',
  },
  {
    files: [GLOB_SRC],
    name: 'sxzz/unicorn',
    rules: {
      'unicorn/consistent-arrow-return-style': 'off',
      // Renames identifiers that may be public API, e.g. `subType`
      'unicorn/consistent-compound-words': 'off',
      'unicorn/consistent-function-scoping': [
        'error',
        { checkArrowFunctions: false },
      ],
      'unicorn/filename-case': [
        'error',
        {
          cases: { kebabCase: true, pascalCase: true },
          ignore: filenameCaseIgnore,
        },
      ],
      'unicorn/import-style': 'off',
      'unicorn/no-abusive-eslint-disable': 'off',
      'unicorn/no-array-concat-in-loop': 'error',
      'unicorn/no-array-for-each': 'off',
      // conflicts with e18e/prefer-array-fill
      'unicorn/no-array-from-fill': 'off',
      'unicorn/no-barrel-files': 'off',
      'unicorn/no-confusing-array-splice': 'error',
      'unicorn/no-confusing-array-with': 'error',
      'unicorn/no-duplicate-if-branches': 'error',
      'unicorn/no-duplicate-set-values': 'error',
      'unicorn/no-empty-file': 'off',
      'unicorn/no-for-each': 'off',
      'unicorn/no-for-loop': 'error',
      'unicorn/no-incorrect-query-selector': 'error',
      'unicorn/no-late-current-target-access': 'error',
      'unicorn/no-late-event-control': 'error',
      'unicorn/no-loop-iterable-mutation': 'error',
      'unicorn/no-mismatched-map-key': 'error',
      'unicorn/no-nonstandard-builtin-properties': 'off',
      'unicorn/no-object-methods-with-collections': 'error',
      'unicorn/no-process-exit': 'off',
      'unicorn/no-selector-as-dom-name': 'error',
      'unicorn/no-this-assignment': 'off',
      'unicorn/no-unnecessary-array-flat-map': 'error',
      'unicorn/no-unnecessary-splice': 'error',
      'unicorn/no-unreadable-array-destructuring': 'off',
      'unicorn/no-unreadable-object-destructuring': 'off',
      'unicorn/no-unsafe-json-serialization': 'error',
      // Removing `!!` breaks type predicate inference of TS array callbacks
      'unicorn/no-useless-boolean-cast': 'off',
      'unicorn/no-useless-undefined': [
        'error',
        { checkArguments: false, checkArrowFunctionBody: false },
      ],
      'unicorn/numeric-separators-style': 'off',
      // covered by e18e/prefer-array-some
      'unicorn/prefer-array-some': 'off',
      'unicorn/prefer-await': 'off',
      // conflicts with e18e/prefer-string-fromcharcode
      'unicorn/prefer-code-point': 'off',
      // covered by e18e/prefer-date-now
      'unicorn/prefer-date-now': 'off',
      // Default parameters only apply to `undefined`, unlike `||` and `??` fallbacks
      'unicorn/prefer-default-parameters': [
        'error',
        { checkFallbackExpressions: false },
      ],
      'unicorn/prefer-early-return': 'off',
      // covered by e18e/prefer-includes
      'unicorn/prefer-includes': 'off',
      'unicorn/prefer-module': 'off',
      'unicorn/prefer-query-selector': 'error',
      'unicorn/prefer-regexp-exec': 'error',
      // covered by e18e/prefer-regex-test
      'unicorn/prefer-regexp-test': 'off',
      'unicorn/prefer-ternary': 'off',
      // top level await is not supported in all environments
      'unicorn/prefer-top-level-await': 'off',
      // covered by e18e/prefer-url-canparse
      'unicorn/prefer-url-can-parse': 'off',
      'unicorn/require-array-sort-compare': 'off',
      // Reports constant attribute names interpolated into selectors
      'unicorn/require-css-escape': 'off',
      // https://github.com/sindresorhus/eslint-plugin-unicorn/issues/2710
      'unicorn/require-module-specifiers': 'off',
      'unicorn/single-line-block-comment-style': 'off',
    },
  },
]
