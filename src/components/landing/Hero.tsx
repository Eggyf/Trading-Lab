"use client";

import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Zap, Shield, BookOpen, Globe, Lock } from "lucide-react";
import { cn } from "@/lib/utils";

const tickerSymbols = [
  { symbol: "AAPL", price: 189.42, change: 2.31, changePct: 1.23 },
  { symbol: "MSFT", price: 421.85, change: -1.12, changePct: -0.26 },
  { symbol: "GOOGL", price: 142.56, change: 0.87, changePct: 0.61 },
  { symbol: "NVDA", price: 875.23, change: 12.45, changePct: 1.44 },
  { symbol: "TSLA", price: 248.91, change: -3.22, changePct: -1.28 },
  { symbol: "BTC-USD", price: 67842.10, change: 1234.56, changePct: 1.85 },
  { symbol: "ETH-USD", price: 3456.78, change: -45.23, changePct: -1.29 },
  { symbol: "SPY", price: 478.92, change: 1.23, changePct: 0.26 },
  { symbol: "QQQ", price: 412.34, change: 2.11, changePct: 0.51 },
];

function TickerTape() {
  const [items] = useState(() => [...tickerSymbols, ...tickerSymbols, ...tickerSymbols]);
  const containerRef = useRef<HTMLDivElement>(null);
  const [animationPaused, setAnimationPaused] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let animationId: number;
    let position = 0;
    const speed = 0.5;

    const animate = () => {
      if (!animationPaused) {
        position -= speed;
        const firstItem = container.firstElementChild as HTMLElement;
        if (firstItem) {
          const itemWidth = firstItem.offsetWidth + 24;
          if (Math.abs(position) >= itemWidth * tickerSymbols.length) {
            position += itemWidth * tickerSymbols.length;
          }
        }
        container.style.transform = `translateX(${position}px)`;
      }
      animationId = requestAnimationFrame(animate);
    };

    animate();
    return () => cancelAnimationFrame(animationId);
  }, [animationPaused]);

  return (
    <div
      className="ticker-tape"
      onMouseEnter={() => setAnimationPaused(true)}
      onMouseLeave={() => setAnimationPaused(false)}
      role="region"
      aria-label="Market ticker"
    >
      <div ref={containerRef} className="flex whitespace-nowrap" style={{ willChange: 'transform' }}>
        {items.map((item, i) => (
          <div key={i} className="ticker-item">
            <span className="symbol">{item.symbol}</span>
            <span className="price">{item.price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
            <span className={cn(
              "change",
              item.change >= 0 ? "positive" : "negative"
            )}>
              {item.change >= 0 ? "+" : ""}{item.change.toFixed(2)} ({item.change >= 0 ? "+" : ""}{item.changePct.toFixed(2)}%)
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function TerminalHero() {
  const [typedText, setTypedText] = useState("");
  const [commandIndex, setCommandIndex] = useState(0);
  const cursorRef = useRef<HTMLSpanElement>(null);

  const commands = [
    "$ npx trading-lab init",
    "$ screener --build --rsi<30 --volume>2x --price>SMA50",
    "$ watchlist add AAPL MSFT NVDA BTC-USD",
    "$ journal record --long --symbol AAPL --entry 185.50 --exit 192.50",
    "$ deploy --platform vercel --env production",
    "$ trading-lab ready ✓",
  ] as const;

  useEffect(() => {
    let charIndex = 0;
    let deleteMode = false;

    const type = () => {
      const currentCommand = commands[commandIndex];

      if (!deleteMode) {
        if (charIndex < currentCommand.length) {
          setTypedText(currentCommand.slice(0, charIndex + 1));
          charIndex++;
          setTimeout(type, 40 + Math.random() * 60);
        } else {
          setTimeout(() => { deleteMode = true; type(); }, 1200);
        }
      } else {
        if (charIndex > 0) {
          setTypedText(currentCommand.slice(0, charIndex - 1));
          charIndex--;
          setTimeout(type, 20);
        } else {
          deleteMode = false;
          setCommandIndex((prev) => (prev + 1) % commands.length);
          setTimeout(type, 400);
        }
      }
    };

    type();
  }, [commandIndex]);

  const particles = [
    { i: 0, w: 68, h: 72, top: 18, left: 82, delay: 1.2, dur: 22 },
    { i: 1, w: 92, h: 88, top: 74, left: 14, delay: 3.8, dur: 18 },
    { i: 2, w: 48, h: 52, top: 38, left: 56, delay: 0.5, dur: 24 },
    { i: 3, w: 76, h: 80, top: 86, left: 32, delay: 2.1, dur: 20 },
    { i: 4, w: 104, h: 96, top: 12, left: 68, delay: 4.2, dur: 16 },
    { i: 5, w: 60, h: 64, top: 52, left: 92, delay: 1.8, dur: 23 },
    { i: 6, w: 84, h: 78, top: 28, left: 44, delay: 3.3, dur: 19 },
    { i: 7, w: 52, h: 58, top: 68, left: 18, delay: 0.9, dur: 21 },
  ];

  return (
    <div className="relative max-w-4xl mx-auto w-full">
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden rounded-xl" aria-hidden="true">
        {particles.map((p) => (
          <div
            key={p.i}
            className="absolute rounded-full bg-[rgb(var(--accent))]/10 blur-xl animate-float"
            style={{
              width: `${p.w}px`,
              height: `${p.h}px`,
              top: `${p.top}%`,
              left: `${p.left}%`,
              animationDelay: `${p.delay}s`,
              animationDuration: `${p.dur}s`,
            }}
          />
        ))}
      </div>

      <div className="hero-terminal relative">
        <div className="terminal-header flex items-center gap-2">
          <div className="terminal-controls flex gap-1.5">
            <div className="terminal-control terminal-control-close" />
            <div className="terminal-control terminal-control-min" />
            <div className="terminal-control terminal-control-max" />
          </div>
          <div className="terminal-title">trading-lab ~/dashboard</div>
          <div className="flex gap-2">
            <span className="mono text-xs text-[rgb(var(--fg-muted))]">main</span>
            <span className="text-[rgb(var(--accent))] mono text-xs">●</span>
          </div>
        </div>

        <div className="terminal-body">
          <div className="space-y-3 text-[rgb(var(--fg-muted))]/70">
            <div className="flex items-baseline gap-2">
              <span className="text-[rgb(var(--accent))] font-medium prompt-path">~/trading-lab</span>
              <span className="text-[rgb(var(--fg-muted))] prompt-symbol">$</span>
              <span className="text-[rgb(var(--fg))]/80 prompt-command" style={{ whiteSpace: 'pre-wrap' }}>{typedText}</span>
              <span className="terminal-cursor text-[rgb(var(--accent))]" ref={cursorRef} aria-hidden="true" />
            </div>
            {commandIndex > 0 && (
              <div className="ml-8 text-[rgb(var(--accent))]/80 text-xs mono">✓ Command executed successfully</div>
            )}
          </div>

          <div className="metric-grid">
            <div className="metric-item">
              <div className="metric-label">Active Screeners</div>
              <div className="metric-value mono">12</div>
            </div>
            <div className="metric-item">
              <div className="metric-label">Symbols Tracked</div>
              <div className="metric-value mono">2,847</div>
            </div>
            <div className="metric-item">
              <div className="metric-label">Alerts Triggered</div>
              <div className="metric-value mono accent">23</div>
            </div>
            <div className="metric-item">
              <div className="metric-label">Win Rate (30d)</div>
              <div className="metric-value mono accent">67.4%</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="relative py-20 sm:py-28 lg:py-40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[rgb(var(--accent-dim))] border border-[rgb(var(--accent))]/20 text-[rgb(var(--accent))] text-sm font-medium mb-6">
              <Zap className="h-3.5 w-3.5" />
              <span>v2.4.0 — Screeners en tiempo real + Visual Query Builder</span>
            </div>
            <h1 className="heading-1 mb-6">
              Terminal financiera para
              <br />
              <span className="gradient-accent">Traders e Inversores</span>
            </h1>
            <p className="body-lg text-[rgb(var(--fg-muted))] max-w-xl leading-relaxed">
              Screeners potentes, análisis técnico avanzado, journal de trading y educación de calidad.
              Todo en una terminal diseñada para que tomes mejores decisiones de inversión.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/register">
                <Button size="lg" className="gap-3 w-full sm:w-auto px-8 py-3.5 text-base">
                  <span>Crear cuenta gratis</span>
                </Button>
              </Link>
              <Link href="/blog">
                <Button size="lg" variant="secondary" className="w-full sm:w-auto px-8 py-3.5 text-base border-[rgb(var(--border))]/50 hover:border-[rgb(var(--accent))]/50 hover:bg-[rgb(var(--accent))/0.03] group">
                  <BookOpen className="h-5 w-5 mr-2" />
                  Explorar artículos
                </Button>
              </Link>
            </div>
            <p className="mt-6 mono-sm text-[rgb(var(--fg-subtle))]/70">
              Sin tarjeta de crédito · Cancela cuando quieras · 14 días Pro gratis · 2,847 traders activos
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-6">
              <div className="flex items-center gap-2 mono-sm text-[rgb(var(--fg-subtle))]">
                <Shield className="h-3.5 w-3.5 text-[rgb(var(--accent))]" />
                <span>Datos encriptados</span>
              </div>
              <div className="flex items-center gap-2 mono-sm text-[rgb(var(--fg-subtle))]">
                <Globe className="h-3.5 w-3.5 text-[rgb(var(--accent))]" />
                <span>10k+ símbolos</span>
              </div>
              <div className="flex items-center gap-2 mono-sm text-[rgb(var(--fg-subtle))]">
                <Lock className="h-3.5 w-3.5 text-[rgb(var(--accent))]" />
                <span>Auth seguro</span>
              </div>
              <div className="flex items-center gap-2 mono-sm text-[rgb(var(--accent))]">
                <span className="pulse-dot" /> <span>99.9% uptime</span>
              </div>
            </div>
          </div>

          <div className="relative lg:sticky lg:top-24">
            <TerminalHero />
          </div>
        </div>
      </div>

      <TickerTape />
    </section>
  );
}
