"use client";

import Link from "next/link";
import Image from "next/image";
import { BookOpen, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const articles = [
  {
    category: "Estrategia",
    image: "/logo.svg",
    title: "La estrategia de Pullback a la EMA21 que usan los profesionales",
    excerpt: "Cómo identificar entradas de alta probabilidad en tendencias establecidas usando la EMA21 como referencia dinámica de soporte y resistencia.",
    time: "5 min",
  },
  {
    category: "Psicología",
    image: "/banner.jpg",
    title: "Por qué el 90% de traders pierde dinero (y cómo no ser uno de ellos)",
    excerpt: "Los errores psicológicos más comunes: revenge trading, FOMO, overtrading. Sistema para desarrollar disciplina.",
    time: "8 min",
  },
  {
    category: "Herramientas",
    image: "/logo.svg",
    title: "Position Sizing: La fórmula matemática para no quebrar tu cuenta",
    excerpt: "Kelly Criterion, Fixed Fractional, y Volatility-based sizing. Calculadora interactiva incluida.",
    time: "6 min",
  },
];

export default function BlogPreview() {
  return (
    <section id="blog-preview" className="py-24 sm:py-32 lg:py-40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
          <div>
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[rgb(var(--accent-dim))] border border-[rgb(var(--accent))]/20 text-[rgb(var(--accent))] text-sm font-medium mb-4">
              <BookOpen className="mr-1.5 h-3 w-3" />
              Trading Lab Academy
            </span>
            <h2 className="heading-2">
              Aprende de los mejores
            </h2>
            <p className="mt-2 body-lg text-[rgb(var(--fg-muted))]">
              Artículos semanales sobre estrategias, psicología, gestión de riesgo y análisis de mercado.
            </p>
          </div>
          <Link href="/blog" className="inline-flex items-center gap-2 mono-sm font-medium text-[rgb(var(--accent))] hover:text-[rgb(var(--accent))]/80 transition-colors">
            Ver todos los artículos
          </Link>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {articles.map((article) => (
            <Link key={article.title} href="/blog" className="group block">
              <div className="feature-item panel-hover group-hover:border-[rgb(var(--border-bright))] transition-all duration-300">
                <div className="aspect-video relative overflow-hidden rounded-lg mb-4">
                  <Image
                    src={article.image}
                    alt=""
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[rgb(var(--bg))]/80 via-transparent to-transparent" />
                  <Badge className="badge-gray absolute bottom-3 left-3 z-10">{article.category}</Badge>
                </div>
                <div className="relative z-10">
                  <h3 className="heading-4 mb-2 group-hover:text-[rgb(var(--accent))] transition-colors line-clamp-2">{article.title}</h3>
                  <p className="text-sm text-[rgb(var(--fg-muted))] line-clamp-2 mb-4">{article.excerpt}</p>
                  <div className="flex items-center justify-between mono-sm text-[rgb(var(--fg-muted))]">
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {article.time} de lectura
                    </span>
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
