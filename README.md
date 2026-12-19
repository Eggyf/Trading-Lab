# Trading Lab - Plataforma de Trading e Inversiones

Plataforma completa con screeners avanzados, análisis técnico, trading journal, watchlists y blog educativo.

## 🚀 Stack Tecnológico

| Capa | Tecnología |
|------|------------|
| **Frontend** | Next.js 14 (App Router) + TypeScript |
| **Styling** | Tailwind CSS + shadcn/ui |
| **Charts** | Lightweight Charts (TradingView) |
| **Backend/DB** | Supabase (PostgreSQL + Auth + Realtime) |
| **Market Data** | Twelve Data / Alpha Vantage (con mock fallback) |
| **Deployment** | Vercel (Frontend) + Supabase (Backend) |
| **Coste inicial** | **$0/mes** (tiers gratuitos) |

## ✨ Funcionalidades

### 📊 Screeners Avanzados
- **Visual Query Builder**: Arrastra y suelta condiciones (RSI, MACD, Medias, Volumen, Fundamental)
- 50+ indicadores técnicos y fundamentales
- Lógica AND/OR combinable
- Guardar presets personales
- Resultados en tiempo real con exportación CSV

### 📈 Watchlists
- Múltiples watchlists personales
- Precios en tiempo real (simulado)
- Añadir/eliminar símbolos fácilmente

### 📓 Trading Journal
- Registro completo de operaciones (Long/Short)
- Cálculo automático de P&L, R:R, Win Rate
- Tags personalizables
- Estadísticas de performance
- Filtros y exportación

### 📚 Blog Educativo
- Artículos MDX con componentes interactivos
- Categorías: Análisis, Estrategia, Psicología, Herramientas, Educación, Mercado
- SEO optimizado
- Newsletter integration ready

### 🔐 Autenticación
- Email/Password + OAuth (GitHub, Google)
- Protected routes con middleware
- Perfiles de usuario con planes (Free/Pro)

## 🛠️ Instalación Local

### 1. Clonar e instalar dependencias
```bash
cd trading-lab
npm install
```

### 2. Configurar variables de entorno
```bash
cp .env.example .env.local
```

Edita `.env.local` con tus credenciales:

```env
# Supabase (REQUERIDO)
NEXT_PUBLIC_SUPABASE_URL=https://tu-proyecto.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=tu-anon-key

# Market Data APIs (OPCIONAL - usa mock data si no configuras)
TWELVE_DATA_API_KEY=tu-key
ALPHA_VANTAGE_API_KEY=tu-key

# Email (OPCIONAL)
RESEND_API_KEY=tu-key
EMAIL_FROM=trading-lab@tudominio.com

# App
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_APP_NAME="Trading Lab"
```

### 3. Configurar Supabase

1. Crear proyecto en [supabase.com](https://supabase.com)
2. Ir a **SQL Editor** y ejecutar el contenido de `supabase/schema.sql`
3. En **Authentication > Settings**:
   - Habilitar Email/Password
   - Configurar OAuth: GitHub, Google
   - Site URL: `http://localhost:3000`
   - Redirect URLs: `http://localhost:3000/auth/callback`

### 4. Ejecutar en desarrollo
```bash
npm run dev
```

Abrir [http://localhost:3000](http://localhost:3000)

## 📁 Estructura del Proyecto

```
trading-lab/
├── app/
│   ├── (auth)/           # Login, Register
│   ├── (dashboard)/      # Protected routes
│   │   ├── screeners/    # Builder, Results, List
│   │   ├── watchlist/    # Watchlists
│   │   └── journal/      # Trading Journal
│   ├── blog/             # Blog pages
│   │   └── [slug]/       # Artículo individual
│   ├── api/              # API Routes
│   │   ├── screener/     # Run, Presets
│   │   └── market-data/  # Quotes, Time series
│   ├── globals.css       # Tailwind + custom styles
│   └── layout.tsx        # Root layout
├── components/
│   ├── ui/               # shadcn/ui components
│   ├── screener/         # Screener-specific components
│   ├── blog/             # Blog components
│   └── charts/           # Chart components
├── lib/
│   ├── supabase/         # Supabase clients
│   ├── screener/         # Screener engine logic
│   └── market-data/      # Data providers
├── supabase/
│   └── schema.sql        # Database schema
├── types/
│   └── index.ts          # TypeScript types
└── middleware.ts         # Auth protection
```

## 🔧 Scripts Disponibles

```bash
npm run dev       # Desarrollo
npm run build     # Build producción
npm run start     # Servidor producción
npm run lint      # ESLint
```

## 🚀 Despliegue en Producción

### Vercel (Frontend)
1. Conectar repositorio a Vercel
2. Configurar Environment Variables
3. Deploy automático

### Supabase (Backend)
- Ya configurado en paso 3
- Para producción: actualizar Site URL y Redirect URLs en Auth settings

### Variables de Entorno en Producción
```env
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
TWELVE_DATA_API_KEY=...
ALPHA_VANTAGE_API_KEY=...
RESEND_API_KEY=...
NEXT_PUBLIC_APP_URL=https://tu-dominio.com
```

## 💰 Costes Estimados

| Servicio | Free Tier | Paid Tier |
|----------|-----------|-----------|
| Vercel | 100GB bandwidth | $20/mes |
| Supabase | 500MB DB, 1GB transfer | $25/mes |
| Twelve Data | 800 req/día | $19/mes |
| Resend | 3,000 emails/mes | $20/mes |
| **Total** | **$0** | **~$84/mes** |

## 🔮 Próximas Features (Roadmap)

- [ ] Paper Trading / Simulador
- [ ] Alertas por email/SMS (Supabase Edge Functions + Resend/Twilio)
- [ ] Backtesting engine
- [ ] Comunidad/Foro
- [ ] Webinars en vivo
- [ ] App móvil (PWA + Capacitor)
- [ ] Programa de afiliados
- [ ] Stripe para suscripciones Pro

## ⚠️ Disclaimer

> **Este software es solo para fines educativos. No constituye asesoramiento financiero. El trading conlleva riesgo de pérdida de capital. Opera bajo tu propia responsabilidad.**

## 📄 Licencia

MIT License - Úsalo libremente para proyectos personales o comerciales.

## 🤝 Contribuir

1. Fork el repo
2. Crea una rama (`git checkout -b feature/nueva-feature`)
3. Commit tus cambios (`git commit -am 'Add nueva feature'`)
4. Push a la rama (`git push origin feature/nueva-feature`)
5. Abre un Pull Request

---

**Desarrollado con ❤️ para la comunidad de traders**