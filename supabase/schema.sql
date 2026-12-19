-- Trading Lab Database Schema
-- Ejecutar en Supabase SQL Editor

-- Extensiones
create extension if not exists "uuid-ossp";
create extension if not exists "pgcrypto";

-- Perfiles de usuario (extends auth.users)
create table profiles (
  id uuid references auth.users on delete cascade primary key,
  username text unique,
  full_name text,
  avatar_url text,
  plan text default 'free' check (plan in ('free', 'pro')),
  email_notifications boolean default true,
  created_at timestamp with time zone default timezone('utc'::text, now()),
  updated_at timestamp with time zone default timezone('utc'::text, now())
);

-- RLS para profiles
alter table profiles enable row level security;

create policy "Users can view own profile"
  on profiles for select
  using (auth.uid() = id);

create policy "Users can update own profile"
  on profiles for update
  using (auth.uid() = id);

create policy "Users can insert own profile"
  on profiles for insert
  with check (auth.uid() = id);

-- Trigger para updated_at
create or replace function update_updated_at_column()
returns trigger as $$
begin
  new.updated_at = timezone('utc'::text, now());
  return new;
end;
$$ language plpgsql;

create trigger update_profiles_updated_at
  before update on profiles
  for each row
  execute function update_updated_at_column();

-- Screeners guardados (presets)
create table screener_presets (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references profiles(id) on delete cascade not null,
  name text not null,
  description text,
  filters jsonb not null default '{}',
  logic_operator text default 'AND' check (logic_operator in ('AND', 'OR')),
  is_public boolean default false,
  created_at timestamp with time zone default timezone('utc'::text, now()),
  updated_at timestamp with time zone default timezone('utc'::text, now())
);

alter table screener_presets enable row level security;

create policy "Users can view own presets"
  on screener_presets for select
  using (auth.uid() = user_id or is_public = true);

create policy "Users can insert own presets"
  on screener_presets for insert
  with check (auth.uid() = user_id);

create policy "Users can update own presets"
  on screener_presets for update
  using (auth.uid() = user_id);

create policy "Users can delete own presets"
  on screener_presets for delete
  using (auth.uid() = user_id);

create trigger update_screener_presets_updated_at
  before update on screener_presets
  for each row
  execute function update_updated_at_column();

-- Watchlists
create table watchlists (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references profiles(id) on delete cascade not null,
  name text not null,
  symbols text[] default '{}',
  created_at timestamp with time zone default timezone('utc'::text, now()),
  updated_at timestamp with time zone default timezone('utc'::text, now())
);

alter table watchlists enable row level security;

create policy "Users can manage own watchlists"
  on watchlists for all
  using (auth.uid() = user_id);

create trigger update_watchlists_updated_at
  before update on watchlists
  for each row
  execute function update_updated_at_column();

-- Trading Journal
create table trading_journal (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references profiles(id) on delete cascade not null,
  symbol text not null,
  side text not null check (side in ('long', 'short')),
  entry_price numeric(20, 8) not null,
  exit_price numeric(20, 8),
  quantity numeric(20, 8) not null,
  entry_date timestamp with time zone not null,
  exit_date timestamp with time zone,
  pnl numeric(20, 8),
  pnl_pct numeric(10, 4),
  fees numeric(20, 8) default 0,
  notes text,
  tags text[] default '{}',
  screenshots text[] default '{}',
  created_at timestamp with time zone default timezone('utc'::text, now()),
  updated_at timestamp with time zone default timezone('utc'::text, now())
);

alter table trading_journal enable row level security;

create policy "Users can manage own journal entries"
  on trading_journal for all
  using (auth.uid() = user_id);

create trigger update_trading_journal_updated_at
  before update on trading_journal
  for each row
  execute function update_updated_at_column();

-- Índices para performance
create index idx_trading_journal_user_date on trading_journal(user_id, entry_date desc);
create index idx_trading_journal_symbol on trading_journal(user_id, symbol);
create index idx_screener_presets_user on screener_presets(user_id);
create index idx_watchlists_user on watchlists(user_id);

-- Artículos del blog
create table articles (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  excerpt text,
  content_mdx text not null,
  category text not null check (category in ('analisis', 'estrategia', 'psicologia', 'herramientas', 'educacion', 'mercado')),
  tags text[] default '{}',
  published boolean default false,
  published_at timestamp with time zone,
  cover_image text,
  reading_time integer default 5,
  author_id uuid references profiles(id),
  created_at timestamp with time zone default timezone('utc'::text, now()),
  updated_at timestamp with time zone default timezone('utc'::text, now())
);

alter table articles enable row level security;

-- Público: solo artículos publicados
create policy "Public can view published articles"
  on articles for select
  using (published = true);

-- Autores: pueden ver sus propios borradores
create policy "Authors can view own articles"
  on articles for select
  using (auth.uid() = author_id);

-- Autores: pueden insertar/actualizar sus artículos
create policy "Authors can insert articles"
  on articles for insert
  with check (auth.uid() = author_id);

create policy "Authors can update own articles"
  on articles for update
  using (auth.uid() = author_id);

create trigger update_articles_updated_at
  before update on articles
  for each row
  execute function update_updated_at_column();

create index idx_articles_published on articles(published, published_at desc);
create index idx_articles_slug on articles(slug);
create index idx_articles_category on articles(category);

-- Alertas de precio/indicadores
create table alerts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references profiles(id) on delete cascade not null,
  symbol text not null,
  condition text not null check (condition in ('price_above', 'price_below', 'rsi_above', 'rsi_below', 'volume_spike', 'macd_cross_bullish', 'macd_cross_bearish', 'sma_cross', 'ema_cross')),
  value numeric(20, 8) not null,
  timeframe text default '1d' check (timeframe in ('1m', '5m', '15m', '1h', '4h', '1d', '1w')),
  triggered boolean default false,
  triggered_at timestamp with time zone,
  notified boolean default false,
  created_at timestamp with time zone default timezone('utc'::text, now())
);

alter table alerts enable row level security;

create policy "Users can manage own alerts"
  on alerts for all
  using (auth.uid() = user_id);

create index idx_alerts_user_active on alerts(user_id, triggered) where triggered = false;

-- Cache de datos de mercado (para reducir llamadas a APIs externas)
create table market_data_cache (
  id uuid primary key default gen_random_uuid(),
  symbol text not null,
  timeframe text not null,
  data jsonb not null,
  expires_at timestamp with time zone not null,
  created_at timestamp with time zone default timezone('utc'::text, now())
);

create unique index idx_market_data_cache_symbol_tf on market_data_cache(symbol, timeframe);

-- Función para limpiar cache expirado (ejecutar via cron job)
create or replace function clean_expired_market_cache()
returns void as $$
begin
  delete from market_data_cache where expires_at < timezone('utc'::text, now());
end;
$$ language plpgsql;

-- Función helper para obtener/crear perfil al registrar usuario
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, username, full_name, avatar_url)
  values (
    new.id,
    new.raw_user_meta_data->>'username',
    new.raw_user_meta_data->>'full_name',
    new.raw_user_meta_data->>'avatar_url'
  );
  return new;
end;
$$ language plpgsql security definer;

-- Trigger para crear perfil automáticamente
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Datos de ejemplo para artículos (opcional)
insert into articles (slug, title, excerpt, content_mdx, category, tags, published, published_at, reading_time) values
(
  'pullback-ema21-estrategia-profesionales',
  'La estrategia de Pullback a la EMA21 que usan los profesionales',
  'Cómo identificar entradas de alta probabilidad en tendencias establecidas usando la EMA21 como referencia dinámica de soporte y resistencia.',
  '# La estrategia de Pullback a la EMA21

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

## Ejemplo Real: AAPL Enero 2024

```
Fecha: 2024-01-15
Timeframe: 4H
Entrada: $185.50 (rebote en EMA21)
Stop: $182.00 (debajo del pullback)
Target 1: $192.50 (1:2 R:R)
Resultado: ✅ Target 1 alcanzado en 3 días
```

## Filtros Adicionales para Mayor Precisión

1. **RSI**: No sobrecomprado (>70) en timeframe superior
2. **MACD**: Histograma positivo o girando al alza
3. **Estructura de mercado**: Máximos y mínimos crecientes
4. **Soporte/Resistencia**: Confluencia con niveles horizontales

## Gestión de Riesgo

- **Riesgo por trade**: 1-2% de la cuenta
- **Máximo trades abiertos**: 3-5 correlacionados
- **Reducir tamaño**: Si volatilidad (ATR) aumenta >50%

## Errores Comunes a Evitar

❌ Entrar antes de la confirmación (catching a falling knife)
❌ Ignorar la tendencia mayor (EMA50)
❌ Mover el stop loss en contra
❌ Overtrading en rangos laterales

## Backtesting Sugerido

Prueba esta estrategia en:
- S&P 500 components (2018-2024)
- Crypto majors (BTC, ETH en 4H)
- Forex majors (EURUSD, GBPUSD en 1H)

Expectativa típica: 55-65% winrate, 1:2.5 R:R promedio.

---

*Descargo de responsabilidad: Este contenido es educativo y no constituye asesoramiento financiero. Opera bajo tu propia responsabilidad.*',
  'estrategia',
  array['EMA21', 'Pullback', 'Tendencia', 'Swing Trading'],
  true,
  '2024-12-15T10:00:00Z',
  5
),
(
  'por-que-90-por-ciento-traders-pierde-dinero',
  'Por qué el 90% de traders pierde dinero (y cómo no ser uno de ellos)',
  'Los errores psicológicos más comunes: revenge trading, FOMO, overtrading. Sistema completo para desarrollar disciplina y consistencia.',
  '# Por qué el 90% de traders pierde dinero

La estadística es brutal pero real: según estudios de brokers regulados, entre el 70% y el 90% de cuentas minoristas pierden dinero. No es el mercado, no es la estrategia, **eres tú**.

## Los 7 Pecados Capitales del Trader

### 1. Revenge Trading
Pierdes $500 y immediately abres otra posición para "recuperarlo". El mercado no te debe nada. Cada trade es independiente.

**Solución**: Regla dura - después de 2 pérdidas consecutivas, para 30 minutos. Revisa tu plan.

### 2. FOMO (Fear Of Missing Out)
Ves que una acción sube 20% en una hora y entras sin análisis. El precio ya descontó la noticia.

**Solución**: Si no estaba en tu watchlist ANTES del movimiento, no operes. Punto.

### 3. Overtrading
Operas 20 veces al día porque "hay oportunidades". La mayoría son ruido. Los pros operan 2-3 veces por semana.

**Solución**: Máximo 3 trades/día. Calidad sobre cantidad.

### 4. No tener Plan de Trading
Entradas vagas, salidas emocionales, tamaño de posición aleatorio. Sin plan, eres un jugador, no un trader.

**Solución**: Escribe tu plan: setup, entrada, stop, target, size, condiciones de no operar.

### 5. Mover Stop Loss en contra
"El precio va a volver, doy más espacio". El mercado puede ir mucho más en tu contra de lo que tú puedes solventar.

**Solución**: Stop loss es sagrado. Se mueve SOLO a breakeven o en favor (trailing).

### 6. Ignorar la Gestión de Riesgo
Arriesgas 10% en una "operación segura". Una racha de 5 pérdidas = -50% cuenta. Recuperar requiere +100%.

**Solución**: 1-2% riesgo por trade. Nunca más. Usa calculadora de position sizing.

### 7. Falta de Journal
No registras, no analizas, no aprendes. Repites los mismos errores mes tras mes.

**Solución**: Journal OBLIGATORIO. Revisión semanal de 30 minutos.

## El Sistema de Disciplina (Implementa HOY)

### Pre-Market (15 min)
- [ ] Revisar calendario económico
- [ ] Identificar niveles clave (S/R, VWAP, VPOC)
- [ ] Seleccionar 3-5 setups en watchlist
- [ ] Definir riesgo máximo del día (ej: -3%)

### Durante la Sesión
- [ ] Solo operar setups pre-definidos
- [ ] Checklist antes de CADA entrada (10 segundos)
- [ ] Registrar trade INMEDIATAMENTE tras cerrar
- [ ] Si daily loss limit alcanzado → STOP

### Post-Market (20 min)
- [ ] Actualizar journal con screenshots
- [ ] Anotar emociones y pensamientos
- [ ] Identificar 1 cosa hecha bien, 1 a mejorar
- [ ] Preparar watchlist para mañana

### Revisión Semanal (Domingo 30 min)
- Win rate, R:R promedio, expectancy
- Mejor/Peor setup de la semana
- Patrón de errores recurrentes
- Ajuste de plan para la semana siguiente

## El Mindset del Trader Consistente

> "No necesito tener razón en cada trade. Necesito seguir mi proceso. Los resultados son un subproducto del proceso."

### Acepta la Incertidumbre
- No sabes qué pasará en el próximo trade
- Sabes que tu EDGE funciona en muestra grande
- La varianza es normal (rachas de 5-10 pérdidas)

### Desapego del Dinero
- El dinero en la cuenta es "unidades de riesgo", no euros/dólares
- 1R = 1% cuenta. Piensa en R, no en $
- Celebra seguir el plan, no el P&L diario

### Paciencia Extrema
- El 90% del tiempo: esperando
- El 10%: ejecutando
- La mayoría falla porque no sabe esperar

## Tu Plan de Acción (Esta Semana)

| Día | Acción |
|-----|--------|
| Lunes | Escribir Plan de Trading completo (1 página) |
| Martes | Configurar Journal (Notion, Excel, Edgewonk, Tradervue) |
| Miércoles | Definir 3 setups máximos y sus checklists |
| Jueves | Practicar en demo/paper trading siguiendo el plan |
| Viernes | Primera revisión de journal |
| Sábado | Leer "Trading in the Zone" (Mark Douglas) - Cap 1-3 |
| Domingo | Revisión semanal + ajustes |

## Recursos Recomendados

- **Libros**: "Trading in the Zone", "The Daily Trading Coach", "Atomic Habits"
- **Herramientas**: Edgewonk, Tradervue, Notion template (gratis)
- **Comunidad**: Busca accountability partner (no signal groups)

---

**La diferencia entre el 10% que gana y el 90% que pierde no es inteligencia, ni capital, ni suerte. Es DISCIPLINA.**

Empieza hoy. Un trade a la vez. Un día a la vez.',
  'psicologia',
  array['Psicología', 'Disciplina', 'Risk Management', 'Mindset'],
  true,
  '2024-12-10T10:00:00Z',
  8
);