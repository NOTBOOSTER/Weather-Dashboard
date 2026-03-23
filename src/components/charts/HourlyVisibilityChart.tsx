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

import type { ValueType } from "recharts/types/component/DefaultTooltipContent";

interface HourlyVisibilityChartProps {
  times: string[];
  visibility: (number | null)[];
  date: string;
}

const HourlyVisibilityChart = ({
  times,
  visibility,
  date,
}: HourlyVisibilityChartProps) => {
  const nonNull = visibility.map((v) => (v === null ? 0 : v));
  const sliced = sliceHourlyForDate(times, nonNull, date);
  const chartData = sliced.map((entry) => ({
    hour: entry.hour,
    value: Math.round((entry.value / 1000) * 10) / 10,
  }));

  return (
    <ChartCard title="Visibility" unitLabel="km">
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
              `${value} km`,
              "Visibility",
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

export default HourlyVisibilityChart;
