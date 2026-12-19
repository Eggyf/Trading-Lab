# Trading Lab: guía para agentes

Plataforma web en español para analizar acciones: screeners, watchlists, journal de operaciones y blog educativo. Se venderá como producto de una marca personal de finanzas e inversiones. Público: hispanohablantes, tanto principiantes sin conocimientos de finanzas como usuarios avanzados.

## Stack real (no confíes en el README, está desactualizado)

- Next.js 16 (App Router) y React 19, con TypeScript.
- Tailwind CSS 4 + shadcn/ui (Radix) + lucide-react + next-themes (modo claro y oscuro).
- Supabase: Auth, PostgreSQL con RLS, `@supabase/ssr`.
- Gráficos: lightweight-charts. Tablas: @tanstack/react-table. Validación: zod. Toasts: sonner.
- Datos de mercado: Twelve Data y Alpha Vantage, con datos simulados (mock) si no hay clave.
- Despliegue previsto: Vercel + Supabase.

## Comandos

```bash
npm install
npm run dev        # desarrollo en http://localhost:3000
npm run build      # build de producción: debe pasar siempre
npm run lint
npm run db:push    # supabase db push
npm run db:reset
```

Gestor de paquetes: npm (hay `package-lock.json`). No introduzcas yarn ni pnpm.
Los scripts `dev.ps1` y `dev.cmd` son solo para Windows y tienen una ruta local fija; no los uses en automatizaciones.

## Estructura

```
src/app/
  page.tsx               landing pública
  (auth)/login, register
  dashboard/             zona privada (screeners, watchlist, journal, settings)
  blog/, blog/[slug]/
  api/market-data, api/screener/run, api/screener/presets
  auth/callback/
  globals.css            tokens de tema y utilidades propias
src/components/ui/       componentes shadcn
src/components/charts/   price-chart, sparkline
src/components/landing|screener|blog/   componentes por sección
src/content/blog/        artículos (markdown/MDX)
src/lib/supabase/        client.ts (navegador) y server.ts (servidor)
src/lib/utils.ts, src/types/index.ts, src/middleware.ts
supabase/schema.sql      tablas: profiles, screener_presets, watchlists,
                         trading_journal, articles, alerts, market_data_cache
```

Los grupos de rutas `(nombre)` NO añaden segmento a la URL. Por eso el dashboard va en `app/dashboard/` y no en `app/(dashboard)/`. Solo `(auth)` es un grupo (login y register viven en `/login` y `/register`).

## Variables de entorno (`.env.local`, nunca en el repositorio)

- `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` (obligatorias)
- `TWELVE_DATA_API_KEY`, `ALPHA_VANTAGE_API_KEY` (opcionales, solo servidor)
- `NEXT_PUBLIC_APP_URL`, `NEXT_PUBLIC_APP_NAME`
- Cualquier clave secreta va sin prefijo `NEXT_PUBLIC_`.

## Skills y agentes: cuándo usarlos

Skills del proyecto (`.opencode/skills/`):
- Antes de tocar estilos o componentes: `tailwind-v4-shadcn`.
- Antes de crear rutas, páginas, enlaces o llamadas a datos: `nextjs-rutas-y-datos`.
- Al tocar auth, base de datos, middleware o rutas API: `supabase-seguro`.
- Al escribir textos de interfaz, blog o tooltips: `finanzas-ux-es`.
- Para diseño visual: `frontend-design` y `ui-taste` (en `.agents/skills/`).

Agentes (`.opencode/agents/`):
- `revisor`: al terminar cualquier tarea, antes de dar el trabajo por hecho.
- `qa-visual`: tras cambios visuales o de layout.
- `validador-indicadores`: tras cambiar cálculos de indicadores o filtros del screener.

## Convenciones

### Estilos
- Tailwind v4 no usa `tailwind.config`. Los colores y fuentes usados como utilidades (`bg-primary`, `text-muted-foreground`...) deben estar mapeados en `@theme inline` en `globals.css`. Si añades un token, ponlo en `:root`, en `.light` y en `@theme`.
- Prohibido usar colores sueltos (`text-blue-400`, hex). Usa tokens: primary, destructive, success, warning, info, muted.
- Usa los componentes de `components/ui`. No crees clases CSS que dupliquen Button, Badge, Input o Card.
- Números y precios: fuente mono, `tabular-nums`, alineados a la derecha.
- Todo debe verse bien en modo claro y oscuro, y a 375px, 768px y 1280px. Sin scroll horizontal en la página.
- Imágenes con `next/image`, con `alt` descriptivo. Logos en SVG o PNG transparente; fotos en WebP o AVIF.

### Código
- TypeScript estricto: sin `any`, sin `ignoreBuildErrors`, sin `@ts-ignore` salvo justificación en un comentario.
- Componentes de servidor por defecto; `"use client"` solo con estado, efectos o eventos.
- Los datos se leen en el servidor (server components o route handlers), no con `useEffect`.
- Todo input de una ruta API se valida con zod.
- Archivos grandes (más de ~300 líneas): divídelos en componentes y separa la lógica (hooks) de la presentación.
- Cada página nueva incluye estados de carga (skeleton), vacío y error.
- Sin archivos temporales en el repositorio (`.bak`, `tsbuildinfo`, capturas).

### Supabase y seguridad
- Toda tabla con datos de usuario tiene RLS y políticas por `auth.uid()`.
- En servidor usa `lib/supabase/server.ts`; en cliente, `lib/supabase/client.ts`.
- Las rutas API comprueban la sesión. `/api/market-data` consume claves de pago: añade autenticación o límite de uso antes de publicarla.
- No pongas `Access-Control-Allow-Origin: *` con credenciales. Si hace falta CORS, limítalo a `NEXT_PUBLIC_APP_URL`.
- No modifiques `supabase/schema.sql` sin avisar; los cambios van como migraciones.
- El middleware protege `/dashboard` y `/api/screener`. Si añades rutas privadas nuevas, inclúyelas en `protectedPaths`.

### Contenido y producto
- Español neutro y claro. Explica primero con palabras sencillas y deja el término técnico entre paréntesis.
- Cada indicador (RSI, P/E, volumen relativo...) tiene un tooltip explicativo.
- Muestra siempre divisa y fecha o retraso de los datos. No dependas solo del color para subidas y bajadas.
- Avisa en landing, resultados y blog: contenido educativo, no es asesoría financiera.
- Nunca prometas rentabilidad ni uses lenguaje de "ganancia segura".
- No inventes datos de mercado. Si usas datos simulados, indícalo en la interfaz.

## Definición de terminado

Una tarea está lista cuando:
1. `npm run build` y `npm run lint` pasan sin errores.
2. Todos los enlaces nuevos o modificados apuntan a rutas que existen.
3. Se ve bien en modo claro y oscuro y en móvil.
4. El agente `revisor` no reporta hallazgos críticos.
5. Resumes qué cambiaste y qué dejaste pendiente, y avisas de cualquier decisión que deba tomar el dueño del proyecto.

## Qué no hacer

- No cambies el esquema de la base de datos ni borres datos sin confirmación.
- No instales dependencias nuevas sin justificarlas y comprobar que existen.
- No subas claves, `.env*` ni credenciales.
- No toques el bloque de reglas de Next.js de más abajo: lo regenera `next dev`.

## Deuda conocida (corregir cuando se toque cada zona)

- README desactualizado (dice Next 14 y Tailwind clásico).
- `next.config.ts` con `ignoreBuildErrors` y CORS abierto.
- Logo y banner en JPG pesados; el blog usa artículos de ejemplo escritos en el código.
- Falta `public/og-image.png` y una página de settings.
- Sin tests. Prioridad: los cálculos de indicadores y filtros del screener.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->