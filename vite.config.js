import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const espnScoreboardUrl = 'https://site.api.espn.com/apis/site/v2/sports/soccer/col.1/scoreboard?limit=100'

function sendJson(response, status, payload) {
  response.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' })
  response.end(JSON.stringify(payload))
}

function getScore(value) {
  const score = Number(value)
  return Number.isFinite(score) ? score : 0
}

function normalizeEspnEvent(event) {
  const competition = event.competitions?.[0]
  const competitors = competition?.competitors ?? []
  const home = competitors.find((competitor) => competitor.homeAway === 'home')
  const away = competitors.find((competitor) => competitor.homeAway === 'away')
  const date = competition?.date ?? event.date
  if (!event.id || !home?.team?.displayName || !away?.team?.displayName || !date || Number.isNaN(Date.parse(date))) {
    return null
  }

  const state = competition.status?.type?.state ?? event.status?.type?.state
  const status = state === 'in' ? 'live' : state === 'post' ? 'finished' : 'upcoming'
  const homePenalties = home.shootoutScore
  const awayPenalties = away.shootoutScore
  return {
    id: `espn-${event.id}`,
    competitionId: 'liga-betplay',
    homeName: home.team.displayName,
    awayName: away.team.displayName,
    homeLogo: home.team.logo ?? null,
    awayLogo: away.team.logo ?? null,
    date,
    status,
    homeScore: getScore(home.score),
    awayScore: getScore(away.score),
    minute: competition.status?.displayClock?.replace(/[’']$/, '') ?? null,
    penalties: homePenalties != null && awayPenalties != null
      ? { home: getScore(homePenalties), away: getScore(awayPenalties) }
      : null,
    demo: false,
  }
}

function espnApiPlugin() {
  return {
    name: 'espn-scoreboard-proxy',
    configureServer(server) {
      server.middlewares.use('/api/live-matches', async (request, response) => {
        if (request.method !== 'GET') {
          sendJson(response, 405, { error: 'Método no permitido' })
          return
        }

        try {
          const upstream = await fetch(espnScoreboardUrl, {
            headers: { Accept: 'application/json' },
            signal: AbortSignal.timeout(12_000),
          })
          if (!upstream.ok) throw new Error(`ESPN respondió con estado ${upstream.status}`)

          const payload = await upstream.json()
          if (!Array.isArray(payload.events)) throw new Error('ESPN no devolvió una lista de partidos válida')
          const normalized = payload.events.map(normalizeEspnEvent)
          if (payload.events.length > 0 && normalized.every((match) => match === null)) {
            throw new Error('ESPN devolvió partidos sin los campos necesarios')
          }

          const now = Date.now()
          const earliest = now - 48 * 60 * 60 * 1000
          const latest = now + 30 * 24 * 60 * 60 * 1000
          const matches = normalized.filter((match) => {
            if (!match) return false
            const date = Date.parse(match.date)
            return match.status === 'live' || (date >= earliest && date <= latest)
          })
          sendJson(response, 200, { matches })
        } catch (error) {
          server.config.logger.error(`[espn-api] ${error instanceof Error ? error.message : 'Error desconocido'}`)
          sendJson(response, 502, { error: 'No se pudieron consultar los partidos en ESPN' })
        }
      })
    },
  }
}

export default defineConfig({
  base: '/cursor/',
  plugins: [react(), tailwindcss(), espnApiPlugin()],
  server: {
    port: 5173,
    strictPort: true,
    host: 'localhost',
  },
  preview: {
    port: 4173,
    strictPort: true,
  },
})
