import { useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { MapPin } from "lucide-react";

import useCurrentWeather from "@/hooks/useCurrentWeather";
import { useLocationState } from "@/context/LocationContext";
import useGeolocation from "@/hooks/useGeolocation";
import LocationBar from "@/components/ui/LocationBar";
import LoadingSkeleton from "@/components/ui/LoadingSkeleton";
import ErrorState from "@/components/ui/ErrorState";
import CurrentConditions from "@/components/weather/CurrentConditions";
import HourlyForecast from "@/components/weather/HourlyForecast";
import { formatDate } from "@/utils/formatters";
import type { TempUnit } from "@/types/weather";

const CurrentWeatherPage = () => {
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [tempUnit, setTempUnit] = useState<TempUnit>("celsius");
  const { customLocation } = useLocationState();

  const { coords, loading: geoLoading } = useGeolocation();
  const activeCoords = customLocation ? customLocation.coords : coords;

  const dateStr = formatDate(selectedDate);
  const { loading, data, error, refetch } = useCurrentWeather(
    activeCoords,
    dateStr
  );

  // console.log('dtata: ', data)

  const isToday = dateStr === formatDate(new Date());

  if (geoLoading) {
    return (
      <div className="px-4 md:px-8 py-6 max-w-7xl mx-auto">
        <div className="flex items-center gap-2 text-gray-400 mb-6">
          <MapPin size={16} className="animate-pulse" />
          <span className="text-sm">Detecting YourLocation ...</span>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <LoadingSkeleton count={10} />
        </div>
      </div>
    );
  }

  return (
    <div className="px-4 md:px-8 py-6 max-w-7xl mx-auto space-y-8">
      <LocationBar>
        <DatePicker
          selected={selectedDate}
          onChange={(date: Date | null) => date && setSelectedDate(date)}
          maxDate={new Date()}
          dateFormat="dd MMM yyyy"
          placeholderText="Select date"
        />
      </LocationBar>

      {loading && (
        <div className="space-y-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <LoadingSkeleton
              count={1}
              className="col-span-2 row-span-2 h-full min-h-58"
            />
            <LoadingSkeleton count={6} />
            <LoadingSkeleton count={3} className="col-span-2" />
          </div>
          <div className="space-y-4">
            <LoadingSkeleton count={3} className="h-72" />
          </div>
        </div>
      )}

      {error && !loading && <ErrorState message={error} onRetry={refetch} />}

      {data && !loading && !error && (
        <>
          <CurrentConditions
            weather={data.weather}
            aq={data.airQuality}
            isToday={isToday}
            tempUnit={tempUnit}
            setTempUnit={setTempUnit}
          />

          <HourlyForecast
            weather={data.weather}
            aq={data.airQuality}
            dateStr={dateStr}
            tempUnit={tempUnit}
          />
        </>
      )}
    </div>
  );
};

export default CurrentWeatherPage;
