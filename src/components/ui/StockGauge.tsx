import { Flame } from "lucide-react";
import { colors } from "@/lib/theme";
import { getEstado, ESTADO_META } from "@/lib/inventory/helpers";
import type { Product } from "@/lib/inventory/types";

interface StockGaugeProps {
  product: Pick<Product, "existencia" | "min">;
  size?: number;
}

export function StockGauge({ product, size = 34 }: StockGaugeProps) {
  const estado = getEstado(product);
  const meta = ESTADO_META[estado];
  const pct = Math.max(0, Math.min(1, product.existencia / Math.max(product.min * 2, 1)));
  const r = (size - 6) / 2;
  const circ = 2 * Math.PI * r;
  const offset = circ * (1 - pct);
  return (
    <div style={{ position: "relative", width: size, height: size }}>
      <svg width={size} height={size} style={{ transform: "rotate(-90deg)" }}>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={colors.borderSoft} strokeWidth="4" />
        <circle
          cx={size / 2} cy={size / 2} r={r} fill="none" stroke={meta.color} strokeWidth="4"
          strokeDasharray={circ} strokeDashoffset={offset} strokeLinecap="round"
          style={{ transition: "stroke-dashoffset 0.6s ease" }}
        />
      </svg>
      <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <Flame size={size * 0.4} color={meta.color} strokeWidth={2} />
      </div>
    </div>
  );
}
