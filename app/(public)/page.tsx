import type { Metadata } from "next";
import {
  Droplet,
  Droplets,
  Headset,
  AlertTriangle,
  Wrench,
  PlusCircle,
  MapPin,
  type LucideIcon,
} from "lucide-react";
import { buttonClasses } from "@/components/ui/button";
import { LogoSello } from "@/components/ui/logo-sello";
import { CurvasNivel } from "@/components/public/curvas-nivel";

export const metadata: Metadata = {
  title: "ASADA Gamalotal — Acueducto rural",
  description:
    "Asociación Administradora del Acueducto Rural de Gamalotal. Información institucional, servicios de agua potable y contacto para la comunidad.",
};

const VALORES = [
  "Transparencia",
  "Responsabilidad",
  "Compromiso",
  "Honestidad",
  "Servicio a la comunidad",
  "Respeto por el medio ambiente",
];

const SERVICIOS: { icon: LucideIcon; nombre: string }[] = [
  { icon: Droplets, nombre: "Administración del servicio de agua" },
  { icon: Headset, nombre: "Atención al abonado" },
  { icon: AlertTriangle, nombre: "Reporte de averías" },
  { icon: Wrench, nombre: "Mantenimiento del sistema" },
  { icon: PlusCircle, nombre: "Nuevas conexiones" },
];

const CONSEJOS = [
  "Repare las fugas apenas las detecte.",
  "Tome duchas cortas.",
  "Cierre la llave mientras no la utiliza.",
  "Riegue temprano en la mañana o por la tarde.",
  "Reutilice el agua cuando sea posible.",
  "Promueva el ahorro en su familia.",
];

const CONTENEDOR = "mx-auto max-w-6xl px-5 sm:px-8";
const H2 =
  "text-[clamp(1.875rem,1.3rem+2.4vw,3rem)] font-semibold leading-[1.05] tracking-[-0.02em] text-text-primary";

export default function LandingPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-mist">
        <div
          className={`${CONTENEDOR} grid gap-10 pb-16 pt-10 lg:grid-cols-12 lg:items-center lg:pb-24 lg:pt-20`}
        >
          <div className="relative grid justify-items-start lg:col-span-5 lg:col-start-8 lg:row-start-1 lg:justify-items-center">
            <CurvasNivel className="absolute left-20 top-1/2 w-[40rem] max-w-none -translate-x-1/2 -translate-y-1/2 text-primary/30 lg:left-1/2 lg:w-[60rem]" />
            <LogoSello
              tamano="xl"
              priority
              className="entrada relative [animation-delay:210ms]"
            />
          </div>

          <div className="lg:col-span-7 lg:row-start-1">
            <h1>
              <span className="entrada block text-xl font-medium tracking-[-0.01em] text-text-muted lg:text-2xl">
                Bienvenidos a la
              </span>
              <span className="entrada mt-1 block text-[clamp(2.75rem,1.5rem+5vw,5rem)] font-bold leading-[0.95] tracking-[-0.03em] text-text-primary [animation-delay:70ms]">
                ASADA Gamalotal
              </span>
            </h1>
            <p className="entrada mt-6 max-w-[52ch] text-lg leading-relaxed text-text-muted [animation-delay:140ms] lg:text-xl">
              Comprometidos con el abastecimiento de agua potable para nuestra
              comunidad, brindando un servicio responsable, transparente y
              orientado al bienestar de todos nuestros abonados.
            </p>
            <div className="entrada mt-8 grid grid-cols-2 gap-3 [animation-delay:210ms] sm:flex">
              <a href="#nosotros" className={buttonClasses("primary", "lg")}>
                Conocer más
              </a>
              <a href="#contacto" className={buttonClasses("secondary", "lg")}>
                Contáctenos
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Quiénes somos */}
      <section id="nosotros" className="scroll-mt-20 bg-white">
        <div className={`${CONTENEDOR} py-16 lg:py-28`}>
          <div className="grid gap-y-6 lg:grid-cols-12">
            <h2 className={`${H2} revelar lg:col-span-4`}>¿Quiénes somos?</h2>
            <p className="max-w-[60ch] text-lg leading-relaxed text-text-primary/85 lg:col-span-7 lg:col-start-6 lg:text-xl">
              La ASADA Gamalotal es una organización comunal dedicada a la
              administración, operación y mantenimiento del sistema de
              abastecimiento de agua potable de la comunidad. Trabajamos con
              responsabilidad para garantizar un servicio continuo, promoviendo
              el uso responsable del recurso hídrico y el bienestar de nuestros
              usuarios.
            </p>
          </div>

          <div className="mt-14 grid gap-12 lg:grid-cols-12">
            <div className="revelar lg:col-span-5">
              <h3 className="text-3xl font-semibold tracking-[-0.02em] text-primary-hover lg:text-4xl">
                Misión
              </h3>
              <p className="mt-4 max-w-[46ch] text-base leading-relaxed text-text-muted lg:text-lg">
                Brindar un servicio de agua potable seguro, eficiente y de
                calidad, administrando responsablemente los recursos
                disponibles y promoviendo el uso sostenible del agua para
                beneficio de toda la comunidad.
              </p>
            </div>
            <div className="revelar lg:col-span-5 lg:col-start-7">
              <h3 className="text-3xl font-semibold tracking-[-0.02em] text-primary-hover lg:text-4xl">
                Visión
              </h3>
              <p className="mt-4 max-w-[46ch] text-base leading-relaxed text-text-muted lg:text-lg">
                Ser una ASADA reconocida por su transparencia, compromiso con
                la comunidad y gestión eficiente del recurso hídrico,
                garantizando un servicio confiable para las generaciones
                presentes y futuras.
              </p>
            </div>
          </div>
        </div>

        {/* Valores */}
        <div className="bg-primary-hover py-16 text-white lg:py-24">
          <div className={`${CONTENEDOR} grid gap-10 lg:grid-cols-12 lg:gap-x-12`}>
            <h3 className="revelar text-[clamp(2.25rem,1.5rem+3.4vw,4rem)] font-bold leading-[1] tracking-[-0.03em] lg:col-span-4">
              Nuestros valores
            </h3>
            <ul className="revelar grid border-t border-white/30 sm:grid-cols-2 sm:gap-x-10 lg:col-span-8">
              {VALORES.map((valor) => (
                <li
                  key={valor}
                  className="flex min-h-16 items-center border-b border-white/30 py-4 text-xl font-semibold leading-snug tracking-[-0.01em] lg:text-2xl"
                >
                  {valor}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Servicios */}
      <section id="servicios" className="scroll-mt-20 bg-white">
        <div
          className={`${CONTENEDOR} grid py-16 lg:grid-cols-12 lg:gap-x-12 lg:py-24`}
        >
          <div className="lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
            <h2 className={`${H2} revelar`}>Servicios</h2>
            <p className="mt-4 max-w-[34ch] text-base leading-relaxed text-text-muted">
              Acompañamos a la comunidad en todo lo relacionado con el
              suministro de agua potable.
            </p>
          </div>
          <ul className="mt-8 border-t border-border lg:col-span-8 lg:mt-0">
            {SERVICIOS.map(({ icon: Icon, nombre }) => (
              <li
                key={nombre}
                className="flex items-center justify-between gap-6 border-b border-border py-5 lg:py-7"
              >
                <span className="text-xl font-medium tracking-[-0.01em] text-text-primary lg:text-2xl">
                  {nombre}
                </span>
                <Icon
                  aria-hidden="true"
                  className="h-6 w-6 shrink-0 text-primary"
                  strokeWidth={1.5}
                />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Consejos de ahorro */}
      <section
        id="ahorro"
        className="relative scroll-mt-20 overflow-hidden bg-mist py-14 lg:py-20"
      >
        <CurvasNivel className="absolute -bottom-64 -right-64 w-[44rem] max-w-none text-primary/15" />
        <div className={`${CONTENEDOR} relative`}>
          <h2 className={`${H2} revelar`}>Consejos para el ahorro del agua</h2>
          <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-text-muted">
            Pequeños hábitos que ayudan a cuidar el recurso hídrico de toda la
            comunidad.
          </p>
          <ul className="mt-10 grid gap-x-12 gap-y-6 sm:grid-cols-2">
            {CONSEJOS.map((consejo) => (
              <li
                key={consejo}
                className="flex items-baseline gap-4 text-xl font-medium leading-snug tracking-[-0.01em] text-text-primary lg:text-2xl"
              >
                <Droplet
                  aria-hidden="true"
                  className="h-5 w-5 shrink-0 translate-y-0.5 fill-current text-primary"
                />
                {consejo}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Ubicación y contacto */}
      <section id="contacto" className="scroll-mt-20 bg-white">
        <div className={`${CONTENEDOR} grid gap-10 py-16 lg:grid-cols-12 lg:py-24`}>
          <div className="lg:col-span-5">
            <h2 className={`${H2} revelar`}>Ubicación y contacto</h2>
            <p className="mt-4 max-w-[44ch] text-base leading-relaxed text-text-muted">
              Estamos en Gamalotal Centro, frente a la plaza de fútbol.
              Escríbanos o visítenos para cualquier gestión.
            </p>
            <dl className="mt-8 grid gap-6">
              <div>
                <dt className="text-sm font-medium text-text-muted">Dirección</dt>
                <dd className="mt-1 text-lg text-text-primary">
                  Gamalotal Centro, frente a la plaza de fútbol.
                </dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-text-muted">Teléfono</dt>
                <dd className="mt-1">
                  <a
                    href="tel:+50687237000"
                    className="inline-flex min-h-11 items-center text-3xl font-semibold tabular-nums tracking-[-0.02em] text-primary-hover hover:text-primary-deep lg:text-4xl"
                  >
                    8723-7000
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-text-muted">Presidente</dt>
                <dd className="mt-1 text-lg text-text-primary">
                  Walter Gerardo Quirós Rodríguez
                </dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-text-muted">
                  Horario de atención
                </dt>
                <dd className="mt-1 text-lg text-text-primary">
                  Lunes a viernes, 8:00 a. m. – 4:00 p. m.
                </dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-7">
            <div className="revelar overflow-hidden rounded-xl border border-border bg-mist">
              <iframe
                title="Ubicación de la ASADA Gamalotal en el mapa"
                src="https://maps.google.com/maps?q=10.0605965,-85.5061394&z=17&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-80 w-full lg:h-[28rem]"
              />
              <a
                href="https://www.google.com/maps/search/?api=1&query=10.0605965,-85.5061394"
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-11 items-center justify-center gap-1.5 border-t border-border bg-white px-4 text-sm font-medium text-primary-hover hover:bg-mist"
              >
                <MapPin className="h-4 w-4" />
                Abrir en Google Maps
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
