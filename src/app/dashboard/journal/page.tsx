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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Plus, Trash2, Edit, Calculator, ChevronRight } from "lucide-react";
import { toast } from "sonner";
import { Toaster } from "@/components/ui/toaster";
import { formatPrice, formatPercent, formatNumber, formatDate, cn } from "@/lib/utils";

const SIDES = ["long", "short"] as const;
const TAGS = ["breakout", "pullback", "reversal", "trend", "scalp", "swing", "earnings", "news"];

export default function JournalPage() {
  const [entries, setEntries] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showDialog, setShowDialog] = useState(false);
  const [editingEntry, setEditingEntry] = useState<any | null>(null);
  const [formData, setFormData] = useState({
    symbol: "",
    side: "long" as "long" | "short",
    entry_price: "",
    exit_price: "",
    quantity: "",
    entry_date: new Date().toISOString().split("T")[0],
    exit_date: "",
    fees: "0",
    notes: "",
    tags: [] as string[],
  });

  useEffect(() => {
    fetchEntries();
  }, []);

  const fetchEntries = async () => {
    const supabase = createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;

    const { data, error } = await supabase
      .from("trading_journal")
      .select("*")
      .eq("user_id", user.id)
      .order("entry_date", { ascending: false });

    if (error) {
      toast.error("Error cargando journal");
    } else {
      setEntries(data || []);
    }
    setIsLoading(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const supabase = createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;

    const entryPrice = parseFloat(formData.entry_price);
    const exitPrice = formData.exit_price ? parseFloat(formData.exit_price) : null;
    const quantity = parseFloat(formData.quantity);
    const fees = parseFloat(formData.fees) || 0;

    let pnl: number | null = null;
    let pnl_pct: number | null = null;
    if (exitPrice) {
      const grossPnl = formData.side === "long"
        ? (exitPrice - entryPrice) * quantity
        : (entryPrice - exitPrice) * quantity;
      pnl = grossPnl - fees;
      pnl_pct = ((exitPrice - entryPrice) / entryPrice) * 100 * (formData.side === "long" ? 1 : -1);
    }

    const payload = {
      user_id: user.id,
      symbol: formData.symbol.toUpperCase(),
      side: formData.side,
      entry_price: entryPrice,
      exit_price: exitPrice,
      quantity,
      entry_date: formData.entry_date,
      exit_date: formData.exit_date || null,
      pnl,
      pnl_pct,
      fees,
      notes: formData.notes,
      tags: formData.tags,
      screenshots: [],
    };

    let error: any;
    if (editingEntry) {
      const { error: err } = await supabase
        .from("trading_journal")
        .update(payload)
        .eq("id", editingEntry.id);
      error = err;
    } else {
      const { error: err } = await supabase.from("trading_journal").insert(payload);
      error = err;
    }

    if (error) {
      toast.error("Error guardando operación");
    } else {
      toast.success(editingEntry ? "Operación actualizada" : "Operación registrada");
      fetchEntries();
      resetForm();
      setShowDialog(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("¿Eliminar esta operación?")) return;
    const supabase = createClient();
    const { error } = await supabase.from("trading_journal").delete().eq("id", id);
    if (error) {
      toast.error("Error eliminando");
    } else {
      toast.success("Operación eliminada");
      fetchEntries();
    }
  };

  const handleEdit = (entry: any) => {
    setEditingEntry(entry);
    setFormData({
      symbol: entry.symbol,
      side: entry.side,
      entry_price: entry.entry_price.toString(),
      exit_price: entry.exit_price?.toString() || "",
      quantity: entry.quantity.toString(),
      entry_date: entry.entry_date.split("T")[0],
      exit_date: entry.exit_date?.split("T")[0] || "",
      fees: entry.fees.toString(),
      notes: entry.notes || "",
      tags: entry.tags || [],
    });
    setShowDialog(true);
  };

  const resetForm = () => {
    setEditingEntry(null);
    setFormData({
      symbol: "", side: "long", entry_price: "", exit_price: "", quantity: "",
      entry_date: new Date().toISOString().split("T")[0], exit_date: "", fees: "0", notes: "", tags: [],
    });
  };

  const toggleTag = (tag: string) => {
    setFormData(prev => ({
      ...prev,
      tags: prev.tags.includes(tag) ? prev.tags.filter(t => t !== tag) : [...prev.tags, tag],
    }));
  };

  // Stats
  const closedEntries = entries.filter(e => e.exit_price !== null);
  const totalPnl = closedEntries.reduce((sum, e) => sum + (e.pnl || 0), 0);
  const winRate = closedEntries.length > 0
    ? (closedEntries.filter(e => (e.pnl || 0) > 0).length / closedEntries.length) * 100
    : 0;
  const avgWin = closedEntries.filter(e => (e.pnl || 0) > 0).length > 0
    ? closedEntries.filter(e => (e.pnl || 0) > 0).reduce((sum, e) => sum + (e.pnl || 0), 0) / closedEntries.filter(e => (e.pnl || 0) > 0).length
    : 0;
  const avgLoss = closedEntries.filter(e => (e.pnl || 0) < 0).length > 0
    ? closedEntries.filter(e => (e.pnl || 0) < 0).reduce((sum, e) => sum + (e.pnl || 0), 0) / closedEntries.filter(e => (e.pnl || 0) < 0).length
    : 0;

  if (isLoading) {
    return <div className="flex items-center justify-center h-64"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" /></div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Trading Journal</h1>
          <p className="text-muted-foreground mt-1">Registra y analiza tus operaciones para mejorar</p>
        </div>
        <Dialog open={showDialog} onOpenChange={setShowDialog}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Nueva Operación
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>{editingEntry ? "Editar Operación" : "Nueva Operación"}</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4 p-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <Label htmlFor="symbol">Símbolo *</Label>
                  <Input id="symbol" placeholder="AAPL" value={formData.symbol}
                    onChange={(e) => setFormData(prev => ({ ...prev, symbol: e.target.value.toUpperCase() }))} required />
                </div>
                <div>
                  <Label>Dirección *</Label>
                  <Select value={formData.side} onValueChange={(v) => setFormData(prev => ({ ...prev, side: v as any }))}>
                    <SelectTrigger><SelectValue placeholder="Seleccionar" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="long">Long (Comprar)</SelectItem>
                      <SelectItem value="short">Short (Vender)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="entry_price">Precio Entrada *</Label>
                  <Input id="entry_price" type="number" step="0.01" placeholder="150.25" value={formData.entry_price}
                    onChange={(e) => setFormData(prev => ({ ...prev, entry_price: e.target.value }))} required />
                </div>
                <div>
                  <Label htmlFor="exit_price">Precio Salida</Label>
                  <Input id="exit_price" type="number" step="0.01" placeholder="155.00" value={formData.exit_price}
                    onChange={(e) => setFormData(prev => ({ ...prev, exit_price: e.target.value }))} />
                </div>
                <div>
                  <Label htmlFor="quantity">Cantidad *</Label>
                  <Input id="quantity" type="number" step="1" min="1" placeholder="100" value={formData.quantity}
                    onChange={(e) => setFormData(prev => ({ ...prev, quantity: e.target.value }))} required />
                </div>
                <div>
                  <Label htmlFor="fees">Comisiones</Label>
                  <Input id="fees" type="number" step="0.01" min="0" placeholder="0" value={formData.fees}
                    onChange={(e) => setFormData(prev => ({ ...prev, fees: e.target.value }))} />
                </div>
                <div>
                  <Label htmlFor="entry_date">Fecha Entrada *</Label>
                  <Input id="entry_date" type="date" value={formData.entry_date}
                    onChange={(e) => setFormData(prev => ({ ...prev, entry_date: e.target.value }))} required />
                </div>
                <div>
                  <Label htmlFor="exit_date">Fecha Salida</Label>
                  <Input id="exit_date" type="date" value={formData.exit_date}
                    onChange={(e) => setFormData(prev => ({ ...prev, exit_date: e.target.value }))} />
                </div>
              </div>

              <div>
                <Label>Tags</Label>
                <div className="flex flex-wrap gap-2">
                  {TAGS.map(tag => (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => toggleTag(tag)}
                      className={cn(
                        "px-3 py-1 rounded-full text-sm transition-colors",
                        formData.tags.includes(tag)
                          ? "bg-primary text-primary-foreground"
                          : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                      )}
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <Label htmlFor="notes">Notas</Label>
                <Textarea id="notes" placeholder="Análisis, lecciones aprendidas, estado emocional..." value={formData.notes}
                  onChange={(e) => setFormData(prev => ({ ...prev, notes: e.target.value }))} rows={3} />
              </div>

              {formData.exit_price && (
                <div className="p-4 bg-muted/50 rounded-lg">
                  <div className="grid gap-4 sm:grid-cols-3">
                    <div>
                      <p className="text-sm text-muted-foreground">P&L Estimado</p>
                      <p className={cn("font-bold text-lg", parseFloat(formData.exit_price) > parseFloat(formData.entry_price) ? "text-success" : "text-destructive")}>
                        {formatPercent(
                          ((parseFloat(formData.exit_price) - parseFloat(formData.entry_price)) / parseFloat(formData.entry_price)) * 100
                        )}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Ganancia/Pérdida</p>
                      <p className={cn("font-bold text-lg", 
                        (parseFloat(formData.exit_price) - parseFloat(formData.entry_price)) * parseFloat(formData.quantity) - parseFloat(formData.fees) > 0 ? "text-success" : "text-destructive"
                      )}>
                        ${((parseFloat(formData.exit_price) - parseFloat(formData.entry_price)) * parseFloat(formData.quantity) - parseFloat(formData.fees)).toFixed(2)}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">R:R</p>
                      <p className="font-bold text-lg">
                        {((parseFloat(formData.exit_price) - parseFloat(formData.entry_price)) / (parseFloat(formData.entry_price) * 0.02)).toFixed(2)}:1
                      </p>
                    </div>
                  </div>
                </div>
              )}

              <DialogFooter>
                <Button type="button" variant="outline" onClick={() => { resetForm(); setShowDialog(false); }}>Cancelar</Button>
                <Button type="submit">{editingEntry ? "Actualizar" : "Guardar"}</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground">Total Operaciones</p>
            <p className="text-2xl font-bold">{entries.length}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground">Operaciones Cerradas</p>
            <p className="text-2xl font-bold">{closedEntries.length}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground">P&L Total</p>
            <p className={cn("text-2xl font-bold", totalPnl >= 0 ? "text-success" : "text-destructive")}>
              ${totalPnl.toFixed(2)}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground">Win Rate</p>
            <p className="text-2xl font-bold">{winRate.toFixed(1)}%</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground">Ratio Ganancia/Pérdida</p>
            <p className="text-2xl font-bold">{avgLoss !== 0 ? Math.abs(avgWin / avgLoss).toFixed(2) : "N/A"}</p>
          </CardContent>
        </Card>
      </div>

      {/* Entries Table */}
      <Card>
        <CardContent className="p-0">
          {entries.length === 0 ? (
            <div className="p-12 text-center">
              <Calculator className="h-12 w-12 text-muted-foreground/30 mx-auto mb-4" />
              <h3 className="text-lg font-medium mb-2">No hay operaciones registradas</h3>
              <p className="text-muted-foreground mb-4">Empieza a registrar tus trades para analizar tu performance</p>
              <Button onClick={() => setShowDialog(true)}>Registrar primera operación</Button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Fecha</TableHead>
                    <TableHead>Símbolo</TableHead>
                    <TableHead>Dirección</TableHead>
                    <TableHead className="text-right">Entrada</TableHead>
                    <TableHead className="text-right">Salida</TableHead>
                    <TableHead className="text-right">Cant.</TableHead>
                    <TableHead className="text-right">P&L</TableHead>
                    <TableHead className="text-right">P&L %</TableHead>
                    <TableHead>Tags</TableHead>
                    <TableHead></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {entries.map((entry) => (
                    <TableRow key={entry.id}>
                      <TableCell>{formatDate(entry.entry_date)}</TableCell>
                      <TableCell className="font-medium">{entry.symbol}</TableCell>
                      <TableCell>
                        <Badge variant={entry.side === "long" ? "success" : "destructive"}>
                          {entry.side === "long" ? "Long" : "Short"}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right font-mono">{formatPrice(entry.entry_price)}</TableCell>
                      <TableCell className="text-right font-mono">{entry.exit_price ? formatPrice(entry.exit_price) : "—"}</TableCell>
                      <TableCell className="text-right font-mono">{formatNumber(entry.quantity)}</TableCell>
                      <TableCell className="text-right font-mono font-bold">
                        {entry.pnl !== null ? (entry.pnl >= 0 ? "+" : "") + "$" + Math.abs(entry.pnl).toFixed(2) : "—"}
                      </TableCell>
                      <TableCell className="text-right font-mono">
                        {entry.pnl_pct !== null ? (entry.pnl_pct >= 0 ? "+" : "") + entry.pnl_pct.toFixed(2) + "%" : "—"}
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-wrap gap-1">
                          {entry.tags?.slice(0, 3).map((tag: string) => (
                            <Badge key={tag} variant="outline" className="text-xs">{tag}</Badge>
                          ))}
                          {entry.tags?.length > 3 && <Badge variant="outline" className="text-xs">+{entry.tags.length - 3}</Badge>}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center justify-end gap-1">
                          <Button variant="ghost" size="icon" onClick={() => handleEdit(entry)}>
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="icon" className="text-destructive" onClick={() => handleDelete(entry.id)}>
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>

      <Toaster />
    </div>
  );
}