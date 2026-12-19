"use client";

import Link from "next/link";
import { Zap } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function CTA() {
  return (
    <section className="py-24 sm:py-32 lg:py-40 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-[rgb(var(--accent))]/0.02 via-transparent to-[rgb(var(--accent))]/0.02" />
      <div className="absolute inset-0 grid-bg opacity-50" />
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 relative text-center">
        <div className="cta-panel">
          <div className="cta-content">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[rgb(var(--accent-dim))] border border-[rgb(var(--accent))]/20 text-[rgb(var(--accent))] text-sm font-medium mb-6">
              <Zap className="h-3.5 w-3.5" />
              Listo para empezar
            </div>
            <h2 className="heading-2 mb-4">
              ¿Listo para llevar tu trading al siguiente nivel?
            </h2>
            <p className="body-lg text-[rgb(var(--fg-muted))] max-w-xl mx-auto leading-relaxed mb-8">
              Únete a miles de traders que ya usan Trading Lab. Empieza gratis hoy, actualiza cuando quieras.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/register">
                <Button size="lg" className="gap-2 w-full sm:w-auto px-8 py-3.5 text-base">
                  Crear Cuenta Gratis
                </Button>
              </Link>
              <Link href="/blog">
                <Button size="lg" variant="secondary" className="w-full sm:w-auto px-8 py-3.5 text-base border-[rgb(var(--border))]/50 hover:border-[rgb(var(--accent))]/50 hover:bg-[rgb(var(--accent))/0.03] group">
                  Primero quiero leer el blog
                </Button>
              </Link>
            </div>
            <p className="mt-6 mono-sm text-[rgb(var(--fg-subtle))]/70">
              2,847 traders activos · 12 screeners promedio · 67.4% win rate promedio
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
