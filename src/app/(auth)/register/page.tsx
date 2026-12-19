"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { ChartLine } from "lucide-react";
import { toast } from "sonner";
import { Toaster } from "@/components/ui/toaster";

export default function RegisterPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [username, setUsername] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!email) newErrors.email = "Email es requerido";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) newErrors.email = "Email inválido";
    if (!username) newErrors.username = "Nombre de usuario requerido";
    else if (username.length < 3) newErrors.username = "Mínimo 3 caracteres";
    else if (!/^[a-zA-Z0-9_]+$/.test(username)) newErrors.username = "Solo letras, números y guión bajo";
    if (!password) newErrors.password = "Contraseña es requerida";
    else if (password.length < 8) newErrors.password = "Mínimo 8 caracteres";
    if (password !== confirmPassword) newErrors.confirmPassword = "Las contraseñas no coinciden";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsLoading(true);
    const supabase = createClient();

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { username },
        emailRedirectTo: `${window.location.origin}/auth/callback`,
      },
    });

    if (error) {
      toast.error("Error al registrar", { description: error.message });
      setIsLoading(false);
      return;
    }

    if (data.user?.identities?.length === 0) {
      toast.error("Este email ya está registrado");
      setIsLoading(false);
      return;
    }

    toast.success("Cuenta creada", { description: "Revisa tu email para confirmar la cuenta" });
    router.push("/login?registered=true");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-muted/30 px-4 py-12">
      <div className="w-full max-w-md">
        <Link href="/" className="flex items-center justify-center gap-2 font-bold text-2xl mb-8">
          <ChartLine className="h-8 w-8 text-primary" />
          <span>Trading Lab</span>
        </Link>

        <Card>
          <CardHeader className="text-center">
            <CardTitle className="text-2xl">Crear cuenta</CardTitle>
            <CardDescription>Empieza gratis en menos de 2 minutos</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label htmlFor="username">Nombre de usuario</Label>
                <Input
                  id="username"
                  type="text"
                  placeholder="trader123"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  error={errors.username}
                  disabled={isLoading}
                  autoComplete="username"
                  required
                  maxLength={20}
                />
                <p className="mt-1 text-xs text-muted-foreground">3-20 caracteres, solo letras, números y _</p>
              </div>
              <div>
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="tu@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  error={errors.email}
                  disabled={isLoading}
                  autoComplete="email"
                  required
                />
              </div>
              <div>
                <Label htmlFor="password">Contraseña</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  error={errors.password}
                  disabled={isLoading}
                  autoComplete="new-password"
                  required
                  minLength={8}
                />
                <p className="mt-1 text-xs text-muted-foreground">Mínimo 8 caracteres</p>
              </div>
              <div>
                <Label htmlFor="confirmPassword">Confirmar contraseña</Label>
                <Input
                  id="confirmPassword"
                  type="password"
                  placeholder="••••••••"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  error={errors.confirmPassword}
                  disabled={isLoading}
                  autoComplete="new-password"
                  required
                />
              </div>
              <Button type="submit" className="w-full" loading={isLoading}>
                Crear cuenta
              </Button>
            </form>
          </CardContent>
          <CardFooter className="flex flex-col items-center gap-4">
            <p className="text-sm text-muted-foreground">
              ¿Ya tienes cuenta?{" "}
              <Link href="/login" className="text-primary font-medium hover:underline">
                Inicia sesión
              </Link>
            </p>
          </CardFooter>
        </Card>

        <p className="mt-6 text-center text-xs text-muted-foreground">
          Al continuar, aceptas nuestros <Link href="#terms" className="underline">Términos de servicio</Link> y <Link href="#privacy" className="underline">Política de privacidad</Link>
        </p>
      </div>
      <Toaster />
    </div>
  );
}