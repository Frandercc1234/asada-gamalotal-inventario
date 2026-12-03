import Link from "next/link";
import {
  AlertTriangle,
  ArrowDownLeft,
  ArrowUpRight,
  CheckCircle2,
  ClipboardList,
} from "lucide-react";
import { createClient, getPerfilActual } from "@/lib/supabase/server";
import { buttonClasses } from "@/components/ui/button";
import { Card, Badge } from "@/components/ui/card";
import { NivelStock } from "@/components/admin/nivel-stock";
import { EmptyState } from "@/components/ui/empty-state";
import {
  MovimientosChart,
  ChartLegend,
  type PuntoMovimiento,
} from "@/components/charts/movimientos-chart";
import { cn, formatColones, formatFecha } from "@/lib/utils";

const DIAS_PERIODO = 30;

export default async function DashboardPage() {
  const supabase = await createClient();

  const desde = new Date();
  desde.setDate(desde.getDate() - DIAS_PERIODO);

  const [{ data: productos }, { data: alertas }, { data: movs }, { data: recientes }, perfil] =
    await Promise.all([
      supabase
        .from("productos")
        .select("stock_actual, precio")
        .eq("activo", true),
      supabase
        .from("v_alertas_stock")
        .select("id, codigo, nombre, stock_actual, stock_minimo")
        .order("stock_actual"),
      supabase
        .from("movimientos")
        .select("tipo, created_at")
        .gte("created_at", desde.toISOString()),
      supabase
        .from("movimientos")
        .select("id, tipo, cantidad, created_at, productos(nombre, unidad), profiles(nombre)")
        .order("created_at", { ascending: false })
        .limit(6),
      getPerfilActual(),
    ]);

  const totalProductos = productos?.length ?? 0;
  const valorInventario =
    productos?.reduce((acc, p) => acc + p.stock_actual * p.precio, 0) ?? 0;
  const totalAlertas = alertas?.length ?? 0;

  // Serie diaria completa: los días sin movimientos también cuentan (en cero).
  const etiqueta = (d: Date) =>
    d.toLocaleDateString("es-CR", { day: "2-digit", month: "2-digit" });

  const porDia = new Map<string, PuntoMovimiento>();
  for (let i = DIAS_PERIODO; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const fecha = etiqueta(d);
    porDia.set(fecha, { fecha, entradas: 0, salidas: 0 });
  }

  // Se cuentan movimientos: sumar cantidades mezclaría kilos con unidades.
  let totalEntradas = 0;
  let totalSalidas = 0;
  for (const m of movs ?? []) {
    const punto = porDia.get(etiqueta(new Date(m.created_at)));
    if (!punto) continue;
    if (m.tipo === "entrada") {
      punto.entradas += 1;
      totalEntradas += 1;
    } else {
      punto.salidas += 1;
      totalSalidas += 1;
    }
  }
  const dataChart = Array.from(porDia.values());

  const hoy = new Intl.DateTimeFormat("es-CR", {
    dateStyle: "full",
    timeZone: "America/Costa_Rica",
  }).format(new Date());
  const fechaHoy = hoy.charAt(0).toUpperCase() + hoy.slice(1);

  // Si el perfil no tiene nombre, nombre guarda el correo: no sirve de saludo.
  const primerNombre = perfil?.nombre.includes("@")
    ? ""
    : perfil?.nombre.split(" ")[0] || "";

  const hayAlertas = totalAlertas > 0;

  return (
    <div className="space-y-5 lg:space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold leading-tight tracking-[-0.02em] text-text-primary sm:text-[1.75rem]">
            {primerNombre ? `Hola, ${primerNombre}` : "Dashboard"}
          </h1>
          <p className="mt-1 text-sm text-text-muted">{fechaHoy}</p>
        </div>
        <Link
          href="/movimientos"
          className={cn(buttonClasses("primary", "md"), "max-sm:w-full")}
        >
          Registrar movimiento
        </Link>
      </div>

      {hayAlertas ? (
        <section
          aria-labelledby="alertas-titulo"
          className="overflow-hidden rounded-xl border border-danger/25 bg-white"
        >
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 border-b border-border bg-danger-bg/60 px-4 py-3 sm:px-5">
            <AlertTriangle className="h-5 w-5 shrink-0 text-danger" />
            <h2
              id="alertas-titulo"
              className="text-base font-semibold text-text-primary"
            >
              Bajo mínimo
            </h2>
            <Badge tone="red">{totalAlertas}</Badge>
            <Link
              href="/productos"
              className="ml-auto inline-flex min-h-11 items-center text-sm font-medium text-primary-hover hover:underline"
            >
              Ver productos
            </Link>
            <p className="w-full text-sm text-text-muted">
              Hay productos con stock en o por debajo del mínimo. Registrá una
              entrada cuando llegue el pedido.
            </p>
          </div>
          <ul className="grid gap-px bg-border sm:grid-cols-2 sm:[&>li:last-child:nth-child(odd)]:col-span-2">
            {(alertas ?? []).slice(0, 6).map((a) => (
              <li
                key={a.id}
                className="grid grid-cols-[1fr_auto] gap-x-3 gap-y-1.5 bg-white px-4 py-3 sm:px-5"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-text-primary">
                    {a.nombre}
                  </p>
                  <p className="font-mono text-xs text-text-muted">
                    {a.codigo}
                  </p>
                </div>
                <Badge tone={a.stock_actual === 0 ? "red" : "amber"}>
                  {a.stock_actual === 0 ? "Agotado" : "Bajo"}
                </Badge>
                <div className="col-span-2 flex items-center gap-3">
                  <NivelStock actual={a.stock_actual} minimo={a.stock_minimo} />
                  <span className="shrink-0 text-xs tabular-nums text-text-muted">
                    {a.stock_actual} / mín. {a.stock_minimo}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </section>
      ) : (
        <p className="flex items-center gap-2 rounded-xl border border-success/20 bg-success-bg px-4 py-3 text-sm font-medium text-success">
          <CheckCircle2 className="h-5 w-5 shrink-0" />
          Todo el stock está por encima del mínimo.
        </p>
      )}

      <Card className="grid grid-cols-2 gap-px overflow-hidden bg-border p-0 lg:grid-cols-4">
        <Stat
          label="Productos activos"
          valor={totalProductos.toString()}
          contexto="Catálogo vigente"
        />
        <Stat
          label="Valor del inventario"
          valor={formatColones(valorInventario)}
          contexto="Stock × precio"
        />
        <Stat
          label="Alertas de stock"
          valor={totalAlertas.toString()}
          contexto={hayAlertas ? "Requieren atención" : "Todo en orden"}
          alerta={hayAlertas}
        />
        <Stat
          label="Movimientos (30 días)"
          valor={(totalEntradas + totalSalidas).toString()}
          contexto={`${totalEntradas} entradas · ${totalSalidas} salidas`}
        />
      </Card>

      <div className="grid gap-5 lg:grid-cols-5 lg:items-start lg:gap-6">
        <Card className="overflow-hidden p-0 lg:col-span-2">
          <div className="flex items-center justify-between border-b border-border px-4 py-3 sm:px-5">
            <h2 className="text-base font-semibold text-text-primary">
              Actividad reciente
            </h2>
            <Link
              href="/movimientos"
              className="inline-flex min-h-11 items-center text-sm font-medium text-primary-hover hover:underline"
            >
              Ver todo
            </Link>
          </div>
          {(recientes ?? []).length === 0 ? (
            <EmptyState
              icon={ClipboardList}
              title="Sin movimientos todavía"
              description="Los últimos movimientos van a aparecer acá."
            />
          ) : (
            <ul className="divide-y divide-border">
              {(recientes ?? []).map((m) => {
                const esEntrada = m.tipo === "entrada";
                return (
                  <li key={m.id} className="flex items-start gap-3 px-4 py-3 sm:px-5">
                    {esEntrada ? (
                      <ArrowDownLeft
                        aria-hidden="true"
                        className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                      />
                    ) : (
                      <ArrowUpRight
                        aria-hidden="true"
                        className="mt-0.5 h-4 w-4 shrink-0 text-warning-ink"
                      />
                    )}
                    <div className="min-w-0 flex-1">
                      <div className="flex justify-between gap-3">
                        <p className="truncate text-sm font-medium text-text-primary">
                          {m.productos?.nombre ?? "—"}
                        </p>
                        <p className="shrink-0 text-sm font-semibold tabular-nums text-text-primary">
                          {m.cantidad} {m.productos?.unidad ?? ""}
                        </p>
                      </div>
                      <div className="flex justify-between gap-3 text-xs text-text-muted">
                        <p className="truncate">
                          {esEntrada ? "Entrada" : "Salida"} ·{" "}
                          {m.profiles?.nombre ?? "—"}
                        </p>
                        <p className="shrink-0">{formatFecha(m.created_at)}</p>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </Card>

        <Card className="overflow-hidden p-0 lg:order-first lg:col-span-3">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border px-4 py-3 sm:px-5">
            <h2 className="text-base font-semibold text-text-primary">
              Movimientos por día
            </h2>
            <ChartLegend />
          </div>
          <div className="px-4 py-4 sm:px-5">
            <MovimientosChart data={dataChart} />
          </div>
        </Card>
      </div>
    </div>
  );
}

function Stat({
  label,
  valor,
  contexto,
  alerta,
}: {
  label: string;
  valor: string;
  contexto: string;
  alerta?: boolean;
}) {
  return (
    <div className="flex flex-col bg-white px-4 py-3.5 sm:px-5 sm:py-4">
      <p className="text-xs font-medium text-text-muted max-sm:min-h-8">
        {label}
      </p>
      <p
        className={cn(
          "mt-1 text-2xl font-semibold tracking-[-0.02em] tabular-nums",
          alerta ? "text-danger" : "text-text-primary",
        )}
      >
        {valor}
      </p>
      <p
        className={cn(
          "mt-1 flex items-center gap-1 text-xs",
          alerta ? "text-danger" : "text-text-muted",
        )}
      >
        {alerta && <AlertTriangle className="h-3.5 w-3.5 shrink-0" />}
        {contexto}
      </p>
    </div>
  );
}
