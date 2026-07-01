import { TrendingDown, TrendingUp, type LucideIcon } from "lucide-react";
import { colors } from "@/lib/theme";

interface StatCardProps {
  label: string;
  value: string | number;
  sub?: string;
  trend?: string;
  trendUp?: boolean;
  icon: LucideIcon;
  accent?: string;
}

export function StatCard({ label, value, sub, trend, trendUp, icon: Icon, accent }: StatCardProps) {
  return (
    <div
      className="rounded-2xl p-5 flex flex-col gap-3"
      style={{ backgroundColor: colors.surface, border: `1px solid ${colors.border}` }}
    >
      <div className="flex items-start justify-between">
        <span
          className="text-xs font-medium uppercase tracking-wide"
          style={{ color: colors.inkSoft, letterSpacing: "0.06em" }}
        >
          {label}
        </span>
        <div className="rounded-lg p-2" style={{ backgroundColor: accent ? `${accent}1A` : colors.surfaceAlt }}>
          <Icon size={16} style={{ color: accent || colors.primary }} />
        </div>
      </div>
      <div className="flex items-end justify-between">
        <span className="text-2xl font-semibold" style={{ color: colors.ink, fontFamily: "var(--font-fraunces), serif" }}>
          {value}
        </span>
        {trend && (
          <span className="flex items-center gap-1 text-xs font-medium mb-1" style={{ color: trendUp ? colors.green : colors.red }}>
            {trendUp ? <TrendingUp size={13} /> : <TrendingDown size={13} />}
            {trend}
          </span>
        )}
      </div>
      {sub && <span className="text-xs" style={{ color: colors.inkFaint }}>{sub}</span>}
    </div>
  );
}
