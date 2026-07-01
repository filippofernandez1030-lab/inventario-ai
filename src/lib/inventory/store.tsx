"use client";

import { createContext, useContext, useMemo, useState } from "react";
import { PRODUCTS_SEED, PROVEEDORES_SEED, USUARIOS_SEED, buildSeedMovimientos } from "./data";
import type { Movimiento, Product, Proveedor, Usuario } from "./types";

interface RegistrarEntradaInput {
  productoId: number;
  cantidad: number;
  usuario: string;
  proveedor?: string;
  observaciones?: string;
}

interface RegistrarSalidaInput {
  productoId: number;
  cantidad: number;
  usuario: string;
  motivo?: string;
  observaciones?: string;
}

interface OperationResult {
  ok: boolean;
  error?: string;
}

interface InventoryContextValue {
  products: Product[];
  movimientos: Movimiento[];
  proveedores: Proveedor[];
  usuarios: Usuario[];
  registrarEntrada: (input: RegistrarEntradaInput) => OperationResult;
  registrarSalida: (input: RegistrarSalidaInput) => OperationResult;
  addProduct: (p: Omit<Product, "id">) => void;
  updateProduct: (id: number, patch: Partial<Product>) => void;
  deleteProduct: (id: number) => void;
  deleteMovimiento: (id: string) => void;
  addProveedor: (p: Omit<Proveedor, "id">) => void;
  updateProveedor: (id: number, patch: Partial<Proveedor>) => void;
}

const InventoryContext = createContext<InventoryContextValue | null>(null);

function nextId(items: Array<{ id: number }>): number {
  return items.reduce((max, item) => Math.max(max, item.id), 0) + 1;
}

function timestamp() {
  const now = new Date();
  return { fecha: now.toISOString().slice(0, 10), hora: now.toTimeString().slice(0, 5) };
}

export function InventoryProvider({ children }: { children: React.ReactNode }) {
  const [products, setProducts] = useState<Product[]>(PRODUCTS_SEED);
  const [movimientos, setMovimientos] = useState<Movimiento[]>(() => buildSeedMovimientos(PRODUCTS_SEED));
  const [proveedores, setProveedores] = useState<Proveedor[]>(PROVEEDORES_SEED);
  const [usuarios] = useState<Usuario[]>(USUARIOS_SEED);

  const value = useMemo<InventoryContextValue>(() => ({
    products,
    movimientos,
    proveedores,
    usuarios,

    registrarEntrada(input) {
      const producto = products.find((p) => p.id === input.productoId);
      if (!producto) return { ok: false, error: "Producto no encontrado" };
      if (input.cantidad <= 0) return { ok: false, error: "La cantidad debe ser mayor a cero" };

      setProducts((prev) => prev.map((p) => (
        p.id === input.productoId ? { ...p, existencia: p.existencia + input.cantidad } : p
      )));
      const { fecha, hora } = timestamp();
      const movimiento: Movimiento = {
        id: crypto.randomUUID(),
        fecha, hora,
        usuario: input.usuario,
        productoId: producto.id,
        productoNombre: producto.nombre,
        categoria: producto.categoria,
        tipo: "entrada",
        cantidad: input.cantidad,
        proveedor: input.proveedor ?? producto.proveedor,
        observaciones: input.observaciones,
      };
      setMovimientos((prev) => [movimiento, ...prev]);
      return { ok: true };
    },

    registrarSalida(input) {
      const producto = products.find((p) => p.id === input.productoId);
      if (!producto) return { ok: false, error: "Producto no encontrado" };
      if (input.cantidad <= 0) return { ok: false, error: "La cantidad debe ser mayor a cero" };
      if (input.cantidad > producto.existencia) {
        return { ok: false, error: `Solo hay ${producto.existencia} ${producto.unidad} disponibles` };
      }

      setProducts((prev) => prev.map((p) => (
        p.id === input.productoId ? { ...p, existencia: p.existencia - input.cantidad } : p
      )));
      const { fecha, hora } = timestamp();
      const movimiento: Movimiento = {
        id: crypto.randomUUID(),
        fecha, hora,
        usuario: input.usuario,
        productoId: producto.id,
        productoNombre: producto.nombre,
        categoria: producto.categoria,
        tipo: "salida",
        cantidad: input.cantidad,
        motivo: input.motivo,
        observaciones: input.observaciones,
      };
      setMovimientos((prev) => [movimiento, ...prev]);
      return { ok: true };
    },

    addProduct(p) {
      setProducts((prev) => [...prev, { ...p, id: nextId(prev) }]);
    },

    updateProduct(id, patch) {
      setProducts((prev) => prev.map((p) => (p.id === id ? { ...p, ...patch } : p)));
    },

    deleteProduct(id) {
      setProducts((prev) => prev.filter((p) => p.id !== id));
    },

    deleteMovimiento(id) {
      setMovimientos((prev) => prev.filter((m) => m.id !== id));
    },

    addProveedor(p) {
      setProveedores((prev) => [...prev, { ...p, id: nextId(prev) }]);
    },

    updateProveedor(id, patch) {
      setProveedores((prev) => prev.map((p) => (p.id === id ? { ...p, ...patch } : p)));
    },
  }), [products, movimientos, proveedores, usuarios]);

  return <InventoryContext.Provider value={value}>{children}</InventoryContext.Provider>;
}

export function useInventory(): InventoryContextValue {
  const ctx = useContext(InventoryContext);
  if (!ctx) throw new Error("useInventory must be used within InventoryProvider");
  return ctx;
}
