export interface UserProfile {
  id: string;
  username: string | null;
  plan: "free" | "pro";
  created_at: string;
  updated_at: string;
}

export interface ScreenerPreset {
  id: string;
  user_id: string;
  name: string;
  filters: ScreenerFilters;
  created_at: string;
  updated_at: string;
}

export interface ScreenerFilters {
  // Price filters
  price_min?: number;
  price_max?: number;
  price_change_pct_min?: number;
  price_change_pct_max?: number;
  
  // Volume filters
  volume_min?: number;
  volume_max?: number;
  volume_vs_avg_min?: number; // ratio vs average volume
  
  // Technical indicators
  rsi_min?: number;
  rsi_max?: number;
  macd_signal?: "bullish" | "bearish" | "neutral";
  sma_above?: ("SMA20" | "SMA50" | "SMA200")[];
  sma_below?: ("SMA20" | "SMA50" | "SMA200")[];
  ema_above?: ("EMA9" | "EMA21" | "EMA50")[];
  ema_below?: ("EMA9" | "EMA21" | "EMA50")[];
  
  // Market cap
  market_cap_min?: number;
  market_cap_max?: number;
  
  // Fundamental
  pe_ratio_min?: number;
  pe_ratio_max?: number;
  dividend_yield_min?: number;
  
  // Sector/Exchange
  sectors?: string[];
  exchanges?: string[];
  
  // Custom conditions (for advanced users)
  custom_conditions?: CustomCondition[];
}

export interface CustomCondition {
  id: string;
  indicator: string;
  operator: ">" | "<" | ">=" | "<=" | "=" | "crosses_above" | "crosses_below";
  value: number | string;
  timeframe?: "1m" | "5m" | "15m" | "1h" | "4h" | "1d" | "1w";
}

export interface ScreenerResult {
  symbol: string;
  name: string;
  exchange: string;
  sector: string | null;
  price: number;
  change: number;
  change_pct: number;
  volume: number;
  avg_volume: number;
  market_cap: number | null;
  pe_ratio: number | null;
  dividend_yield: number | null;
  rsi: number | null;
  macd: { value: number; signal: number; histogram: number } | null;
  sma_20: number | null;
  sma_50: number | null;
  sma_200: number | null;
  last_updated: string;
}

export interface MarketDataQuote {
  symbol: string;
  price: number;
  change: number;
  change_pct: number;
  volume: number;
  timestamp: number;
}

export interface MarketDataCandle {
  timestamp: number;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

export interface Article {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content_mdx: string;
  category: ArticleCategory;
  tags: string[];
  published: boolean;
  published_at: string | null;
  created_at: string;
  updated_at: string;
  author_id: string | null;
  cover_image: string | null;
  reading_time: number;
}

export type ArticleCategory = 
  | "analisis" 
  | "estrategia" 
  | "psicologia" 
  | "herramientas" 
  | "educacion" 
  | "mercado";

export interface Watchlist {
  id: string;
  user_id: string;
  name: string;
  symbols: string[];
  created_at: string;
  updated_at: string;
}

export interface WatchlistItem {
  symbol: string;
  name: string;
  price: number;
  change: number;
  change_pct: number;
  volume: number;
}

export interface TradingJournalEntry {
  id: string;
  user_id: string;
  symbol: string;
  side: "long" | "short";
  entry_price: number;
  exit_price: number | null;
  quantity: number;
  entry_date: string;
  exit_date: string | null;
  pnl: number | null;
  pnl_pct: number | null;
  fees: number;
  notes: string | null;
  tags: string[];
  screenshots: string[];
  created_at: string;
  updated_at: string;
}

export interface Alert {
  id: string;
  user_id: string;
  symbol: string;
  condition: "price_above" | "price_below" | "rsi_above" | "rsi_below" | "volume_spike" | "macd_cross";
  value: number;
  triggered: boolean;
  triggered_at: string | null;
  created_at: string;
}

export type Timeframe = "1m" | "5m" | "15m" | "30m" | "1h" | "4h" | "1d" | "1w" | "1M";

export interface ChartData {
  symbol: string;
  timeframe: Timeframe;
  candles: MarketDataCandle[];
  indicators: {
    sma_20?: number[];
    sma_50?: number[];
    sma_200?: number[];
    ema_9?: number[];
    ema_21?: number[];
    rsi?: number[];
    macd?: { value: number; signal: number; histogram: number }[];
  };
}