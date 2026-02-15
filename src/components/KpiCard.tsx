import { TrendingUp, TrendingDown, Minus } from "lucide-react";

interface KpiCardProps {
  title: string;
  value: string;
  change: number;
  target?: string;
  delay?: number;
}

const KpiCard = ({ title, value, change, target, delay = 0 }: KpiCardProps) => {
  const isPositive = change > 0;
  const isNeutral = change === 0;

  return (
    <div
      className="glass-card rounded-lg p-5 glow-border opacity-0 animate-fade-in"
      style={{ animationDelay: `${delay}ms` }}
    >
      <p className="text-sm text-muted-foreground mb-1">{title}</p>
      <p className="text-2xl font-bold font-mono-nums tracking-tight">{value}</p>
      <div className="flex items-center justify-between mt-3">
        <span
          className={`inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full ${
            isPositive
              ? "bg-kpi-up/15 text-kpi-up"
              : isNeutral
              ? "bg-kpi-neutral/15 text-kpi-neutral"
              : "bg-kpi-down/15 text-kpi-down"
          }`}
        >
          {isPositive ? <TrendingUp className="w-3 h-3" /> : isNeutral ? <Minus className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
          {Math.abs(change)}%
        </span>
        {target && <span className="text-xs text-muted-foreground">Target: {target}</span>}
      </div>
    </div>
  );
};

export default KpiCard;
