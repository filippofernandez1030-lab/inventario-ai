"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Coffee, X } from "lucide-react";
import { colors } from "@/lib/theme";
import { NAV } from "@/lib/nav";
import { useCurrentUser } from "@/lib/auth/mockSession";

interface SidebarProps {
  open: boolean;
  onClose: () => void;
}

function initials(name: string): string {
  return name.split(" ").map((n) => n[0]).slice(0, 2).join("").toUpperCase();
}

export function Sidebar({ open, onClose }: SidebarProps) {
  const pathname = usePathname();
  const { user } = useCurrentUser();

  return (
    <aside
      className={`fixed lg:static z-40 top-0 left-0 h-full w-64 flex flex-col transition-transform duration-200 ${
        open ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
      }`}
      style={{ backgroundColor: colors.primaryDark }}
    >
      <div className="flex items-center justify-between px-5 h-16 shrink-0">
        <div className="flex items-center gap-2.5">
          <div className="rounded-lg p-2 flex items-center justify-center" style={{ backgroundColor: colors.primary }}>
            <Coffee size={16} color="#fff" />
          </div>
          <div className="leading-tight">
            <p className="font-semibold text-white" style={{ fontFamily: "var(--font-fraunces), serif", fontSize: "15px" }}>
              Cafetería
            </p>
            <p className="text-[11px]" style={{ color: "rgba(255,255,255,0.5)" }}>Panel de Inventario</p>
          </div>
        </div>
        <button className="lg:hidden text-white/70" onClick={onClose} aria-label="Cerrar menú">
          <X size={18} />
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-2 flex flex-col gap-0.5">
        {NAV.map((item) => {
          const isActive = pathname === item.href || pathname?.startsWith(`${item.href}/`);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onClose}
              className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors"
              style={{
                backgroundColor: isActive ? "rgba(255,255,255,0.1)" : "transparent",
                color: isActive ? "#FFFFFF" : "rgba(255,255,255,0.55)",
              }}
            >
              <Icon size={17} />
              {item.label}
              {item.badge && (
                <span
                  className="ml-auto text-[10px] font-semibold px-1.5 py-0.5 rounded-full"
                  style={{ backgroundColor: colors.green, color: "#fff" }}
                >
                  {item.badge}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      <div className="p-3 mx-3 mb-4 rounded-xl" style={{ backgroundColor: "rgba(255,255,255,0.07)" }}>
        <div className="flex items-center gap-2.5">
          <div
            className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold shrink-0"
            style={{ backgroundColor: "#fff", color: colors.primaryDark }}
          >
            {initials(user.nombre)}
          </div>
          <div className="min-w-0">
            <p className="text-xs font-medium text-white truncate">{user.nombre}</p>
            <p className="text-[11px] truncate capitalize" style={{ color: "rgba(255,255,255,0.5)" }}>{user.rol}</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
