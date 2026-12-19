import { Metadata } from "next";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ChevronRight, BookOpen, Clock } from "lucide-react";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { articles } from "@/content/blog";

export const metadata: Metadata = {
  title: "Academy — Trading Lab",
  description: "Artículos educativos sobre trading, inversión, análisis técnico, psicología y gestión de riesgo.",
};

const categories = [
  { value: "all", label: "Todos" },
  { value: "analisis", label: "Análisis" },
  { value: "estrategia", label: "Estrategia" },
  { value: "psicologia", label: "Psicología" },
  { value: "herramientas", label: "Herramientas" },
  { value: "educacion", label: "Educación" },
  { value: "mercado", label: "Mercado" },
];

export default function BlogPage() {
  const displayArticles = articles;

  return (
    <div className="min-h-screen bg-[rgb(var(--bg))] relative">
      <div className="fixed inset-0 grid-bg pointer-events-none -z-20" aria-hidden="true" />
      <div className="fixed inset-0 pointer-events-none -z-10" aria-hidden="true">
        <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] rounded-full bg-[rgb(var(--accent))/0.02] blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] rounded-full bg-[rgb(20 200 130)/0.02] blur-3xl" />
      </div>

      <header className="border-b border-[rgb(var(--border))]/30 bg-[rgb(var(--bg))]/80 backdrop-blur-md sticky top-0 z-50">
        <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" aria-label="Main navigation">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-8">
              <Link href="/" className="flex items-center gap-2 font-display font-bold text-xl">
                <div className="relative h-7 w-7">
                  <BookOpen className="h-7 w-7 text-[rgb(var(--accent))]" />
                  <div className="absolute -bottom-1 -right-1 h-2 w-2 rounded-full bg-[rgb(var(--accent))] animate-pulse" />
                </div>
                <span>Trading Lab</span>
              </Link>
              <div className="hidden md:flex items-center gap-1">
                <Link href="/" className="px-3 py-2 text-sm font-medium text-[rgb(var(--fg-muted))] hover:text-[rgb(var(--fg))] rounded-lg hover:bg-[rgb(var(--bg-panel))] transition-colors">Terminal</Link>
                <Link href="/blog" className="px-3 py-2 text-sm font-medium text-[rgb(var(--accent))] rounded-lg bg-[rgb(var(--accent))/0.08]">Academy</Link>
                <Link href="/dashboard/screeners" className="px-3 py-2 text-sm font-medium text-[rgb(var(--fg-muted))] hover:text-[rgb(var(--fg))] rounded-lg hover:bg-[rgb(var(--bg-panel))] transition-colors">Screeners</Link>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Link href="/login" className="hidden sm:block text-sm font-medium text-[rgb(var(--fg-muted))] hover:text-[rgb(var(--fg))] transition-colors">Iniciar sesión</Link>
              <Link href="/register"><Button size="sm">Comenzar Gratis</Button></Link>
            </div>
          </div>
        </nav>
      </header>

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="mb-12 lg:mb-16">
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[rgb(var(--accent-dim))] border border-[rgb(var(--accent))]/20 text-[rgb(var(--accent))] text-sm font-medium mb-4">
            <BookOpen className="h-3.5 w-3.5" />
            Trading Lab Academy
          </span>
          <h1 className="heading-1 mb-4">Academy</h1>
          <p className="body-lg text-[rgb(var(--fg-muted))] max-w-2xl">
            Artículos educativos, análisis de mercado, estrategias probadas y psicología del trading.
            Contenido nuevo cada semana para traders e inversores serios.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-2 mb-8 lg:mb-12">
          {categories.map((cat) => (
            <button
              key={cat.value}
              className={cn(
                "px-4 py-2 rounded-full text-sm font-medium transition-all mono-sm",
                cat.value === "all"
                  ? "bg-[rgb(var(--accent))] text-[rgb(var(--bg))] shadow-[0_0_20px_rgb(var(--accent)/0.3)]"
                  : "bg-[rgb(var(--bg-panel))] text-[rgb(var(--fg-muted))] hover:text-[rgb(var(--fg))] hover:bg-[rgb(var(--bg-elevated))] border border-[rgb(var(--border))]/50"
              )}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Articles Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 mb-16 lg:mb-20">
          {displayArticles.map((article) => (
            <Link key={article.id} href={`/blog/${article.slug}`} className="group">
              <div className="panel group-hover:border-[rgb(var(--accent))]/30 group-hover:shadow-[0_0_30px_rgb(var(--accent)/0.08)] transition-all duration-300 hover:-translate-y-1 relative overflow-hidden h-full">
                <div className="aspect-video">
                  <div className="relative-fill">
                    <Image
                      src={article.cover_image}
                      alt=""
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-[rgb(var(--bg))]/80 via-transparent to-transparent" />
                  <Badge variant="outline" className="absolute bottom-3 left-3 z-10">{article.category}</Badge>
                </div>
                <div className="p-5">
                  <h3 className="font-semibold text-lg mb-2 group-hover:text-[rgb(var(--accent))] transition-colors line-clamp-2">{article.title}</h3>
                  <p className="text-sm text-[rgb(var(--fg-muted))] line-clamp-2 mb-4">{article.excerpt}</p>
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {article.tags.slice(0, 3).map((tag: string) => (
                      <Badge key={tag} variant="outline" className="text-xs">{tag}</Badge>
                    ))}
                    {article.tags.length > 3 && (
                      <Badge variant="outline" className="text-xs">+{article.tags.length - 3}</Badge>
                    )}
                  </div>
                  <div className="flex items-center justify-between mono-sm text-[rgb(var(--fg-muted))]">
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {article.reading_time} min
                    </span>
                    <ChevronRight className="h-4 w-4 group-hover:translate-x-1 group-hover:text-[rgb(var(--accent))] transition-all" />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <div className="panel-elevated border-[rgb(var(--accent))]/20">
            <div className="py-12 px-6 lg:py-16 lg:px-12">
              <h2 className="heading-2 mb-4">¿Quieres recibir los artículos en tu email?</h2>
              <p className="text-[rgb(var(--fg-muted))] mb-6 max-w-md mx-auto">
                Suscríbete a nuestra newsletter semanal y recibe los mejores artículos, análisis de mercado y herramientas directamente en tu bandeja de entrada.
              </p>
              <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                <Input placeholder="tu@email.com" type="email" required />
                <Button type="submit">Suscribirse</Button>
              </form>
              <p className="mt-4 mono-sm text-[rgb(var(--fg-subtle))]">Sin spam. Cancela cuando quieras.</p>
            </div>
          </div>
        </div>
      </main>

      <footer className="border-t border-[rgb(var(--border))]/30 bg-[rgb(var(--bg))]/80 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 text-center mono-sm text-[rgb(var(--fg-subtle))]">
          © {new Date().getFullYear()} Trading Lab. Todos los derechos reservados.
        </div>
      </footer>
    </div>
  );
}
