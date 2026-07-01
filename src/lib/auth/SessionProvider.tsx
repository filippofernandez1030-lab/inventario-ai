"use client";

import { useMemo, useState } from "react";
import type { Rol } from "@/lib/inventory/types";
import { SessionContext, type CurrentUser } from "./mockSession";

const NOMBRES: Record<Rol, string> = {
  administrador: "María Reyes",
  empleado: "Carlos Peña",
};

export function SessionProvider({ children }: { children: React.ReactNode }) {
  const [rol, setRol] = useState<Rol>("administrador");

  const value = useMemo(() => {
    const user: CurrentUser = { nombre: NOMBRES[rol], rol };
    return { user, setRol };
  }, [rol]);

  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>;
}
