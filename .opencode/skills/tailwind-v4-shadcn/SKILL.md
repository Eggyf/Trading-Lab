---
name: tailwind-v4-shadcn
description: Reglas de estilo para este proyecto (Tailwind v4 + shadcn/ui). Usar al crear o modificar cualquier componente, página o estilo.
---

# Estilos: Tailwind v4 + shadcn/ui

- Tailwind v4 no usa tailwind.config. Todo color o fuente que se use como utilidad (bg-primary, text-muted-foreground...) debe estar registrado en el bloque `@theme inline` de `src/app/globals.css`.
- Antes de usar una clase de color nueva, comprueba que su token existe. Si no existe, añádelo en `:root`, en `.light` y en `@theme`.
- Prohibido usar colores sueltos (`text-blue-400`, `bg-green-900`, hex). Usa tokens: primary, destructive, success, warning, info, muted.
- Usa los componentes de `components/ui` (Button, Badge, Input, Card). No crees clases CSS que dupliquen sus funciones.
- Números y precios: fuente mono con `tabular-nums`, alineados a la derecha.
- Todo debe verse bien en modo claro y oscuro, y a 375px, 768px y 1280px.
- Tras cambios visuales: ejecuta `npm run build` y revisa con agent-browser.
