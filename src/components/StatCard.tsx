import { LucideIcon } from "lucide-react";

type Trend = { value: string; positive: boolean };

export default function StatCard({
  label,
  value,
  icon: Icon,
  trend,
  accent = "gold",
}: {
  label: string;
  value: string;
  icon: LucideIcon;
  trend?: Trend;
  accent?: "gold" | "teal" | "rust";
}) {
  const accentMap = {
    gold: "text-gold bg-gold/10 border-gold/25",
    teal: "text-teal bg-teal/10 border-teal/25",
    rust: "text-rust bg-rust/10 border-rust/25",
  };

  return (
    <div className="relative bg-surface border border-line rounded-lg p-5 overflow-hidden">
      <div className="absolute left-0 top-0 bottom-0 w-[3px]" style={{ background: "var(--line)" }} />
      <div className="flex items-start justify-between">
        <div>
          <p className="text-[12px] uppercase tracking-wide text-muted-2 mb-2">{label}</p>
          <p className="font-serif text-[28px] text-foreground leading-none">{value}</p>
        </div>
        <div className={`p-2 rounded-md border ${accentMap[accent]}`}>
          <Icon size={18} strokeWidth={1.8} />
        </div>
      </div>
      {trend && (
        <p className={`text-[12px] mt-3 ${trend.positive ? "text-teal" : "text-rust"}`}>
          {trend.positive ? "▲" : "▼"} {trend.value}
        </p>
      )}
    </div>
  );
}
