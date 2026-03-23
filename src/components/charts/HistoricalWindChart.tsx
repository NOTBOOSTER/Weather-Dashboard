import {
  ResponsiveContainer,
  ComposedChart,
  Bar,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Brush,
} from "recharts";
import ChartCard from "./ChartCard";
import { degreesToCompass } from "@/utils/formatters";
import type { ArchiveDaily } from "@/schemas/weatherSchemas";

interface HistoricalWindChartProps {
  daily: ArchiveDaily;
}

const HistoricalWindChart = ({ daily }: HistoricalWindChartProps) => {
  const showEvery = daily.time.length > 60 ? 7 : 1;

  const chartData = daily.time.map((date, i) => ({
    date,
    speed: daily.windspeed_10m_max[i] ?? 0,
    direction: daily.winddirection_10m_dominant[i] ?? null,
  }));

  return (
    <ChartCard title="Max Wind Speed" unitLabel="km/h">
      <ResponsiveContainer width="100%" height={200}>
        <ComposedChart data={chartData}>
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
            content={({ active, payload, label }) => {
              if (!active || !payload?.length) return null;
              const entry = payload[0]?.payload as {
                speed: number;
                direction: number | null;
              };
              return (
                <div
                  style={{
                    background: "#0f0f0f",
                    border: "1px solid #1f1f1f",
                    borderRadius: "12px",
                    padding: "10px",
                    color: "#fff",
                    fontSize: "12px",
                    fontFamily: "DM Mono",
                  }}
                >
                  <p style={{ color: "#9ca3af", marginBottom: "4px" }}>
                    {String(label)}
                  </p>
                  <p>
                    Wind Speed:{" "}
                    <span style={{ color: "#fff" }}>{entry.speed} km/h</span>
                  </p>
                  {entry.direction !== null && (
                    <p>Direction: {degreesToCompass(entry.direction)}</p>
                  )}
                </div>
              );
            }}
          />
          <Bar
            dataKey="speed"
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
        </ComposedChart>
      </ResponsiveContainer>
    </ChartCard>
  );
};

export default HistoricalWindChart;
