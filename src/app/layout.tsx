import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
  preload: true,
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  preload: true,
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
  preload: true,
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "Trading Lab — Terminal para Traders",
    template: "%s | Trading Lab",
  },
  description: "Screeners, journal, watchlist y análisis técnico en una terminal financiera. Datos en tiempo real, sin ruido.",
  keywords: ["trading", "screener", "journal", "watchlist", "análisis técnico", "acciones", "crypto", "forex"],
  authors: [{ name: "Trading Lab" }],
  creator: "Trading Lab",
  publisher: "Trading Lab",
  robots: "index, follow",
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: "https://trading-lab.vercel.app",
    siteName: "Trading Lab",
    title: "Trading Lab — Terminal para Traders",
    description: "Screeners, journal, watchlist y análisis técnico en una terminal financiera.",
  },
  twitter: { card: "summary_large_image", title: "Trading Lab", description: "Terminal financiera para traders" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7f9fb" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0c10" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" suppressHydrationWarning className="scroll-smooth">
      <head />
      <body className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} antialiased`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}