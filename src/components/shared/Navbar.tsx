"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChartLine, BookOpen, Search, BarChart2, ClipboardList, LogIn, UserPlus } from "lucide-react";
import { cn } from "@/lib/utils";

interface NavbarProps {
  variant?: "public" | "auth";
  className?: string;
}

const navigation = [
  { name: "Terminal", href: "/", icon: ChartLine },
  { name: "Blog", href: "/blog", icon: BookOpen },
  { name: "Screeners", href: "/dashboard/screeners", icon: Search },
  { name: "Watchlist", href: "/dashboard/watchlist", icon: BarChart2 },
  { name: "Journal", href: "/dashboard/journal", icon: ClipboardList },
];

export default function Navbar({ variant = "public", className }: NavbarProps) {
  const pathname = usePathname();

  return (
    <header className={cn("border-b border-[rgb(var(--border))]/30 bg-[rgb(var(--bg))]/80 backdrop-blur-md sticky top-0 z-50", className)}>
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" aria-label="Navegación principal">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-8">
            <Link href="/" className="flex items-center gap-2 font-display font-bold text-xl" aria-label="Trading Lab Inicio">
              <div className="relative h-7 w-7">
                <ChartLine className="h-7 w-7 text-[rgb(var(--accent))]" />
                <div className="absolute -bottom-1 -right-1 h-2 w-2 rounded-full bg-[rgb(var(--accent))] animate-pulse" />
              </div>
              <span className="hidden sm:inline">Trading Lab</span>
            </Link>

            {variant === "public" && (
              <div className="hidden md:flex items-center gap-1">
                {navigation.map((item) => {
                  const isActive = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
                  return (
                    <Link
                      key={item.name}
                      href={item.href}
                      className={cn(
                        "px-3 py-2 text-sm font-medium transition-colors rounded-lg",
                        isActive
                          ? "text-[rgb(var(--accent))] bg-[rgb(var(--accent))]/0.08"
                          : "text-[rgb(var(--fg-muted))] hover:text-[rgb(var(--fg))] hover:bg-[rgb(var(--bg-panel))]"
                      )}
                      aria-current={isActive ? "page" : undefined}
                    >
                      {item.name}
                    </Link>
                  );
                })}
              </div>
            )}
          </div>

          <div className="flex items-center gap-4">
            {variant === "public" && (
              <>
                <Link
                  href="/login"
                  className="hidden sm:block text-sm font-medium text-[rgb(var(--fg-muted))] hover:text-[rgb(var(--fg))] transition-colors"
                >
                  Iniciar sesión
                </Link>
                <Link href="/register">
                  <span className="hidden sm:inline">
                    <button className="inline-flex items-center justify-center gap-2 rounded-md bg-[rgb(var(--accent))] px-4 py-2 text-sm font-medium text-[rgb(var(--bg))] hover:bg-[rgb(var(--accent))]/90 transition-colors">
                      <UserPlus className="h-4 w-4" />
                      Empezar Gratis
                    </button>
                  </span>
                  <span className="sm:hidden">
                    <button className="p-2 rounded-md bg-[rgb(var(--accent))] text-[rgb(var(--bg))] hover:bg-[rgb(var(--accent))]/90 transition-colors" aria-label="Empezar Gratis">
                      <UserPlus className="h-4 w-4" />
                    </button>
                  </span>
                </Link>
              </>
            )}
            {variant === "auth" && (
              <>
                <Link href="/" className="text-sm font-medium text-[rgb(var(--fg-muted))] hover:text-[rgb(var(--fg))] transition-colors">
                  ← Volver
                </Link>
              </>
            )}
          </div>
        </div>
      </nav>
    </header>
  );
}
