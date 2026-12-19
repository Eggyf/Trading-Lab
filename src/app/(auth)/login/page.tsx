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
import { Toaster } from "@/components/ui/toaster";
import { ChartLine, Github, Mail } from "lucide-react";
import { toast } from "sonner";

export default function LoginPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    const supabase = createClient();
    const { error } = await supabase.auth.signInWithPassword({
      email: ((e.target as HTMLFormElement).elements.namedItem("email") as HTMLInputElement)?.value || "",
      password: ((e.target as HTMLFormElement).elements.namedItem("password") as HTMLInputElement)?.value || "",
    });
    if (error) {
      toast.error("Error al iniciar sesión", { description: error.message });
      setIsLoading(false);
      return;
    }
    toast.success("Bienvenido de vuelta");
    router.push("/dashboard");
    router.refresh();
  };

  const handleOAuth = async (provider: "github" | "google") => {
    const supabase = createClient();
    const { error } = await supabase.auth.signInWithOAuth({
      provider,
      options: { redirectTo: window.location.origin + "/auth/callback?next=/dashboard" },
    });
    if (error) toast.error("Error con OAuth", { description: error.message });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-muted bg-opacity-30 px-4 py-12">
      <div className="w-full max-w-md">
        <Link href="/" className="flex items-center justify-center gap-2 font-bold text-2xl mb-8">
          <ChartLine className="h-8 w-8 text-primary" />
          <span>Trading Lab</span>
        </Link>

        <Card>
          <CardHeader className="text-center">
            <CardTitle className="text-2xl">Iniciar sesión</CardTitle>
            <CardDescription>Accede a tu cuenta para continuar</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 mb-6">
              <Button variant="outline" onClick={() => handleOAuth("github")} disabled={isLoading} className="gap-2 w-full">
                <Github className="h-4 w-4" />
                GitHub
              </Button>
              <Button variant="outline" onClick={() => handleOAuth("google")} disabled={isLoading} className="gap-2 w-full">
                <Mail className="h-4 w-4" />
                Google
              </Button>
            </div>

            <div className="relative mb-6">
              <Separator className="mb-4" />
              <span className="absolute left-[50%] top-[50%] -translate-x-[50%] -translate-y-[50%] bg-card px-2 text-xs text-muted-foreground">
                O continúa con email
              </span>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label htmlFor="email">Email</Label>
                <Input id="email" name="email" type="email" placeholder="tu@email.com" required />
              </div>
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <Label htmlFor="password">Contraseña</Label>
                  <Link href="/auth/forgot-password" className="text-sm text-primary hover:underline">
                    ¿Olvidaste la contraseña?
                  </Link>
                </div>
                <Input id="password" name="password" type="password" placeholder="••••••••" required />
              </div>
              <Button type="submit" className="w-full" loading={isLoading}>
                Iniciar sesión
              </Button>
            </form>
          </CardContent>
          <CardFooter className="flex flex-col items-center gap-4">
            <p className="text-sm text-muted-foreground">
              ¿No tienes cuenta?{" "}
              <Link href="/register" className="text-primary font-medium hover:underline">
                Regístrate gratis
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
