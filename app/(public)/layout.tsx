import Link from "next/link";
import { MapPin, Phone } from "lucide-react";
import { SiteHeader } from "@/components/public/site-header";
import { LogoSello } from "@/components/ui/logo-sello";
import { CurvasNivel } from "@/components/public/curvas-nivel";

const ENLACE =
  "inline-flex min-h-11 items-center hover:text-white";

export default function PublicLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />

      <main className="flex-1">{children}</main>

      <footer className="relative overflow-hidden bg-water-deep text-white">
        <CurvasNivel className="absolute -right-40 -top-40 w-[40rem] max-w-none text-white/[0.06]" />
        <div className="relative mx-auto grid max-w-6xl gap-8 px-5 py-12 sm:grid-cols-2 sm:px-8 lg:grid-cols-3">
          <div>
            <div className="flex items-center gap-3">
              <LogoSello tamano="md" />
              <span className="font-semibold tracking-tight">
                ASADA Gamalotal
              </span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/80">
              Asociación administradora del acueducto rural de Gamalotal. Agua
              potable para la comunidad, con transparencia y compromiso.
            </p>
          </div>

          <div>
            <p className="text-sm font-semibold">Navegación</p>
            <ul className="mt-2 text-sm text-white/80">
              <li>
                <a href="#nosotros" className={ENLACE}>
                  Quiénes somos
                </a>
              </li>
              <li>
                <a href="#servicios" className={ENLACE}>
                  Servicios
                </a>
              </li>
              <li>
                <a href="#ahorro" className={ENLACE}>
                  Ahorro de agua
                </a>
              </li>
              <li>
                <Link href="/login" className={ENLACE}>
                  Panel administrativo
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold">Contacto</p>
            <ul className="mt-3 space-y-2 text-sm text-white/80">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-white/70" />
                Gamalotal Centro, frente a la plaza de fútbol.
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-white/70" />
                <a href="tel:+50687237000" className={ENLACE}>
                  8723-7000
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="relative border-t border-white/10">
          <div className="mx-auto max-w-6xl px-5 py-5 text-sm text-white/70 sm:px-8">
            © {new Date().getFullYear()} ASADA Gamalotal — Acueducto rural,
            Costa Rica.
          </div>
        </div>
      </footer>
    </div>
  );
}
