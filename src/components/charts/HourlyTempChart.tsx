import {
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Brush,
} from "recharts";
import ChartCard from "./ChartCard";
import { sliceHourlyForDate } from "@/utils/weatherHelpers";
import { celsiusToFahrenheit } from "@/utils/formatters";
import type { TempUnit } from "@/types/weather";
import type { ValueType } from "recharts/types/component/DefaultTooltipContent";

interface HourlyTempChartProps {
  times: string[];
  temperatures: (number | null)[];
  date: string;
  unit: TempUnit;
}

const HourlyTempChart = ({
  times,
  temperatures,
  date,
  unit,
}: HourlyTempChartProps) => {
  const nonNullTemps = temperatures.map((t) => (t === null ? 0 : t));
  const sliced = sliceHourlyForDate(times, nonNullTemps, date);

  const chartData = sliced.map((entry) => ({
    hour: entry.hour,
    value:
      unit === "fahrenheit"
        ? celsiusToFahrenheit(entry.value)
        : Math.round(entry.value * 10) / 10,
  }));

  const unitLabel = unit === "fahrenheit" ? "°F" : "°C";

  return (
    <ChartCard title="Temperature" unitLabel={unitLabel}>
      <ResponsiveContainer width="100%" height={200}>
        <LineChart data={chartData}>
          <CartesianGrid
            strokeDasharray="2 6"
            stroke="#1f1f1f"
            vertical={false}
          />
          <XAxis
            dataKey="hour"
            tick={{ fill: "#8b8b8b", fontSize: 10, fontFamily: "DM Mono" }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fill: "#8b8b8b", fontSize: 10, fontFamily: "DM Mono" }}
            axisLine={false}
            tickLine={false}
            width={36}
          />
          <Tooltip
            contentStyle={{
              background: "#0f0f0f",
              border: "1px solid #1f1f1f",
              borderRadius: "12px",
              fontFamily: "DM Mono",
              fontSize: 12,
              color: "#fff",
            }}
            cursor={{ stroke: "#2a2a2a", strokeWidth: 1 }}
            formatter={(value: ValueType | undefined) => [
              `${value}${unitLabel}`,
              "Temperature",
            ]}
          />
          <Line
            type="monotone"
            dataKey="value"
            stroke="#ffffff"
            strokeWidth={1.5}
            dot={false}
          />
          <Brush
            dataKey="hour"
            height={20}
            stroke="#8b8b8b"
            fill="#161616"
            tickFormatter={() => ""}
          />
        </LineChart>
      </ResponsiveContainer>
    </ChartCard>
  );
};

export default HourlyTempChart;
