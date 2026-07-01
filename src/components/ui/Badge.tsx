import { ESTADO_META } from "@/lib/inventory/helpers";
import type { Estado } from "@/lib/inventory/types";

export function Badge({ estado }: { estado: Estado }) {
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
