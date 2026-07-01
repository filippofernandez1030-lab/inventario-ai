export type Estado = "stock" | "bajo" | "agotado";

export interface Product {
  id: number;
  nombre: string;
  categoria: string;
  unidad: string;
  cantidadPorFardo: number | null;
  existencia: number;
  min: number;
  proveedor: string;
  precio?: number;
  observaciones?: string;
}

export type TipoMovimiento = "entrada" | "salida";

export interface Movimiento {
  id: string;
  fecha: string;
  hora: string;
  usuario: string;
  productoId: number;
  productoNombre: string;
  categoria: string;
  tipo: TipoMovimiento;
  cantidad: number;
  motivo?: string;
  proveedor?: string;
  observaciones?: string;
}

export interface Proveedor {
  id: number;
  nombre: string;
  contacto: string;
  telegram?: string;
}

export type Rol = "administrador" | "empleado";

export interface Usuario {
  id: number;
  nombre: string;
  rol: Rol;
}

export interface MonthlyConsumo {
  mes: string;
  consumo: number;
}

export interface TopConsumido {
  nombre: string;
  cantidad: number;
}

export interface EntradaSalidaMensual {
  mes: string;
  entradas: number;
  salidas: number;
}
