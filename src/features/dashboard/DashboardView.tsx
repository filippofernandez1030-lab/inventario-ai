"use client";

import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from "recharts";
import {
  Package, FileBarChart, AlertTriangle, ArrowDownCircle, ArrowUpCircle, ArrowRight, History,
} from "lucide-react";
import { colors } from "@/lib/theme";
import { useInventory } from "@/lib/inventory/store";
import { getEstado, isSameDay } from "@/lib/inventory/helpers";
import { MONTHLY, ENTRADAS_SALIDAS_MENSUAL, TOP_CONSUMIDOS } from "@/lib/inventory/data";
import { StatCard } from "@/components/ui/StatCard";
import { StockGauge } from "@/components/ui/StockGauge";
import { Badge } from "@/components/ui/Badge";

export function DashboardView() {
  const { products, movimientos } = useInventory();
  const today = new Date();

  const totalExistencia = products.reduce((s, p) => s + p.existencia, 0);
  const bajos = products.filter((p) => getEstado(p) === "bajo").length;
  const agotados = products.filter((p) => getEstado(p) === "agotado").length;

  const movimientosHoy = movimientos.filter((m) => isSameDay(m.fecha, today));
  const entradasHoy = movimientosHoy.filter((m) => m.tipo === "entrada").reduce((s, m) => s + m.cantidad, 0);
  const salidasHoy = movimientosHoy.filter((m) => m.tipo === "salida").reduce((s, m) => s + m.cantidad, 0);
  const ultimo = movimientos[0];

  const bajosList = products.filter((p) => getEstado(p) !== "stock").sort((a, b) => a.existencia - b.existencia);

  return (
    <div className="flex flex-col gap-6 max-w-7xl">
      <div>
        <h1 className="text-2xl font-semibold" style={{ fontFamily: "var(--font-fraunces), serif", color: colors.ink }}>
          Inventario de la cafetería
        </h1>
        <p className="text-sm mt-1" style={{ color: colors.inkSoft }}>
          Resumen de existencias, {today.toLocaleDateString("es-DO", { day: "numeric", month: "long" })}.
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        <StatCard label="Inventario total" value={totalExistencia.toLocaleString()} sub="unidades en existencia" icon={Package} accent={colors.primary} />
        <StatCard label="Productos registrados" value={products.length} sub="en el catálogo" icon={FileBarChart} accent={colors.primaryDeep} />
        <StatCard label="Entradas del día" value={entradasHoy.toLocaleString()} sub="unidades recibidas" icon={ArrowDownCircle} accent={colors.green} />
        <StatCard label="Salidas del día" value={salidasHoy.toLocaleString()} sub="unidades consumidas" icon={ArrowUpCircle} accent={colors.red} />
        <StatCard label="Productos bajos" value={bajos} sub="cerca del mínimo" icon={AlertTriangle} accent={colors.amber} />
        <StatCard label="Productos agotados" value={agotados} sub="requieren reposición" icon={AlertTriangle} accent={colors.red} />
        {ultimo ? (
          <StatCard
            label="Último movimiento"
            value={ultimo.productoNombre}
            sub={`${ultimo.tipo === "entrada" ? "Entrada" : "Salida"} de ${ultimo.cantidad} · ${ultimo.hora}`}
            icon={ultimo.tipo === "entrada" ? ArrowDownCircle : ArrowUpCircle}
            accent={ultimo.tipo === "entrada" ? colors.green : colors.red}
          />
        ) : (
          <StatCard label="Último movimiento" value="Sin registros" icon={History} accent={colors.inkFaint} />
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="rounded-2xl p-5" style={{ backgroundColor: colors.surface, border: `1px solid ${colors.border}` }}>
          <h3 className="text-sm font-semibold mb-1" style={{ color: colors.ink }}>Consumo mensual</h3>
          <p className="text-xs mb-4" style={{ color: colors.inkFaint }}>Unidades totales salidas por mes</p>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={MONTHLY} margin={{ left: -20, top: 5 }}>
              <defs>
                <linearGradient id="gPrimary" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={colors.primary} stopOpacity={0.25} />
                  <stop offset="100%" stopColor={colors.primary} stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid vertical={false} stroke={colors.borderSoft} />
              <XAxis dataKey="mes" tick={{ fontSize: 12, fill: colors.inkFaint }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: colors.inkFaint }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: 10, border: `1px solid ${colors.border}`, fontSize: 12 }} />
              <Area type="monotone" dataKey="consumo" stroke={colors.primary} fill="url(#gPrimary)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="rounded-2xl p-5" style={{ backgroundColor: colors.surface, border: `1px solid ${colors.border}` }}>
          <h3 className="text-sm font-semibold mb-1" style={{ color: colors.ink }}>Entradas vs. salidas</h3>
          <p className="text-xs mb-4" style={{ color: colors.inkFaint }}>Comparativa mensual</p>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={ENTRADAS_SALIDAS_MENSUAL} margin={{ left: -20, top: 5 }}>
              <CartesianGrid vertical={false} stroke={colors.borderSoft} />
              <XAxis dataKey="mes" tick={{ fontSize: 12, fill: colors.inkFaint }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: colors.inkFaint }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: 10, border: `1px solid ${colors.border}`, fontSize: 12 }} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Bar dataKey="entradas" fill={colors.green} radius={[4, 4, 0, 0]} name="Entradas" />
              <Bar dataKey="salidas" fill={colors.red} radius={[4, 4, 0, 0]} name="Salidas" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 rounded-2xl p-5" style={{ backgroundColor: colors.surface, border: `1px solid ${colors.border}` }}>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold" style={{ color: colors.ink }}>Productos con menor existencia</h3>
            <a href="/inventario" className="text-xs font-medium flex items-center gap-1" style={{ color: colors.primary }}>
              Ver inventario <ArrowRight size={13} />
            </a>
          </div>
          <div className="flex flex-col divide-y" style={{ borderColor: colors.borderSoft }}>
            {bajosList.map((p) => {
              const estado = getEstado(p);
              return (
                <div key={p.id} className="flex items-center gap-4 py-3 first:pt-0 last:pb-0" style={{ borderColor: colors.borderSoft }}>
                  <StockGauge product={p} size={30} />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate" style={{ color: colors.ink }}>{p.nombre}</p>
                    <p className="text-xs" style={{ color: colors.inkFaint }}>{p.categoria}</p>
                  </div>
                  <span className="text-xs font-medium" style={{ color: colors.inkSoft }}>{p.existencia} / min {p.min} {p.unidad}</span>
                  <Badge estado={estado} />
                </div>
              );
            })}
            {bajosList.length === 0 && (
              <p className="text-sm py-6 text-center" style={{ color: colors.inkFaint }}>Todos los productos están en stock.</p>
            )}
          </div>
        </div>

        <div className="rounded-2xl p-5 flex flex-col" style={{ backgroundColor: colors.surface, border: `1px solid ${colors.border}` }}>
          <h3 className="text-sm font-semibold mb-1" style={{ color: colors.ink }}>Más consumidos</h3>
          <p className="text-xs mb-4" style={{ color: colors.inkFaint }}>Este mes</p>
          <div className="flex flex-col gap-3">
            {TOP_CONSUMIDOS.map((p, i) => (
              <div key={p.nombre} className="flex items-center gap-3">
                <span className="text-xs font-semibold w-4" style={{ color: colors.inkFaint }}>{i + 1}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium truncate" style={{ color: colors.ink }}>{p.nombre}</p>
                  <div className="h-1.5 rounded-full mt-1" style={{ backgroundColor: colors.surfaceAlt }}>
                    <div className="h-1.5 rounded-full" style={{ width: `${(p.cantidad / TOP_CONSUMIDOS[0].cantidad) * 100}%`, backgroundColor: colors.primary }} />
                  </div>
                </div>
                <span className="text-xs font-medium shrink-0" style={{ color: colors.inkSoft }}>{p.cantidad.toLocaleString()}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
