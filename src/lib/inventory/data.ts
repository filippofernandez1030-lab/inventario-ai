import type {
  Product, Proveedor, Usuario, MonthlyConsumo, TopConsumido, EntradaSalidaMensual, Movimiento,
} from "./types";

/* ---------------------------------------------------------
   PROVEEDORES
--------------------------------------------------------- */
export const PROVEEDORES_SEED: Proveedor[] = [
  { id: 1, nombre: "Distribuidora Central", contacto: "809-555-0101" },
  { id: 2, nombre: "Suplidora del Norte", contacto: "809-555-0102" },
  { id: 3, nombre: "Snacks Express", contacto: "809-555-0103" },
  { id: 4, nombre: "Insumos del Valle", contacto: "809-555-0104" },
  { id: 5, nombre: "Carnicería La Espiga", contacto: "809-555-0105" },
];

/* ---------------------------------------------------------
   USUARIOS
--------------------------------------------------------- */
export const USUARIOS_SEED: Usuario[] = [
  { id: 1, nombre: "María Reyes", rol: "administrador" },
  { id: 2, nombre: "Carlos Peña", rol: "empleado" },
];

/* ---------------------------------------------------------
   PRODUCTOS — inventario de cocina/eventos (datos de ejemplo)
--------------------------------------------------------- */
export const PRODUCTS_SEED: Product[] = [
  // Bebidas
  { id: 1, nombre: "Agua embotellada", categoria: "Bebidas", proveedor: "Distribuidora Central", unidad: "fardo", cantidadPorFardo: 12, existencia: 2640, min: 300, precio: 180 },
  { id: 2, nombre: "Refrescos", categoria: "Bebidas", proveedor: "Distribuidora Central", unidad: "fardo", cantidadPorFardo: 12, existencia: 420, min: 100, precio: 240 },
  { id: 3, nombre: "Jugos", categoria: "Bebidas", proveedor: "Distribuidora Central", unidad: "unidad", cantidadPorFardo: null, existencia: 1000, min: 150 },
  { id: 4, nombre: "Chocolate", categoria: "Bebidas", proveedor: "Distribuidora Central", unidad: "unidad", cantidadPorFardo: null, existencia: 0, min: 10, observaciones: "Agotado desde inicio de mes" },
  { id: 5, nombre: "Hatuey", categoria: "Bebidas", proveedor: "Distribuidora Central", unidad: "unidad", cantidadPorFardo: 20, existencia: 20, min: 24 },
  // Desechables
  { id: 6, nombre: "Bandeja grande", categoria: "Desechables", proveedor: "Suplidora del Norte", unidad: "paquete", cantidadPorFardo: 100, existencia: 627, min: 100 },
  { id: 7, nombre: "Bandeja CG box", categoria: "Desechables", proveedor: "Suplidora del Norte", unidad: "paquete", cantidadPorFardo: 50, existencia: 404, min: 80 },
  { id: 8, nombre: "Bandeja pequeña", categoria: "Desechables", proveedor: "Suplidora del Norte", unidad: "paquete", cantidadPorFardo: 125, existencia: 299, min: 100 },
  { id: 9, nombre: "Papel encerado", categoria: "Desechables", proveedor: "Suplidora del Norte", unidad: "paquete", cantidadPorFardo: 100, existencia: 700, min: 150 },
  { id: 10, nombre: "Servilletas", categoria: "Desechables", proveedor: "Suplidora del Norte", unidad: "paquete", cantidadPorFardo: 500, existencia: 500, min: 600 },
  { id: 11, nombre: "Tenedor blanco", categoria: "Desechables", proveedor: "Suplidora del Norte", unidad: "paquete", cantidadPorFardo: 25, existencia: 1000, min: 200 },
  { id: 12, nombre: "Combo cubierto", categoria: "Desechables", proveedor: "Suplidora del Norte", unidad: "paquete", cantidadPorFardo: 100, existencia: 325, min: 100 },
  { id: 13, nombre: "Cuchara blanca", categoria: "Desechables", proveedor: "Suplidora del Norte", unidad: "paquete", cantidadPorFardo: 25, existencia: 75, min: 100 },
  { id: 14, nombre: "Funda plástica blanca", categoria: "Desechables", proveedor: "Suplidora del Norte", unidad: "paquete", cantidadPorFardo: 100, existencia: 1200, min: 200 },
  { id: 15, nombre: "Funda de papel", categoria: "Desechables", proveedor: "Suplidora del Norte", unidad: "paquete", cantidadPorFardo: 100, existencia: 600, min: 150 },
  { id: 16, nombre: "Funda de mentas", categoria: "Desechables", proveedor: "Suplidora del Norte", unidad: "unidad", cantidadPorFardo: null, existencia: 0, min: 20 },
  { id: 17, nombre: "Tapas", categoria: "Desechables", proveedor: "Suplidora del Norte", unidad: "paquete", cantidadPorFardo: 100, existencia: 100, min: 50 },
  { id: 18, nombre: "Vaso papel 4oz", categoria: "Desechables", proveedor: "Suplidora del Norte", unidad: "paquete", cantidadPorFardo: 50, existencia: 1284, min: 300 },
  { id: 19, nombre: "Vaso papel 8oz", categoria: "Desechables", proveedor: "Suplidora del Norte", unidad: "paquete", cantidadPorFardo: 50, existencia: 172, min: 100 },
  { id: 20, nombre: "Vaso 7oz", categoria: "Desechables", proveedor: "Suplidora del Norte", unidad: "paquete", cantidadPorFardo: 50, existencia: 100, min: 100 },
  { id: 21, nombre: "Guantes nitrilo", categoria: "Desechables", proveedor: "Suplidora del Norte", unidad: "caja", cantidadPorFardo: 100, existencia: 200, min: 100 },
  { id: 22, nombre: "Gorros acordeón", categoria: "Desechables", proveedor: "Suplidora del Norte", unidad: "paquete", cantidadPorFardo: 100, existencia: 100, min: 50 },
  { id: 23, nombre: "Papel plástico film", categoria: "Desechables", proveedor: "Suplidora del Norte", unidad: "rollo", cantidadPorFardo: 1, existencia: 2, min: 2 },
  { id: 24, nombre: "Papel aluminio", categoria: "Desechables", proveedor: "Suplidora del Norte", unidad: "rollo", cantidadPorFardo: 1, existencia: 4, min: 3 },
  { id: 25, nombre: "Papel multiuso", categoria: "Desechables", proveedor: "Suplidora del Norte", unidad: "paquete", cantidadPorFardo: 4, existencia: 4, min: 3 },
  { id: 26, nombre: "Manitas limpias", categoria: "Desechables", proveedor: "Suplidora del Norte", unidad: "caja", cantidadPorFardo: null, existencia: 0, min: 10 },
  // Snacks
  { id: 27, nombre: "Quipe", categoria: "Snacks", proveedor: "Snacks Express", unidad: "unidad", cantidadPorFardo: null, existencia: 600, min: 100 },
  { id: 28, nombre: "Pastel en hoja", categoria: "Snacks", proveedor: "Snacks Express", unidad: "unidad", cantidadPorFardo: null, existencia: 0, min: 50 },
  { id: 29, nombre: "Empanadas", categoria: "Snacks", proveedor: "Snacks Express", unidad: "unidad", cantidadPorFardo: null, existencia: 0, min: 50 },
  { id: 30, nombre: "Mentas", categoria: "Snacks", proveedor: "Snacks Express", unidad: "unidad", cantidadPorFardo: 100, existencia: 3140, min: 500 },
  { id: 31, nombre: "Lays", categoria: "Snacks", proveedor: "Snacks Express", unidad: "unidad", cantidadPorFardo: null, existencia: 0, min: 30 },
  { id: 32, nombre: "Brownies", categoria: "Snacks", proveedor: "Snacks Express", unidad: "unidad", cantidadPorFardo: null, existencia: 0, min: 20 },
  { id: 33, nombre: "Galleta Fe", categoria: "Snacks", proveedor: "Snacks Express", unidad: "unidad", cantidadPorFardo: null, existencia: 0, min: 20 },
  { id: 34, nombre: "Palitos Oro del Rey", categoria: "Snacks", proveedor: "Snacks Express", unidad: "unidad", cantidadPorFardo: null, existencia: 0, min: 20 },
  // Insumos
  { id: 35, nombre: "Café en polvo", categoria: "Insumos", proveedor: "Insumos del Valle", unidad: "libra", cantidadPorFardo: null, existencia: 0, min: 5 },
  { id: 36, nombre: "Café en sobres", categoria: "Insumos", proveedor: "Insumos del Valle", unidad: "caja", cantidadPorFardo: 1, existencia: 12, min: 6 },
  { id: 37, nombre: "Cremora", categoria: "Insumos", proveedor: "Insumos del Valle", unidad: "unidad", cantidadPorFardo: 1, existencia: 3, min: 5 },
  { id: 38, nombre: "Aceite", categoria: "Insumos", proveedor: "Insumos del Valle", unidad: "galón", cantidadPorFardo: null, existencia: 3, min: 5 },
  { id: 39, nombre: "Sobres de catchup", categoria: "Insumos", proveedor: "Insumos del Valle", unidad: "paquete", cantidadPorFardo: 500, existencia: 1045, min: 300 },
  { id: 40, nombre: "Catchup", categoria: "Insumos", proveedor: "Insumos del Valle", unidad: "galón", cantidadPorFardo: 1, existencia: 10, min: 4 },
  { id: 41, nombre: "Mayonesa", categoria: "Insumos", proveedor: "Insumos del Valle", unidad: "galón", cantidadPorFardo: 1, existencia: 9, min: 4 },
  { id: 42, nombre: "Vinagre", categoria: "Insumos", proveedor: "Insumos del Valle", unidad: "galón", cantidadPorFardo: 1, existencia: 1, min: 2 },
  { id: 43, nombre: "Queso fundido", categoria: "Insumos", proveedor: "Insumos del Valle", unidad: "caja", cantidadPorFardo: 1, existencia: 4, min: 3 },
  { id: 44, nombre: "Mostaza", categoria: "Insumos", proveedor: "Insumos del Valle", unidad: "galón", cantidadPorFardo: 1, existencia: 1, min: 2 },
  { id: 45, nombre: "Queso mozzarella", categoria: "Insumos", proveedor: "Insumos del Valle", unidad: "libra", cantidadPorFardo: 15, existencia: 660, min: 100 },
  { id: 46, nombre: "Sal", categoria: "Insumos", proveedor: "Insumos del Valle", unidad: "libra", cantidadPorFardo: 1, existencia: 6, min: 4 },
  { id: 47, nombre: "Pimienta", categoria: "Insumos", proveedor: "Insumos del Valle", unidad: "libra", cantidadPorFardo: 1, existencia: 1, min: 2 },
  { id: 48, nombre: "Azúcar", categoria: "Insumos", proveedor: "Insumos del Valle", unidad: "libra", cantidadPorFardo: 1, existencia: 4, min: 3 },
  // Cárnicos y panes
  { id: 49, nombre: "Pan de hotdog", categoria: "Cárnicos y Panes", proveedor: "Carnicería La Espiga", unidad: "paquete", cantidadPorFardo: 8, existencia: 258, min: 60 },
  { id: 50, nombre: "Pan de hamburguesa", categoria: "Cárnicos y Panes", proveedor: "Carnicería La Espiga", unidad: "paquete", cantidadPorFardo: 8, existencia: 515, min: 100 },
  { id: 51, nombre: "Salchichas", categoria: "Cárnicos y Panes", proveedor: "Carnicería La Espiga", unidad: "paquete", cantidadPorFardo: 32, existencia: 416, min: 100 },
  { id: 52, nombre: "Carne de res", categoria: "Cárnicos y Panes", proveedor: "Carnicería La Espiga", unidad: "libra", cantidadPorFardo: 24, existencia: 580, min: 150, precio: 220 },
  { id: 53, nombre: "Papas", categoria: "Cárnicos y Panes", proveedor: "Carnicería La Espiga", unidad: "libra", cantidadPorFardo: 5, existencia: 25, min: 30 },
  { id: 54, nombre: "Tomates", categoria: "Cárnicos y Panes", proveedor: "Carnicería La Espiga", unidad: "libra", cantidadPorFardo: 6, existencia: 400, min: 100 },
];

/* ---------------------------------------------------------
   SERIES PARA GRÁFICAS (datos de ejemplo)
--------------------------------------------------------- */
export const MONTHLY: MonthlyConsumo[] = [
  { mes: "Ene", consumo: 4200 },
  { mes: "Feb", consumo: 3800 },
  { mes: "Mar", consumo: 5100 },
  { mes: "Abr", consumo: 4700 },
  { mes: "May", consumo: 6200 },
  { mes: "Jun", consumo: 5600 },
];

export const ENTRADAS_SALIDAS_MENSUAL: EntradaSalidaMensual[] = [
  { mes: "Ene", entradas: 5200, salidas: 4200 },
  { mes: "Feb", entradas: 4600, salidas: 3800 },
  { mes: "Mar", entradas: 6000, salidas: 5100 },
  { mes: "Abr", entradas: 5300, salidas: 4700 },
  { mes: "May", entradas: 7100, salidas: 6200 },
  { mes: "Jun", entradas: 6400, salidas: 5600 },
];

export const TOP_CONSUMIDOS: TopConsumido[] = [
  { nombre: "Vaso papel 4oz", cantidad: 1284 },
  { nombre: "Mentas", cantidad: 3140 },
  { nombre: "Funda plástica blanca", cantidad: 1200 },
  { nombre: "Agua embotellada", cantidad: 2640 },
];

/* ---------------------------------------------------------
   HISTORIAL DE MOVIMIENTOS — semilla relativa a la fecha actual,
   para que "hoy" siempre tenga entradas/salidas de ejemplo.
--------------------------------------------------------- */
function isoDate(d: Date): string {
  return d.toISOString().slice(0, 10);
}

export function buildSeedMovimientos(products: Product[]): Movimiento[] {
  const byNombre = (nombre: string) => products.find((p) => p.nombre === nombre)!;
  const today = new Date();
  const yesterday = new Date(today);
  yesterday.setDate(today.getDate() - 1);
  const twoDaysAgo = new Date(today);
  twoDaysAgo.setDate(today.getDate() - 2);

  const entries: Array<{ producto: Product; tipo: "entrada" | "salida"; cantidad: number; fecha: Date; hora: string; usuario: string; motivo?: string; proveedor?: string }> = [
    { producto: byNombre("Agua embotellada"), tipo: "entrada", cantidad: 10, fecha: today, hora: "08:15", usuario: "María Reyes", proveedor: "Distribuidora Central" },
    { producto: byNombre("Vaso papel 4oz"), tipo: "salida", cantidad: 3, fecha: today, hora: "09:40", usuario: "Carlos Peña", motivo: "Consumo del día" },
    { producto: byNombre("Servilletas"), tipo: "salida", cantidad: 2, fecha: today, hora: "11:05", usuario: "Carlos Peña", motivo: "Consumo del día" },
    { producto: byNombre("Carne de res"), tipo: "entrada", cantidad: 50, fecha: yesterday, hora: "07:30", usuario: "María Reyes", proveedor: "Carnicería La Espiga" },
    { producto: byNombre("Mentas"), tipo: "salida", cantidad: 40, fecha: yesterday, hora: "16:20", usuario: "Carlos Peña", motivo: "Consumo del día" },
    { producto: byNombre("Pan de hamburguesa"), tipo: "entrada", cantidad: 20, fecha: twoDaysAgo, hora: "08:00", usuario: "María Reyes", proveedor: "Carnicería La Espiga" },
  ];

  return entries.map((e, i) => ({
    id: `seed-${i}`,
    fecha: isoDate(e.fecha),
    hora: e.hora,
    usuario: e.usuario,
    productoId: e.producto.id,
    productoNombre: e.producto.nombre,
    categoria: e.producto.categoria,
    tipo: e.tipo,
    cantidad: e.cantidad,
    motivo: e.motivo,
    proveedor: e.proveedor,
  }));
}
