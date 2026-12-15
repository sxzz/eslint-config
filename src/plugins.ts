/* eslint-disable perfectionist/sort-imports */

import pluginAntfu from 'eslint-plugin-antfu'
import pluginSxzz from 'eslint-plugin-sxzz'
import pluginMarkdown from '@eslint/markdown'
import tseslint from 'typescript-eslint'
import pluginUnicorn from 'eslint-plugin-unicorn'
import pluginVue from 'eslint-plugin-vuekit'
import pluginNode from 'eslint-plugin-n'
import pluginPerfectionist from 'eslint-plugin-perfectionist'
import pluginOxfmt from 'eslint-plugin-oxfmt'
import pluginUnusedImports from 'eslint-plugin-unused-imports'
import pluginJsdoc from 'eslint-plugin-jsdoc'
import pluginIgnore from 'eslint-config-flat-gitignore'
import pluginDeMorgan from 'eslint-plugin-de-morgan'
import pluginPnpm from 'eslint-plugin-pnpm'
import pluginE18e from '@e18e/eslint-plugin'

import pluginImport from 'eslint-plugin-importer'
import pluginJsonc from 'eslint-plugin-jsonc'
import pluginYml from 'eslint-plugin-yml'

import configJs from '@eslint/js'
// @ts-ignore
import configComments from '@eslint-community/eslint-plugin-eslint-comments/configs'
import configCommand from 'eslint-plugin-command/config'
import configPrettier from 'eslint-config-prettier'
import { rules as configPrettierOverrideRules } from 'eslint-config-prettier/prettier'

import parserVue from 'vue-eslint-parser'

export {
  configCommand,
  configComments,
  configJs,
  configPrettier,
  configPrettierOverrideRules,
  parserVue,
  pluginAntfu,
  pluginDeMorgan,
  pluginE18e,
  pluginIgnore,
  pluginImport,
  pluginJsdoc,
  pluginJsonc,
  pluginMarkdown,
  pluginNode,
  pluginOxfmt,
  pluginPerfectionist,
  pluginPnpm,
  pluginSxzz,
  pluginUnicorn,
  pluginUnusedImports,
  pluginVue,
  pluginYml,
  tseslint,
}
