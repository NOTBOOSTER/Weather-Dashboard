import { useState, useEffect, useCallback } from 'react'
import { fetchCurrentWeather } from '@/api/weatherApi'
import { fetchAirQuality } from '@/api/airQualityApi'
import type { FetchState, Coordinates } from '@/types/weather'
import type { WeatherResponse } from '@/schemas/weatherSchemas'
import type { AirQualityResponse } from '@/schemas/airQualitySchemas'

interface CurrentWeatherData {
  weather: WeatherResponse
  airQuality: AirQualityResponse
}

function useCurrentWeather(
  coords: Coordinates | null,
  date: string
): FetchState<CurrentWeatherData> & { refetch: () => void } {
  const [state, setState] = useState<FetchState<CurrentWeatherData>>({
    loading: !!coords,
    data: null,
    error: null,
  })

  const [trigger, setTrigger] = useState(0)
  const [prevParams, setPrevParams] = useState({ 
    lat: coords?.lat, 
    lon: coords?.lon, 
    date, 
    trigger 
  })

  if (
    coords?.lat !== prevParams.lat ||
    coords?.lon !== prevParams.lon ||
    date !== prevParams.date ||
    trigger !== prevParams.trigger
  ) {
    setPrevParams({ lat: coords?.lat, lon: coords?.lon, date, trigger })
    setState({ loading: !!coords, data: null, error: null })
  }

  const refetch = useCallback(() => {
    setTrigger((t) => t + 1)
  }, [])

  useEffect(() => {
    if (!coords) return

    let cancelled = false

    Promise.all([fetchCurrentWeather(coords, date), fetchAirQuality(coords, date)])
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
  }, [coords?.lat, coords?.lon, date, trigger, coords])

  return { ...state, refetch }
}

export default useCurrentWeather
