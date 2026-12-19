import { NextRequest, NextResponse } from "next/server";

const TWELVE_DATA_API_KEY = process.env.TWELVE_DATA_API_KEY;
const ALPHA_VANTAGE_API_KEY = process.env.ALPHA_VANTAGE_API_KEY;

const BASE_URLS = {
  twelve_data: "https://api.twelvedata.com",
  alpha_vantage: "https://www.alphavantage.co/query",
};

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const action = searchParams.get("action");
  const symbol = searchParams.get("symbol");
  const interval = searchParams.get("interval") || "1day";
  const outputsize = searchParams.get("outputsize") || "100";

  if (!symbol) {
    return NextResponse.json({ error: "Symbol requerido" }, { status: 400 });
  }

  try {
    let data: any;

    switch (action) {
      case "quote":
        data = await fetchQuote(symbol);
        break;
      case "time_series":
        data = await fetchTimeSeries(symbol, interval, outputsize);
        break;
      case "search":
        data = await searchSymbols(searchParams.get("query") || "");
        break;
      default:
        return NextResponse.json({ error: "Acción no válida" }, { status: 400 });
    }

    return NextResponse.json(data);
  } catch (error) {
    console.error("Market data error:", error);
    return NextResponse.json({ error: "Error obteniendo datos de mercado" }, { status: 500 });
  }
}

async function fetchQuote(symbol: string) {
  // Try Twelve Data first
  if (TWELVE_DATA_API_KEY) {
    try {
      const response = await fetch(
        `${BASE_URLS.twelve_data}/quote?symbol=${symbol}&apikey=${TWELVE_DATA_API_KEY}`
      );
      const data = await response.json();
      if (data.code !== 400 && data.code !== 429) {
        return {
          source: "twelve_data",
          symbol: data.symbol,
          price: parseFloat(data.close),
          change: parseFloat(data.change),
          change_pct: parseFloat(data.percent_change),
          volume: parseInt(data.volume),
          timestamp: Date.now(),
        };
      }
    } catch (e) {
      console.warn("Twelve Data quote failed:", e);
    }
  }

  // Fallback to Alpha Vantage
  if (ALPHA_VANTAGE_API_KEY) {
    try {
      const response = await fetch(
        `${BASE_URLS.alpha_vantage}?function=GLOBAL_QUOTE&symbol=${symbol}&apikey=${ALPHA_VANTAGE_API_KEY}`
      );
      const data = await response.json();
      const quote = data["Global Quote"];
      if (quote) {
        return {
          source: "alpha_vantage",
          symbol: quote["01. symbol"],
          price: parseFloat(quote["05. price"]),
          change: parseFloat(quote["09. change"]),
          change_pct: parseFloat(quote["10. change percent"].replace("%", "")),
          volume: parseInt(quote["06. volume"]),
          timestamp: Date.now(),
        };
      }
    } catch (e) {
      console.warn("Alpha Vantage quote failed:", e);
    }
  }

  // Mock fallback for development
  return getMockQuote(symbol);
}

async function fetchTimeSeries(symbol: string, interval: string, outputsize: string) {
  // Map interval to provider format
  const tdInterval = intervalMapTwelveData[interval] || "1day";
  const avInterval = intervalMapAlphaVantage[interval] || "daily";

  // Try Twelve Data
  if (TWELVE_DATA_API_KEY) {
    try {
      const response = await fetch(
        `${BASE_URLS.twelve_data}/time_series?symbol=${symbol}&interval=${tdInterval}&outputsize=${outputsize}&apikey=${TWELVE_DATA_API_KEY}`
      );
      const data = await response.json();
      if (data.values) {
        return {
          source: "twelve_data",
          symbol: data.meta.symbol,
          interval: data.meta.interval,
          candles: data.values.map((v: any) => ({
            timestamp: new Date(v.datetime).getTime(),
            open: parseFloat(v.open),
            high: parseFloat(v.high),
            low: parseFloat(v.low),
            close: parseFloat(v.close),
            volume: parseInt(v.volume),
          })).reverse(),
        };
      }
    } catch (e) {
      console.warn("Twelve Data time_series failed:", e);
    }
  }

  // Fallback to Alpha Vantage
  if (ALPHA_VANTAGE_API_KEY) {
    try {
      const response = await fetch(
        `${BASE_URLS.alpha_vantage}?function=TIME_SERIES_${avInterval.toUpperCase()}&symbol=${symbol}&outputsize=${outputsize}&apikey=${ALPHA_VANTAGE_API_KEY}`
      );
      const data = await response.json();
      const timeSeriesKey = Object.keys(data).find(k => k.includes("Time Series"));
      if (timeSeriesKey && data[timeSeriesKey]) {
        const series = data[timeSeriesKey];
        return {
          source: "alpha_vantage",
          symbol,
          interval,
          candles: Object.entries(series).map(([date, values]: [string, any]) => ({
            timestamp: new Date(date).getTime(),
            open: parseFloat(values["1. open"]),
            high: parseFloat(values["2. high"]),
            low: parseFloat(values["3. low"]),
            close: parseFloat(values["4. close"]),
            volume: parseInt(values["5. volume"] || values["6. volume"]),
          })).reverse(),
        };
      }
    } catch (e) {
      console.warn("Alpha Vantage time_series failed:", e);
    }
  }

  // Mock fallback
  return getMockTimeSeries(symbol, interval, parseInt(outputsize));
}

async function searchSymbols(query: string) {
  if (!query || query.length < 1) return { results: [] };

  // Try Twelve Data
  if (TWELVE_DATA_API_KEY) {
    try {
      const response = await fetch(
        `${BASE_URLS.twelve_data}/symbol_search?symbol=${query}&apikey=${TWELVE_DATA_API_KEY}`
      );
      const data = await response.json();
      if (data.data) {
        return {
          source: "twelve_data",
          results: data.data.map((item: any) => ({
            symbol: item.symbol,
            name: item.name,
            exchange: item.exchange,
            type: item.type,
            currency: item.currency,
          })),
        };
      }
    } catch (e) {
      console.warn("Twelve Data search failed:", e);
    }
  }

  // Mock fallback
  return { source: "mock", results: getMockSearchResults(query) };
}

// Mock data for development
function getMockQuote(symbol: string) {
  const basePrice = 50 + Math.random() * 450;
  const changePct = (Math.random() - 0.5) * 10;
  return {
    source: "mock",
    symbol,
    price: parseFloat(basePrice.toFixed(2)),
    change: parseFloat((basePrice * changePct / 100).toFixed(2)),
    change_pct: parseFloat(changePct.toFixed(2)),
    volume: Math.floor(Math.random() * 50000000) + 1000000,
    timestamp: Date.now(),
  };
}

function getMockTimeSeries(symbol: string, interval: string, count: number) {
  const candles = [];
  let price = 100 + Math.random() * 200;
  const now = Date.now();
  const intervalMs = getIntervalMs(interval);

  for (let i = count; i >= 0; i--) {
    const change = (Math.random() - 0.5) * 0.05;
    price = price * (1 + change);
    const open = price * (1 + (Math.random() - 0.5) * 0.01);
    const high = Math.max(open, price) * (1 + Math.random() * 0.02);
    const low = Math.min(open, price) * (1 - Math.random() * 0.02);
    const volume = Math.floor(Math.random() * 10000000) + 500000;

    candles.push({
      timestamp: now - i * intervalMs,
      open: parseFloat(open.toFixed(2)),
      high: parseFloat(high.toFixed(2)),
      low: parseFloat(low.toFixed(2)),
      close: parseFloat(price.toFixed(2)),
      volume,
    });
  }

  return { source: "mock", symbol, interval, candles };
}

function getMockSearchResults(query: string) {
  const allSymbols = [
    { symbol: "AAPL", name: "Apple Inc.", exchange: "NASDAQ", type: "stock", currency: "USD" },
    { symbol: "MSFT", name: "Microsoft Corp.", exchange: "NASDAQ", type: "stock", currency: "USD" },
    { symbol: "GOOGL", name: "Alphabet Inc.", exchange: "NASDAQ", type: "stock", currency: "USD" },
    { symbol: "AMZN", name: "Amazon.com Inc.", exchange: "NASDAQ", type: "stock", currency: "USD" },
    { symbol: "NVDA", name: "NVIDIA Corp.", exchange: "NASDAQ", type: "stock", currency: "USD" },
    { symbol: "TSLA", name: "Tesla Inc.", exchange: "NASDAQ", type: "stock", currency: "USD" },
    { symbol: "BTC-USD", name: "Bitcoin", exchange: "CRYPTO", type: "crypto", currency: "USD" },
    { symbol: "ETH-USD", name: "Ethereum", exchange: "CRYPTO", type: "crypto", currency: "USD" },
    { symbol: "SPY", name: "SPDR S&P 500 ETF", exchange: "ARCA", type: "etf", currency: "USD" },
    { symbol: "QQQ", name: "Invesco QQQ Trust", exchange: "NASDAQ", type: "etf", currency: "USD" },
  ];
  return allSymbols.filter(s => 
    s.symbol.toLowerCase().includes(query.toLowerCase()) ||
    s.name.toLowerCase().includes(query.toLowerCase())
  ).slice(0, 10);
}

function getIntervalMs(interval: string): number {
  const map: Record<string, number> = {
    "1m": 60000, "5m": 300000, "15m": 900000, "30m": 1800000,
    "1h": 3600000, "4h": 14400000, "1d": 86400000, "1w": 604800000,
  };
  return map[interval] || 86400000;
}

const intervalMapTwelveData: Record<string, string> = {
  "1m": "1min", "5m": "5min", "15m": "15min", "30m": "30min",
  "1h": "1h", "4h": "4h", "1d": "1day", "1w": "1week",
};

const intervalMapAlphaVantage: Record<string, string> = {
  "1m": "intraday", "5m": "intraday", "15m": "intraday", "30m": "intraday",
  "1h": "intraday", "4h": "intraday", "1d": "daily", "1w": "weekly",
};