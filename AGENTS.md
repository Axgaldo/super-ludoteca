# AGENTS.md — Guía de trabajo para agentes de IA (y humanos)

**Super Ludoteca** es una PWA móvil en español: la herramienta *companion* para organizar tu colección de juegos de mesa y refrescar las reglas en la mesa en 3 minutos.

- **Build desplegada:** https://axgaldo.github.io/super-ludoteca/ — versión actual: [v1.5.1](https://axgaldo.github.io/super-ludoteca/)
- **Repositorio:** https://github.com/axgaldo/super-ludoteca

## Autoría (regla obligatoria)

- El autor y mantenedor es **[@axgaldo](https://github.com/axgaldo)**.
- NUNCA uses su nombre real en código, documentación o commits: siempre [@axgaldo](https://github.com/axgaldo) con enlace a su perfil de GitHub.
- Flujo de trabajo git: **el agente hace los commits; [@axgaldo](https://github.com/axgaldo) hace el `push` desde GitHub Desktop.** Nunca hagas push.

## Stack (decisión fijada, no cambiar sin preguntar)

| Capa | Elección | Motivo |
|---|---|---|
| Build | Vite 7 + TypeScript estricto (`tsc -b` && `vite build`) | Última versión, builds rápidas |
| UI | React 19, componentes funcionales + hooks | Sin clases, sin librerías de estado externas |
| Estilos | Tailwind CSS v4 (plugin `@tailwindcss/vite`, config en `src/index.css`) | Config CSS-first, tokens semánticos y acento dinámico |
| Router | react-router-dom v7 con `createHashRouter` | **Obligatorio:** GitHub Pages no soporta History API sin 404.html |
| Backend | Firebase 12 (Auth con Google + Firestore) | Solo si las variables de entorno están completas |
| Fallback | Modo Invitado Local (localStorage) | La app debe funcionar al 100% sin ninguna clave |
| PWA | vite-plugin-pwa (Workbox, `autoUpdate`) | Service worker + manifest |
| IA | Chat de reglas con **Gemini vía proxy propio** (`worker/`, Cloudflare Worker): la API key vive como secret en Cloudflare y NUNCA entra en la build; el cliente solo conoce `VITE_AI_PROXY_URL` | Decisión de confidencialidad de [@axgaldo](https://github.com/axgaldo) en v1.2.0 |
| Iconos | `npm run icons` genera los PNG de `public/` con `sharp`; fuente: `assets/logo-source.(png/jpg/webp)` si existe (logo IA) o `assets/logo.svg` (logo actual) | Reproducible con un comando |

## Comandos

```bash
npm install        # instalar dependencias
npm run dev        # desarrollo (http://localhost:5173)
npm run build      # typecheck + build de producción (dist/)
npm run preview    # servir la build localmente
npm run icons      # regenerar iconos PWA desde assets/logo-source.*
```

## Variables de entorno

Copia `.env.example` → `.env.local`. Nunca subas `.env.local` (está en `.gitignore`).

- `VITE_FIREBASE_API_KEY`, `VITE_FIREBASE_AUTH_DOMAIN`, `VITE_FIREBASE_PROJECT_ID`, `VITE_FIREBASE_STORAGE_BUCKET`, `VITE_FIREBASE_MESSAGING_SENDER_ID`, `VITE_FIREBASE_APP_ID`
- `VITE_AI_PROXY_URL`: URL **pública** del Cloudflare Worker que hace de proxy de Gemini. La API key (`GEMINI_API_KEY`) **no** va en el entorno de la app: se guarda como secret cifrado en Cloudflare (ver `worker/README.md`).

**Regla de oro:** si faltan las 6 variables de Firebase, la app arranca en *Modo Invitado Local* con un aviso discreto en el login y 3 juegos de ejemplo (Catán, Small World y Decrypto). Este fallback debe funcionar siempre; no lo rompas al refactorizar.

En producción (GitHub Pages) las variables viajan en **un único secret `FIREBASE_ENV`** (bloque `.env` multilínea) que el workflow vuelca en `.env.local` antes de compilar; no hay `.env` en el servidor.

## Estructura del proyecto

```
worker/                      # Cloudflare Worker: proxy de Gemini (clave fuera del cliente)
├── index.js                 # proxy con CORS, cadena de modelos, timeout y rate limit opcional
├── wrangler.toml            # configuración para despliegue por CLI
└── README.md                # guía de despliegue (panel web o CLI)
scripts/
├── generate-icons.mjs       # iconos PWA desde assets/logo
└── fetch-bgg-images.mjs     # portadas de BGG vía Wayback → data/catalog/images.ts
src/
├── main.tsx                 # providers + arranque (Settings → Auth → Games → Router)
├── App.tsx                  # rutas (createHashRouter) y layout raíz
├── index.css                # Tailwind v4 + tokens de tema (dark por defecto)
├── types.ts                 # modelo: Game, Difficulty, Settings, catálogos de opciones
├── config/env.ts            # constantes de la app + lectura de variables de entorno
├── hooks/
│   ├── useLocalStorage.ts   # persistencia con clave prefijada
│   └── useWakeLock.ts       # pantalla encendida durante la partida
├── data/
│   ├── catalog/
│   │   ├── index.ts         # CATALOG (43 juegos), etiquetas por juego y helpers
│   │   ├── clasicos.ts      # 22 fichas clásicas
│   │   ├── nuevos.ts        # 21 fichas de la ampliación v1.1.0
│   │   ├── images.ts        # portadas de BGG: image (tarjeta) e imageWide (cabecera)
│   │   └── types.ts         # tipos del catálogo
│   └── demoGames.ts         # los 3 juegos del modo invitado
├── lib/
│   ├── firebase.ts          # inicialización perezosa de Firebase (null si no está configurado)
│   ├── repos.ts             # repositorio de juegos: Firestore (cloud) o localStorage (local)
│   ├── ai.ts                # chat con Gemini fijo (modelos Flash con respaldo automático)
│   ├── session.ts           # sesiones de partida (activa + archivo, local y Firestore)
│   ├── expansions.ts        # expansiones: activas por dispositivo y ficha resuelta
│   ├── haptics.ts           # vibración breve en dados y sorteos
│   └── utils.ts             # cn(), gradientes de portada, iniciales, formatos
├── context/
│   ├── SettingsContext.tsx  # tema, acento y fuente (localStorage sl:settings:v1)
│   ├── AuthContext.tsx      # Google / invitado / sesión
│   └── GamesContext.tsx     # lista de juegos según repositorio activo
├── components/
│   ├── icons.tsx            # SVG inline (sin librería de iconos)
│   ├── ui.tsx               # Button, Chip, Modal (bottom-sheet/centrado), ConfirmDialog, Field
│   ├── Toast.tsx            # avisos flotantes (ToastProvider + useToast)
│   ├── BottomNav.tsx        # barra inferior: Ludoteca · Mesa · Ajustes
│   ├── Header.tsx           # cabecera fija: logo, modo claro/oscuro, ajustes
│   ├── GameCard.tsx         # tarjeta con portada protagonista
│   ├── EmptyState.tsx       # estado vacío ilustrado (meeple + dados)
│   ├── SetupChecklist.tsx   # checklist con anillo de progreso (ficha y partida)
│   ├── StartSessionDialog.tsx # alta de jugadores y arranque de partida
│   ├── ChatPanel.tsx        # chat de dudas con contexto de la partida
│   ├── ToolsDrawer.tsx      # hoja: jugador inicial, dados, contador de puntos, calculadora
│   └── ...
└── views/
    ├── LoginView.tsx        # bienvenida + Google + modo invitado
    ├── LibraryView.tsx      # Mi Ludoteca: buscador, filtros, cuadrícula
    ├── GameDetailView.tsx   # ficha inmersiva en 4 pestañas + editar/eliminar
    ├── SessionView.tsx      # partida en vivo: turnos, puntuación, dados, checklist
    ├── GameFormView.tsx     # alta desde catálogo o formulario manual
    └── SettingsView.tsx     # apariencia, IA, datos, acerca de
```

## Convenciones de código

- **UI 100% en español.** Controles táctiles: botones `min-h-11`, pestañas grandes para el pulgar.
- Componentes en PascalCase; hooks y funciones en camelCase; tipos en PascalCase.
- **Colores:** prohibido usar grises duros (`bg-zinc-900`, etc.). Usa los tokens semánticos: `bg-app`, `bg-card`, `bg-elev`, `text-ink`, `text-muted`, `border-line`, y para el acento `bg-accent`, `text-accent-ink`, `bg-accent-soft`, `bg-accent-softer`. El acento y la fuente se cambian en runtime con CSS vars (`--accent`, `--app-font`) desde `SettingsContext`.
- **Dark por defecto:** la clase `.dark` va en `<html>`; los tokens se invierten en `src/index.css`. No esparzas variantes `dark:` por los componentes.
- **Persistencia local:** todas las claves de localStorage llevan prefijo `sl:` (`sl:games:v1`, `sl:guest`, `sl:settings:v1`, `sl:check:<idJuego>[:expansiones]`, `sl:expansions:<idJuego>`, `sl:tools:*`, `sl:session:v1` activa, `sl:sessions:v1` historial, `sl:session:names` jugadores recordados).
- **Firestore:** datos en `users/{uid}/games/{gameId}` y partidas en `users/{uid}/sessions/{sessionId}`, reglas por uid (ver README). Sanea los `undefined` antes de escribir (Firestore los rechaza).
- **Accesibilidad:** `aria-label` en todos los botones de solo icono, contraste AA, foco visible.
- **Secretos:** la API key de Gemini solo puede vivir en Cloudflare (`GEMINI_API_KEY`, secret del Worker, ver `worker/`). Está **VETADO** incluirla en el repo, en `.env` de la app o en cualquier variable `VITE_*`: todo lo que empieza por `VITE_` acaba incrustado en el bundle público. Las claves de Firebase son públicas por diseño; los datos los protegen las reglas de Firestore.
- **Portadas:** se enlazan desde el CDN público de BGG (`cf.geekdo-images.com`): `image` = tarjeta 246×300, `imageWide` = cabecera de ficha 1200×630. Si una imagen falla, la UI cae al degradado con iniciales. La API XML de BGG exige registro de aplicación, así que `scripts/fetch-bgg-images.mjs` obtiene las URLs desde snapshots de Wayback Machine; ejecútalo solo para regenerar `data/catalog/images.ts`.
- Los enlaces de versión siempre apuntan a la build: `[v1.3.0](https://axgaldo.github.io/super-ludoteca/)`.

## Git y versionado

- Commits convencionales en español y minúscula: `feat:`, `fix:`, `docs:`, `chore:`, `build:`.
- **Versionado semántico** `vMAJOR.MINOR.PATCH` desde [v1.0.0](https://axgaldo.github.io/super-ludoteca/). Al subir versión: actualizar `package.json`, `APP_VERSION` en `src/config/env.ts`, y el número mencionado en README/AGENTS (siempre como enlace a la build).
- El README empieza con tres badges: estado de la última build (workflow `deploy.yml`), estado del despliegue en producción (shields.io `website`) y versión (shields.io lee `package.json`, así que se actualiza sola al subir versión).
- Despliegue: push a `main` → GitHub Actions → GitHub Pages. Requisito único en el repo: *Settings → Pages → Source: GitHub Actions*.

## Auditoría de dependencias (estado conocido, v1.5.1)

`npm audit` reporta avisos **sin parche disponible dentro de los rangos actuales**; NO ejecutes `npm audit fix --force` (revierte Firebase a 9.x). Estado aceptado:

- `@grpc/grpc-js` / `@firebase/firestore` / `firebase` (high): transitivas del SDK oficial de Firebase; los avisos afectan a usos de gRPC en servidor, no a una app de navegador. Se resuelven cuando Google publique las versiones corregidas.
- `sharp`, `workbox-build`, `glob`, `minimatch` (moderate/high): solo se usan en build/ desarrollo (generación de iconos, workbox), no llegan al bundle de producción.

## Mapa de funcionalidades (v1.5.1)

1. **Login:** Google (`signInWithPopup`) o *Modo Invitado Local* si no hay Firebase. Aviso discreto si falta config.
2. **Mi Ludoteca:** búsqueda en tiempo real, filtros (jugadores / duración / dificultad / categoría), tarjetas con portada protagonista, banner de partida en curso, botón «+ Añadir juego».
3. **Ficha de refresco rápido** en 4 pestañas segmentadas: Preparación (checklist con anillo de progreso), Turno (pasos numerados y concretos), Fin y Puntuación, Reglas Olvidadas/Dudas (aclaraciones + chat de Gemini). Cabecera inmersiva, chips de expansiones, botón Jugar y editar/eliminar con doble confirmación. Si el juego tiene poderes que actúan fuera del turno, se muestra un aviso destacado con el campo `anytime`; desde «Editar» se puede restaurar la ficha original del catálogo.
4. **Expansiones por juego:** modelo `GameExpansion` embebido (jugadores, duración extra, reglas extra y fin alternativo). Chips activables por dispositivo (`sl:expansions:<id>`), ficha resuelta en runtime, contexto para la IA y registro en la sesión.
5. **Alta de juegos:** catálogo precargado de **43 fichas** revisadas (turno completo y aviso de habilidades fuera de turno) con portadas de BGG y expansiones (Catán 5-6, Rattus Big Box, Preludio, modo Zombis de Marvel), o formulario manual con editor de expansiones y campo `anytime`; etiquetas por juego.
6. **Modo partida:** jugadores, turno actual y ronda, cronómetro, puntuación en vivo (±1/5/10), dados rápidos, checklist y Wake Lock. Al terminar se archiva la sesión (con sus expansiones) en el historial local y `users/{uid}/sessions`.
7. **Barra inferior** (Ludoteca · Mesa · Ajustes) con hoja de herramientas: jugador inicial, dados D6/D10/D20, contador de puntos/vida y calculadora.
8. **Ajustes:** modo oscuro/claro, acento (cálido/frío…), fuente, estado del proxy del asistente, cuenta, acerca de.
9. **Errores de Firestore:** los códigos (`permission-denied`, base inexistente, red…) se traducen a mensajes accionables (`describeFirestoreError` en `lib/utils.ts`).
10. **Estética:** tokens de tema con acento dinámico, toasts, estados vacíos ilustrados, skeletons con brillo y respeto a `prefers-reduced-motion`.

## Roadmap (no implementar sin pedirlo)

- v1.6: ranking ponderado de jugadores sobre `sessions` (peso por dificultad × jugadores × duración, puntos por puesto), historial visible y estadísticas.
- v1.7: recomendador «¿a qué jugamos?» (jugadores/tiempo/dificultad), exportar/importar JSON y compartir ficha.
