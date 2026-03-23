import {
  ResponsiveContainer,
  AreaChart,
  Area,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Brush,
} from "recharts";
import ChartCard from "./ChartCard";
import { sliceHourlyForDate } from "@/utils/weatherHelpers";

import type { ValueType } from "recharts/types/component/DefaultTooltipContent";

interface HourlyHumidityChartProps {
  times: string[];
  humidity: (number | null)[];
  date: string;
}

const HourlyHumidityChart = ({
  times,
  humidity,
  date,
}: HourlyHumidityChartProps) => {
  const nonNull = humidity.map((v) => (v === null ? 0 : v));
  const chartData = sliceHourlyForDate(times, nonNull, date);

  return (
    <ChartCard title="Relative Humidity" unitLabel="%">
      <ResponsiveContainer width="100%" height={200}>
        <AreaChart data={chartData}>
          <defs>
            <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ffffff" stopOpacity={0.08} />
              <stop offset="100%" stopColor="#ffffff" stopOpacity={0} />
            </linearGradient>
          </defs>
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
              `${value}%`,
              "Humidity",
            ]}
          />
          <Area
            type="monotone"
            dataKey="value"
            stroke="#ffffff"
            strokeWidth={1.5}
            fill="url(#areaGrad)"
            dot={false}
          />
          <Brush
            dataKey="hour"
            height={20}
            stroke="#8b8b8b"
            fill="#161616"
            tickFormatter={() => ""}
          />
        </AreaChart>
      </ResponsiveContainer>
    </ChartCard>
  );
};

export default HourlyHumidityChart;
