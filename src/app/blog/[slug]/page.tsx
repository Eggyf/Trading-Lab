import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { ChevronLeft, ChevronRight, Clock, Tag, Share2, Bookmark, ArrowLeft, BookOpen } from "lucide-react";
import { formatDate } from "@/lib/utils";
import Image from "next/image";
import { getArticleBySlug, articles } from "@/content/blog";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    return { title: "Artículo no encontrado" };
  }

  return {
    title: article.title,
    description: article.excerpt,
    openGraph: {
      title: article.title,
      description: article.excerpt,
      type: "article",
      publishedTime: article.published_at,
      tags: article.tags,
      images: article.cover_image ? [article.cover_image] : [],
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.excerpt,
      images: article.cover_image ? [article.cover_image] : [],
    },
  };
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const displayArticle = getArticleBySlug(slug);

  if (!displayArticle) {
    notFound();
  }

  const allArticles = articles;
  const currentIndex = allArticles.findIndex((a) => a.slug === slug);
  const prevArticle = currentIndex > 0 ? allArticles[currentIndex - 1] : null;
  const nextArticle = currentIndex < allArticles.length - 1 ? allArticles[currentIndex + 1] : null;

  return (
    <article className="min-h-screen bg-background">
      <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
        <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" aria-label="Main navigation">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-8">
              <Link href="/" className="flex items-center gap-2 font-bold text-xl">
                <BookOpen className="h-6 w-6 text-primary" />
                <span>Trading Lab</span>
              </Link>
              <div className="hidden md:flex items-center gap-6">
                <Link href="/" className="text-sm font-medium text-muted-foreground hover:text-foreground">Inicio</Link>
                <Link href="/blog" className="text-sm font-medium text-primary">Blog</Link>
                <Link href="/dashboard/screeners" className="text-sm font-medium text-muted-foreground hover:text-foreground">Screeners</Link>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Link href="/login" className="hidden sm:block text-sm font-medium text-muted-foreground hover:text-foreground">Iniciar sesión</Link>
              <Link href="/register"><Button size="sm">Comenzar Gratis</Button></Link>
            </div>
          </div>
        </nav>
      </header>

      <main className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-12">
        <Link href="/blog" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-8">
          <ArrowLeft className="h-4 w-4" />
          Volver al Blog
        </Link>

        <header className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <Badge variant="secondary" className="capitalize">{displayArticle.category}</Badge>
            <span className="text-sm text-muted-foreground flex items-center gap-1">
              <Clock className="h-3 w-3" />
              {displayArticle.reading_time} min de lectura
            </span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">{displayArticle.title}</h1>
          <p className="text-lg text-muted-foreground">{displayArticle.excerpt}</p>
          <div className="mt-6 flex items-center gap-4 pt-4 border-t">
            <span className="text-sm text-muted-foreground">Publicado el {formatDate(displayArticle.published_at)}</span>
            <div className="flex items-center gap-2 ml-auto">
              <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-primary">
                <Share2 className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-warning">
                <Bookmark className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </header>

        {displayArticle.cover_image && (
          <div className="relative mb-8 rounded-lg overflow-hidden h-64">
            <Image
              src={displayArticle.cover_image}
              alt={`Imagen de portada: ${displayArticle.title}`}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          </div>
        )}

        <div className="prose prose-slate dark:prose-invert max-w-none">
          <div dangerouslySetInnerHTML={{ __html: displayArticle.content_mdx
            .replace(/^### (.*$)/gim, '<h3>$1</h3>')
            .replace(/^## (.*$)/gim, '<h2>$1</h2>')
            .replace(/^# (.*$)/gim, '<h1>$1</h1>')
            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
            .replace(/\*(.*?)\*/g, '<em>$1</em>')
            .replace(/`(.*?)`/g, '<code>$1</code>')
            .replace(/```([\s\S]*?)```/g, '<pre><code>$1</code></pre>')
            .replace(/\n/g, '<br />')
          }} />
        </div>

        <div className="mt-12 flex flex-wrap gap-2">
          {displayArticle.tags.map((tag: string) => (
            <Badge key={tag} variant="outline" className="flex items-center gap-1">
              <Tag className="h-3 w-3" />
              {tag}
            </Badge>
          ))}
        </div>

        {/* Navigation */}
        <div className="mt-12 pt-8 border-t flex items-center justify-between">
          {prevArticle && (
            <Link href={`/blog/${prevArticle.slug}`} className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground group">
              <ChevronLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
              <span className="max-w-[200px] truncate">{prevArticle.title}</span>
            </Link>
          )}
          {nextArticle && (
            <Link href={`/blog/${nextArticle.slug}`} className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground group">
              <span className="max-w-[200px] truncate text-right">{nextArticle.title}</span>
              <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          )}
        </div>

        {/* Newsletter CTA */}
        <Card className="mt-12 bg-muted/50">
          <CardContent className="py-8 px-6 text-center">
            <h3 className="text-xl font-bold mb-2">¿Te gustó este artículo?</h3>
            <p className="text-muted-foreground mb-6 max-w-md mx-auto">
              Recibe los mejores artículos de trading, análisis de mercado y herramientas semanalmente en tu email.
            </p>
            <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <Input placeholder="tu@email.com" type="email" required />
              <Button type="submit">Suscribirme</Button>
            </form>
          </CardContent>
        </Card>
      </main>

      <footer className="border-t bg-muted/30 mt-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} Trading Lab. Contenido educativo, no asesoramiento financiero.
        </div>
      </footer>
    </article>
  );
}
