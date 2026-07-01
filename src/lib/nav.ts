import {
  LayoutDashboard, Package, ArrowDownCircle, ArrowUpCircle, ArrowLeftRight,
  FileBarChart, Truck, Send, Settings, Users, type LucideIcon,
} from "lucide-react";

export interface NavItem {
  href: string;
  label: string;
  icon: LucideIcon;
  badge?: string;
}

export const NAV: NavItem[] = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/inventario", label: "Inventario", icon: Package },
  { href: "/entradas", label: "Entradas", icon: ArrowDownCircle },
  { href: "/salidas", label: "Salidas", icon: ArrowUpCircle },
  { href: "/movimientos", label: "Movimientos", icon: ArrowLeftRight },
  { href: "/reportes", label: "Reportes", icon: FileBarChart },
  { href: "/proveedores", label: "Proveedores", icon: Truck },
  { href: "/telegram", label: "Telegram", icon: Send, badge: "IA" },
  { href: "/usuarios", label: "Usuarios", icon: Users },
  { href: "/config", label: "Configuración", icon: Settings },
];
