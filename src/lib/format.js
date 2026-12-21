const dateFormatter = new Intl.DateTimeFormat('es-CO', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
})

const timeFormatter = new Intl.DateTimeFormat('es-CO', {
  hour: '2-digit',
  minute: '2-digit',
  hour12: false,
  timeZone: 'America/Bogota',
})

export const formatDate = (iso) => dateFormatter.format(new Date(iso))
const shortDateFormatter = new Intl.DateTimeFormat('es-CO', { day: 'numeric', month: 'short' })

export const formatShortDate = (iso) => shortDateFormatter.format(new Date(iso))
export const formatTime = (iso) => timeFormatter.format(new Date(iso))
