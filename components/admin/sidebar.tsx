"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  LayoutDashboard,
  Package,
  Tags,
  Truck,
  ArrowLeftRight,
  FileBarChart,
  Users,
  Menu,
  X,
  LogOut,
  KeyRound,
} from "lucide-react";
import { logout } from "@/app/login/actions";
import { LogoSello } from "@/components/ui/logo-sello";
import { cn } from "@/lib/utils";
import type { RolUsuario } from "@/types/database.types";

const NAV = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/productos", label: "Productos", icon: Package },
  { href: "/categorias", label: "Categorías", icon: Tags },
  { href: "/proveedores", label: "Proveedores", icon: Truck },
  { href: "/movimientos", label: "Movimientos", icon: ArrowLeftRight },
  { href: "/reportes", label: "Reportes", icon: FileBarChart },
  { href: "/usuarios", label: "Usuarios", icon: Users, soloAdmin: true },
];

function iniciales(nombre: string) {
  return (
    nombre
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((p) => p[0]?.toUpperCase())
      .join("") || "?"
  );
}

export function Sidebar({
  nombre,
  rol,
}: {
  nombre: string;
  rol: RolUsuario;
}) {
  const pathname = usePathname();
  const [abierto, setAbierto] = useState(false);

  const items = NAV.filter((i) => !i.soloAdmin || rol === "admin");

  const nav = (
    <nav className="flex-1 space-y-1 px-3 py-4">
      {items.map((item) => {
        const activo =
          pathname === item.href || pathname.startsWith(item.href + "/");
        const Icon = item.icon;
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={() => setAbierto(false)}
            className={cn(
              "flex min-h-10 items-center gap-3 rounded-lg px-3 text-sm font-medium max-md:min-h-11",
              activo
                ? "bg-white text-primary-hover ring-1 ring-border"
                : "text-text-muted hover:bg-white/70 hover:text-text-primary",
            )}
            aria-current={activo ? "page" : undefined}
          >
            <Icon
              className={cn("h-4 w-4 shrink-0", activo && "text-primary")}
            />
            {item.label}
          </Link>
        );
      })}
    </nav>
  );

  const usuario = (
    <div className="border-t border-border p-3">
      <div className="flex items-center gap-3 rounded-lg px-1 py-1.5">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-sm font-semibold text-primary-hover ring-1 ring-border">
          {iniciales(nombre)}
        </div>
        <div className="min-w-0">
          <p className="truncate text-sm font-medium text-text-primary">
            {nombre}
          </p>
          <p className="text-xs capitalize text-text-muted">{rol}</p>
        </div>
      </div>
      <Link
        href="/nueva-clave"
        className="mt-2 flex min-h-10 items-center gap-2 rounded-lg px-3 text-sm font-medium text-text-muted hover:bg-white/70 hover:text-text-primary max-md:min-h-11"
      >
        <KeyRound className="h-4 w-4" />
        Cambiar contraseña
      </Link>
      <form action={logout}>
        <button className="flex min-h-10 w-full items-center gap-2 rounded-lg px-3 text-left text-sm font-medium text-danger hover:bg-danger-bg max-md:min-h-11">
          <LogOut className="h-4 w-4" />
          Cerrar sesión
        </button>
      </form>
    </div>
  );

  return (
    <>
      <div className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-border bg-white px-4 md:hidden">
        <span className="flex items-center gap-2.5 font-semibold tracking-tight text-text-primary">
          <LogoSello tamano="xs" />
          ASADA Gamalotal
        </span>
        <button
          onClick={() => setAbierto(true)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-text-muted hover:bg-mist"
          aria-label="Abrir menú"
        >
          <Menu className="h-5 w-5" />
        </button>
      </div>

      <aside className="hidden w-60 shrink-0 flex-col border-r border-border bg-mist md:sticky md:top-0 md:flex md:h-dvh">
        <div className="flex items-center gap-3 px-4 py-5">
          <LogoSello tamano="sm" />
          <div>
            <p className="text-sm font-semibold tracking-tight text-text-primary">
              ASADA Gamalotal
            </p>
            <p className="text-xs text-text-muted">Inventario</p>
          </div>
        </div>
        {nav}
        {usuario}
      </aside>

      {abierto && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div
            className="absolute inset-0 animate-overlay-in bg-text-primary/40"
            onClick={() => setAbierto(false)}
          />
          <aside className="absolute inset-y-0 left-0 flex w-72 max-w-[85vw] animate-slide-in-left flex-col bg-mist ring-1 ring-border">
            <div className="flex items-center justify-between gap-3 px-4 py-4">
              <div className="flex items-center gap-3">
                <LogoSello tamano="sm" />
                <div>
                  <p className="text-sm font-semibold tracking-tight text-text-primary">
                    ASADA Gamalotal
                  </p>
                  <p className="text-xs text-text-muted">Inventario</p>
                </div>
              </div>
              <button
                onClick={() => setAbierto(false)}
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-text-muted hover:bg-white/70"
                aria-label="Cerrar menú"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            {nav}
            {usuario}
          </aside>
        </div>
      )}
    </>
  );
}
