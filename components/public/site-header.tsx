"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { buttonClasses } from "@/components/ui/button";
import { LogoSello } from "@/components/ui/logo-sello";
import { cn } from "@/lib/utils";

const SECCIONES = [
  { href: "#nosotros", label: "Quiénes somos" },
  { href: "#servicios", label: "Servicios" },
  { href: "#ahorro", label: "Ahorro de agua" },
  { href: "#contacto", label: "Contacto" },
];

export function SiteHeader() {
  const [abierto, setAbierto] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-white">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <Link
          href="/"
          className="flex items-center gap-3 font-semibold tracking-tight text-text-primary"
          onClick={() => setAbierto(false)}
        >
          <LogoSello tamano="sm" priority />
          <span className="leading-tight">
            ASADA Gamalotal
            <span className="block text-xs font-normal text-text-muted">
              Acueducto rural
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 text-sm font-medium text-text-muted md:flex">
          {SECCIONES.map((s) => (
            <a
              key={s.href}
              href={s.href}
              className="hover:text-text-primary"
            >
              {s.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/login"
            className={cn(buttonClasses("secondary", "sm"), "hidden sm:inline-flex")}
          >
            Panel administrativo
          </Link>
          <button
            type="button"
            onClick={() => setAbierto((v) => !v)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-text-muted hover:bg-mist md:hidden"
            aria-label={abierto ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={abierto}
          >
            {abierto ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {abierto && (
        <div className="border-t border-border bg-white md:hidden">
          <nav className="mx-auto flex max-w-6xl flex-col px-5 py-2 sm:px-8">
            {SECCIONES.map((s) => (
              <a
                key={s.href}
                href={s.href}
                onClick={() => setAbierto(false)}
                className="flex min-h-11 items-center rounded-lg px-2 text-sm font-medium text-text-muted hover:bg-mist hover:text-text-primary"
              >
                {s.label}
              </a>
            ))}
            <Link
              href="/login"
              onClick={() => setAbierto(false)}
              className={cn(buttonClasses("secondary", "md"), "my-2 w-full")}
            >
              Panel administrativo
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
