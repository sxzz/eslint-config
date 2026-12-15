import { existsSync, readdirSync, readFileSync } from 'node:fs'
import path from 'node:path'
import process from 'node:process'

const cwd = process.cwd()
function isPackageExists(name: string): boolean {
  try {
    require.resolve(name, { paths: [cwd] })
    return true
  } catch {
    return false
  }
}

export const hasTypeScript = (): boolean => isPackageExists('typescript')
export const hasVue = (): boolean =>
  isPackageExists('vue') ||
  isPackageExists('nuxt') ||
  isPackageExists('vitepress') ||
  isPackageExists('@slidev/cli')
export const hasAstro = (): boolean => isPackageExists('astro')

const RE_PRETTIER_CONFIG =
  /^(?:\.prettierrc(?:\..+)?|prettier\.config\.[cm]?[jt]s)$/

/**
 * Prettier is installed, or configured via a config file or the `prettier`
 * field of `package.json` in cwd.
 */
export function hasPrettier(): boolean {
  if (isPackageExists('prettier')) return true
  try {
    if (readdirSync(cwd).some((file) => RE_PRETTIER_CONFIG.test(file))) {
      return true
    }
    const pkg = JSON.parse(readFileSync(path.join(cwd, 'package.json'), 'utf8'))
    return pkg.prettier != null
  } catch {
    return false
  }
}
export const hasUnocss = (): boolean =>
  isPackageExists('unocss') ||
  isPackageExists('@unocss/webpack') ||
  isPackageExists('@unocss/nuxt') ||
  isPackageExists('@unocss/eslint-plugin')

const RE_CATALOGS = /^catalogs?:/m

export function findPnpmWorkspace(): string | undefined {
  let dir = cwd
  while (true) {
    const file = path.join(dir, 'pnpm-workspace.yaml')
    if (existsSync(file)) return file
    const parent = path.dirname(dir)
    if (parent === dir) return
    dir = parent
  }
}

export const hasPnpmWorkspace = (): boolean => !!findPnpmWorkspace()

export function hasPnpmCatalogs(): boolean {
  const file = findPnpmWorkspace()
  if (!file) return false
  const content = readFileSync(file, 'utf8')
  return RE_CATALOGS.test(content)
}
