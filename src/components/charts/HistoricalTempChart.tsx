import {
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  Brush,
} from "recharts";
import ChartCard from "./ChartCard";
import type { ArchiveDaily } from "@/schemas/weatherSchemas";
import type {
  ValueType,
  NameType,
} from "recharts/types/component/DefaultTooltipContent";

interface HistoricalTempChartProps {
  daily: ArchiveDaily;
}

const HistoricalTempChart = ({ daily }: HistoricalTempChartProps) => {
  const showEvery = daily.time.length > 60 ? 7 : 1;

  const chartData = daily.time.map((date, i) => ({
    date,
    max: daily.temperature_2m_max[i],
    min: daily.temperature_2m_min[i],
    mean: daily.temperature_2m_mean[i],
  }));

  return (
    <ChartCard title="Temperature Range" unitLabel="°C">
      <ResponsiveContainer width="100%" height={200}>
        <LineChart data={chartData}>
          <CartesianGrid
            strokeDasharray="2 6"
            stroke="#1f1f1f"
            vertical={false}
          />
          <XAxis
            dataKey="date"
            tick={{ fill: "#8b8b8b", fontSize: 10, fontFamily: "DM Mono" }}
            axisLine={false}
            tickLine={false}
            interval={showEvery - 1}
            tickFormatter={(val: string) => val.substring(5)}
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
            formatter={(
              value: ValueType | undefined,
              name: NameType | undefined
            ) => [
              value != null ? `${value}°C` : "—",
              name === "max" ? "Max" : name === "min" ? "Min" : "Mean",
            ]}
          />
          <Legend
            verticalAlign="top"
            formatter={(val: string) => (
              <span className="font-mono text-[10px] text-muted">
                {val === "max" ? "Max" : val === "min" ? "Min" : "Mean"}
              </span>
            )}
          />
          <Line
            type="monotone"
            dataKey="mean"
            stroke="#ffffff"
            strokeWidth={1.5}
            dot={false}
            connectNulls
          />
          <Line
            type="monotone"
            dataKey="max"
            stroke="#8b8b8b"
            strokeWidth={1.5}
            dot={false}
            connectNulls
          />
          <Line
            type="monotone"
            dataKey="min"
            stroke="#8b8b8b"
            strokeWidth={1.5}
            dot={false}
            connectNulls
          />
          <Brush
            dataKey="date"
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

export default HistoricalTempChart;
