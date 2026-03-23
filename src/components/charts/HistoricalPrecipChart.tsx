import {
  ResponsiveContainer,
  BarChart,
  Bar,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Brush,
} from "recharts";
import ChartCard from "./ChartCard";
import type { ArchiveDaily } from "@/schemas/weatherSchemas";

interface HistoricalPrecipChartProps {
  daily: ArchiveDaily;
}

const HistoricalPrecipChart = ({ daily }: HistoricalPrecipChartProps) => {
  const showEvery = daily.time.length > 60 ? 7 : 1;

  const chartData = daily.time.map((date, i) => ({
    date,
    value: daily.precipitation_sum[i] ?? 0,
  }));

  return (
    <ChartCard title="Daily Precipitation" unitLabel="mm">
      <ResponsiveContainer width="100%" height={200}>
        <BarChart data={chartData}>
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
            cursor={{ fill: "#161616" }}
            itemStyle={{ color: "#fff" }}
            formatter={(value: unknown) => [`${value} mm`, "Precipitation"]}
          />

          <Bar
            dataKey="value"
            fill="#1f1f1f"
            stroke="#2a2a2a"
            strokeWidth={1}
            radius={[3, 3, 0, 0]}
          />
          <Brush
            dataKey="date"
            height={20}
            stroke="#8b8b8b"
            fill="#161616"
            tickFormatter={() => ""}
          />
        </BarChart>
      </ResponsiveContainer>
    </ChartCard>
  );
};

export default HistoricalPrecipChart;
