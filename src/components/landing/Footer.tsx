"use client";

import Link from "next/link";
import { ChartLine } from "lucide-react";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 font-bold text-xl mb-4">
              <div className="relative h-7 w-7">
                <ChartLine className="h-7 w-7 text-[rgb(var(--accent))]" />
                <div className="absolute -bottom-1 -right-1 h-2 w-2 rounded-full bg-[rgb(var(--accent))] animate-pulse" />
              </div>
              <span>Trading Lab</span>
            </Link>
            <p className="text-sm text-[rgb(var(--fg-muted))] max-w-xs mb-6 leading-relaxed">
              Terminal financiera para traders e inversores serios. Construido con transparencia y sin conflictos de interés.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-[rgb(var(--fg-muted))] hover:text-[rgb(var(--accent))] transition-colors" aria-label="Twitter">
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.915L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
              </a>
              <a href="#" className="text-[rgb(var(--fg-muted))] hover:text-[rgb(var(--accent))] transition-colors" aria-label="GitHub">
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/></svg>
              </a>
              <a href="#" className="text-[rgb(var(--fg-muted))] hover:text-[rgb(var(--accent))] transition-colors" aria-label="Discord">
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.442.75-.692 1.125-.056.08-.117.164-.18.243l-.182.24a.117.117 0 0 1-.172.047.082.082 0 0 1-.058-.127c-.294-.873-.75-1.666-1.364-2.32a.077.077 0 0 0-.032-.028.071.071 0 0 0-.052 0 .079.079 0 0 0-.033.027 20.285 20.285 0 0 0-5.756 1.74.077.077 0 0 1-.089-.047.063.063 0 0 1-.004-.097 1.886 1.886 0 0 1 .373-.3c.866-1.02 1.893-1.92 3.049-2.688a.077.077 0 0 1 .07-.008c.029 0 .058.01.085.03.583.397 1.18.816 1.787 1.258a.071.071 0 0 1 .024.073.697.697 0 0 1-1.004.84 71.831 71.831 0 0 0-7.609 4.326.077.077 0 0 1-.12-.04.061.061 0 0 1 .007-.103c.482-.736 1.099-1.384 1.826-1.97.418-.334.867-.627 1.338-.894a.077.077 0 0 1 .131-.024c.043.01.084.037.118.078 1.778 1.72 3.222 3.88 4.272 6.324a.077.077 0 0 1-.027.123c-1.733-.863-3.79-1.36-6.009-1.36s-4.32.51-6.112 1.41a.077.077 0 0 1-.101-.003.06.06 0 0 1-.014-.1.53.53 0 0 1 .128-.35 8.584 8.584 0 0 1 1.727-2.357.076.076 0 0 1 .089-.037c.032 0 .063.008.092.023a8.47 8.47 0 0 1 6.543 3.01.077.077 0 0 1 .013.114.061.061 0 0 1-.09.037c-1.339-.678-2.773-1.13-4.278-1.364a.061.061 0 0 0-.086-.004.077.077 0 0 0-.03.116 9.103 9.103 0 0 0 2.862 7.097.077.077 0 0 1-.027.123c-3.076-1.083-5.602-3.42-7.127-6.93a.077.077 0 0 1 .007-.132.061.061 0 0 1 .097.014c.58.497 1.223.93 1.903 1.307a.077.077 0 0 1 .004.113.061.061 0 0 1-.086.034 13.15 13.15 0 0 1-2.167-.662.077.077 0 0 1-.037-.127 12.227 12.227 0 0 1 .544-.97.076.076 0 0 1 .114-.025.072.072 0 0 1 .047.012c.413.177.838.338 1.268.485a.06.06 0 0 0 .072-.004.077.077 0 0 0 .018-.116c-.547-1.583-.807-3.22-.807-4.902 0-.46.075-.914.213-1.346a.061.061 0 0 1 .024-.08.077.077 0 0 1 .117-.014c.328.06.657.148.98.262a20.162 20.162 0 0 1 5.698 1.834.062.062 0 0 1 .032.094.079.079 0 0 1-.109.067 18.07 18.07 0 0 1-2.956.948.064.064 0 0 0-.046.021.076.076 0 0 1-.114.027.063.063 0 0 1-.015-.102c.31-1.08.87-2.076 1.67-2.976a.077.077 0 0 1 .117-.047c.035 0 .07.01.102.03.49.297.952.645 1.384 1.028a.062.062 0 0 0 .074 0 .076.076 0 0 0 .023-.11c.482-1.696.66-3.473.66-5.286 0-.286-.024-.57-.068-.85a.071.071 0 0 1 .013-.097.072.072 0 0 1 .098-.008 11.261 11.261 0 0 1 1.314.52.077.077 0 0 1 .045.112.059.059 0 0 1-.087.058c-.658.482-1.357.908-2.086 1.282a.077.077 0 0 1-.125.01c-.036-.01-.07-.027-.104-.05a16.284 16.284 0 0 0-1.134-1.212.077.077 0 0 1-.014-.126.059.059 0 0 1 .079-.056 8.679 8.679 0 0 1 3.527-.92c1.113 0 2.186.256 3.143.714a.077.077 0 0 1 .026.121.058.058 0 0 1-.087.047 8.495 8.495 0 0 0-2.737-.503.077.077 0 0 1-.07-.07.059.059 0 0 1 .046-.084c.89-.84 1.886-1.586 2.97-2.227a.077.077 0 0 1 .12-.007.06.06 0 0 1 .047.021 4.656 4.656 0 0 1 1.48.57.078.078 0 0 1 .007.123.061.061 0 0 1-.085.038 7.304 7.304 0 0 0-1.425.7.077.077 0 0 1-.123-.01.062.062 0 0 1-.014-.103c.485-1.444 1.198-2.767 2.128-3.93a.077.077 0 0 1 .114-.048.059.059 0 0 1 .054.01 13.526 13.526 0 0 1 4.272 2.537.077.077 0 0 1-.004.127.06.06 0 0 1-.084.028c-1.733-1.176-3.672-1.923-5.756-2.167a.077.077 0 0 0-.12-.012.058.058 0 0 0-.064.066.076.076 0 0 0 .033.102c1.71 1.783 2.862 4.076 3.263 6.692a.077.077 0 0 1-.004.127.059.059 0 0 1-.086.038c-2.607-1.573-5.526-2.694-8.602-2.694-3.01 0-5.876 1.121-8.427 2.694a.061.061 0 0 1-.086-.038.077.077 0 0 1-.003-.127c.368-2.678 1.582-5.032 3.354-6.869a.077.077 0 0 1 .123-.01.058.058 0 0 1 .05.006c1.384.69 2.687 1.51 3.86 2.438a.062.062 0 0 0 .07-.01.077.077 0 0 0 .018-.116z"/></svg>
              </a>
            </div>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-[rgb(var(--fg))]">Producto</h4>
            <ul className="space-y-2 text-sm text-[rgb(var(--fg-muted))]">
              <li><Link href="/dashboard/screeners" className="hover:text-[rgb(var(--accent))] transition-colors">Screeners</Link></li>
              <li><Link href="/dashboard/watchlist" className="hover:text-[rgb(var(--accent))] transition-colors">Watchlists</Link></li>
              <li><Link href="/dashboard/journal" className="hover:text-[rgb(var(--accent))] transition-colors">Trading Journal</Link></li>
              <li><Link href="#pricing" className="hover:text-[rgb(var(--accent))] transition-colors">Precios</Link></li>
              <li><Link href="/blog" className="hover:text-[rgb(var(--accent))] transition-colors">Blog</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-[rgb(var(--fg))]">Empresa</h4>
            <ul className="space-y-2 text-sm text-[rgb(var(--fg-muted))]">
              <li><Link href="#about" className="hover:text-[rgb(var(--accent))] transition-colors">Sobre nosotros</Link></li>
              <li><Link href="#contact" className="hover:text-[rgb(var(--accent))] transition-colors">Contacto</Link></li>
              <li><Link href="#privacy" className="hover:text-[rgb(var(--accent))] transition-colors">Privacidad</Link></li>
              <li><Link href="#terms" className="hover:text-[rgb(var(--accent))] transition-colors">Términos</Link></li>
            </ul>
          </div>
        </div>
        <div className="my-8 h-px bg-gradient-to-r from-transparent via-[rgb(var(--border))] to-transparent" />
        <p className="text-center text-sm text-[rgb(var(--fg-subtle))]/70">
          © {new Date().getFullYear()} Trading Lab. Todos los derechos reservados.
          <br />
          <span className="mono-sm">Contenido educativo, no es asesoramiento financiero. Opera bajo tu propia responsabilidad.</span>
        </p>
      </div>
    </footer>
  );
}
