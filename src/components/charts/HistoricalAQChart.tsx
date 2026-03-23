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
import type {
  ValueType,
  NameType,
} from "recharts/types/component/DefaultTooltipContent";
import ChartCard from "./ChartCard";
import type { HistoricalAQResponse } from "@/schemas/airQualitySchemas";

interface HistoricalAQChartProps {
  aqData: HistoricalAQResponse;
}

interface DailyAQEntry {
  date: string;
  pm10: number | null;
  pm25: number | null;
}

function aggregateToDailyAverages(
  aqData: HistoricalAQResponse
): DailyAQEntry[] {
  const dailyMap: Record<string, { pm10: number[]; pm25: number[] }> = {};

  for (let i = 0; i < aqData.hourly.time.length; i++) {
    const date = aqData.hourly.time[i].substring(0, 10);
    if (!dailyMap[date]) {
      dailyMap[date] = { pm10: [], pm25: [] };
    }
    const pm10Val = aqData.hourly.pm10[i];
    const pm25Val = aqData.hourly.pm2_5[i];
    if (pm10Val !== null) dailyMap[date].pm10.push(pm10Val);
    if (pm25Val !== null) dailyMap[date].pm25.push(pm25Val);
  }

  return Object.entries(dailyMap).map(([date, vals]) => ({
    date,
    pm10:
      vals.pm10.length > 0
        ? Math.round(
            (vals.pm10.reduce((a, b) => a + b, 0) / vals.pm10.length) * 10
          ) / 10
        : null,
    pm25:
      vals.pm25.length > 0
        ? Math.round(
            (vals.pm25.reduce((a, b) => a + b, 0) / vals.pm25.length) * 10
          ) / 10
        : null,
  }));
}

const HistoricalAQChart = ({ aqData }: HistoricalAQChartProps) => {
  const chartData = aggregateToDailyAverages(aqData);
  const showEvery = chartData.length > 60 ? 7 : 1;

  return (
    <ChartCard title="Daily Avg PM" unitLabel="μg/m³">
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
              value != null ? `${value} μg/m³` : "—",
              name === "pm10" ? "PM10" : "PM2.5",
            ]}
          />
          <Legend
            verticalAlign="top"
            formatter={(val: string) => (
              <span className="font-mono text-[10px] text-muted">
                {val === "pm10" ? "PM10" : "PM2.5"}
              </span>
            )}
          />

          <Line
            type="monotone"
            dataKey="pm10"
            stroke="#ffffff"
            strokeWidth={1.5}
            dot={false}
            connectNulls
          />
          <Line
            type="monotone"
            dataKey="pm25"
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

export default HistoricalAQChart;
