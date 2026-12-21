# Portal del Fútbol Colombiano

MVP de un portal sobre el fútbol profesional colombiano y la DIMAYOR: competiciones, equipos, clasificaciones, partidos y noticias.

Diseño aprobado: **variante B, Tribuna nocturna con vidrio esmerilado**, basada en la propuesta 3 (Deportivo Tecnológico).

---

## Inicio rápido (Windows, macOS o Linux)

1. Instala **Node.js LTS** desde <https://nodejs.org> (versión 20 o superior).
2. Abre una terminal en la carpeta del proyecto:
   - **Windows:** abre la carpeta en el Explorador, haz clic en la barra de direcciones, escribe `cmd` y pulsa Enter.
   - **macOS o Linux:** abre Terminal dentro de la carpeta del proyecto.
3. Ejecuta:

   ```bash
   npm start
   ```

La primera vez instala las dependencias (tarda un par de minutos). Después abre el portal automáticamente en <http://localhost:5173>. Para detener el servidor, presiona `Ctrl + C` en la terminal.

Este método no usa archivos `.bat` ni scripts de PowerShell, así que no se ve afectado por el bloqueo de Windows a archivos descargados.

---

## Comandos

| Comando | Qué hace |
| --- | --- |
| `npm start` | Recomendado. Verifica Node.js, instala dependencias si faltan, arranca el servidor y abre el navegador. |
| `npm install` | Instala dependencias manualmente. Solo es necesario la primera vez si no usas `npm start`. |
| `npm run dev` | Servidor de desarrollo con recarga automática, sin abrir el navegador. |
| `npm run build` | Genera la versión de producción en `dist/`. |
| `npm run preview` | Sirve la versión de producción en `http://localhost:4173`. |

Requisitos: Node.js 20 o superior y npm.

> **Sobre `iniciar-portal.bat`:** la versión anterior con archivo `.bat` sigue incluida, pero ya no es el método recomendado. Puedes eliminarla si no la necesitas.

---

## Carpeta del proyecto

Si el proyecto está en OneDrive, conviene moverlo a una ruta fuera de OneDrive (por ejemplo `C:\Proyectos\cfp`). OneDrive puede bloquear o sincronizar archivos mientras `npm install` los escribe, lo que provoca errores de permisos (`EPERM`).

---

## Tecnologías

- **React 19** para la interfaz.
- **Vite 6** como servidor de desarrollo y compilador.
- **Tailwind CSS v4** para estilos, con los tokens definidos en `src/index.css`.
- **React Router 7** para la navegación.
- **Lucide React** para iconos (SVG, sin emojis).
- **Motion** para animaciones de entrada. Respeta `prefers-reduced-motion`.
- Tipografía **Barlow Condensed** y **Barlow** (Google Fonts).

---

## Funcionalidades

| Sección | Ruta | Descripción |
| --- | --- | --- |
| Inicio | `/` | Hero, introducción a DIMAYOR, competiciones, partidos, clasificación, equipos destacados, accesos rápidos y noticias. |
| DIMAYOR | `/dimayor` | Función, cronología y estructura organizacional. |
| Competiciones | `/competiciones` | Listado de los cinco torneos. |
| Detalle de competición | `/competiciones/:slug` | Descripción, formato, clasificación, calendario y equipos participantes. |
| Equipos | `/equipos` | Directorio con búsqueda por nombre y filtros por ciudad y categoría. Los filtros quedan en la URL. |
| Ficha de equipo | `/equipos/:id` | Escudo, datos del club, participaciones, posición, últimos resultados y próximos partidos. |
| Noticias | `/noticias` | Listado con filtro por categoría. |
| Artículo | `/noticias/:slug` | Contenido completo de la noticia. |
| 404 | `*` | Página no encontrada con enlace de regreso. |

Otras funciones:

- **Búsqueda global** en el encabezado, sobre equipos y competiciones.
- **Menú responsive** con botón hamburguesa en pantallas pequeñas.
- **Botón "Volver al inicio"** en todas las páginas internas.
- **Estados de carga, vacío y de error** en todas las vistas.
- **Límite de errores** que evita una pantalla en blanco si ocurre un fallo de renderizado.
- Enlace de **salto al contenido** para teclado y lectores de pantalla.

---

## Estructura del proyecto

```
iniciar-portal.bat        (Opcional, legado) Inicio con doble clic en Windows
scripts/
  iniciar.mjs             Lanzador multiplataforma usado por npm start
index.html                Punto de entrada HTML
vite.config.js            Configuración de Vite (puertos 5173 y 4173)
public/favicon.svg        Icono del sitio
src/
  main.jsx                Arranque de React y del router
  App.jsx                 Definición de rutas
  index.css               Tokens de diseño y clases de vidrio
  data/                   Datos locales en JSON
    teams.json            Clubes
    competitions.json     Competiciones
    matches.json          Partidos
    standings.json        Clasificación por competición
    news.json             Noticias
    dimayor.json          Contenido institucional de DIMAYOR
  lib/
    data.js               Única capa que consume la interfaz
    format.js             Formato de fechas en español (Colombia)
  hooks/
    useAsyncData.js       Manejo de carga, éxito y error
  components/
    layout/               Encabezado, búsqueda global, pie y layout
    ui/                   Componentes reutilizables
  pages/                  Una página por ruta
```

### Datos

Los datos de equipos, noticias y estadísticas son **locales** (archivos JSON en `src/data/`). La interfaz no lee los JSON directamente: pasa por las funciones de `src/lib/data.js`.

### API de partidos

La portada usa el marcador público de ESPN para Colombian Primera A (`col.1`), a través de un proxy local en Vite. No requiere cuenta ni clave; el feed se consulta cada dos minutos y muestra partidos en vivo, resultados recientes y próximos encuentros cuando ESPN los publica. La sección anterior de resultados se oculta cuando el feed se carga correctamente.

El endpoint de ESPN no está documentado como una API pública con garantía de disponibilidad; puede cambiar, limitar solicitudes o no tener fixtures próximos durante pausas entre torneos. Si falla, el portal conserva los partidos de demostración y muestra un aviso. El proxy incluido es para desarrollo local: al publicar el sitio, configura un endpoint equivalente en el backend del alojamiento; `npm run preview` por sí solo no proporciona el proxy.

Cada club tiene un campo `pendingVerification`. Mientras sea `true`, la ficha muestra la etiqueta "Pendiente de verificación".

### Componentes reutilizables

- `GlassCard`: tarjeta de vidrio esmerilado, con variante interactiva.
- `Crest`: escudo con monograma y colores del club.
- `MatchCard`: tarjeta de partido con estado (en vivo, finalizado o próximo).
- `StandingsTable`: tabla de clasificación ordenada por puntos y diferencia de goles.
- `TeamCard` y `NewsCard`: tarjetas de equipo y de noticia.
- `TribuneBackground`: fondo de tribuna nocturna, fijo detrás del contenido.
- `Reveal`: animación de entrada al hacer scroll.
- `LoadingState`, `EmptyState`, `ErrorState`: estados de la interfaz.

---

## Diseño

Paleta:

| Uso | Color |
| --- | --- |
| Fondo | `#060912` |
| Acento (amarillo) | `#facc15` |
| Éxito y en vivo (verde) | `#86efac` |
| Texto principal | `#f8fafc` |
| Texto secundario | `#cbd5e1` |
| Destellos del fondo | azul `#2563eb`, rojo `#dc2626` |

Tarjetas de vidrio: fondo translúcido, desenfoque de 16 px y borde blanco al 18 %.

Breakpoints (Tailwind): 640 px, 768 px, 1024 px y 1280 px.

---

## Estado del MVP

Incluido:

- Todas las rutas, navegación, búsqueda y filtros.
- Diseño responsive, verificado en 768, 1024 y 1440 px sin desbordamiento horizontal.
- Sin errores de consola en las rutas revisadas.

Pendiente o fuera del alcance del MVP:

- **Datos reales.** Los clubes, partidos, clasificación y noticias son de ejemplo. Los datos históricos (fundación, estadios, títulos, formatos y cronología de DIMAYOR) deben confirmarse con fuentes oficiales antes de publicar.
- **Escudos oficiales.** Hoy son monogramas. Hay que usar escudos con permiso de uso.
- **Fotografías.** La portada usa imágenes compartidas para el proyecto; verifica sus derechos y autorización antes de publicar.
- **Accesibilidad.** Hay semántica, foco visible y soporte para reducir movimiento, pero no se ha hecho una auditoría formal ni se han medido todos los contrastes.
- **Animaciones de páginas internas.** Solo la portada tiene animaciones de entrada.
- **Producción.** El proxy de ESPN funciona en el servidor de desarrollo de Vite. La versión publicada requiere un endpoint en el backend del alojamiento; los demás datos siguen siendo locales.

---

## Solución de problemas

- **"Se requiere Node.js 20 o superior"**: instala la versión LTS desde nodejs.org y vuelve a ejecutar `npm start`.
- **"No se pudieron instalar las dependencias"**: revisa tu conexión a internet. Si el proyecto está en OneDrive, muévelo fuera de OneDrive y vuelve a intentar.
- **`npm start` no abre el navegador**: abre manualmente <http://localhost:5173>.
- **El puerto 5173 está ocupado**: cierra la otra aplicación que lo use, o cambia el puerto en `vite.config.js`.
- **Las tipografías se ven como sistema**: revisa la conexión a internet, porque las fuentes vienen de Google Fonts.
- **Cambios que no se ven**: recarga la página con `Ctrl + F5`.
