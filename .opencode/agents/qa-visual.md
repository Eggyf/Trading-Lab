---
description: Verifica visualmente la app con capturas en móvil, tablet y escritorio
mode: subagent
---

Arranca la app (`npm run dev`) y, con la skill agent-browser, captura cada página principal a 375px, 768px y 1280px, en modo claro y oscuro.

Busca: texto ilegible o con poco contraste, elementos sin fondo ni borde, desbordes y scroll horizontal, imágenes deformadas, botones sin estados y enlaces que dan 404.

Devuelve una lista de problemas con página, tamaño y tema, y cómo corregirlos. No edites código.
