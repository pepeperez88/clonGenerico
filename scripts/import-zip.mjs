#!/usr/bin/env node
import fs from 'fs-extra'
import path from 'path'
import extract from 'extract-zip'

const logPath = path.join(process.cwd(), 'import.log')
const log = async (...args) => {
  const line = args.map(a => (typeof a === 'string' ? a : JSON.stringify(a))).join(' ')
  await fs.appendFile(logPath, line + '\n')
}

async function resolveZip(input) {
  const candidate = path.resolve(input)
  if (await fs.pathExists(candidate)) return candidate
  // Try with .zip extension appended
  if (!candidate.toLowerCase().endsWith('.zip') && await fs.pathExists(candidate + '.zip')) return candidate + '.zip'
  // Try Downloads folder
  const home = process.env.USERPROFILE || process.env.HOME || ''
  const downloads = home ? path.join(home, 'Downloads') : ''
  if (downloads && await fs.pathExists(downloads)) {
    const baseName = path.basename(input).replace(/\/+$/, '')
    const files = await fs.readdir(downloads)
    const match = files.find(f => f.toLowerCase().startsWith(baseName.toLowerCase()) && f.toLowerCase().endsWith('.zip'))
    if (match) return path.join(downloads, match)
  }
  return candidate
}

async function main() {
  await fs.remove(logPath).catch(() => {})
  const zipArg = process.argv.slice(2).join(' ')
  if (!zipArg) {
    await log('ERROR Uso: npm run import:zip -- "C:/ruta/archivo.zip"')
    process.exit(1)
  }
  const zipPath = await resolveZip(zipArg)
  if (!(await fs.pathExists(zipPath))) {
    await log('ERROR No existe el ZIP:', zipPath)
    process.exit(1)
  }
  const cwd = process.cwd()
  const staging = path.join(cwd, '.staging_zip')
  const backup = path.join(cwd, `.backup_${Date.now()}`)
  await fs.emptyDir(staging)
  await log('Extrayendo ZIP a staging:', staging)
  await extract(zipPath, { dir: staging })

  // Detect root inside zip (single top-level dir)
  const items = (await fs.readdir(staging)).filter(n => n !== '__MACOSX')
  let root = staging
  if (items.length === 1) {
    const single = path.join(staging, items[0])
    const stat = await fs.lstat(single)
    if (stat.isDirectory()) root = single
  }
  await log('Root detectado:', root)

  await log('Creando backup:', backup)
  await fs.copy(cwd, backup, {
    filter: (src) => {
      const rel = path.relative(cwd, src)
      if (!rel) return true
      const skip = ['node_modules', 'dist', '.staging_zip', '.git', 'import.log'].some(d => rel.split(path.sep)[0] === d)
      return !skip
    },
  })

  // Remove existing except node_modules, dist
  const keep = new Set(['node_modules', 'dist'])
  for (const name of await fs.readdir(cwd)) {
    if (keep.has(name)) continue
    if (name === '.git') continue
    if (name === '.staging_zip') continue
    if (name === 'import.log') continue
    await fs.remove(path.join(cwd, name))
  }

  await log('Copiando contenido del ZIP al workspace...')
  await fs.copy(root, cwd, {
    filter: (src) => !src.includes('__MACOSX'),
  })

  await fs.remove(staging)
  await log('Importación completada. Backup en:', backup)
}

main().catch(async (err) => {
  await log('FATAL', err?.stack || String(err))
  process.exit(1)
})
