"use client";

import Link from "next/link";
import { Bell, Menu, Plus, Search } from "lucide-react";
import { colors } from "@/lib/theme";
import { useInventory } from "@/lib/inventory/store";
import { getEstado } from "@/lib/inventory/helpers";

export function Header({ onMenuClick }: { onMenuClick: () => void }) {
  const { products } = useInventory();
  const alertCount = products.filter((p) => getEstado(p) !== "stock").length;

  return (
    <header
      className="h-16 shrink-0 flex items-center justify-between gap-4 px-4 lg:px-8"
      style={{ backgroundColor: colors.surface, borderBottom: `1px solid ${colors.border}` }}
    >
      <div className="flex items-center gap-3 flex-1 min-w-0">
        <button className="lg:hidden" onClick={onMenuClick} aria-label="Abrir menú">
          <Menu size={20} color={colors.ink} />
        </button>
        <div className="hidden sm:flex items-center gap-2 rounded-lg px-3 py-2 w-full max-w-xs" style={{ backgroundColor: colors.surfaceAlt }}>
          <Search size={15} color={colors.inkFaint} />
          <input placeholder="Buscar producto, proveedor..." className="bg-transparent outline-none text-sm w-full" style={{ color: colors.ink }} />
        </div>
      </div>
      <div className="flex items-center gap-3 shrink-0">
        <button className="relative rounded-lg p-2" style={{ backgroundColor: colors.surfaceAlt }} aria-label="Alertas">
          <Bell size={16} color={colors.ink} />
          {alertCount > 0 && (
            <span
              className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full"
              style={{ backgroundColor: colors.red, border: `2px solid ${colors.surface}` }}
            />
          )}
        </button>
        <Link
          href="/entradas"
          className="hidden sm:flex items-center gap-2 rounded-lg pl-3 pr-4 py-2 text-sm font-medium text-white"
          style={{ backgroundColor: colors.primary }}
        >
          <Plus size={15} /> Nuevo movimiento
        </Link>
      </div>
    </header>
  );
}
