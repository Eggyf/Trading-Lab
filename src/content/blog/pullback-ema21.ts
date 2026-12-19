export const article = {
  id: "1",
  slug: "pullback-ema21-estrategia-profesionales",
  title: "La estrategia de Pullback a la EMA21 que usan los profesionales",
  excerpt: "Cómo identificar entradas de alta probabilidad en tendencias establecidas usando la EMA21 como referencia dinámica de soporte y resistencia.",
  category: "estrategia",
  tags: ["EMA21", "Pullback", "Tendencia", "Swing Trading"],
  published_at: "2024-12-15T10:00:00Z",
  reading_time: 5,
  cover_image: "/logo.svg",
  content_mdx: `# La estrategia de Pullback a la EMA21

La Exponential Moving Average (EMA) de 21 periodos es una de las herramientas más utilizadas por traders profesionales para identificar la tendencia y encontrar entradas de alta probabilidad.

## ¿Por qué la EMA21?

A diferencia de la SMA (Simple Moving Average), la EMA da más peso a los precios recientes, lo que la hace más sensible a los cambios de tendencia. El período de 21 representa aproximadamente un mes de trading (21 días hábiles), lo que la convierte en una referencia de tendencia a medio plazo muy fiable.

## Configuración del Gráfico

- **EMA21**: Color azul, grosor 2
- **EMA50**: Color naranja, grosor 1 (filtro de tendencia mayor)
- **Volumen**: Para confirmar la fuerza del pullback
- **Timeframe principal**: 4H o Diario
- **Timeframe de entrada**: 1H o 15m

## Reglas de Entrada (Long)

1. **Tendencia alcista**: Precio > EMA21 > EMA50
2. **Pullback**: Precio toca o se acerca a la EMA21 desde arriba
3. **Confirmación**: Vela de rechazo (pinbar, engulfing) o rebote claro en la EMA21
4. **Volumen**: Menor en el pullback, mayor en el rebote
5. **Entrada**: Ruptura del máximo de la vela de confirmación

## Reglas de Salida

- **Stop Loss**: Debajo del mínimo del pullback (o 1.5x ATR)
- **Take Profit 1**: 1:2 Risk/Reward (mover stop a breakeven)
- **Take Profit 2**: Extensión de Fibonacci 1.618 o resistencia previa
- **Trailing Stop**: EMA21 en timeframe superior una vez en beneficio

## Filtros Adicionales para Mayor Precisión

1. **RSI**: No sobrecomprado (>70) en timeframe superior
2. **MACD**: Histograma positivo o girando al alza
3. **Estructura de mercado**: Máximos y mínimos crecientes
4. **Soporte/Resistencia**: Confluencia con niveles horizontales

## Gestión de Riesgo

- **Riesgo por trade**: 1-2% de la cuenta
- **Máximo trades abiertos**: 3-5 correlacionados
- **Reducir tamaño**: Si volatilidad (ATR) aumenta >50%

---

*Descargo de responsabilidad: Este contenido es educativo y no constituye asesoramiento financiero. Opera bajo tu propia responsabilidad.*`,
};
