import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ChartLine, TrendingUp, BarChart2, ClipboardList, Search, Target, ArrowRight, Plus, BookOpen } from "lucide-react";
import { formatNumber, cn } from "@/lib/utils";

const stats = [
  { name: "Screeners creados", value: "0", icon: Search, color: "text-info", bg: "bg-info/10" },
  { name: "Símbolos en watchlist", value: "0", icon: BarChart2, color: "text-success", bg: "bg-success/10" },
  { name: "Operaciones registradas", value: "0", icon: ClipboardList, color: "text-warning", bg: "bg-warning/10" },
  { name: "Alertas activas", value: "0", icon: Target, color: "text-destructive", bg: "bg-destructive/10" },
];

const quickActions = [
  { name: "Nuevo Screener", href: "/dashboard/screeners/builder", icon: Plus, description: "Crea un filtro personalizado", color: "bg-info" },
  { name: "Ver Screeners", href: "/dashboard/screeners", icon: Search, description: "Explora tus screeners guardados", color: "bg-success" },
  { name: "Añadir a Watchlist", href: "/dashboard/watchlist", icon: Plus, description: "Sigue tus símbolos favoritos", color: "bg-warning" },
  { name: "Registrar Operación", href: "/dashboard/journal", icon: Plus, description: "Añade una entrada al journal", color: "bg-destructive" },
];

export default async function DashboardPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single();

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            Bienvenido, {profile?.username || user.user_metadata?.full_name || "Trader"}
          </h1>
          <p className="text-muted-foreground mt-1">
            Aquí tienes un resumen de tu actividad de trading
          </p>
        </div>
        <Link href="/dashboard/screeners/builder">
          <Button className="gap-2">
            <Plus className="h-4 w-4" />
            Nuevo Screener
          </Button>
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.name}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.name}</CardTitle>
              <div className={cn("h-10 w-10 rounded-lg flex items-center justify-center", stat.bg)}>
                <stat.icon className={cn("h-5 w-5", stat.color)} />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground">Empezar a usar para ver datos</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="text-lg font-semibold mb-4">Acciones rápidas</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {quickActions.map((action) => (
            <Link key={action.name} href={action.href}>
              <Card className="h-full transition-all hover:shadow-lg hover:-translate-y-1 cursor-pointer">
                <CardContent className="p-6">
                  <div className={cn("h-12 w-12 rounded-lg flex items-center justify-center mb-4", action.color)}>
                    <action.icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="font-semibold mb-1">{action.name}</h3>
                  <p className="text-sm text-muted-foreground">{action.description}</p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>

      {/* Getting Started */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ChartLine className="h-5 w-5" />
            Primeros pasos
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              { step: 1, title: "Crea tu primer screener", description: "Usa el builder visual para filtrar acciones por RSI, MACD, volumen, medias móviles y más.", href: "/dashboard/screeners/builder" },
              { step: 2, title: "Añade símbolos a tu watchlist", description: "Sigue los precios en tiempo real de tus acciones, crypto y forex favoritos.", href: "/dashboard/watchlist" },
              { step: 3, title: "Registra tus operaciones", description: "Lleva un journal detallado para analizar tu performance y mejorar tu consistencia.", href: "/dashboard/journal" },
            ].map((item) => (
              <Link key={item.step} href={item.href} className="group">
                <div className="flex flex-col h-full p-4 bg-muted/50 rounded-lg">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="h-8 w-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                      {item.step}
                    </div>
                    <h4 className="font-medium">{item.title}</h4>
                  </div>
                  <p className="text-sm text-muted-foreground flex-1">{item.description}</p>
                  <span className="text-sm font-medium text-primary group-hover:underline mt-2 inline-flex items-center gap-1">
                    Empezar <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Recent Articles */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold">Últimos artículos</h2>
          <Link href="/blog" className="text-sm text-primary hover:underline">
            Ver todos
          </Link>
        </div>
        <Card>
          <CardContent className="p-6 text-center py-12">
            <BookOpen className="h-12 w-12 text-muted-foreground/30 mx-auto mb-4" />
            <h3 className="font-medium mb-2">No hay artículos aún</h3>
            <p className="text-muted-foreground mb-4">Los artículos publicados aparecerán aquí automáticamente.</p>
            <Link href="/blog">
              <Button variant="outline" className="gap-2">
                Ir al Blog
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}