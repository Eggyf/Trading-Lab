"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Loader2, Filter, Download, ChevronLeft, ChevronRight, Search, X, RefreshCw } from "lucide-react";
import { toast } from "sonner";
import { Toaster } from "@/components/ui/toaster";
import PriceChart from "@/components/charts/price-chart";
import { ScreenerResult, MarketDataCandle } from "@/types";
import { formatPrice, formatPercent, formatNumber, getColorForChange, cn } from "@/lib/utils";

const MOCK_SYMBOLS = [
  { symbol: "AAPL", name: "Apple Inc.", exchange: "NASDAQ", sector: "Technology" },
  { symbol: "MSFT", name: "Microsoft Corp.", exchange: "NASDAQ", sector: "Technology" },
  { symbol: "GOOGL", name: "Alphabet Inc.", exchange: "NASDAQ", sector: "Communication Services" },
  { symbol: "AMZN", name: "Amazon.com Inc.", exchange: "NASDAQ", sector: "Consumer Cyclical" },
  { symbol: "NVDA", name: "NVIDIA Corp.", exchange: "NASDAQ", sector: "Technology" },
  { symbol: "TSLA", name: "Tesla Inc.", exchange: "NASDAQ", sector: "Consumer Cyclical" },
  { symbol: "META", name: "Meta Platforms Inc.", exchange: "NASDAQ", sector: "Communication Services" },
  { symbol: "JPM", name: "JPMorgan Chase & Co.", exchange: "NYSE", sector: "Financial" },
  { symbol: "V", name: "Visa Inc.", exchange: "NYSE", sector: "Financial" },
  { symbol: "JNJ", name: "Johnson & Johnson", exchange: "NYSE", sector: "Healthcare" },
  { symbol: "WMT", name: "Walmart Inc.", exchange: "NYSE", sector: "Consumer Defensive" },
  { symbol: "PG", name: "Procter & Gamble Co.", exchange: "NYSE", sector: "Consumer Defensive" },
  { symbol: "MA", name: "Mastercard Inc.", exchange: "NYSE", sector: "Financial" },
  { symbol: "UNH", name: "UnitedHealth Group", exchange: "NYSE", sector: "Healthcare" },
  { symbol: "HD", name: "Home Depot Inc.", exchange: "NYSE", sector: "Consumer Cyclical" },
  { symbol: "BTC-USD", name: "Bitcoin", exchange: "CRYPTO", sector: "Cryptocurrency" },
  { symbol: "ETH-USD", name: "Ethereum", exchange: "CRYPTO", sector: "Cryptocurrency" },
  { symbol: "SPY", name: "SPDR S&P 500 ETF", exchange: "ARCA", sector: "ETF" },
  { symbol: "QQQ", name: "Invesco QQQ Trust", exchange: "NASDAQ", sector: "ETF" },
  { symbol: "IWM", name: "iShares Russell 2000 ETF", exchange: "ARCA", sector: "ETF" },
];

function generateMockData(filters: Record<string, any>): ScreenerResult[] {
  return MOCK_SYMBOLS.map((s, i) => {
    const basePrice = 50 + Math.random() * 450;
    const changePct = (Math.random() - 0.5) * 10;
    const change = basePrice * changePct / 100;
    const volume = Math.floor(Math.random() * 50000000) + 1000000;
    const avgVolume = Math.floor(Math.random() * 30000000) + 5000000;
    
    return {
      symbol: s.symbol,
      name: s.name,
      exchange: s.exchange,
      sector: s.sector,
      price: parseFloat(basePrice.toFixed(2)),
      change: parseFloat(change.toFixed(2)),
      change_pct: parseFloat(changePct.toFixed(2)),
      volume,
      avg_volume: avgVolume,
      market_cap: Math.floor(Math.random() * 2000000000000) + 1000000000,
      pe_ratio: Math.random() > 0.3 ? parseFloat((5 + Math.random() * 40).toFixed(1)) : null,
      dividend_yield: Math.random() > 0.5 ? parseFloat((Math.random() * 4).toFixed(2)) : null,
      rsi: parseFloat((20 + Math.random() * 60).toFixed(1)),
      macd: {
        value: parseFloat(String((Math.random() - 0.5) * 4)).toFixed(2) as unknown as number,
        signal: parseFloat(String((Math.random() - 0.5) * 4)).toFixed(2) as unknown as number,
        histogram: parseFloat(String((Math.random() - 0.5) * 2)).toFixed(2) as unknown as number,
      },
      sma_20: parseFloat((basePrice * (0.95 + Math.random() * 0.1)).toFixed(2)),
      sma_50: parseFloat((basePrice * (0.9 + Math.random() * 0.2)).toFixed(2)),
      sma_200: parseFloat((basePrice * (0.8 + Math.random() * 0.4)).toFixed(2)),
      last_updated: new Date().toISOString(),
    };
  });
}

function generateMockCandles(basePrice: number): MarketDataCandle[] {
  const candles: MarketDataCandle[] = [];
  let price = basePrice;
  const now = Date.now();
  const oneDay = 24 * 60 * 60 * 1000;

  for (let i = 90; i >= 0; i--) {
    const change = (Math.random() - 0.5) * 0.03;
    const open = price;
    const close = price * (1 + change);
    const high = Math.max(open, close) * (1 + Math.random() * 0.01);
    const low = Math.min(open, close) * (1 - Math.random() * 0.01);
    const volume = Math.floor(Math.random() * 50000000) + 5000000;

    candles.push({
      timestamp: now - i * oneDay,
      open: parseFloat(open.toFixed(2)),
      high: parseFloat(high.toFixed(2)),
      low: parseFloat(low.toFixed(2)),
      close: parseFloat(close.toFixed(2)),
      volume,
    });

    price = close;
  }

  return candles;
}

export default function ScreenerResultsPage() {
  const router = useRouter();
  const [results, setResults] = useState<ScreenerResult[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [sortConfig, setSortConfig] = useState<{ key: string; direction: "asc" | "desc" }>({ key: "change_pct", direction: "desc" });
  const [selectedSymbols, setSelectedSymbols] = useState<string[]>([]);
  const [selectedSymbol, setSelectedSymbol] = useState<ScreenerResult | null>(null);
  const [filters, setFilters] = useState<Record<string, any>>({});

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const filterParams: Record<string, any> = {};
    params.forEach((value, key) => {
      if (key !== "page" && key !== "preset") {
        try {
          filterParams[key] = JSON.parse(value);
        } catch {
          filterParams[key] = value;
        }
      }
    });
    setFilters(filterParams);
  }, []);

  const runScreener = useCallback(async () => {
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 800));
      const data = generateMockData(filters);
      setResults(data);
      setCurrentPage(1);
    } catch (error) {
      toast.error("Error al ejecutar screener");
    } finally {
      setIsLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    runScreener();
  }, [runScreener]);

  const handleSort = (key: string) => {
    setSortConfig(prev => ({
      key,
      direction: prev.key === key && prev.direction === "asc" ? "desc" : "asc",
    }));
  };

  const sortedResults = [...results].sort((a, b) => {
    const aVal = a[sortConfig.key as keyof ScreenerResult];
    const bVal = b[sortConfig.key as keyof ScreenerResult];
    if (aVal === null || aVal === undefined) return 1;
    if (bVal === null || bVal === undefined) return -1;
    const direction = sortConfig.direction === "asc" ? 1 : -1;
    return aVal > bVal ? direction : -direction;
  });

  const paginatedResults = sortedResults.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const totalPages = Math.ceil(sortedResults.length / pageSize);

  const handleExport = () => {
    const headers = ["Symbol", "Name", "Exchange", "Sector", "Price", "Change", "Change %", "Volume", "Avg Volume", "Market Cap", "P/E", "Div Yield", "RSI"];
    const rows = paginatedResults.map(r => [
      r.symbol, r.name, r.exchange, r.sector || "", r.price, r.change, r.change_pct + "%", r.volume, r.avg_volume,
      r.market_cap || "", r.pe_ratio || "", r.dividend_yield || "", r.rsi || ""
    ]);
    const csv = [headers.join(","), ...rows.map(r => r.join(","))].join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `screener-results-${new Date().toISOString().split("T")[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success("CSV descargado");
  };

  const toggleSelect = (symbol: string) => {
    setSelectedSymbols(prev => prev.includes(symbol) ? prev.filter(s => s !== symbol) : [...prev, symbol]);
  };

  const toggleSelectAll = () => {
    if (selectedSymbols.length === paginatedResults.length) {
      setSelectedSymbols([]);
    } else {
      setSelectedSymbols(paginatedResults.map(r => r.symbol));
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Resultados del Screener</h1>
          <p className="text-muted-foreground mt-1">
            {results.length} símbolo{results.length !== 1 ? "s" : ""} encontrado{results.length !== 1 ? "s" : ""}
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={handleExport} disabled={results.length === 0}>
            <Download className="h-4 w-4 mr-2" />
            Exportar CSV
          </Button>
          <Button variant="outline" onClick={runScreener} disabled={isLoading}>
            <RefreshCw className={cn("h-4 w-4 mr-2", isLoading && "animate-spin")} />
            Actualizar
          </Button>
        </div>
      </div>

      {/* Active Filters */}
      {Object.keys(filters).length > 0 && (
        <Card>
          <CardContent className="pt-6">
            <div className="flex flex-wrap items-center gap-2">
              <Filter className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm font-medium text-muted-foreground">Filtros activos:</span>
              {Object.entries(filters).filter(([, v]) => v !== undefined && v !== null && v !== "").map(([key, value]) => (
                <Badge key={key} variant="secondary" className="gap-1">
                  {key.replace(/_/g, " ")}: {typeof value === "object" ? JSON.stringify(value) : value}
                  <button onClick={() => {
                    const params = new URLSearchParams(window.location.search.slice(1));
                    params.delete(key);
                    router.push(`/dashboard/screeners/results?${params.toString()}`);
                  }} className="ml-1 hover:text-foreground">
                    <X className="h-3 w-3" />
                  </button>
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Gráfico del símbolo seleccionado */}
      {selectedSymbol && results.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Search className="h-4 w-4" />
              {selectedSymbol.symbol} — {selectedSymbol.exchange}
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0 pt-4">
            <div className="chart-container" style={{ height: 260 }}>
              <PriceChart
                symbol={selectedSymbol.symbol}
                candles={generateMockCandles(selectedSymbol.price)}
                timeframe="1d"
              />
            </div>
            <div className="flex items-center justify-between p-4 border-t border-[rgb(var(--border))]">
              <div className="flex items-center gap-3">
                <span className="font-mono font-medium text-[rgb(var(--fg))]">{formatPrice(selectedSymbol.price)}</span>
                <span
                  className={cn(
                    "font-mono font-medium",
                    selectedSymbol.change_pct >= 0 ? "text-[rgb(var(--accent))]" : "text-[rgb(var(--danger))]"
                  )}
                >
                  {selectedSymbol.change_pct >= 0 ? "+" : ""}{selectedSymbol.change_pct.toFixed(2)}%
                </span>
              </div>
              <div className="flex items-center gap-2 text-xs text-[rgb(var(--fg-muted))] font-mono">
                <span>Vol: {formatNumber(selectedSymbol.volume)}</span>
                <span>·</span>
                <span>P/E: {selectedSymbol.pe_ratio?.toFixed(1) || "—"}</span>
                <span>·</span>
                <span>RSI: {selectedSymbol.rsi?.toFixed(1) || "—"}</span>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Resultados de la tabla */}
      <Card>
        <CardContent className="p-0">
          {isLoading ? (
            <div className="flex items-center justify-center h-64">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          ) : results.length === 0 ? (
            <div className="flex flex-col items-center justify-center p-12 text-center">
              <Search className="h-12 w-12 text-muted-foreground/30 mb-4" />
              <h3 className="text-lg font-medium mb-2">No se encontraron resultados</h3>
              <p className="text-muted-foreground mb-4">Intenta ajustar tus filtros o ampliar los rangos</p>
              <Button variant="outline" onClick={() => router.back()}>
                <ChevronLeft className="h-4 w-4 mr-2" />
                Volver al Builder
              </Button>
            </div>
          ) : (
            <>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-12">
                        <input
                          type="checkbox"
                          checked={selectedSymbols.length === paginatedResults.length && paginatedResults.length > 0}
                          onChange={toggleSelectAll}
                          className="h-4 w-4 rounded border-border"
                        />
                      </TableHead>
                      <TableHead onClick={() => handleSort("symbol")} className="cursor-pointer select-none">
                        Símbolo <ChevronRight className="h-3 w-3 inline" />
                      </TableHead>
                      <TableHead onClick={() => handleSort("name")} className="cursor-pointer select-none hidden md:table-cell">
                        Nombre
                      </TableHead>
                      <TableHead onClick={() => handleSort("exchange")} className="cursor-pointer select-none hidden lg:table-cell">
                        Mercado
                      </TableHead>
                      <TableHead onClick={() => handleSort("sector")} className="cursor-pointer select-none hidden lg:table-cell">
                        Sector
                      </TableHead>
                      <TableHead onClick={() => handleSort("price")} className="cursor-pointer select-none text-right">
                        Precio
                      </TableHead>
                      <TableHead onClick={() => handleSort("change_pct")} className="cursor-pointer select-none text-right">
                        Cambio %
                      </TableHead>
                      <TableHead onClick={() => handleSort("volume")} className="cursor-pointer select-none text-right hidden sm:table-cell">
                        Volumen
                      </TableHead>
                      <TableHead onClick={() => handleSort("rsi")} className="cursor-pointer select-none text-right hidden md:table-cell">
                        RSI
                      </TableHead>
                      <TableHead onClick={() => handleSort("pe_ratio")} className="cursor-pointer select-none text-right hidden lg:table-cell">
                        P/E
                      </TableHead>
                      <TableHead className="w-12">Gráfico</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {paginatedResults.map((row) => (
                      <TableRow key={row.symbol}>
                        <TableCell className="w-12">
                          <input
                            type="checkbox"
                            checked={selectedSymbols.includes(row.symbol)}
                            onChange={() => toggleSelect(row.symbol)}
                            className="h-4 w-4 rounded border-border"
                          />
                        </TableCell>
                        <TableCell className="font-medium">
                          {row.symbol}
                        </TableCell>
                        <TableCell className="hidden md:table-cell max-w-[150px] truncate">
                          {row.name}
                        </TableCell>
                        <TableCell className="hidden lg:table-cell">
                          <Badge variant="outline" className="text-xs">{row.exchange}</Badge>
                        </TableCell>
                        <TableCell className="hidden lg:table-cell">
                          {row.sector && <Badge variant="outline" className="text-xs">{row.sector}</Badge>}
                        </TableCell>
                        <TableCell className="text-right font-mono font-medium">
                          {formatPrice(row.price)}
                        </TableCell>
                        <TableCell className="text-right font-mono">
                          <span className={getColorForChange(row.change_pct)}>
                            {row.change_pct >= 0 ? "+" : ""}{row.change_pct.toFixed(2)}%
                          </span>
                        </TableCell>
                        <TableCell className="text-right hidden sm:table-cell font-mono text-sm">
                          {formatNumber(row.volume)}
                        </TableCell>
                        <TableCell className="text-right hidden md:table-cell font-mono">
                          {row.rsi !== null ? row.rsi.toFixed(1) : "—"}
                        </TableCell>
                        <TableCell className="text-right hidden lg:table-cell font-mono">
                          {row.pe_ratio !== null ? row.pe_ratio.toFixed(1) : "—"}
                        </TableCell>
                        <TableCell className="w-40">
                          <div className="flex items-end gap-1 h-16">
                            <span className="text-[10px] text-[rgb(var(--fg-subtle))]">90d</span>
                            <div
                              className="sparkline"
                              style={{
                                backgroundImage: `linear-gradient(to top, ${row.change_pct >= 0 ? "rgb(16 185 129 / 0.15)" : "rgb(239 68 68 / 0.15)"} 0%, transparent 100%)`,
                              }}
                            />
                          </div>
                        </TableCell>
                        <TableCell className="w-12 text-right">
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => setSelectedSymbol(row)}
                            className={selectedSymbol?.symbol === row.symbol ? "text-[rgb(var(--accent))]" : "text-[rgb(var(--fg-muted))]"}
                            title="Ver gráfico"
                          >
                            <Search className="h-4 w-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex items-center justify-between p-4 border-t">
                  <div className="text-sm text-muted-foreground">
                    Mostrando {(currentPage - 1) * pageSize + 1} a {Math.min(currentPage * pageSize, results.length)} de {results.length} resultados
                  </div>
                  <div className="flex items-center gap-2">
                    <Select value={pageSize.toString()} onValueChange={(v) => { setPageSize(parseInt(v)); setCurrentPage(1); }}>
                      <SelectTrigger className="w-[100px]">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="10">10 por página</SelectItem>
                        <SelectItem value="20">20 por página</SelectItem>
                        <SelectItem value="50">50 por página</SelectItem>
                        <SelectItem value="100">100 por página</SelectItem>
                      </SelectContent>
                    </Select>
                    <Button variant="outline" size="icon" onClick={() => setCurrentPage(p => Math.max(1, p - 1))} disabled={currentPage === 1}>
                      <ChevronLeft className="h-4 w-4" />
                    </Button>
                    <span className="text-sm px-2">{currentPage} / {totalPages}</span>
                    <Button variant="outline" size="icon" onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages}>
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              )}
            </>
          )}
        </CardContent>
      </Card>

      <Toaster />
    </div>
  );
}