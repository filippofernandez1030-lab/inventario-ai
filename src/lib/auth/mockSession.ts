"use client";

import { createContext, useContext } from "react";
import type { Rol } from "@/lib/inventory/types";

export interface CurrentUser {
  nombre: string;
  rol: Rol;
}

export interface SessionContextValue {
  user: CurrentUser;
  setRol: (rol: Rol) => void;
}

export const SessionContext = createContext<SessionContextValue | null>(null);

export function useCurrentUser(): SessionContextValue {
  const ctx = useContext(SessionContext);
  if (!ctx) throw new Error("useCurrentUser must be used within SessionProvider");
  return ctx;
}

export function isAdmin(rol: Rol): boolean {
  return rol === "administrador";
}
