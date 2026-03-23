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

interface HistoricalSunChartProps {
  daily: ArchiveDaily;
}

function isoToMinutesSinceMidnight(isoString: string): number {
  const timePart = isoString.substring(11, 16);
  const [hours, minutes] = timePart.split(":").map(Number);
  return (hours ?? 0) * 60 + (minutes ?? 0);
}

function minutesToTimeLabel(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}

const HistoricalSunChart = ({ daily }: HistoricalSunChartProps) => {
  const showEvery = daily.time.length > 60 ? 7 : 1;

  const chartData = daily.time.map((date, i) => ({
    date,
    sunrise: isoToMinutesSinceMidnight(daily.sunrise[i] ?? ""),
    sunset: isoToMinutesSinceMidnight(daily.sunset[i] ?? ""),
  }));

  return (
    <ChartCard title="Sunrise & Sunset" unitLabel="IST">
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
            domain={[300, 1200]}
            tickFormatter={minutesToTimeLabel}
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
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            formatter={(value: any, name: any) => [
              `${minutesToTimeLabel(Number(value))} IST`,
              name === "sunrise" ? "Sunrise" : "Sunset",
            ]}
          />
          <Legend
            verticalAlign="top"
            formatter={(val: string) => (
              <span className="font-mono text-[10px] text-muted">
                {val === "sunrise" ? "Sunrise" : "Sunset"}
              </span>
            )}
          />
          <Line
            type="monotone"
            dataKey="sunrise"
            stroke="#ffffff"
            strokeWidth={1.5}
            dot={false}
            connectNulls
          />
          <Line
            type="monotone"
            dataKey="sunset"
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

export default HistoricalSunChart;
