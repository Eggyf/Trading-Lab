"use client";

import Link from "next/link";
import { BarChart3, Gauge, Search, Target, ClipboardList, BookOpen, Users } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const features = [
  {
    icon: Search,
    title: "Screeners Avanzados",
    description: "Filtra acciones, crypto y forex con 50+ indicadores técnicos y fundamentales. Crea tus propios presets y guárdalos.",
    href: "/dashboard/screeners",
    metric: { label: "Indicadores", value: "50+" },
  },
  {
    icon: BarChart3,
    title: "Análisis Técnico Visual",
    description: "Grados profesionales tipo TradingView con indicadores superpuestos, dibujos, y múltiples timeframes.",
    href: "/dashboard/screeners",
    metric: { label: "Timeframes", value: "1m–1M" },
  },
  {
    icon: Target,
    title: "Alertas Inteligentes",
    description: "Recibe notificaciones por email cuando se cumplan tus condiciones: RSI, MACD, cruces de medias, volumen, etc.",
    href: "#",
    metric: { label: "Tipos alerta", value: "12" },
  },
  {
    icon: ClipboardList,
    title: "Trading Journal",
    description: "Registra tus operaciones, analiza tu performance, detecta patrones y mejora tu consistencia.",
    href: "/dashboard/journal",
    metric: { label: "Métricas", value: "15+" },
  },
  {
    icon: BookOpen,
    title: "Academia de Trading",
    description: "Artículos educativos, estrategias probadas, psicología del trading y gestión de riesgo. Contenido semanal.",
    href: "/blog",
    metric: { label: "Artículos", value: "25+" },
  },
  {
    icon: Users,
    title: "Comunidad Privada",
    description: "Accede a señales, análisis de mercado en vivo, y comparte ideas con traders serios. (Próximamente)",
    href: "#",
    metric: { label: "Miembros", value: "1.2k+" },
  },
];

export default function Features() {
  return (
    <section id="features" className="py-24 sm:py-32 lg:py-40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center mb-16">
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[rgb(var(--accent-dim))] border border-[rgb(var(--accent))]/20 text-[rgb(var(--accent))] text-sm font-medium mb-4">
            <Gauge className="mr-1.5 h-3 w-3" />
            Lo que incluye la terminal
          </span>
          <h2 className="heading-2 mb-4">
            Todo lo que necesitas para operar mejor
          </h2>
          <p className="body-lg text-[rgb(var(--fg-muted))] max-w-2xl mx-auto">
            Herramientas construidas por traders, para traders. Sin florituras, solo lo que funciona.
          </p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <Link key={feature.title} href={feature.href} className="group block">
              <div className="feature-item panel-hover group-hover:border-[rgb(var(--border-bright))] transition-all duration-300">
                <div className="mb-4 flex items-center justify-between">
                  <div className="feature-icon relative h-11 w-11 rounded-xl bg-[rgb(var(--accent-dim))] group-hover:bg-[rgb(var(--accent))/0.15] transition-all duration-300 flex items-center justify-center">
                    <feature.icon className="h-6 w-6 text-[rgb(var(--accent))] group-hover:scale-110 transition-transform" />
                  </div>
                  <Badge variant="success">{feature.metric.value}</Badge>
                </div>
                <h3 className="heading-3 text-[rgb(var(--fg))] group-hover:text-[rgb(var(--accent))] transition-colors mb-2">{feature.title}</h3>
                <p className="body-sm text-[rgb(var(--fg-muted))] leading-relaxed mb-6">{feature.description}</p>
                <div className="pt-4 border-t border-[rgb(var(--border))]/30">
                  <div className="flex items-center gap-1.5 mono-sm text-[rgb(var(--fg-subtle))]">
                    <span>{feature.metric.label}</span>
                    <span>Ver detalles</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
