import { TrendingUp, TrendingDown, Minus } from "lucide-react";
import { cn } from "@/lib/utils";

interface StatsCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: React.ReactNode;
  trend?: { value: number; label: string };
  color?: "violet" | "gold" | "green" | "blue";
}

const colorMap = {
  violet: "from-violet-600/20 to-violet-900/20 border-violet-700/30",
  gold: "from-amber-600/20 to-amber-900/20 border-amber-700/30",
  green: "from-emerald-600/20 to-emerald-900/20 border-emerald-700/30",
  blue: "from-blue-600/20 to-blue-900/20 border-blue-700/30",
};

const iconColorMap = {
  violet: "text-violet-400 bg-violet-900/40",
  gold: "text-amber-400 bg-amber-900/40",
  green: "text-emerald-400 bg-emerald-900/40",
  blue: "text-blue-400 bg-blue-900/40",
};

export default function StatsCard({
  title,
  value,
  subtitle,
  icon,
  trend,
  color = "violet",
}: StatsCardProps) {
  return (
    <div
      className={cn(
        "rounded-2xl p-5 border bg-gradient-to-br transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl",
        colorMap[color]
      )}
    >
      <div className="flex items-start justify-between mb-3">
        <div className={cn("p-2.5 rounded-xl", iconColorMap[color])}>
          {icon}
        </div>
        {trend && (
          <div
            className={cn(
              "flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full",
              trend.value > 0
                ? "text-emerald-400 bg-emerald-900/30"
                : trend.value < 0
                ? "text-red-400 bg-red-900/30"
                : "text-gray-400 bg-gray-900/30"
            )}
          >
            {trend.value > 0 ? (
              <TrendingUp className="w-3 h-3" />
            ) : trend.value < 0 ? (
              <TrendingDown className="w-3 h-3" />
            ) : (
              <Minus className="w-3 h-3" />
            )}
            {Math.abs(trend.value)}%
          </div>
        )}
      </div>
      <p className="text-2xl font-bold text-white mb-0.5">{value}</p>
      <p className="text-xs font-medium text-purple-300 uppercase tracking-wider">{title}</p>
      {subtitle && <p className="text-xs text-purple-400 mt-1">{subtitle}</p>}
    </div>
  );
}
