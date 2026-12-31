import { publicUrl } from '../lib/publicUrl'

function gallery(photos, videos) {
  return [
    ...photos.map(([file, title], i) => ({ file, title, type: 'Foto', number: i + 1, total: photos.length })),
    ...videos.map((file, i) => ({ file, title: 'Video ' + (i + 1), type: 'Video', number: i + 1, total: videos.length })),
  ].map((item) => ({
    ...item,
    image: publicUrl(`/jugadores/webp/${item.file}.webp`),
    thumbnail: publicUrl(`/jugadores/webp/${item.file}-mini.webp`),
    video: item.type === 'Video' ? publicUrl(`/jugadores/${item.file}.mp4`) : null,
  }))
}

// Las valoraciones sobre 100 se transcriben de la portada de cada futbolista.
export const players = [
  {
    givenNames: 'Bayron Alejandro',
    surnames: 'López Virguez',
    role: 'Lateral izquierdo',
    age: 17,
    category: 'Jugador juvenil',
    band: 'Izquierda',
    description: 'Ofrece amplitud por la izquierda, apoya la salida del equipo y alterna la proyección ofensiva con la cobertura defensiva.',
    media: gallery([
      ['foto-principal', 'Foto principal'],
      ['bayron-alejandro-lopez-virguez-foto-2', 'Con el trofeo'],
      ['bayron-alejandro-lopez-virguez-foto-3', 'En acción'],
    ], [
      'bayron-alejandro-lopez-virguez-video-1',
      'bayron-alejandro-lopez-virguez-video-2',
    ]),
    ratings: {
      Velocidad: 78, Defensa: 72, Pase: 70, Control: 68,
      'Visión de juego': 66, Centros: 70, Remate: 65, Físico: 74,
    },
    skills: [
      'Recorridos por la banda',
      'Apoyo en salida',
      'Cobertura defensiva',
      'Proyección al ataque',
      'Centros desde la izquierda',
      'Asociación en corto',
    ],
  },
  {
    givenNames: 'Kevin',
    surnames: 'Camberos',
    role: 'Extremo derecho',
    age: 17,
    category: 'Jugador juvenil',
    band: 'Derecha',
    description: 'Extremo con velocidad para desequilibrar por la banda derecha, generar opciones de ataque y asociarse con el equipo.',
    media: gallery([
      ['kevin-camberos-foto-principal', 'Foto principal'],
      ['kevin-camberos-foto-2', 'En acción'],
    ], [
      'kevin-camberos-video-1',
      'kevin-camberos-video-2',
    ]),
    ratings: {
      Velocidad: 82, Defensa: 70, Pase: 76, Regate: 78,
      Remate: 72, Físico: 75, 'Visión de juego': 74,
    },
    skills: [
      'Desborde por banda',
      'Velocidad',
      'Centros',
      'Presión ofensiva',
      'Asociación en corto',
      'Desequilibrio individual',
    ],
  },
].map((player) => ({
  ...player,
  name: `${player.givenNames} ${player.surnames}`,
  shortName: `${player.givenNames.split(' ')[0]} ${player.surnames.split(' ')[0]}`,
}))
