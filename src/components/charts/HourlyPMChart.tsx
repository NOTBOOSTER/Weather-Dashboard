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
import { sliceHourlyNullable } from "@/utils/weatherHelpers";

import type {
  ValueType,
  NameType,
} from "recharts/types/component/DefaultTooltipContent";

interface HourlyPMChartProps {
  times: string[];
  pm10: (number | null)[];
  pm25: (number | null)[];
  date: string;
}

const HourlyPMChart = ({ times, pm10, pm25, date }: HourlyPMChartProps) => {
  const slicedPm10 = sliceHourlyNullable(times, pm10, date);
  const slicedPm25 = sliceHourlyNullable(times, pm25, date);

  const chartData = slicedPm10.map((entry, i) => ({
    hour: entry.hour,
    pm10: entry.value,
    pm25: slicedPm25[i]?.value ?? null,
  }));

  return (
    <ChartCard title="Particulate Matter" unitLabel="μg/m³">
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
            formatter={(
              value: ValueType | undefined,
              name: NameType | undefined
            ) => [
              value != null ? `${Number(value).toFixed(1)} μg/m³` : "—",
              name === "pm10" ? "PM10" : "PM2.5",
            ]}
          />
          <Legend
            verticalAlign="top"
            formatter={(value: string) => (
              <span className="font-mono text-[10px] text-muted">
                {value === "pm10" ? "PM10" : "PM2.5"}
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

export default HourlyPMChart;
