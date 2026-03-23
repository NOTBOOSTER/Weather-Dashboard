import {
  Thermometer,
  Droplets,
  Wind,
  Sun,
  Sunrise,
  Sunset,
  CloudRain,
  Navigation,
} from "lucide-react";
import StatCard from "@/components/ui/StatCard";
import AirQualityGrid from "@/components/ui/AirQualityGrid";
import {
  formatToIST,
  celsiusToFahrenheit,
  formatDate,
} from "@/utils/formatters";
import type { TempUnit } from "@/types/weather";
import type { WeatherResponse } from "@/schemas/weatherSchemas";
import type { AirQualityResponse } from "@/schemas/airQualitySchemas";

interface CurrentConditionsProps {
  weather: WeatherResponse;
  aq: AirQualityResponse | null;
  isToday: boolean;
  tempUnit: TempUnit;
  setTempUnit: (unit: TempUnit) => void;
}

function getCurrentHourIndex(times: string[]): number {
  const now = new Date();
  const currentHour = now.getHours();
  const todayDate = formatDate(now);
  let bestIndex = 0;
  for (let i = 0; i < times.length; i++) {
    if (times[i].startsWith(todayDate)) {
      const timeHour = parseInt(times[i].substring(11, 13), 10);
      if (timeHour <= currentHour) bestIndex = i;
    }
  }
  return bestIndex;
}

const CurrentConditions = ({
  weather,
  aq,
  isToday,
  tempUnit,
  setTempUnit,
}: CurrentConditionsProps) => {
  const currentHourIndex = aq ? getCurrentHourIndex(aq.hourly.time) : 0;

  const dailyTemp = weather?.daily.temperature_2m_max[0];
  const dailyTempMin = weather?.daily.temperature_2m_min[0];

  let currentTemp: number | null = null;
  let currentTempLabel = "Current Temp";

  if (isToday && weather?.current_weather?.temperature !== undefined) {
    currentTemp = weather.current_weather.temperature;
    currentTempLabel = "Current Temp";
  } else if (weather?.hourly) {
    const noonIdx = weather.hourly.time.findIndex((t: string) =>
      t.includes("T12:00")
    );
    if (noonIdx !== -1) {
      currentTemp = weather.hourly.temperature_2m[noonIdx];
      currentTempLabel = "Temp at Noon";
    }
  }

  const displayTemp = (val: number | null) => {
    if (val === null) return null;
    return tempUnit === "fahrenheit"
      ? celsiusToFahrenheit(val)
      : Math.round(val * 10) / 10;
  };

  const tempUnitLabel = tempUnit === "fahrenheit" ? "°F" : "°C";
  const hourlyHumidity =
    weather?.hourly.relative_humidity_2m[currentHourIndex] ?? null;

  return (
    <>
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-widest">
          Conditions
        </h2>
        <div className="flex items-center gap-1 bg-bg-elevated rounded-lg p-1">
          <button
            onClick={() => setTempUnit("celsius")}
            className={`px-3 py-1 text-sm rounded-md transition-colors font-medium ${
              tempUnit === "celsius"
                ? "bg-cyan-500 text-black"
                : "text-gray-400 hover:text-white"
            }`}
          >
            °C
          </button>
          <button
            onClick={() => setTempUnit("fahrenheit")}
            className={`px-3 py-1 text-sm rounded-md transition-colors font-medium ${
              tempUnit === "fahrenheit"
                ? "bg-cyan-500 text-black"
                : "text-gray-400 hover:text-white"
            }`}
          >
            °F
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <StatCard
          label={currentTempLabel}
          value={displayTemp(currentTemp)}
          unit={tempUnitLabel}
          icon={Thermometer}
          highlight
          size="hero"
        />
        <StatCard
          label="Max Temp"
          value={displayTemp(dailyTemp ?? null)}
          unit={tempUnitLabel}
          icon={Thermometer}
        />
        <StatCard
          label="Min Temp"
          value={displayTemp(dailyTempMin ?? null)}
          unit={tempUnitLabel}
          icon={Thermometer}
        />
        <StatCard
          label="Humidity"
          value={hourlyHumidity !== null ? Math.round(hourlyHumidity) : null}
          unit="%"
          icon={Droplets}
        />
        <StatCard
          label="UV Index"
          value={weather.daily.uv_index_max[0] ?? null}
          icon={Sun}
        />
        <StatCard
          label="Sunrise"
          value={
            weather.daily.sunrise[0]
              ? formatToIST(weather.daily.sunrise[0])
              : "—"
          }
          icon={Sunrise}
        />
        <StatCard
          label="Sunset"
          value={
            weather.daily.sunset[0] ? formatToIST(weather.daily.sunset[0]) : "—"
          }
          icon={Sunset}
        />
        <StatCard
          label="Precipitation"
          value={
            weather.daily.precipitation_sum[0] !== null &&
            weather.daily.precipitation_sum[0] !== undefined
              ? weather.daily.precipitation_sum[0].toFixed(1)
              : null
          }
          unit="mm"
          icon={CloudRain}
          className="col-span-2"
        />
        <StatCard
          label="Max Wind"
          value={weather.daily.windspeed_10m_max[0] ?? null}
          unit="km/h"
          icon={Wind}
          className="col-span-2"
        />
        <StatCard
          label="Precip Probability"
          value={weather.daily.precipitation_probability_max[0] ?? null}
          unit="%"
          icon={Navigation}
          className="col-span-2"
        />
      </div>

      {aq && (
        <div>
          <h2 className="font-sans text-[10px] uppercase tracking-[0.2em] text-muted mb-4">
            Air Quality
          </h2>
          <AirQualityGrid
            hourlyData={aq.hourly}
            currentHourIndex={currentHourIndex}
          />
        </div>
      )}
    </>
  );
};

export default CurrentConditions;
