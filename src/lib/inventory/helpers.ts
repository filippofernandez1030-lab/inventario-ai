import { colors } from "@/lib/theme";
import type { Estado, Product } from "./types";

export function getEstado(p: Pick<Product, "existencia" | "min">): Estado {
  if (p.existencia <= 0) return "agotado";
  if (p.existencia <= p.min) return "bajo";
  return "stock";
}

export const ESTADO_META: Record<Estado, { label: string; color: string; bg: string }> = {
  stock: { label: "En stock", color: colors.green, bg: colors.greenBg },
  bajo: { label: "Bajo", color: colors.amber, bg: colors.amberBg },
  agotado: { label: "Agotado", color: colors.red, bg: colors.redBg },
};

export function isSameDay(isoDate: string, reference: Date): boolean {
  return isoDate === reference.toISOString().slice(0, 10);
}
