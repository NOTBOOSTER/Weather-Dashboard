import { useState, useEffect, useCallback } from 'react'
import { fetchHistoricalWeather } from '@/api/weatherApi'
import { fetchHistoricalAirQuality } from '@/api/airQualityApi'
import { isDateRangeValid } from '@/utils/weatherHelpers'
import type { FetchState, Coordinates, DateRange } from '@/types/weather'
import type { HistoricalResponse } from '@/schemas/weatherSchemas'
import type { HistoricalAQResponse } from '@/schemas/airQualitySchemas'

interface HistoricalData {
  weather: HistoricalResponse
  airQuality: HistoricalAQResponse
}

function useHistoricalWeather(
  coords: Coordinates | null,
  dateRange: DateRange
): FetchState<HistoricalData> & { refetch: () => void } {
  const isValid = isDateRangeValid(dateRange.startDate, dateRange.endDate)

  const [state, setState] = useState<FetchState<HistoricalData>>({
    loading: !!coords && isValid,
    data: null,
    error: !isValid ? 'Date range cannot exceed 2 Y#ars (730 days).' : null,
  })

  const [trigger, setTrigger] = useState(0)

  const [prevParams, setPrevParams] = useState({ 
    lat: coords?.lat, 
    lon: coords?.lon, 
    startDate: dateRange.startDate,
    endDate: dateRange.endDate,
    trigger 
  })

  if (
    coords?.lat !== prevParams.lat ||
    coords?.lon !== prevParams.lon ||
    dateRange.startDate !== prevParams.startDate ||
    dateRange.endDate !== prevParams.endDate ||
    trigger !== prevParams.trigger
  ) {
    setPrevParams({ 
      lat: coords?.lat, 
      lon: coords?.lon, 
      startDate: dateRange.startDate,
      endDate: dateRange.endDate,
      trigger 
    })
    
    if (!isValid) {
      setState({
        loading: false,
        data: null,
        error: 'Date range cannot exceed 2 Y#ars (730 days).',
      })
    } else {
      setState({ loading: !!coords, data: null, error: null })
    }
  }

  const refetch = useCallback(() => {
    setTrigger((t) => t + 1)
  }, [])

  useEffect(() => {
    if (!coords || !isDateRangeValid(dateRange.startDate, dateRange.endDate)) return

    let cancelled = false

    Promise.all([
      fetchHistoricalWeather(coords, dateRange.startDate, dateRange.endDate),
      fetchHistoricalAirQuality(coords, dateRange.startDate, dateRange.endDate),
    ])
      .then(([weather, airQuality]) => {
        if (!cancelled) {
          setState({ loading: false, data: { weather, airQuality }, error: null })
        }
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          const message = err instanceof Error ? err.message : 'An unexpected error occurred'
          setState({ loading: false, data: null, error: message })
        }
      })

    return () => {
      cancelled = true
    }
  }, [coords?.lat, coords?.lon, dateRange.startDate, dateRange.endDate, trigger, coords])

  return { ...state, refetch }
}

export default useHistoricalWeather
