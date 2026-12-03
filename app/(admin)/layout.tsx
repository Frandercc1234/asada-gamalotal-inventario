import { Suspense } from "react";
import { redirect } from "next/navigation";
import { createClient, getPerfilActual } from "@/lib/supabase/server";
import { Sidebar } from "@/components/admin/sidebar";
import { AvisoUrl } from "@/components/admin/aviso-url";

export default async function AdminLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const perfil = await getPerfilActual();

  if (!perfil) redirect("/login");

  // Un perfil desactivado no puede seguir usando el panel.
  if (!perfil.activo) {
    const supabase = await createClient();
    await supabase.auth.signOut();
    redirect("/login");
  }

  return (
    <div className="min-h-dvh bg-surface md:flex">
      <Suspense fallback={null}>
        <AvisoUrl />
      </Suspense>
      <Sidebar nombre={perfil.nombre} rol={perfil.rol} />
      <div className="min-w-0 flex-1">
        <main className="mx-auto max-w-6xl px-4 py-5 sm:px-6 lg:px-8 lg:py-8">
          {children}
        </main>
      </div>
    </div>
  );
}
