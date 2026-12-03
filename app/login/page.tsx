"use client";

import { useActionState } from "react";
import Link from "next/link";
import { AlertCircle, ArrowLeft, Lock } from "lucide-react";
import { login } from "./actions";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";
import { LogoSello } from "@/components/ui/logo-sello";
import { CurvasNivel } from "@/components/public/curvas-nivel";

export default function LoginPage() {
  const [state, action, pending] = useActionState(login, undefined);

  return (
    <div className="grid min-h-screen lg:grid-cols-[1.1fr_1fr]">
      {/* Panel de marca */}
      <aside className="relative hidden flex-col justify-between overflow-hidden bg-water-deep p-12 text-white lg:flex">
        <CurvasNivel className="absolute left-1/2 top-1/2 w-[64rem] max-w-none -translate-x-1/2 -translate-y-1/2 text-white/[0.08]" />
        <Link
          href="/"
          className="relative inline-flex w-fit items-center gap-2 text-sm font-medium text-white/80 hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Volver al sitio
        </Link>

        <div className="relative z-10">
          <LogoSello tamano="lg" priority />
          <h1 className="mt-8 max-w-md text-4xl font-semibold tracking-[-0.02em]">
            Sistema de Inventario
          </h1>
          <p className="mt-3 max-w-sm leading-relaxed text-white/85">
            Gestión del acueducto rural de Gamalotal. Stock, movimientos y
            reportes en un solo lugar, con trazabilidad de cada cambio.
          </p>
        </div>

        <p className="relative z-10 text-sm text-white/75">
          ASADA Gamalotal — Acueducto rural, Costa Rica.
        </p>

      </aside>

      {/* Formulario */}
      <div className="flex flex-col">
      <div className="relative overflow-hidden bg-water-deep px-6 pb-8 pt-10 text-white lg:hidden">
        <CurvasNivel className="absolute -right-24 -top-24 w-[28rem] max-w-none text-white/[0.08]" />
        <div className="relative">
          <LogoSello tamano="md" priority />
          <p className="mt-4 text-xl font-semibold tracking-[-0.01em]">
            Sistema de Inventario
          </p>
        </div>
      </div>
      <main className="flex flex-1 items-center justify-center bg-surface px-6 py-10 sm:px-10 lg:py-12">
        <div className="w-full max-w-sm">
          <div className="mb-6">
            <p className="text-sm font-medium text-primary-hover">
              Panel administrativo
            </p>
            <h2 className="mt-1 text-2xl font-semibold tracking-tight text-text-primary">
              Ingresá a tu cuenta
            </h2>
            <p className="mt-1.5 text-sm text-text-muted">
              Usá el correo y la contraseña que te asignó la ASADA.
            </p>
          </div>

          <form action={action} className="space-y-4">
            <div>
              <Label htmlFor="email">Correo</Label>
              <Input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="nombre@ejemplo.com"
                required
              />
            </div>
            <div>
              <Label htmlFor="password">Contraseña</Label>
              <Input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                placeholder="••••••••"
                required
              />
            </div>

            {state?.error && (
              <p
                role="alert"
                className="flex items-center gap-2 rounded-lg bg-danger-bg px-3 py-2.5 text-sm text-danger"
              >
                <AlertCircle className="h-4 w-4 shrink-0" />
                {state.error}
              </p>
            )}

            <Button
              type="submit"
              size="lg"
              className="w-full"
              disabled={pending}
            >
              <Lock className="h-4 w-4" />
              {pending ? "Ingresando..." : "Ingresar"}
            </Button>
          </form>

          <p className="mt-4 text-center text-sm text-text-muted">
            Si olvidaste tu contraseña, pedile a un administrador que la
            restablezca.
          </p>

          <Link
            href="/"
            className="mt-6 inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-text-muted hover:text-text-primary lg:hidden"
          >
            <ArrowLeft className="h-4 w-4" />
            Volver al sitio
          </Link>
        </div>
      </main>
      </div>
    </div>
  );
}
