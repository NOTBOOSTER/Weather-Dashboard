import HistoricalTempChart from "@/components/charts/HistoricalTempChart";
import HistoricalSunChart from "@/components/charts/HistoricalSunChart";
import HistoricalPrecipChart from "@/components/charts/HistoricalPrecipChart";
import HistoricalWindChart from "@/components/charts/HistoricalWindChart";
import HistoricalAQChart from "@/components/charts/HistoricalAQChart";
import type { HistoricalResponse } from "@/schemas/weatherSchemas";
import type { HistoricalAQResponse } from "@/schemas/airQualitySchemas";

interface HistoricalTrendsProps {
  data: {
    weather: HistoricalResponse;
    airQuality: HistoricalAQResponse;
  };
  startStr: string;
  endStr: string;
}

const HistoricalTrends = ({
  data,
  startStr,
  endStr,
}: HistoricalTrendsProps) => {
  return (
    <div className="space-y-4">
      <h2 className="font-sans text-[10px] uppercase tracking-[0.2em] text-muted mt-8 mb-4">
        Historical Trends — {startStr} to {endStr}
      </h2>
      <HistoricalTempChart daily={data.weather.daily} />
      <HistoricalSunChart daily={data.weather.daily} />
      <HistoricalPrecipChart daily={data.weather.daily} />
      <HistoricalWindChart daily={data.weather.daily} />
      <HistoricalAQChart aqData={data.airQuality} />
    </div>
  );
};

export default HistoricalTrends;
