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
import { sliceHourlyForDate } from "@/utils/weatherHelpers";

import type { ValueType } from "recharts/types/component/DefaultTooltipContent";

interface HourlyPrecipChartProps {
  times: string[];
  precipitation: (number | null)[];
  date: string;
}

const HourlyPrecipChart = ({
  times,
  precipitation,
  date,
}: HourlyPrecipChartProps) => {
  const nonNull = precipitation.map((v) => (v === null ? 0 : v));
  const chartData = sliceHourlyForDate(times, nonNull, date);

  return (
    <ChartCard title="Precipitation" unitLabel="mm">
      <ResponsiveContainer width="100%" height={200}>
        <BarChart data={chartData}>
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
            itemStyle={{ color: "#fff" }}
            cursor={{ fill: "#161616" }}
            formatter={(value: ValueType | undefined) => [
              `${value} mm`,
              "Precipitation",
            ]}
          />
          <Bar
            dataKey="value"
            fill="#1f1f1f"
            stroke="#2a2a2a"
            strokeWidth={1}
            radius={[3, 3, 0, 0]}
          />
          <Brush
            dataKey="hour"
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

export default HourlyPrecipChart;
