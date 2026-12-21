// Lanzador multiplataforma del portal. Reemplaza al .bat y funciona igual en
// Windows, macOS y Linux. Uso: `npm start` desde la carpeta del proyecto.
import { spawn, spawnSync } from 'node:child_process'
import { existsSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const URL = 'http://localhost:5173'
const NPM = process.platform === 'win32' ? 'npm.cmd' : 'npm'
const MIN_NODE_MAJOR = 20

const log = (msg) => console.log(`[portal] ${msg}`)
const fail = (msg) => {
  console.error(`\n[portal] ERROR: ${msg}\n`)
  process.exit(1)
}

// 1. Verifica la versión de Node.js
const major = Number(process.versions.node.split('.')[0])
if (major < MIN_NODE_MAJOR) {
  fail(`Se requiere Node.js ${MIN_NODE_MAJOR} o superior. Tienes ${process.versions.node}. Descarga la versión LTS desde https://nodejs.org`)
}

// 2. Instala dependencias la primera vez
if (!existsSync(join(ROOT, 'node_modules'))) {
  log('Primera ejecución: instalando dependencias. Puede tardar un par de minutos...')
  const install = spawnSync(NPM, ['install'], { cwd: ROOT, stdio: 'inherit', shell: true })
  if (install.status !== 0) {
    fail('No se pudieron instalar las dependencias. Revisa tu conexión a internet y vuelve a ejecutar `npm start`.')
  }
}

// 3. Abre el navegador cuando el servidor responda
const waitForServer = async (timeoutMs = 60000) => {
  const start = Date.now()
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(URL)
      if (res.ok) return true
    } catch {
      // Aún no está listo; se reintenta.
    }
    await new Promise((r) => setTimeout(r, 500))
  }
  return false
}

const openBrowser = (url) => {
  const opener = {
    win32: ['cmd', ['/c', 'start', '""', url]],
    darwin: ['open', [url]],
  }[process.platform] ?? ['xdg-open', [url]]
  const child = spawn(opener[0], opener[1], { stdio: 'ignore', detached: true, shell: false })
  child.on('error', () => log(`No pude abrir el navegador. Abre ${url} manualmente.`))
  child.unref()
}

// 4. Arranca Vite
log(`Iniciando el servidor de desarrollo en ${URL}`)
log('Para detenerlo, presiona Ctrl + C.')

const vite = spawn(NPM, ['run', 'dev'], { cwd: ROOT, stdio: 'inherit', shell: true })

waitForServer().then((ready) => {
  if (ready) {
    log(`Portal listo. Abriendo ${URL} en tu navegador.`)
    openBrowser(URL)
  } else {
    log(`No se pudo confirmar el inicio. Abre ${URL} manualmente.`)
  }
})

const shutdown = () => {
  if (!vite.killed) vite.kill()
  process.exit(0)
}
process.on('SIGINT', shutdown)
process.on('SIGTERM', shutdown)
vite.on('exit', (code) => process.exit(code ?? 0))
