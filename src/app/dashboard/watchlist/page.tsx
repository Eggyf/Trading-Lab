"use client";

import { useState, useEffect } from "react";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogTrigger } from "@/components/ui/dialog";
import { Plus, Trash2, Search, Minus } from "lucide-react";
import { toast } from "sonner";
import { Toaster } from "@/components/ui/toaster";
import Sparkline from "@/components/charts/sparkline";
import { formatPrice, formatPercent, formatNumber, getColorForChange, cn } from "@/lib/utils";

const MOCK_QUOTES: Record<string, any> = {};

function generateMockHistory(basePrice: number, points = 30) {
  const history: { close: number }[] = [];
  let price = basePrice;
  for (let i = 0; i < points; i++) {
    const change = (Math.random() - 0.5) * 0.02;
    price = price * (1 + change);
    history.push({ close: parseFloat(price.toFixed(2)) });
  }
  return history;
}

function getMockQuote(symbol: string) {
  if (!MOCK_QUOTES[symbol]) {
    const basePrice = 50 + Math.random() * 450;
    const changePct = (Math.random() - 0.5) * 10;
    MOCK_QUOTES[symbol] = {
      symbol,
      price: parseFloat(basePrice.toFixed(2)),
      change: parseFloat((basePrice * changePct / 100).toFixed(2)),
      change_pct: parseFloat(changePct.toFixed(2)),
      volume: Math.floor(Math.random() * 50000000) + 1000000,
      history: generateMockHistory(basePrice),
    };
  }
  // Simulate real-time updates
  const variation = (Math.random() - 0.5) * 0.01;
  const quote = MOCK_QUOTES[symbol];
  quote.price = parseFloat((quote.price * (1 + variation)).toFixed(2));
  quote.change = parseFloat((quote.price * variation).toFixed(2));
  quote.change_pct = parseFloat((variation * 100).toFixed(2));
  // Append to history
  quote.history.push({ close: quote.price });
  if (quote.history.length > 30) quote.history.shift();
  return quote;
}

export default function WatchlistPage() {
  const [watchlists, setWatchlists] = useState<any[]>([]);
  const [activeWatchlist, setActiveWatchlist] = useState<string | null>(null);
  const [symbols, setSymbols] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  const [newWatchlistName, setNewWatchlistName] = useState("");
  const [addSymbol, setAddSymbol] = useState("");

  useEffect(() => {
    fetchWatchlists();
    // Simulate real-time updates
    const interval = setInterval(() => {
      setSymbols(prev => [...prev]); // Trigger re-render for price updates
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const fetchWatchlists = async () => {
    const supabase = createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;

    const { data, error } = await supabase
      .from("watchlists")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false });

    if (error) {
      toast.error("Error cargando watchlists");
    } else {
      setWatchlists(data || []);
      if (data?.[0] && !activeWatchlist) {
        setActiveWatchlist(data[0].id);
        setSymbols(data[0].symbols || []);
      }
    }
    setIsLoading(false);
  };

  const handleCreateWatchlist = async () => {
    if (!newWatchlistName.trim()) return;
    const supabase = createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;

    const { data, error } = await supabase
      .from("watchlists")
      .insert({ user_id: user.id, name: newWatchlistName.trim(), symbols: [] })
      .select()
      .single();

    if (error) {
      toast.error("Error creando watchlist");
    } else {
      toast.success("Watchlist creada");
      setWatchlists([data, ...watchlists]);
      setActiveWatchlist(data.id);
      setSymbols([]);
      setNewWatchlistName("");
      setShowCreateDialog(false);
    }
  };

  const handleAddSymbol = async () => {
    const symbol = addSymbol.toUpperCase().trim();
    if (!symbol || symbols.includes(symbol)) return;

    const supabase = createClient();
    const { error } = await supabase
      .from("watchlists")
      .update({ symbols: [...symbols, symbol], updated_at: new Date().toISOString() })
      .eq("id", activeWatchlist);

    if (error) {
      toast.error("Error añadiendo símbolo");
    } else {
      toast.success(`${symbol} añadido`);
      setSymbols([...symbols, symbol]);
      setAddSymbol("");
    }
  };

  const handleRemoveSymbol = async (symbol: string) => {
    const supabase = createClient();
    const { error } = await supabase
      .from("watchlists")
      .update({ symbols: symbols.filter(s => s !== symbol), updated_at: new Date().toISOString() })
      .eq("id", activeWatchlist);

    if (error) {
      toast.error("Error eliminando símbolo");
    } else {
      toast.success(`${symbol} eliminado`);
      setSymbols(symbols.filter(s => s !== symbol));
    }
  };

  const handleDeleteWatchlist = async (id: string) => {
    if (!confirm("¿Eliminar esta watchlist?")) return;
    const supabase = createClient();
    const { error } = await supabase.from("watchlists").delete().eq("id", id);
    if (error) {
      toast.error("Error eliminando watchlist");
    } else {
      toast.success("Watchlist eliminada");
      setWatchlists(watchlists.filter(w => w.id !== id));
      if (activeWatchlist === id) {
        setActiveWatchlist(watchlists[1]?.id || null);
        setSymbols(watchlists[1]?.symbols || []);
      }
    }
  };

  if (isLoading) {
    return <div className="flex items-center justify-center h-64"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" /></div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Watchlist</h1>
          <p className="text-muted-foreground mt-1">Sigue tus símbolos favoritos en tiempo real</p>
        </div>
        <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
          <DialogTrigger asChild>
            <Button variant="outline">
              <Plus className="h-4 w-4 mr-2" />
              Nueva Watchlist
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Crear Watchlist</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <Input
                placeholder="Mi Watchlist"
                value={newWatchlistName}
                onChange={(e) => setNewWatchlistName(e.target.value)}
                autoFocus
              />
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setShowCreateDialog(false)}>Cancelar</Button>
              <Button onClick={handleCreateWatchlist}>Crear</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {watchlists.length === 0 ? (
        <Card>
          <CardContent className="p-12 text-center">
            <Search className="h-12 w-12 text-muted-foreground/30 mx-auto mb-4" />
            <h3 className="text-lg font-medium mb-2">No tienes watchlists</h3>
            <p className="text-muted-foreground mb-6">Crea tu primera watchlist para seguir símbolos</p>
            <Button onClick={() => setShowCreateDialog(true)}>Crear Watchlist</Button>
          </CardContent>
        </Card>
      ) : (
        <>
          {/* Watchlist Tabs */}
          <div className="flex gap-2 overflow-x-auto pb-2">
            {watchlists.map((wl) => (
              <button
                key={wl.id}
                onClick={() => { setActiveWatchlist(wl.id); setSymbols(wl.symbols || []); }}
                className={cn(
                  "px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors",
                  activeWatchlist === wl.id
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                )}
              >
                {wl.name} <span className="ml-2 text-xs opacity-70">({wl.symbols?.length || 0})</span>
                <button
                  onClick={(e) => { e.stopPropagation(); handleDeleteWatchlist(wl.id); }}
                  className="ml-2 opacity-0 hover:opacity-100 transition-opacity"
                >
                  <Trash2 className="h-3 w-3" />
                </button>
              </button>
            ))}
          </div>

          {/* Add Symbol */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                Añadir Símbolo
                <div className="flex items-center gap-2">
                  <Input
                    placeholder="AAPL, BTC-USD, SPY..."
                    value={addSymbol}
                    onChange={(e) => setAddSymbol(e.target.value.toUpperCase())}
                    onKeyDown={(e) => e.key === "Enter" && handleAddSymbol()}
                    className="w-48"
                  />
                  <Button onClick={handleAddSymbol} disabled={!addSymbol.trim()}>
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
              </CardTitle>
            </CardHeader>
          </Card>

          {/* Symbols Table */}
          <Card>
            <CardContent className="p-0">
              {symbols.length === 0 ? (
                <div className="p-12 text-center">
                  <Search className="h-12 w-12 text-muted-foreground/30 mx-auto mb-4" />
                  <p className="text-muted-foreground">Añade símbolos usando el formulario de arriba</p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Símbolo</TableHead>
                        <TableHead>Precio</TableHead>
                        <TableHead>Cambio</TableHead>
                        <TableHead>Cambio %</TableHead>
                        <TableHead className="text-right">Volumen</TableHead>
                        <TableHead className="w-48">Gráfico</TableHead>
                        <TableHead></TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {symbols.map((symbol) => {
                        const quote = getMockQuote(symbol);
                        return (
                          <TableRow key={symbol}>
                            <TableCell className="font-medium">{symbol}</TableCell>
                            <TableCell className="font-mono font-medium">{formatPrice(quote.price)}</TableCell>
                            <TableCell className="font-mono">{quote.change >= 0 ? "+" : ""}{formatPrice(quote.change)}</TableCell>
                            <TableCell>
                              <span className={cn("font-medium", getColorForChange(quote.change_pct))}>
                                {quote.change_pct >= 0 ? "+" : ""}{quote.change_pct.toFixed(2)}%
                              </span>
                            </TableCell>
                            <TableCell className="text-right font-mono text-sm">{formatNumber(quote.volume)}</TableCell>
                            <TableCell className="w-48">
                              <Sparkline data={quote.history} className="mx-auto" />
                            </TableCell>
                            <TableCell>
                              <Button variant="ghost" size="icon" onClick={() => handleRemoveSymbol(symbol)}>
                                <Minus className="h-4 w-4" />
                              </Button>
                            </TableCell>
                          </TableRow>
                        );
                      })}
                    </TableBody>
                  </Table>
                </div>
              )}
            </CardContent>
          </Card>
        </>
      )}
      <Toaster />
    </div>
  );
}