import AqiBadge from "./AqiBadge";
import type { AirQualityHourly } from "@/schemas/airQualitySchemas";

interface AirQualityGridProps {
  hourlyData: AirQualityHourly;
  currentHourIndex: number;
}

const getValue = (arr: (number | null)[], index: number): number | null => {
  return arr[index] ?? null;
};

const formatValue = (val: number | null, decimals = 1): string => {
  if (val === null) return "—";
  return val.toFixed(decimals);
};

const AirQualityGrid = ({
  hourlyData,
  currentHourIndex,
}: AirQualityGridProps) => {
  const aqi = getValue(hourlyData.european_aqi, currentHourIndex);
  const pm10 = getValue(hourlyData.pm10, currentHourIndex);
  const pm25 = getValue(hourlyData.pm2_5, currentHourIndex);
  const co = getValue(hourlyData.carbon_monoxide, currentHourIndex);
  const co2 = getValue(hourlyData.carbon_dioxide, currentHourIndex);
  const no2 = getValue(hourlyData.nitrogen_dioxide, currentHourIndex);
  const so2 = getValue(hourlyData.sulphur_dioxide, currentHourIndex);

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
      <div className="bg-card border border-border rounded-xl p-3 flex flex-col gap-1 col-span-1 items-start">
        <div className="font-sans text-[9px] uppercase tracking-widest text-muted flex justify-between w-full">
          AQI
          <span className="">{aqi !== null && <AqiBadge aqi={aqi} />}</span>
        </div>
        <div className="font-mono text-lg text-white">
          {aqi !== null ? aqi : "—"}
        </div>
      </div>

      <div className="bg-card border border-border rounded-xl p-3 flex flex-col gap-1 items-start">
        <div className="font-sans text-[9px] uppercase tracking-widest text-muted">
          PM10
        </div>
        <div>
          <span className="font-mono text-lg text-white">
            {formatValue(pm10)}
          </span>
          <span className="font-mono text-[10px] text-muted ml-1">μg/m³</span>
        </div>
      </div>

      <div className="bg-card border border-border rounded-xl p-3 flex flex-col gap-1 items-start">
        <div className="font-sans text-[9px] uppercase tracking-widest text-muted">
          PM2.5
        </div>
        <div>
          <span className="font-mono text-lg text-white">
            {formatValue(pm25)}
          </span>
          <span className="font-mono text-[10px] text-muted ml-1">μg/m³</span>
        </div>
      </div>

      <div className="bg-card border border-border rounded-xl p-3 flex flex-col gap-1 items-start">
        <div className="font-sans text-[9px] uppercase tracking-widest text-muted">
          NO₂
        </div>
        <div>
          <span className="font-mono text-lg text-white">
            {formatValue(no2)}
          </span>
          <span className="font-mono text-[10px] text-muted ml-1">μg/m³</span>
        </div>
      </div>

      <div className="bg-card border border-border rounded-xl p-3 flex flex-col gap-1 items-start">
        <div className="font-sans text-[9px] uppercase tracking-widest text-muted">
          SO₂
        </div>
        <div>
          <span className="font-mono text-lg text-white">
            {formatValue(so2)}
          </span>
          <span className="font-mono text-[10px] text-muted ml-1">μg/m³</span>
        </div>
      </div>

      <div className="bg-card border border-border rounded-xl p-3 flex flex-col gap-1 items-start">
        <div className="font-sans text-[9px] uppercase tracking-widest text-muted">
          CO
        </div>
        <div>
          <span className="font-mono text-lg text-white">
            {formatValue(co)}
          </span>
          <span className="font-mono text-[10px] text-muted ml-1">μg/m³</span>
        </div>
      </div>

      <div className="bg-card border border-border rounded-xl p-3 flex flex-col gap-1 items-start">
        <div className="font-sans text-[9px] uppercase tracking-widest text-muted">
          CO₂
        </div>
        <div>
          <span className="font-mono text-lg text-white">
            {formatValue(co2)}
          </span>
          <span className="font-mono text-[10px] text-muted ml-1">ppm</span>
        </div>
      </div>
    </div>
  );
};

export default AirQualityGrid;
