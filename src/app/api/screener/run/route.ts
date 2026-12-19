import { createServerClient } from "@supabase/ssr";
import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { ScreenerFilters, ScreenerResult } from "@/types";

export async function POST(request: NextRequest) {
  try {
    const cookieStore = await cookies();
    const supabase = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      {
        cookies: {
          get(name: string) {
            return cookieStore.get(name)?.value;
          },
          set(name: string, value: string, options: any) {
            cookieStore.set({ name, value, ...options });
          },
          remove(name: string, options: any) {
            cookieStore.set({ name, value: "", ...options });
          },
        },
      }
    );

    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      return NextResponse.json({ error: "No autorizado" }, { status: 401 });
    }

    const body = await request.json();
    const { filters, logic = "AND", limit = 100, offset = 0 } = body as { filters: ScreenerFilters; logic?: "AND" | "OR"; limit?: number; offset?: number };

    // TODO: Implementar motor de screener real con datos de Twelve Data / Alpha Vantage
    // Por ahora devolvemos datos mock para desarrollo
    const mockResults = generateMockResults(filters, logic);
    
    const paginatedResults = mockResults.slice(offset, offset + limit);

    return NextResponse.json({
      results: paginatedResults,
      total: mockResults.length,
      limit,
      offset,
      hasMore: offset + limit < mockResults.length,
    });
  } catch (error) {
    console.error("Screener error:", error);
    return NextResponse.json({ error: "Error interno del servidor" }, { status: 500 });
  }
}

function generateMockResults(filters: ScreenerFilters, logic: "AND" | "OR"): ScreenerResult[] {
  const symbols = [
    "AAPL", "MSFT", "GOOGL", "AMZN", "NVDA", "TSLA", "META", "JPM", "V", "JNJ",
    "WMT", "PG", "MA", "UNH", "HD", "BTC-USD", "ETH-USD", "SPY", "QQQ", "IWM",
    "ADBE", "NFLX", "CRM", "ORCL", "INTC", "AMD", "PYPL", "UBER", "SHOP", "SQ",
  ];

  return symbols.map((symbol, i) => {
    const basePrice = 50 + Math.random() * 450;
    const changePct = (Math.random() - 0.5) * 15;
    const change = basePrice * changePct / 100;
    const volume = Math.floor(Math.random() * 80000000) + 500000;
    const avgVolume = Math.floor(Math.random() * 40000000) + 1000000;
    const rsi = 15 + Math.random() * 70;
    const macdVal = (Math.random() - 0.5) * 5;
    const macdSignal = (Math.random() - 0.5) * 5;
    
    const passesPrice = !filters.price_min || basePrice >= filters.price_min;
    const passesRsi = (!filters.rsi_min || rsi >= filters.rsi_min) && (!filters.rsi_max || rsi <= filters.rsi_max);
    const passesVolume = !filters.volume_vs_avg_min || (volume / avgVolume) >= filters.volume_vs_avg_min;
    const passesMacd = !filters.macd_signal || 
      (filters.macd_signal === "bullish" && macdVal > macdSignal) ||
      (filters.macd_signal === "bearish" && macdVal < macdSignal);

    const conditions = [passesPrice, passesRsi, passesVolume, passesMacd].filter(c => c !== undefined);
    const matches = logic === "AND" ? conditions.every(c => c) : conditions.some(c => c);

    if (!matches) return null;

    return {
      symbol,
      name: getCompanyName(symbol),
      exchange: getExchange(symbol),
      sector: getSector(symbol),
      price: parseFloat(basePrice.toFixed(2)),
      change: parseFloat(change.toFixed(2)),
      change_pct: parseFloat(changePct.toFixed(2)),
      volume,
      avg_volume: avgVolume,
      market_cap: Math.floor(Math.random() * 2500000000000) + 500000000,
      pe_ratio: Math.random() > 0.2 ? parseFloat((5 + Math.random() * 50).toFixed(1)) : null,
      dividend_yield: Math.random() > 0.6 ? parseFloat((Math.random() * 5).toFixed(2)) : null,
      rsi: parseFloat(rsi.toFixed(1)),
      macd: { value: macdVal, signal: macdSignal, histogram: macdVal - macdSignal },
      sma_20: parseFloat((basePrice * (0.95 + Math.random() * 0.1)).toFixed(2)),
      sma_50: parseFloat((basePrice * (0.9 + Math.random() * 0.2)).toFixed(2)),
      sma_200: parseFloat((basePrice * (0.8 + Math.random() * 0.4)).toFixed(2)),
      last_updated: new Date().toISOString(),
    };
  }).filter((r): r is NonNullable<typeof r> => r !== null) as ScreenerResult[];
}

function getCompanyName(symbol: string): string {
  const names: Record<string, string> = {
    "AAPL": "Apple Inc.", "MSFT": "Microsoft Corp.", "GOOGL": "Alphabet Inc.",
    "AMZN": "Amazon.com Inc.", "NVDA": "NVIDIA Corp.", "TSLA": "Tesla Inc.",
    "META": "Meta Platforms Inc.", "JPM": "JPMorgan Chase & Co.", "V": "Visa Inc.",
    "JNJ": "Johnson & Johnson", "WMT": "Walmart Inc.", "PG": "Procter & Gamble Co.",
    "MA": "Mastercard Inc.", "UNH": "UnitedHealth Group", "HD": "Home Depot Inc.",
    "BTC-USD": "Bitcoin", "ETH-USD": "Ethereum", "SPY": "SPDR S&P 500 ETF",
    "QQQ": "Invesco QQQ Trust", "IWM": "iShares Russell 2000 ETF",
  };
  return names[symbol] || symbol;
}

function getExchange(symbol: string): string {
  if (["BTC-USD", "ETH-USD"].includes(symbol)) return "CRYPTO";
  if (["SPY", "QQQ", "IWM"].includes(symbol)) return "ARCA";
  return "NASDAQ";
}

function getSector(symbol: string): string {
  const sectors: Record<string, string> = {
    "AAPL": "Technology", "MSFT": "Technology", "GOOGL": "Communication Services",
    "AMZN": "Consumer Cyclical", "NVDA": "Technology", "TSLA": "Consumer Cyclical",
    "META": "Communication Services", "JPM": "Financial", "V": "Financial",
    "JNJ": "Healthcare", "WMT": "Consumer Defensive", "PG": "Consumer Defensive",
    "MA": "Financial", "UNH": "Healthcare", "HD": "Consumer Cyclical",
    "BTC-USD": "Cryptocurrency", "ETH-USD": "Cryptocurrency", "SPY": "ETF",
    "QQQ": "ETF", "IWM": "ETF",
  };
  return sectors[symbol] || "Unknown";
}