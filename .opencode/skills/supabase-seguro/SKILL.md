---
name: supabase-seguro
description: Reglas de seguridad para Supabase (auth, RLS, claves). Usar al tocar esquema, auth, middleware o rutas API.
---

# Supabase seguro

- Toda tabla con datos de usuario tiene RLS activado y políticas que filtran por `auth.uid()`.
- La service role key solo se usa en servidor y nunca con prefijo `NEXT_PUBLIC_`.
- En servidor usa `lib/supabase/server.ts`. En cliente usa `lib/supabase/client.ts`.
- Las rutas API comprueban la sesión antes de leer o escribir.
- No cambies `supabase/schema.sql` sin avisar. Los cambios van como migraciones.
- Nunca hagas `select *` sobre tablas de otros usuarios ni confíes en ids enviados por el cliente.
