"use client";

import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogTrigger } from "@/components/ui/dialog";
import { Plus, Minus, Trash2, Save, ChevronRight, ChevronLeft, Filter, X, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { Toaster } from "@/components/ui/toaster";
import { ScreenerFilters, CustomCondition } from "@/types";
import { cn } from "@/lib/utils";

const INDICATOR_OPTIONS = [
  { value: "rsi", label: "RSI (14)", category: "Momentum" },
  { value: "macd", label: "MACD", category: "Momentum" },
  { value: "sma_20", label: "SMA 20", category: "Trend" },
  { value: "sma_50", label: "SMA 50", category: "Trend" },
  { value: "sma_200", label: "SMA 200", category: "Trend" },
  { value: "ema_9", label: "EMA 9", category: "Trend" },
  { value: "ema_21", label: "EMA 21", category: "Trend" },
  { value: "bb_upper", label: "Bollinger Upper", category: "Volatility" },
  { value: "bb_lower", label: "Bollinger Lower", category: "Volatility" },
  { value: "atr", label: "ATR (14)", category: "Volatility" },
  { value: "adx", label: "ADX (14)", category: "Trend Strength" },
  { value: "stoch_k", label: "Stochastic %K", category: "Momentum" },
];

const OPERATORS = [
  { value: ">", label: "Mayor que" },
  { value: "<", label: "Menor que" },
  { value: ">=", label: "Mayor o igual" },
  { value: "<=", label: "Menor o igual" },
  { value: "=", label: "Igual a" },
  { value: "crosses_above", label: "Cruza por encima" },
  { value: "crosses_below", label: "Cruza por debajo" },
];

const TIMEFRAMES = [
  { value: "1d", label: "Diario (1D)" },
  { value: "4h", label: "4 Horas" },
  { value: "1h", label: "1 Hora" },
  { value: "15m", label: "15 Minutos" },
  { value: "5m", label: "5 Minutos" },
];

const LOGIC_OPERATORS = [
  { value: "AND", label: "Y (AND)" },
  { value: "OR", label: "O (OR)" },
];

export default function ScreenerBuilderPage() {
  const router = useRouter();
  const supabase = createClient();
  const [isSaving, setIsSaving] = useState(false);
  const [isRunning, setIsRunning] = useState(false);
  const [showSaveDialog, setShowSaveDialog] = useState(false);
  const [presetName, setPresetName] = useState("");
  const [logicOperator, setLogicOperator] = useState<"AND" | "OR">("AND");

  const [filters, setFilters] = useState<ScreenerFilters>({
    price_min: undefined,
    price_max: undefined,
    price_change_pct_min: undefined,
    price_change_pct_max: undefined,
    volume_min: undefined,
    volume_max: undefined,
    volume_vs_avg_min: undefined,
    rsi_min: undefined,
    rsi_max: undefined,
    macd_signal: undefined,
    sma_above: [],
    sma_below: [],
    ema_above: [],
    ema_below: [],
    market_cap_min: undefined,
    market_cap_max: undefined,
    pe_ratio_min: undefined,
    pe_ratio_max: undefined,
    dividend_yield_min: undefined,
    sectors: [],
    exchanges: [],
    custom_conditions: [],
  });

  const updateFilter = useCallback(<K extends keyof ScreenerFilters>(key: K, value: ScreenerFilters[K]) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  }, []);

  const addCustomCondition = () => {
    const newCondition: CustomCondition = {
      id: crypto.randomUUID(),
      indicator: "rsi",
      operator: ">",
      value: 70,
      timeframe: "1d",
    };
    setFilters(prev => ({
      ...prev,
      custom_conditions: [...(prev.custom_conditions || []), newCondition],
    }));
  };

  const updateCustomCondition = (id: string, field: keyof CustomCondition, value: any) => {
    setFilters(prev => ({
      ...prev,
      custom_conditions: prev.custom_conditions?.map(c => c.id === id ? { ...c, [field]: value } : c) || [],
    }));
  };

  const removeCustomCondition = (id: string) => {
    setFilters(prev => ({
      ...prev,
      custom_conditions: prev.custom_conditions?.filter(c => c.id !== id) || [],
    }));
  };

  const toggleSMA = (sma: "SMA20" | "SMA50" | "SMA200", type: "above" | "below") => {
    const key = type === "above" ? "sma_above" : "sma_below";
    setFilters(prev => {
      const current = prev[key] || [];
      const newValue = current.includes(sma)
        ? current.filter(s => s !== sma)
        : [...current, sma];
      return { ...prev, [key]: newValue };
    });
  };

  const toggleEMA = (ema: "EMA9" | "EMA21" | "EMA50", type: "above" | "below") => {
    const key = type === "above" ? "ema_above" : "ema_below";
    setFilters(prev => {
      const current = prev[key] || [];
      const newValue = current.includes(ema)
        ? current.filter(e => e !== ema)
        : [...current, ema];
      return { ...prev, [key]: newValue };
    });
  };

  const handleSave = async () => {
    if (!presetName.trim()) {
      toast.error("Nombre requerido");
      return;
    }

    setIsSaving(true);
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      toast.error("Debes iniciar sesión");
      setIsSaving(false);
      return;
    }

    const { error } = await supabase.from("screener_presets").insert({
      user_id: user.id,
      name: presetName.trim(),
      filters,
    });

    if (error) {
      toast.error("Error al guardar", { description: error.message });
    } else {
      toast.success("Screener guardado");
      setShowSaveDialog(false);
      setPresetName("");
    }
    setIsSaving(false);
  };

  const handleRun = async () => {
    setIsRunning(true);
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== "" && (Array.isArray(value) ? value.length > 0 : true)) {
        params.set(key, JSON.stringify(value));
      }
    });
    params.set("logic", logicOperator);
    router.push(`/dashboard/screeners/results?${params.toString()}`);
    setIsRunning(false);
  };

  const hasActiveFilters = () => {
    return Object.entries(filters).some(([key, value]) => {
      if (key === "custom_conditions") return false;
      if (Array.isArray(value)) return value.length > 0;
      return value !== undefined && value !== null && value !== "";
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Screener Builder</h1>
          <p className="text-muted-foreground mt-1">
            Combina filtros técnicos y fundamentales para encontrar oportunidades
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={handleRun} disabled={isRunning || !hasActiveFilters()}>
            <Filter className="h-4 w-4 mr-2" />
            Ejecutar ({Object.keys(filters).filter(k => filters[k as keyof ScreenerFilters]).length})
          </Button>
          <Dialog open={showSaveDialog} onOpenChange={setShowSaveDialog}>
            <DialogTrigger asChild>
              <Button variant="default">
                <Save className="h-4 w-4 mr-2" />
                Guardar Preset
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Guardar Screener</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <Input
                  placeholder="Mi screener RSI + Volumen"
                  value={presetName}
                  onChange={(e) => setPresetName(e.target.value)}
                  autoFocus
                />
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setShowSaveDialog(false)}>Cancelar</Button>
                <Button onClick={handleSave} loading={isSaving}>Guardar</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Logic Operator */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center gap-4">
            <Label className="font-medium text-sm">Lógica de combinación:</Label>
            <div className="flex bg-muted rounded-lg p-1">
              {LOGIC_OPERATORS.map((op) => (
                <button
                  key={op.value}
                  onClick={() => setLogicOperator(op.value as "AND" | "OR")}
                  className={cn(
                    "px-4 py-2 rounded-md text-sm font-medium transition-all",
                    logicOperator === op.value
                      ? "bg-background shadow-sm text-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {op.label}
                </button>
              ))}
            </div>
            <span className="text-sm text-muted-foreground">
              {logicOperator === "AND" ? "Todos los filtros deben cumplirse" : "Al menos un filtro debe cumplirse"}
            </span>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="price" className="space-y-6">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="price">Precio & Volumen</TabsTrigger>
          <TabsTrigger value="technical">Indicadores Técnicos</TabsTrigger>
          <TabsTrigger value="moving-averages">Medias Móviles</TabsTrigger>
          <TabsTrigger value="fundamental">Fundamental</TabsTrigger>
          <TabsTrigger value="custom">Condiciones Personalizadas</TabsTrigger>
        </TabsList>

        {/* Price & Volume Tab */}
        <TabsContent value="price" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Filtros de Precio</CardTitle>
              <CardDescription>Define rangos de precio y cambio porcentual</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <Label htmlFor="price_min">Precio Mín ($)</Label>
                <Input id="price_min" type="number" step="0.01" placeholder="0"
                  value={filters.price_min || ""} onChange={(e) => updateFilter("price_min", e.target.value ? parseFloat(e.target.value) : undefined)} />
              </div>
              <div>
                <Label htmlFor="price_max">Precio Máx ($)</Label>
                <Input id="price_max" type="number" step="0.01" placeholder="10000"
                  value={filters.price_max || ""} onChange={(e) => updateFilter("price_max", e.target.value ? parseFloat(e.target.value) : undefined)} />
              </div>
              <div>
                <Label htmlFor="price_change_pct_min">Cambio % Mín</Label>
                <Input id="price_change_pct_min" type="number" step="0.1" placeholder="-50"
                  value={filters.price_change_pct_min || ""} onChange={(e) => updateFilter("price_change_pct_min", e.target.value ? parseFloat(e.target.value) : undefined)} />
              </div>
              <div>
                <Label htmlFor="price_change_pct_max">Cambio % Máx</Label>
                <Input id="price_change_pct_max" type="number" step="0.1" placeholder="50"
                  value={filters.price_change_pct_max || ""} onChange={(e) => updateFilter("price_change_pct_max", e.target.value ? parseFloat(e.target.value) : undefined)} />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Filtros de Volumen</CardTitle>
              <CardDescription>Filtra por volumen absoluto o relativo al promedio</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4 sm:grid-cols-3">
              <div>
                <Label htmlFor="volume_min">Volumen Mín</Label>
                <Input id="volume_min" type="number" placeholder="100000"
                  value={filters.volume_min || ""} onChange={(e) => updateFilter("volume_min", e.target.value ? parseInt(e.target.value) : undefined)} />
              </div>
              <div>
                <Label htmlFor="volume_max">Volumen Máx</Label>
                <Input id="volume_max" type="number" placeholder="100000000"
                  value={filters.volume_max || ""} onChange={(e) => updateFilter("volume_max", e.target.value ? parseInt(e.target.value) : undefined)} />
              </div>
              <div>
                <Label htmlFor="volume_vs_avg_min">Volumen vs Promedio (ratio)</Label>
                <Input id="volume_vs_avg_min" type="number" step="0.1" placeholder="1.5"
                  value={filters.volume_vs_avg_min || ""} onChange={(e) => updateFilter("volume_vs_avg_min", e.target.value ? parseFloat(e.target.value) : undefined)} />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Technical Indicators Tab */}
        <TabsContent value="technical" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>RSI (Relative Strength Index)</CardTitle>
              <CardDescription>Identifica condiciones de sobrecompra/sobreventa</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4 sm:grid-cols-2">
              <div>
                <Label htmlFor="rsi_min">RSI Mínimo</Label>
                <Input id="rsi_min" type="number" min="0" max="100" step="1" placeholder="30"
                  value={filters.rsi_min || ""} onChange={(e) => updateFilter("rsi_min", e.target.value ? parseInt(e.target.value) : undefined)} />
                <p className="text-xs text-muted-foreground mt-1">Ej: 30 para sobreventa</p>
              </div>
              <div>
                <Label htmlFor="rsi_max">RSI Máximo</Label>
                <Input id="rsi_max" type="number" min="0" max="100" step="1" placeholder="70"
                  value={filters.rsi_max || ""} onChange={(e) => updateFilter("rsi_max", e.target.value ? parseInt(e.target.value) : undefined)} />
                <p className="text-xs text-muted-foreground mt-1">Ej: 70 para sobrecompra</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>MACD</CardTitle>
              <CardDescription>Señales de cruce de medias móviles exponenciales</CardDescription>
            </CardHeader>
            <CardContent>
              <Select value={filters.macd_signal || ""} onValueChange={(v) => updateFilter("macd_signal", v as any)}>
                <SelectTrigger>
                  <SelectValue placeholder="Seleccionar señal MACD" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="bullish">Cruce alcista (MACD &gt; Signal)</SelectItem>
                  <SelectItem value="bearish">Cruce bajista (MACD &lt; Signal)</SelectItem>
                  <SelectItem value="neutral">Sin filtro</SelectItem>
                </SelectContent>
              </Select>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Otros Indicadores</CardTitle>
              <CardDescription>Próximamente: Bollinger Bands, ATR, ADX, Stochastic</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {["Bollinger Bands", "ATR", "ADX", "Stochastic", "CCI", "Williams %R"].map(ind => (
                  <Badge key={ind} variant="outline" className="text-xs opacity-50">{ind}</Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Moving Averages Tab */}
        <TabsContent value="moving-averages" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Precio sobre Medias Móviles (SMA)</CardTitle>
              <CardDescription>El precio debe estar POR ENCIMA de las medias seleccionadas</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-3">
                {["SMA20", "SMA50", "SMA200"].map((sma) => (
                  <button
                    key={sma}
                    onClick={() => toggleSMA(sma as any, "above")}
                    className={cn(
                      "px-4 py-2 rounded-lg border-2 transition-all font-medium",
                      filters.sma_above?.includes(sma as any)
                        ? "border-primary bg-primary/10 text-primary"
                        : "border-border text-muted-foreground hover:border-primary/50"
                    )}
                  >
                    {sma}
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Precio bajo Medias Móviles (SMA)</CardTitle>
              <CardDescription>El precio debe estar POR DEBAJO de las medias seleccionadas</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-3">
                {["SMA20", "SMA50", "SMA200"].map((sma) => (
                  <button
                    key={sma}
                    onClick={() => toggleSMA(sma as any, "below")}
                    className={cn(
                      "px-4 py-2 rounded-lg border-2 transition-all font-medium",
                      filters.sma_below?.includes(sma as any)
                        ? "border-destructive bg-destructive/10 text-destructive"
                        : "border-border text-muted-foreground hover:border-destructive/50"
                    )}
                  >
                    {sma}
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>EMA (Medias Móviles Exponenciales)</CardTitle>
              <CardDescription>Más sensibles a cambios recientes de precio</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label className="block text-sm font-medium mb-2">Precio sobre EMA:</Label>
                <div className="flex flex-wrap gap-3">
                  {["EMA9", "EMA21", "EMA50"].map((ema) => (
                    <button
                      key={ema}
                      onClick={() => toggleEMA(ema as any, "above")}
                      className={cn(
                        "px-4 py-2 rounded-lg border-2 transition-all font-medium",
                        filters.ema_above?.includes(ema as any)
                          ? "border-primary bg-primary/10 text-primary"
                          : "border-border text-muted-foreground hover:border-primary/50"
                      )}
                    >
                      {ema}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <Label className="block text-sm font-medium mb-2">Precio bajo EMA:</Label>
                <div className="flex flex-wrap gap-3">
                  {["EMA9", "EMA21", "EMA50"].map((ema) => (
                    <button
                      key={ema}
                      onClick={() => toggleEMA(ema as any, "below")}
                      className={cn(
                        "px-4 py-2 rounded-lg border-2 transition-all font-medium",
                        filters.ema_below?.includes(ema as any)
                          ? "border-destructive bg-destructive/10 text-destructive"
                          : "border-border text-muted-foreground hover:border-destructive/50"
                      )}
                    >
                      {ema}
                    </button>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Fundamental Tab */}
        <TabsContent value="fundamental" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Capitalización de Mercado</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-4 sm:grid-cols-2">
              <div>
                <Label htmlFor="market_cap_min">Market Cap Mín ($)</Label>
                <Input id="market_cap_min" type="number" placeholder="1000000000"
                  value={filters.market_cap_min || ""} onChange={(e) => updateFilter("market_cap_min", e.target.value ? parseInt(e.target.value) : undefined)} />
              </div>
              <div>
                <Label htmlFor="market_cap_max">Market Cap Máx ($)</Label>
                <Input id="market_cap_max" type="number" placeholder="1000000000000"
                  value={filters.market_cap_max || ""} onChange={(e) => updateFilter("market_cap_max", e.target.value ? parseInt(e.target.value) : undefined)} />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Ratios Fundamentales</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-4 sm:grid-cols-3">
              <div>
                <Label htmlFor="pe_ratio_min">P/E Mín</Label>
                <Input id="pe_ratio_min" type="number" step="0.1" placeholder="0"
                  value={filters.pe_ratio_min || ""} onChange={(e) => updateFilter("pe_ratio_min", e.target.value ? parseFloat(e.target.value) : undefined)} />
              </div>
              <div>
                <Label htmlFor="pe_ratio_max">P/E Máx</Label>
                <Input id="pe_ratio_max" type="number" step="0.1" placeholder="50"
                  value={filters.pe_ratio_max || ""} onChange={(e) => updateFilter("pe_ratio_max", e.target.value ? parseFloat(e.target.value) : undefined)} />
              </div>
              <div>
                <Label htmlFor="dividend_yield_min">Dividend Yield Mín %</Label>
                <Input id="dividend_yield_min" type="number" step="0.1" placeholder="2"
                  value={filters.dividend_yield_min || ""} onChange={(e) => updateFilter("dividend_yield_min", e.target.value ? parseFloat(e.target.value) : undefined)} />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Sector y Mercado</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-4 sm:grid-cols-2">
              <div>
                <Label>Sectores</Label>
                {(() => {
                  const MultiSelect: any = Select;
                  return (
                    <MultiSelect
                      multiple
                      value={filters.sectors || []}
                      onValueChange={(v: any) => updateFilter("sectors", v as string[])}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Seleccionar sectores" />
                      </SelectTrigger>
                      <SelectContent>
                        {["Technology", "Healthcare", "Financial", "Consumer Cyclical", "Industrial", "Energy", "Utilities", "Real Estate", "Communication Services", "Consumer Defensive", "Basic Materials"].map(s => (
                          <SelectItem key={s} value={s}>{s}</SelectItem>
                        ))}
                      </SelectContent>
                    </MultiSelect>
                  );
                })()}
              </div>
              <div>
                <Label>Mercados/Bolsas</Label>
                {(() => {
                  const MultiSelect: any = Select;
                  return (
                    <MultiSelect
                      multiple
                      value={filters.exchanges || []}
                      onValueChange={(v: any) => updateFilter("exchanges", v as string[])}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Seleccionar bolsas" />
                      </SelectTrigger>
                      <SelectContent>
                        {["NASDAQ", "NYSE", "AMEX", "BME", "LSE", "TSE", "HKEX", "SSE", "BINANCE", "COINBASE", "KRAKEN"].map(e => (
                          <SelectItem key={e} value={e}>{e}</SelectItem>
                        ))}
                      </SelectContent>
                    </MultiSelect>
                  );
                })()}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Custom Conditions Tab */}
        <TabsContent value="custom" className="space-y-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Condiciones Personalizadas</CardTitle>
                <CardDescription>Crea reglas avanzadas combinando indicadores con operadores personalizados</CardDescription>
              </div>
              <Button onClick={addCustomCondition} className="gap-1">
                <Plus className="h-4 w-4" />
                Añadir Condición
              </Button>
            </CardHeader>
            <CardContent>
              {filters.custom_conditions?.length === 0 ? (
                <div className="text-center py-12">
                  <Filter className="h-12 w-12 text-muted-foreground/30 mx-auto mb-4" />
                  <h3 className="font-medium mb-2">No hay condiciones personalizadas</h3>
                  <p className="text-muted-foreground mb-4">Añade tu primera condición para crear reglas avanzadas</p>
                  <Button onClick={addCustomCondition} className="gap-1">
                    <Plus className="h-4 w-4" />
                    Añadir Condición
                  </Button>
                </div>
              ) : (
                <div className="space-y-4">
                  {filters.custom_conditions?.map((condition, index) => (
                    <div key={condition.id} className="flex flex-col sm:flex-row gap-3 p-4 bg-muted/50 rounded-lg border">
                      <div className="flex items-center gap-2 text-muted-foreground font-mono text-sm">
                        #{index + 1}
                      </div>
                      <Select value={condition.indicator} onValueChange={(v) => updateCustomCondition(condition.id, "indicator", v)}>
                        <SelectTrigger className="w-full sm:w-48">
                          <SelectValue placeholder="Indicador" />
                        </SelectTrigger>
                        <SelectContent>
                          {INDICATOR_OPTIONS.map(opt => (
                            <SelectItem key={opt.value} value={opt.value}>{opt.label}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <Select value={condition.operator} onValueChange={(v) => updateCustomCondition(condition.id, "operator", v)}>
                        <SelectTrigger className="w-full sm:w-40">
                          <SelectValue placeholder="Operador" />
                        </SelectTrigger>
                        <SelectContent>
                          {OPERATORS.map(op => (
                            <SelectItem key={op.value} value={op.value}>{op.label}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <Input
                        type={["crosses_above", "crosses_below"].includes(condition.operator) ? "text" : "number"}
                        step="any"
                        placeholder="Valor"
                        value={condition.value}
                        onChange={(e) => updateCustomCondition(condition.id, "value", e.target.value)}
                        className="w-full sm:w-32"
                      />
                      <Select value={condition.timeframe || "1d"} onValueChange={(v) => updateCustomCondition(condition.id, "timeframe", v as any)}>
                        <SelectTrigger className="w-full sm:w-36">
                          <SelectValue placeholder="Timeframe" />
                        </SelectTrigger>
                        <SelectContent>
                          {TIMEFRAMES.map(tf => (
                            <SelectItem key={tf.value} value={tf.value}>{tf.label}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="text-destructive hover:text-destructive hover:bg-destructive/10"
                        onClick={() => removeCustomCondition(condition.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Summary & Actions */}
      <Card className="sticky bottom-4">
        <CardContent className="pt-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <span>
                {
                  Object.keys(filters).filter((k) => {
                    if (k === "custom_conditions") return false;
                    const v = filters[k as keyof ScreenerFilters];
                    if (v === undefined || v === null) return false;
                    if (Array.isArray(v)) return v.length > 0;
                    return true;
                  }).length
                }
                filtros activos
              </span>
              <span>•</span>
              <span>{filters.custom_conditions?.length || 0} condiciones personalizadas</span>
              <span>•</span>
              <span>Lógica: {logicOperator}</span>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" onClick={handleRun} disabled={isRunning || !hasActiveFilters()}>
                <Filter className="h-4 w-4 mr-2" />
                Ejecutar Screener
              </Button>
              <Dialog open={showSaveDialog} onOpenChange={setShowSaveDialog}>
                <DialogTrigger asChild>
                  <Button variant="default">
                    <Save className="h-4 w-4 mr-2" />
                    Guardar como Preset
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Guardar Screener</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4">
                    <Input
                      placeholder="Nombre descriptivo (ej: RSI Oversold + Volume Spike)"
                      value={presetName}
                      onChange={(e) => setPresetName(e.target.value)}
                      autoFocus
                    />
                  </div>
                  <DialogFooter>
                    <Button variant="outline" onClick={() => setShowSaveDialog(false)}>Cancelar</Button>
                    <Button onClick={handleSave} loading={isSaving}>Guardar</Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </div>
          </div>
        </CardContent>
      </Card>

      <Toaster />
    </div>
  );
}