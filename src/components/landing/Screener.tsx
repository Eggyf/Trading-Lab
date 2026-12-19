"use client";

import Link from "next/link";
import { BarChart3, Shield } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/button";

const OPEN = "{";
const CLOSE = "}";
const COMMENT = "// ";
const QUOTE = '"';

export default function Screener() {
  return (
    <section id="screener-deep" className="py-24 sm:py-32 lg:py-40 bg-[rgb(var(--bg-panel))]/30 border-y border-[rgb(var(--border))]/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[rgb(var(--accent-dim))] border border-[rgb(var(--accent))]/20 text-[rgb(var(--accent))] text-sm font-medium mb-4">
              <BarChart3 className="mr-1.5 h-3 w-3" />
              Screener Builder Visual
            </span>
            <h2 className="heading-2 mb-4">
              Crea screeners complejos sin escribir código
            </h2>
            <p className="body-lg text-[rgb(var(--fg-muted))] leading-relaxed mb-6">
              Nuestro Visual Query Builder te permite combinar indicadores técnicos, fundamentales y de precio
              con lógica AND/OR. Arrastra, suelta y configura. Los resultados se actualizan en tiempo real.
            </p>
            <ul className="space-y-3 mb-8">
              {[
                "50+ indicadores: RSI, MACD, Medias, Bollinger, ADX, etc.",
                "Filtros fundamentales: P/E, Market Cap, Dividend Yield, EPS",
                "Condiciones personalizadas: cruces, divergencias, patrones",
                "Guarda presets y compártelos con la comunidad",
                "Exporta resultados a CSV para tu análisis",
              ].map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm">
                  <div className="h-5 w-5 rounded-lg bg-[rgb(var(--accent-dim))] flex items-center justify-center shrink-0">
                    <Shield className="h-3 w-3 text-[rgb(var(--accent))]" />
                  </div>
                  <span className="text-[rgb(var(--fg))]">{item}</span>
                </li>
              ))}
            </ul>
            <Link href="/register">
              <Button className="gap-2">
                Probar Screener Gratis
              </Button>
            </Link>
          </div>
          <div className="relative">
            <div className="aspect-video rounded-xl overflow-hidden border border-[rgb(var(--border))]/30 bg-[rgb(var(--bg-panel))] panel-elevated-strong relative">
              <Image
                src="/banner.jpg"
                alt="Screener Builder Interface - Visual Query Builder with RSI, Volume, Price filters"
                fill
                className="object-cover transition-transform duration-700 hover:scale-[1.02]"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[rgb(var(--bg))]/60 via-transparent to-transparent" />
            </div>
            <div className="absolute -bottom-6 -right-6 lg:-bottom-8 lg:-right-8 w-full max-w-xs panel-elevated-strong p-4 mono text-xs shadow-2xl code-snippet">
              <div className="code-header">
                <div className="code-dots">
                  <div className="code-dot red" />
                  <div className="code-dot yellow" />
                  <div className="code-dot green" />
                </div>
                <span className="ml-2">screener.ts</span>
              </div>
              <div className="code-body">
                <div className="code-line"><span className="code-line-num">1</span><span className="code-content"><span className="text-[rgb(var(--fg-muted))]/50">{COMMENT}RSI Oversold + Volume Spike</span></span></div>
                <div className="code-line"><span className="code-line-num">2</span><span className="code-content"><span className="text-warning">const</span> <span className="text-[rgb(var(--fg))]">filters</span> <span className="text-[rgb(var(--fg-muted))]">=</span> <span className="text-info">{OPEN}</span></span></div>
                <div className="code-line"><span className="code-line-num">3</span><span className="code-content"><span className="text-accent">rsi</span><span className="text-[rgb(var(--fg-muted))]">:</span> <span className="text-info">{OPEN}</span> <span className="text-success">30</span>, tf: <span className="text-muted">{QUOTE}1d{QUOTE}</span> <span className="text-info">{CLOSE}</span>,</span></div>
                <div className="code-line"><span className="code-line-num">4</span><span className="code-content"><span className="text-accent">volumeRatio</span><span className="text-[rgb(var(--fg-muted))]">:</span> <span className="text-info">{OPEN}</span> <span className="text-success">2.0</span> <span className="text-info">{CLOSE}</span>,</span></div>
                <div className="code-line"><span className="code-line-num">5</span><span className="code-content"><span className="text-accent">price</span><span className="text-[rgb(var(--fg-muted))]">:</span> <span className="text-info">{OPEN}</span> <span className="text-muted">{QUOTE}SMA50{QUOTE}</span> <span className="text-info">{CLOSE}</span>,</span></div>
                <div className="code-line"><span className="code-line-num">6</span><span className="code-content"><span className="text-accent">marketCap</span><span className="text-[rgb(var(--fg-muted))]">:</span> <span className="text-info">{OPEN}</span> <span className="text-success">1e9</span> <span className="text-info">{CLOSE}</span>,</span></div>
                <div className="code-line"><span className="code-line-num">7</span><span className="code-content"><span className="text-info">{CLOSE}</span></span></div>
                <div className="code-line"><span className="code-line-num">8</span><span className="code-content"><span className="text-[rgb(var(--fg-muted))]/50">{COMMENT}Matches: 23 symbols</span></span></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
