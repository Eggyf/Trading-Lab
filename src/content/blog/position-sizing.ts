export const article = {
  id: "3",
  slug: "position-sizing-formula-matematica-no-quebrar-cuenta",
  title: "Position Sizing: La fórmula matemática para no quebrar tu cuenta",
  excerpt: "Kelly Criterion, Fixed Fractional, y Volatility-based sizing. Incluye calculadora interactiva para determinar tu tamaño de posición óptimo.",
  category: "herramientas",
  tags: ["Position Sizing", "Kelly Criterion", "Gestión de Riesgo", "Calculadora"],
  published_at: "2024-12-05T10:00:00Z",
  reading_time: 6,
  cover_image: "/logo.svg",
  content_mdx: `# Position Sizing: La fórmula matemática para no quebrar tu cuenta

El position sizing (tamaño de posición) es la decisión de cuánto capital asignar a cada operación. Es, probablemente, la decisión más importante de tu trading: más que la entrada, más que el stop loss.

## Kelly Criterion

La fórmula de Kelly calcula el porcentaje óptimo de capital a arriesgar:

f = (bp - q) / b

Donde:
- b = odds recibidos en la apuesta (ratio ganancia/pérdida)
- p = probabilidad de ganar
- q = probabilidad de perder (1 - p)

**Ejemplo**: Si tu setup tiene 60% de win rate y un R:R de 1:2:

f = (2 × 0.60 - 0.40) / 2 = 0.40 = 40%

Eso significa que Kelly sugiere arriesgar el 40% de tu cuenta. Pero eso es demasiado agresivo para la mayoría de traders. Se usa comúnmente "Fractional Kelly" (1/4 o 1/5 de Kelly).

## Fixed Fractional

Arriesgas un porcentaje fijo de tu cuenta en cada trade, independientemente del stop loss.

**Ejemplo**: Cuenta de $10,000, arriesgas 1% = $100 por trade. Si tu stop está a $2 de distancia, compras 50 acciones.

## Volatility-based Sizing

Ajustas el tamaño según la volatilidad del activo (medida por ATR). Más volatilidad = posición más pequeña.

## Reglas de Oro

1. Nunca arriesgues más del 1-2% de tu cuenta en un solo trade
2. Calcula el tamaño DESPUÉS de definir el stop loss, no antes
3. Ajusta el tamaño si cambias el timeframe o el activo

---

*Descargo de responsabilidad: Este contenido es educativo y no constituye asesoramiento financiero. Opera bajo tu propia responsabilidad.*`,
};
