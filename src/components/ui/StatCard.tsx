import type { LucideIcon } from "lucide-react";
import type { TempUnit } from "@/types/weather";
import { celsiusToFahrenheit } from "@/utils/formatters";

interface StatCardProps {
  label: string;
  value: string | number | null;
  unit?: string;
  icon?: LucideIcon;
  highlight?: boolean;
  isTempValue?: boolean;
  tempUnit?: TempUnit;
  size?: "default" | "hero";
  conditionLabel?: string;
  className?: string;
}

const StatCard = ({
  label,
  value,
  unit,
  icon: Icon,
  isTempValue,
  tempUnit,
  size = "default",
  conditionLabel,
  className = "",
}: StatCardProps) => {
  let displayValue: string | number | null = value;

  if (isTempValue && tempUnit === "fahrenheit" && typeof value === "number") {
    displayValue = celsiusToFahrenheit(value);
  }

  if (size === "hero") {
    return (
      <div
        className={`bg-card border border-border rounded-2xl p-6 col-span-2 row-span-2 flex flex-col justify-between ${className}`}
      >
        <div className="font-sans text-[10px] uppercase tracking-[0.15em] text-muted">
          {label}
        </div>
        <div>
          <span className="font-display text-[96px] leading-none text-white tracking-tight">
            {displayValue !== null && displayValue !== undefined
              ? displayValue
              : "—"}
          </span>
          {unit && (
            <span className="font-mono text-2xl text-muted align-top mt-4 inline-block">
              {unit}
            </span>
          )}
          {conditionLabel && (
            <div className="font-sans text-sm text-muted font-light mt-2">
              {conditionLabel}
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div
      className={`bg-card border border-border rounded-2xl p-5 flex flex-col justify-between min-h-27.5 ${className}`}
    >
      <div className="flex items-center justify-between">
        <span className="font-sans text-[10px] uppercase tracking-[0.15em] text-muted">
          {label}
        </span>
        {Icon && <Icon className="text-muted w-4 h-4" />}
      </div>
      <div>
        <span className="font-mono text-2xl font-light text-white">
          {displayValue !== null && displayValue !== undefined
            ? displayValue
            : "—"}
        </span>
        {unit && (
          <span className="text-muted text-sm ml-1 font-mono">{unit}</span>
        )}
      </div>
    </div>
  );
};

export default StatCard;
