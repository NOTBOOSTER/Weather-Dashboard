import { useState } from "react";
import dayjs from "dayjs";

import useGeolocation from "@/hooks/useGeolocation";
import useHistoricalWeather from "@/hooks/useHistoricalWeather";
import { useLocationState } from "@/context/LocationContext";
import LocationBar from "@/components/ui/LocationBar";
import LoadingSkeleton from "@/components/ui/LoadingSkeleton";
import ErrorState from "@/components/ui/ErrorState";
import HistoricalDateRange from "@/components/weather/HistoricalDateRange";
import HistoricalTrends from "@/components/weather/HistoricalTrends";
import { isDateRangeValid } from "@/utils/weatherHelpers";
import { formatDate } from "@/utils/formatters";

const HistoricalPage = () => {
  const [startDate, setStartDate] = useState<Date>(
    dayjs().subtract(30, "day").toDate()
  );
  const [endDate, setEndDate] = useState<Date>(new Date());
  const { customLocation } = useLocationState();

  const { coords } = useGeolocation();
  const activeCoords = customLocation ? customLocation.coords : coords;

  const startStr = formatDate(startDate);
  const endStr = formatDate(endDate);

  const rangeValid = isDateRangeValid(startStr, endStr);

  const { loading, data, error, refetch } = useHistoricalWeather(
    rangeValid ? activeCoords : null,
    { startDate: startStr, endDate: endStr }
  );

  // console.log('Data: ', data)

  const dayCount = dayjs(endDate).diff(dayjs(startDate), "day") + 1;

  return (
    <div className="px-4 md:px-8 py-6 max-w-7xl mx-auto space-y-8">
      <LocationBar>
        <span className="text-xs text-muted font-mono hidden md:inline">
          {dayCount} days selected
        </span>
      </LocationBar>

      <HistoricalDateRange
        startDate={startDate}
        setStartDate={setStartDate}
        endDate={endDate}
        setEndDate={setEndDate}
        rangeValid={rangeValid}
      />

      {loading && (
        <div className="space-y-4">
          <LoadingSkeleton count={5} className="h-80" />
        </div>
      )}

      {error && !loading && (
        <ErrorState
          message={error}
          onRetry={rangeValid ? refetch : undefined}
        />
      )}

      {data && !loading && !error && (
        <HistoricalTrends data={data} startStr={startStr} endStr={endStr} />
      )}
    </div>
  );
};

export default HistoricalPage;
