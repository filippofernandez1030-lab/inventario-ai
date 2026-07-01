import React, { useState, useMemo } from "react";
import {
  LayoutDashboard, Package, ArrowDownCircle, ArrowUpCircle, ArrowLeftRight,
  FileBarChart, Truck, Send, Settings, Users, Search, Bell, Flame,
  TrendingUp, TrendingDown, AlertTriangle, Plus, Menu, X, Edit3, Trash2,
  History, ArrowRight
} from "lucide-react";
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from "recharts";

/* ---------------------------------------------------------
   DESIGN TOKENS — Identidad "Monte de Dios · Nuevo Templo"
   Azul Royal + Blanco, con verde/rojo/ámbar funcionales
   para el estado del inventario.
--------------------------------------------------------- */
const C = {
  bg: "#F4F6FC",
  surface: "#FFFFFF",
  surfaceAlt: "#EEF1FB",
  border: "#E1E5F5",
  borderSoft: "#EEF1FA",
  ink: "#12183A",
  inkSoft: "#5B6180",
  inkFaint: "#9AA0BE",
  royal: "#1E3FCC",
  royalDark: "#0C1440",
  royalDeep: "#152A82",
  royalSoft: "#DCE3FB",
  green: "#1F8B4C",
  greenBg: "#E7F5EC",
  red: "#D6432F",
  redBg: "#FBEAE7",
  amber: "#C87F17",
  amberBg: "#FBF0DE",
};

const FONTS = `
@import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600;9..144,700&family=Inter:wght@400;500;600;700&display=swap');
`;

/* ---------------------------------------------------------
   NAVEGACIÓN
--------------------------------------------------------- */
const NAV = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "inventario", label: "Inventario", icon: Package },
  { id: "entradas", label: "Entradas", icon: ArrowDownCircle },
  { id: "salidas", label: "Salidas", icon: ArrowUpCircle },
  { id: "movimientos", label: "Movimientos", icon: ArrowLeftRight },
  { id: "reportes", label: "Reportes", icon: FileBarChart },
  { id: "proveedores", label: "Proveedores", icon: Truck },
  { id: "telegram", label: "Telegram", icon: Send },
  { id: "usuarios", label: "Usuarios", icon: Users },
  { id: "config", label: "Configuración", icon: Settings },
];

/* ---------------------------------------------------------
   DATOS REALES — inventario de cocina/eventos, Nuevo Templo
   (parseados de la hoja de existencias entregada)
--------------------------------------------------------- */
const PRODUCTS = [
  // Bebidas
  { id: 1, nombre: "Agua embotellada", categoria: "Bebidas", proveedor: "Por definir", unidad: "fardo", cxu: 12, existencia: 2640, min: 300 },
  { id: 2, nombre: "Refrescos", categoria: "Bebidas", proveedor: "Por definir", unidad: "fardo", cxu: 12, existencia: 420, min: 100 },
  { id: 3, nombre: "Jugos", categoria: "Bebidas", proveedor: "Por definir", unidad: "unidad", cxu: null, existencia: 1000, min: 150 },
  { id: 4, nombre: "Chocolate", categoria: "Bebidas", proveedor: "Por definir", unidad: "unidad", cxu: null, existencia: 0, min: 10 },
  { id: 5, nombre: "Hatuey", categoria: "Bebidas", proveedor: "Por definir", unidad: "unidad", cxu: 20, existencia: 20, min: 24 },
  // Desechables
  { id: 6, nombre: "Bandeja grande", categoria: "Desechables", proveedor: "Por definir", unidad: "paquete", cxu: 100, existencia: 627, min: 100 },
  { id: 7, nombre: "Bandeja CG box", categoria: "Desechables", proveedor: "Por definir", unidad: "paquete", cxu: 50, existencia: 404, min: 80 },
  { id: 8, nombre: "Bandeja pequeña", categoria: "Desechables", proveedor: "Por definir", unidad: "paquete", cxu: 125, existencia: 299, min: 100 },
  { id: 9, nombre: "Papel encerado", categoria: "Desechables", proveedor: "Por definir", unidad: "paquete", cxu: 100, existencia: 700, min: 150 },
  { id: 10, nombre: "Servilletas", categoria: "Desechables", proveedor: "Por definir", unidad: "paquete", cxu: 500, existencia: 500, min: 600 },
  { id: 11, nombre: "Tenedor blanco", categoria: "Desechables", proveedor: "Por definir", unidad: "paquete", cxu: 25, existencia: 1000, min: 200 },
  { id: 12, nombre: "Combo cubierto", categoria: "Desechables", proveedor: "Por definir", unidad: "paquete", cxu: 100, existencia: 325, min: 100 },
  { id: 13, nombre: "Cuchara blanca", categoria: "Desechables", proveedor: "Por definir", unidad: "paquete", cxu: 25, existencia: 75, min: 100 },
  { id: 14, nombre: "Funda plástica blanca", categoria: "Desechables", proveedor: "Por definir", unidad: "paquete", cxu: 100, existencia: 1200, min: 200 },
  { id: 15, nombre: "Funda de papel", categoria: "Desechables", proveedor: "Por definir", unidad: "paquete", cxu: 100, existencia: 600, min: 150 },
  { id: 16, nombre: "Funda de mentas", categoria: "Desechables", proveedor: "Por definir", unidad: "unidad", cxu: null, existencia: 0, min: 20 },
  { id: 17, nombre: "Tapas", categoria: "Desechables", proveedor: "Por definir", unidad: "paquete", cxu: 100, existencia: 100, min: 50 },
  { id: 18, nombre: "Vaso papel 4oz", categoria: "Desechables", proveedor: "Por definir", unidad: "paquete", cxu: 50, existencia: 1284, min: 300 },
  { id: 19, nombre: "Vaso papel 8oz", categoria: "Desechables", proveedor: "Por definir", unidad: "paquete", cxu: 50, existencia: 172, min: 100 },
  { id: 20, nombre: "Vaso 7oz", categoria: "Desechables", proveedor: "Por definir", unidad: "paquete", cxu: 50, existencia: 100, min: 100 },
  { id: 21, nombre: "Guantes nitrilo", categoria: "Desechables", proveedor: "Por definir", unidad: "caja", cxu: 100, existencia: 200, min: 100 },
  { id: 22, nombre: "Gorros acordeón", categoria: "Desechables", proveedor: "Por definir", unidad: "paquete", cxu: 100, existencia: 100, min: 50 },
  { id: 23, nombre: "Papel plástico film", categoria: "Desechables", proveedor: "Por definir", unidad: "rollo", cxu: 1, existencia: 2, min: 2 },
  { id: 24, nombre: "Papel aluminio", categoria: "Desechables", proveedor: "Por definir", unidad: "rollo", cxu: 1, existencia: 4, min: 3 },
  { id: 25, nombre: "Papel multiuso", categoria: "Desechables", proveedor: "Por definir", unidad: "paquete", cxu: 4, existencia: 4, min: 3 },
  { id: 26, nombre: "Manitas limpias", categoria: "Desechables", proveedor: "Por definir", unidad: "caja", cxu: null, existencia: 0, min: 10 },
  // Snacks
  { id: 27, nombre: "Quipe", categoria: "Snacks", proveedor: "Por definir", unidad: "unidad", cxu: null, existencia: 600, min: 100 },
  { id: 28, nombre: "Pastel en hoja", categoria: "Snacks", proveedor: "Por definir", unidad: "unidad", cxu: null, existencia: 0, min: 50 },
  { id: 29, nombre: "Empanadas", categoria: "Snacks", proveedor: "Por definir", unidad: "unidad", cxu: null, existencia: 0, min: 50 },
  { id: 30, nombre: "Mentas", categoria: "Snacks", proveedor: "Por definir", unidad: "unidad", cxu: 100, existencia: 3140, min: 500 },
  { id: 31, nombre: "Lays", categoria: "Snacks", proveedor: "Por definir", unidad: "unidad", cxu: null, existencia: 0, min: 30 },
  { id: 32, nombre: "Brownies", categoria: "Snacks", proveedor: "Por definir", unidad: "unidad", cxu: null, existencia: 0, min: 20 },
  { id: 33, nombre: "Galleta Fe", categoria: "Snacks", proveedor: "Por definir", unidad: "unidad", cxu: null, existencia: 0, min: 20 },
  { id: 34, nombre: "Palitos Oro del Rey", categoria: "Snacks", proveedor: "Por definir", unidad: "unidad", cxu: null, existencia: 0, min: 20 },
  // Insumos
  { id: 35, nombre: "Café en polvo", categoria: "Insumos", proveedor: "Por definir", unidad: "libra", cxu: null, existencia: 0, min: 5 },
  { id: 36, nombre: "Café en sobres", categoria: "Insumos", proveedor: "Por definir", unidad: "caja", cxu: 1, existencia: 12, min: 6 },
  { id: 37, nombre: "Cremora", categoria: "Insumos", proveedor: "Por definir", unidad: "unidad", cxu: 1, existencia: 3, min: 5 },
  { id: 38, nombre: "Aceite", categoria: "Insumos", proveedor: "Por definir", unidad: "galón", cxu: null, existencia: 3, min: 5 },
  { id: 39, nombre: "Sobres de catchup", categoria: "Insumos", proveedor: "Por definir", unidad: "paquete", cxu: 500, existencia: 1045, min: 300 },
  { id: 40, nombre: "Catchup", categoria: "Insumos", proveedor: "Por definir", unidad: "galón", cxu: 1, existencia: 10, min: 4 },
  { id: 41, nombre: "Mayonesa", categoria: "Insumos", proveedor: "Por definir", unidad: "galón", cxu: 1, existencia: 9, min: 4 },
  { id: 42, nombre: "Vinagre", categoria: "Insumos", proveedor: "Por definir", unidad: "galón", cxu: 1, existencia: 1, min: 2 },
  { id: 43, nombre: "Queso fundido", categoria: "Insumos", proveedor: "Por definir", unidad: "caja", cxu: 1, existencia: 4, min: 3 },
  { id: 44, nombre: "Mostaza", categoria: "Insumos", proveedor: "Por definir", unidad: "galón", cxu: 1, existencia: 1, min: 2 },
  { id: 45, nombre: "Queso mozzarella", categoria: "Insumos", proveedor: "Por definir", unidad: "libra", cxu: 15, existencia: 660, min: 100 },
  { id: 46, nombre: "Sal", categoria: "Insumos", proveedor: "Por definir", unidad: "libra", cxu: 1, existencia: 6, min: 4 },
  { id: 47, nombre: "Pimienta", categoria: "Insumos", proveedor: "Por definir", unidad: "libra", cxu: 1, existencia: 1, min: 2 },
  { id: 48, nombre: "Azúcar", categoria: "Insumos", proveedor: "Por definir", unidad: "libra", cxu: 1, existencia: 4, min: 3 },
  // Cárnicos y panes
  { id: 49, nombre: "Pan de hotdog", categoria: "Cárnicos y Panes", proveedor: "Por definir", unidad: "paquete", cxu: 8, existencia: 258, min: 60 },
  { id: 50, nombre: "Pan de hamburguesa", categoria: "Cárnicos y Panes", proveedor: "Por definir", unidad: "paquete", cxu: 8, existencia: 515, min: 100 },
  { id: 51, nombre: "Salchichas", categoria: "Cárnicos y Panes", proveedor: "Por definir", unidad: "paquete", cxu: 32, existencia: 416, min: 100 },
  { id: 52, nombre: "Carne de res", categoria: "Cárnicos y Panes", proveedor: "Por definir", unidad: "libra", cxu: 24, existencia: 580, min: 150 },
  { id: 53, nombre: "Papas", categoria: "Cárnicos y Panes", proveedor: "Por definir", unidad: "libra", cxu: 5, existencia: 25, min: 30 },
  { id: 54, nombre: "Tomates", categoria: "Cárnicos y Panes", proveedor: "Por definir", unidad: "libra", cxu: 6, existencia: 400, min: 100 },
];

const MONTHLY = [
  { mes: "Ene", consumo: 4200 },
  { mes: "Feb", consumo: 3800 },
  { mes: "Mar", consumo: 5100 },
  { mes: "Abr", consumo: 4700 },
  { mes: "May", consumo: 6200 },
  { mes: "Jun", consumo: 5600 },
];

const TOP_CONSUMIDOS = [
  { nombre: "Vaso papel 4oz", cantidad: 1284 },
  { nombre: "Mentas", cantidad: 3140 },
  { nombre: "Funda plástica blanca", cantidad: 1200 },
  { nombre: "Agua embotellada", cantidad: 2640 },
];

/* ---------------------------------------------------------
   HELPERS
--------------------------------------------------------- */
function getEstado(p) {
  if (p.existencia <= 0) return "agotado";
  if (p.existencia <= p.min) return "bajo";
  return "stock";
}

const ESTADO_META = {
  stock: { label: "En stock", color: C.green, bg: C.greenBg },
  bajo: { label: "Bajo", color: C.amber, bg: C.amberBg },
  agotado: { label: "Agotado", color: C.red, bg: C.redBg },
};

/* Gauge circular — elemento distintivo del inventario del templo */
function StockGauge({ p, size = 34 }) {
  const estado = getEstado(p);
  const meta = ESTADO_META[estado];
  const pct = Math.max(0, Math.min(1, p.existencia / Math.max(p.min * 2, 1)));
  const r = (size - 6) / 2;
  const circ = 2 * Math.PI * r;
  const offset = circ * (1 - pct);
  return (
    <div style={{ position: "relative", width: size, height: size }}>
      <svg width={size} height={size} style={{ transform: "rotate(-90deg)" }}>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={C.borderSoft} strokeWidth="4" />
        <circle
          cx={size / 2} cy={size / 2} r={r} fill="none" stroke={meta.color} strokeWidth="4"
          strokeDasharray={circ} strokeDashoffset={offset} strokeLinecap="round"
          style={{ transition: "stroke-dashoffset 0.6s ease" }}
        />
      </svg>
      <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <Flame size={size * 0.4} color={meta.color} strokeWidth={2} />
      </div>
    </div>
  );
}

function Badge({ estado }) {
  const meta = ESTADO_META[estado];
  return (
    <span
      className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium"
      style={{ backgroundColor: meta.bg, color: meta.color }}
    >
      <span style={{ width: 6, height: 6, borderRadius: 999, backgroundColor: meta.color }} />
      {meta.label}
    </span>
  );
}

function StatCard({ label, value, sub, trend, trendUp, icon: Icon, accent }) {
  return (
    <div
      className="rounded-2xl p-5 flex flex-col gap-3"
      style={{ backgroundColor: C.surface, border: `1px solid ${C.border}` }}
    >
      <div className="flex items-start justify-between">
        <span className="text-xs font-medium uppercase tracking-wide" style={{ color: C.inkSoft, letterSpacing: "0.06em" }}>
          {label}
        </span>
        <div className="rounded-lg p-2" style={{ backgroundColor: accent ? accent + "1A" : C.surfaceAlt }}>
          <Icon size={16} style={{ color: accent || C.royal }} />
        </div>
      </div>
      <div className="flex items-end justify-between">
        <span className="text-2xl font-semibold" style={{ color: C.ink, fontFamily: "Fraunces, serif" }}>
          {value}
        </span>
        {trend && (
          <span className="flex items-center gap-1 text-xs font-medium mb-1" style={{ color: trendUp ? C.green : C.red }}>
            {trendUp ? <TrendingUp size={13} /> : <TrendingDown size={13} />}
            {trend}
          </span>
        )}
      </div>
      {sub && <span className="text-xs" style={{ color: C.inkFaint }}>{sub}</span>}
    </div>
  );
}

/* Marca — cruz simple, trazo limpio */
function CrossMark({ size = 18, color = "#fff" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M12 2v20M4 9h16" stroke={color} strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

/* ---------------------------------------------------------
   MAIN APP
--------------------------------------------------------- */
export default function App() {
  const [active, setActive] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [catFilter, setCatFilter] = useState("Todas");

  const categorias = ["Todas", ...new Set(PRODUCTS.map((p) => p.categoria))];

  const filtered = useMemo(() => {
    return PRODUCTS.filter((p) => {
      const matchQ = p.nombre.toLowerCase().includes(query.toLowerCase());
      const matchC = catFilter === "Todas" || p.categoria === catFilter;
      return matchQ && matchC;
    });
  }, [query, catFilter]);

  const totalExistencia = PRODUCTS.reduce((s, p) => s + p.existencia, 0);
  const bajos = PRODUCTS.filter((p) => getEstado(p) === "bajo").length;
  const agotados = PRODUCTS.filter((p) => getEstado(p) === "agotado").length;

  return (
    <div style={{ fontFamily: "Inter, sans-serif", backgroundColor: C.bg, color: C.ink }} className="w-full min-h-full flex">
      <style>{FONTS}</style>

      {/* ---------- SIDEBAR ---------- */}
      <aside
        className={`fixed lg:static z-40 top-0 left-0 h-full w-64 flex flex-col transition-transform duration-200 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
        style={{ backgroundColor: C.royalDark }}
      >
        <div className="flex items-center justify-between px-5 h-16 shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="rounded-lg p-2 flex items-center justify-center" style={{ backgroundColor: C.royal }}>
              <CrossMark size={16} />
            </div>
            <div className="leading-tight">
              <p className="font-semibold text-white" style={{ fontFamily: "Fraunces, serif", fontSize: "15px" }}>
                Monte de Dios
              </p>
              <p className="text-[11px]" style={{ color: "rgba(255,255,255,0.5)" }}>Nuevo Templo · Inventario</p>
            </div>
          </div>
          <button className="lg:hidden text-white/70" onClick={() => setSidebarOpen(false)}>
            <X size={18} />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-2 flex flex-col gap-0.5">
          {NAV.map((item) => {
            const isActive = active === item.id;
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => { setActive(item.id); setSidebarOpen(false); }}
                className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors"
                style={{
                  backgroundColor: isActive ? "rgba(255,255,255,0.1)" : "transparent",
                  color: isActive ? "#FFFFFF" : "rgba(255,255,255,0.55)",
                }}
              >
                <Icon size={17} />
                {item.label}
                {item.id === "telegram" && (
                  <span className="ml-auto text-[10px] font-semibold px-1.5 py-0.5 rounded-full" style={{ backgroundColor: C.green, color: "#fff" }}>
                    IA
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="p-3 mx-3 mb-4 rounded-xl" style={{ backgroundColor: "rgba(255,255,255,0.07)" }}>
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold shrink-0" style={{ backgroundColor: "#fff", color: C.royalDark }}>
              MR
            </div>
            <div className="min-w-0">
              <p className="text-xs font-medium text-white truncate">María Reyes</p>
              <p className="text-[11px] truncate" style={{ color: "rgba(255,255,255,0.5)" }}>Administrador</p>
            </div>
          </div>
        </div>
      </aside>

      {sidebarOpen && <div className="fixed inset-0 bg-black/30 z-30 lg:hidden" onClick={() => setSidebarOpen(false)} />}

      {/* ---------- MAIN ---------- */}
      <div className="flex-1 flex flex-col min-w-0">
        <header
          className="h-16 shrink-0 flex items-center justify-between gap-4 px-4 lg:px-8"
          style={{ backgroundColor: C.surface, borderBottom: `1px solid ${C.border}` }}
        >
          <div className="flex items-center gap-3 flex-1 min-w-0">
            <button className="lg:hidden" onClick={() => setSidebarOpen(true)}>
              <Menu size={20} color={C.ink} />
            </button>
            <div className="hidden sm:flex items-center gap-2 rounded-lg px-3 py-2 w-full max-w-xs" style={{ backgroundColor: C.surfaceAlt }}>
              <Search size={15} color={C.inkFaint} />
              <input placeholder="Buscar producto, proveedor..." className="bg-transparent outline-none text-sm w-full" style={{ color: C.ink }} />
            </div>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <button className="relative rounded-lg p-2" style={{ backgroundColor: C.surfaceAlt }}>
              <Bell size={16} color={C.ink} />
              <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full" style={{ backgroundColor: C.red, border: `2px solid ${C.surface}` }} />
            </button>
            <button className="hidden sm:flex items-center gap-2 rounded-lg pl-3 pr-2 py-2 text-sm font-medium text-white" style={{ backgroundColor: C.royal }}>
              <Plus size={15} /> Nuevo movimiento
            </button>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-4 lg:p-8">
          {active === "dashboard" && <DashboardView totalExistencia={totalExistencia} bajos={bajos} agotados={agotados} />}
          {active === "inventario" && (
            <InventarioView filtered={filtered} query={query} setQuery={setQuery} catFilter={catFilter} setCatFilter={setCatFilter} categorias={categorias} />
          )}
          {active !== "dashboard" && active !== "inventario" && <ComingSoon id={active} />}
        </main>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------
   DASHBOARD VIEW
--------------------------------------------------------- */
function DashboardView({ totalExistencia, bajos, agotados }) {
  const bajosList = PRODUCTS.filter((p) => getEstado(p) !== "stock").sort((a, b) => a.existencia - b.existencia);

  return (
    <div className="flex flex-col gap-6 max-w-7xl">
      <div>
        <h1 className="text-2xl font-semibold" style={{ fontFamily: "Fraunces, serif", color: C.ink }}>
          Inventario del Nuevo Templo
        </h1>
        <p className="text-sm mt-1" style={{ color: C.inkSoft }}>Resumen de existencias, 1 de julio.</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Inventario total" value={totalExistencia.toLocaleString()} sub="unidades en existencia" icon={Package} accent={C.royal} />
        <StatCard label="Productos registrados" value={PRODUCTS.length} sub="en 5 categorías" icon={FileBarChart} accent={C.royalDeep} />
        <StatCard label="Productos bajos" value={bajos} sub="cerca del mínimo" icon={AlertTriangle} accent={C.amber} />
        <StatCard label="Productos agotados" value={agotados} sub="requieren reposición" icon={AlertTriangle} accent={C.red} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 rounded-2xl p-5" style={{ backgroundColor: C.surface, border: `1px solid ${C.border}` }}>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-semibold" style={{ color: C.ink }}>Consumo mensual</h3>
              <p className="text-xs" style={{ color: C.inkFaint }}>Unidades totales salidas por mes</p>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={240}>
            <AreaChart data={MONTHLY} margin={{ left: -20, top: 5 }}>
              <defs>
                <linearGradient id="gRoyal" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={C.royal} stopOpacity={0.25} />
                  <stop offset="100%" stopColor={C.royal} stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid vertical={false} stroke={C.borderSoft} />
              <XAxis dataKey="mes" tick={{ fontSize: 12, fill: C.inkFaint }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: C.inkFaint }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: 10, border: `1px solid ${C.border}`, fontSize: 12 }} />
              <Area type="monotone" dataKey="consumo" stroke={C.royal} fill="url(#gRoyal)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="rounded-2xl p-5 flex flex-col" style={{ backgroundColor: C.surface, border: `1px solid ${C.border}` }}>
          <h3 className="text-sm font-semibold mb-1" style={{ color: C.ink }}>Más consumidos</h3>
          <p className="text-xs mb-4" style={{ color: C.inkFaint }}>Este mes</p>
          <div className="flex flex-col gap-3">
            {TOP_CONSUMIDOS.map((p, i) => (
              <div key={p.nombre} className="flex items-center gap-3">
                <span className="text-xs font-semibold w-4" style={{ color: C.inkFaint }}>{i + 1}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium truncate" style={{ color: C.ink }}>{p.nombre}</p>
                  <div className="h-1.5 rounded-full mt-1" style={{ backgroundColor: C.surfaceAlt }}>
                    <div className="h-1.5 rounded-full" style={{ width: `${(p.cantidad / TOP_CONSUMIDOS[2].cantidad) * 100}%`, backgroundColor: C.royal }} />
                  </div>
                </div>
                <span className="text-xs font-medium shrink-0" style={{ color: C.inkSoft }}>{p.cantidad.toLocaleString()}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="rounded-2xl p-5" style={{ backgroundColor: C.surface, border: `1px solid ${C.border}` }}>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-semibold" style={{ color: C.ink }}>Productos con menor existencia</h3>
          <button className="text-xs font-medium flex items-center gap-1" style={{ color: C.royal }}>
            Ver inventario <ArrowRight size={13} />
          </button>
        </div>
        <div className="flex flex-col divide-y" style={{ borderColor: C.borderSoft }}>
          {bajosList.map((p) => {
            const estado = getEstado(p);
            return (
              <div key={p.id} className="flex items-center gap-4 py-3 first:pt-0 last:pb-0" style={{ borderColor: C.borderSoft }}>
                <StockGauge p={p} size={30} />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate" style={{ color: C.ink }}>{p.nombre}</p>
                  <p className="text-xs" style={{ color: C.inkFaint }}>{p.categoria}</p>
                </div>
                <span className="text-xs font-medium" style={{ color: C.inkSoft }}>{p.existencia} / min {p.min} {p.unidad}</span>
                <Badge estado={estado} />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------
   INVENTARIO VIEW
--------------------------------------------------------- */
function InventarioView({ filtered, query, setQuery, catFilter, setCatFilter, categorias }) {
  return (
    <div className="flex flex-col gap-5 max-w-7xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold" style={{ fontFamily: "Fraunces, serif", color: C.ink }}>Inventario</h1>
          <p className="text-sm mt-1" style={{ color: C.inkSoft }}>{filtered.length} productos registrados</p>
        </div>
        <button className="flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium text-white w-fit" style={{ backgroundColor: C.royal }}>
          <Plus size={15} /> Agregar producto
        </button>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex items-center gap-2 rounded-lg px-3 py-2.5 flex-1" style={{ backgroundColor: C.surface, border: `1px solid ${C.border}` }}>
          <Search size={15} color={C.inkFaint} />
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Buscar producto..." className="bg-transparent outline-none text-sm w-full" style={{ color: C.ink }} />
        </div>
        <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0">
          {categorias.map((c) => (
            <button
              key={c}
              onClick={() => setCatFilter(c)}
              className="px-3.5 py-2 rounded-lg text-xs font-medium whitespace-nowrap transition-colors"
              style={{
                backgroundColor: catFilter === c ? C.royal : C.surface,
                color: catFilter === c ? "#fff" : C.inkSoft,
                border: `1px solid ${catFilter === c ? C.royal : C.border}`,
              }}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="hidden md:block rounded-2xl overflow-hidden" style={{ backgroundColor: C.surface, border: `1px solid ${C.border}` }}>
        <table className="w-full text-sm">
          <thead>
            <tr style={{ backgroundColor: C.surfaceAlt }}>
              {["Producto", "Categoría", "Unidad", "Existencia", "Estado", ""].map((h) => (
                <th key={h} className="text-left font-medium px-5 py-3" style={{ color: C.inkSoft, fontSize: "12px" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((p) => {
              const estado = getEstado(p);
              return (
                <tr key={p.id} className="border-t" style={{ borderColor: C.borderSoft }}>
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-3">
                      <StockGauge p={p} size={28} />
                      <span className="font-medium" style={{ color: C.ink }}>{p.nombre}</span>
                    </div>
                  </td>
                  <td className="px-5 py-3.5" style={{ color: C.inkSoft }}>{p.categoria}</td>
                  <td className="px-5 py-3.5" style={{ color: C.inkSoft }}>{p.unidad}</td>
                  <td className="px-5 py-3.5 font-medium" style={{ color: C.ink }}>
                    {p.existencia.toLocaleString()} <span style={{ color: C.inkFaint, fontWeight: 400 }}>/ min {p.min}</span>
                  </td>
                  <td className="px-5 py-3.5"><Badge estado={estado} /></td>
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-1 justify-end">
                      <button className="p-1.5 rounded-md hover:opacity-70" style={{ color: C.inkFaint }}><History size={15} /></button>
                      <button className="p-1.5 rounded-md hover:opacity-70" style={{ color: C.inkFaint }}><Edit3 size={15} /></button>
                      <button className="p-1.5 rounded-md hover:opacity-70" style={{ color: C.red }}><Trash2 size={15} /></button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="md:hidden flex flex-col gap-3">
        {filtered.map((p) => {
          const estado = getEstado(p);
          return (
            <div key={p.id} className="rounded-xl p-4 flex items-center gap-3" style={{ backgroundColor: C.surface, border: `1px solid ${C.border}` }}>
              <StockGauge p={p} size={32} />
              <div className="flex-1 min-w-0">
                <p className="font-medium text-sm truncate" style={{ color: C.ink }}>{p.nombre}</p>
                <p className="text-xs mt-0.5" style={{ color: C.inkFaint }}>{p.categoria} · {p.existencia.toLocaleString()} {p.unidad}</p>
              </div>
              <Badge estado={estado} />
            </div>
          );
        })}
      </div>
    </div>
  );
}

function ComingSoon({ id }) {
  const item = NAV.find((n) => n.id === id);
  const Icon = item?.icon || Package;
  return (
    <div className="flex flex-col items-center justify-center text-center py-24 gap-3">
      <div className="rounded-2xl p-4" style={{ backgroundColor: C.surfaceAlt }}>
        <Icon size={26} color={C.royal} />
      </div>
      <h2 className="text-lg font-semibold" style={{ color: C.ink, fontFamily: "Fraunces, serif" }}>{item?.label}</h2>
      <p className="text-sm max-w-xs" style={{ color: C.inkSoft }}>Este módulo se construye en la siguiente fase del proyecto.</p>
    </div>
  );
}
