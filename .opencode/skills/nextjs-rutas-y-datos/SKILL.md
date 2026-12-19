---
name: nextjs-rutas-y-datos
description: Convenciones de rutas, componentes de servidor/cliente y acceso a datos. Usar al crear páginas, rutas API o enlaces.
---

# Rutas y datos en Next.js

- Los grupos de rutas `(nombre)` NO añaden segmento a la URL. El dashboard vive en `app/dashboard/`.
- Antes de enlazar, comprueba que la ruta existe. Usa constantes de rutas en `src/lib/routes.ts`.
- Componentes de servidor por defecto. Usa `"use client"` solo donde haya estado, efectos o eventos.
- Los datos se leen en el servidor (server components o route handlers), no con useEffect.
- Todo input de rutas API se valida con zod.
- Cada página nueva incluye estados de carga (skeleton), vacío y error.
- Antes de usar APIs de Next, consulta la documentación en `node_modules/next/dist/docs/`: esta versión puede diferir de lo que conoces.
- Sin `any`: tipa con `src/types` o con los tipos de Supabase.
