import HourlyTempChart from "@/components/charts/HourlyTempChart";
import HourlyHumidityChart from "@/components/charts/HourlyHumidityChart";
import HourlyPrecipChart from "@/components/charts/HourlyPrecipChart";
import HourlyVisibilityChart from "@/components/charts/HourlyVisibilityChart";
import HourlyWindChart from "@/components/charts/HourlyWindChart";
import HourlyPMChart from "@/components/charts/HourlyPMChart";
import type { TempUnit } from "@/types/weather";
import type { WeatherResponse } from "@/schemas/weatherSchemas";
import type { AirQualityResponse } from "@/schemas/airQualitySchemas";

interface HourlyForecastProps {
  weather: WeatherResponse;
  aq?: AirQualityResponse | null;
  dateStr: string;
  tempUnit: TempUnit;
}

const HourlyForecast = ({
  weather,
  aq,
  dateStr,
  tempUnit,
}: HourlyForecastProps) => {
  return (
    <div className="space-y-4">
      <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-widest">
        Hourly Forecast — {dateStr}
      </h2>
      <HourlyTempChart
        times={weather.hourly.time}
        temperatures={weather.hourly.temperature_2m}
        date={dateStr}
        unit={tempUnit}
      />
      <HourlyHumidityChart
        times={weather.hourly.time}
        humidity={weather.hourly.relative_humidity_2m}
        date={dateStr}
      />
      <HourlyPrecipChart
        times={weather.hourly.time}
        precipitation={weather.hourly.precipitation}
        date={dateStr}
      />
      <HourlyVisibilityChart
        times={weather.hourly.time}
        visibility={weather.hourly.visibility}
        date={dateStr}
      />
      <HourlyWindChart
        times={weather.hourly.time}
        windspeed={weather.hourly.windspeed_10m}
        date={dateStr}
      />
      {aq && (
        <HourlyPMChart
          times={aq.hourly.time}
          pm10={aq.hourly.pm10}
          pm25={aq.hourly.pm2_5}
          date={dateStr}
        />
      )}
    </div>
  );
};

export default HourlyForecast;
