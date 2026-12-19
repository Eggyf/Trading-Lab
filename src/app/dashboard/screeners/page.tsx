"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Plus, Search, Trash2, Edit, Copy, Filter, ChevronRight } from "lucide-react";
import { formatDate } from "@/lib/utils";
import { toast } from "sonner";
import { ScreenerPreset, ScreenerFilters } from "@/types";

export default function ScreenersPage() {
  const [presets, setPresets] = useState<ScreenerPreset[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState<string | null>(null);

  const fetchPresets = async () => {
    const supabase = createClient();
    const { data, error } = await supabase
      .from("screener_presets")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      toast.error("Error al cargar screeners", { description: error.message });
    } else {
      setPresets(data || []);
    }
    setIsLoading(false);
  };

  useEffect(() => {
    fetchPresets();
  }, []);

  const handleDelete = async (id: string) => {
    const supabase = createClient();
    const { error } = await supabase.from("screener_presets").delete().eq("id", id);
    if (error) {
      toast.error("Error al eliminar", { description: error.message });
    } else {
      toast.success("Screener eliminado");
      fetchPresets();
    }
    setShowDeleteConfirm(null);
  };

  const handleDuplicate = async (preset: ScreenerPreset) => {
    const supabase = createClient();
    const { error } = await supabase.from("screener_presets").insert({
      user_id: preset.user_id,
      name: `${preset.name} (copia)`,
      filters: preset.filters,
    });
    if (error) {
      toast.error("Error al duplicar", { description: error.message });
    } else {
      toast.success("Screener duplicado");
      fetchPresets();
    }
  };

  const getFilterCount = (filters: ScreenerFilters) => {
    return Object.keys(filters).filter(k => filters[k as keyof ScreenerFilters] !== undefined && filters[k as keyof ScreenerFilters] !== null).length;
  };

  if (isLoading) {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold tracking-tight">Screeners</h1>
          <Button asChild>
            <Link href="/dashboard/screeners/builder">
              <Plus className="h-4 w-4 mr-2" />
              Nuevo Screener
            </Link>
          </Button>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <Card key={i} className="animate-pulse">
              <CardHeader>
                <div className="h-4 w-3/4 bg-muted rounded" />
                <div className="h-3 w-1/2 bg-muted rounded mt-2" />
              </CardHeader>
              <CardContent>
                <div className="h-3 w-1/4 bg-muted rounded mt-2" />
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Mis Screeners</h1>
          <p className="text-muted-foreground mt-1">
            {presets.length} screener{presets.length !== 1 ? "s" : ""} guardado{presets.length !== 1 ? "s" : ""}
          </p>
        </div>
        <Button asChild>
          <Link href="/dashboard/screeners/builder">
            <Plus className="h-4 w-4 mr-2" />
            Nuevo Screener
          </Link>
        </Button>
      </div>

      {presets.length === 0 ? (
        <Card>
          <CardContent className="p-12 text-center">
            <Search className="h-12 w-12 text-muted-foreground/30 mx-auto mb-4" />
            <h3 className="text-lg font-medium mb-2">No tienes screeners guardados</h3>
            <p className="text-muted-foreground mb-6 max-w-md mx-auto">
              Crea tu primer screener usando el builder visual. Combina indicadores técnicos,
              fundamentales y de precio para encontrar las mejores oportunidades.
            </p>
            <Button asChild>
              <Link href="/dashboard/screeners/builder">
                <Plus className="h-4 w-4 mr-2" />
                Crear mi primer screener
              </Link>
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {presets.map((preset) => (
            <Card key={preset.id} className="relative">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1 min-w-0">
                    <CardTitle className="text-lg truncate pr-4">{preset.name}</CardTitle>
                    <div className="flex items-center gap-2 mt-1">
                      <Badge variant="secondary" className="text-xs">
                        {getFilterCount(preset.filters)} filtros
                      </Badge>
                      <Badge variant="outline" className="text-xs">
                        {formatDate(preset.updated_at)}
                      </Badge>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="flex flex-wrap gap-2 mb-4">
                  {Object.entries(preset.filters).filter(([, v]) => v !== undefined && v !== null).slice(0, 4).map(([key, value]) => (
                    <Badge key={key} variant="outline" className="text-xs">
                      {key}: {typeof value === 'object' ? JSON.stringify(value) : value}
                    </Badge>
                  ))}
                  {Object.keys(preset.filters).filter(k => preset.filters[k as keyof ScreenerFilters] !== undefined && preset.filters[k as keyof ScreenerFilters] !== null).length > 4 && (
                    <Badge variant="outline" className="text-xs">
                      +{Object.keys(preset.filters).filter(k => preset.filters[k as keyof ScreenerFilters] !== undefined && preset.filters[k as keyof ScreenerFilters] !== null).length - 4} más
                    </Badge>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    variant="default"
                    asChild
                    className="flex-1 gap-1"
                  >
                    <Link href={`/dashboard/screeners/results?preset=${preset.id}`}>
                      <Search className="h-4 w-4" />
                      Ejecutar
                    </Link>
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleDuplicate(preset)}
                    className="h-8 w-8"
                  >
                    <Copy className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setShowDeleteConfirm(preset.id)}
                    className="h-8 w-8 text-destructive hover:text-destructive hover:bg-destructive/10"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Delete Confirmation Dialog */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50" onClick={() => setShowDeleteConfirm(null)}>
          <Card className="w-full max-w-md mx-4">
            <CardHeader>
              <CardTitle>Eliminar screener</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">¿Estás seguro de que quieres eliminar este screener? Esta acción no se puede deshacer.</p>
            </CardContent>
            <CardFooter className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setShowDeleteConfirm(null)}>Cancelar</Button>
              <Button variant="destructive" onClick={() => handleDelete(showDeleteConfirm)}>Eliminar</Button>
            </CardFooter>
          </Card>
        </div>
      )}
    </div>
  );
}