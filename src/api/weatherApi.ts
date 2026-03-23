import axios from 'axios'
import { API_URLS, API_VARIABLES, TIMEZONE } from '@/constants/api'
import { WeatherResponseSchema, HistoricalWeatherSchema } from '@/schemas/weatherSchemas'
import type { WeatherResponse, HistoricalResponse } from '@/schemas/weatherSchemas'
import type { Coordinates } from '@/types/weather'

export async function fetchCurrentWeather(coords: Coordinates, date: string): Promise<WeatherResponse> {
  try {
    const response = await axios.get(API_URLS.FORECAST, {
      params: {
        latitude: coords.lat,
        longitude: coords.lon,
        daily: API_VARIABLES.FORECAST_DAILY.join(','),
        hourly: API_VARIABLES.FORECAST_HOURLY.join(','),
        current_weather: true,
        timezone: TIMEZONE,
        start_date: date,
        end_date: date,
      },
    })

    const parsed = WeatherResponseSchema.safeParse(response.data)
    
    if (!parsed.success) {
      throw new Error('Weather data format is invalid: ' + parsed.error.message)
    }
    return parsed.data
  } catch (err) {
    if (axios.isAxiosError(err)) {
      throw new Error(`Weather API error: ${err.message}`)
    }
    if (err instanceof Error) throw err
    throw new Error('Failed to fetch weather data')
  }
}

export async function fetchHistoricalWeather(
  coords: Coordinates,
  startDate: string,
  endDate: string
): Promise<HistoricalResponse> {
  try {
    const response = await axios.get(API_URLS.ARCHIVE, {
      params: {
        latitude: coords.lat,
        longitude: coords.lon,
        daily: API_VARIABLES.ARCHIVE_DAILY.join(','),
        timezone: TIMEZONE,
        start_date: startDate,
        end_date: endDate,
      },
    })

    const parsed = HistoricalWeatherSchema.safeParse(response.data)
    if (!parsed.success) {
      throw new Error('Historical weather data format is invalid: ' + parsed.error.message)
    }
    return parsed.data
  } catch (err) {
    if (axios.isAxiosError(err)) {
      throw new Error(`Archive API error: ${err.message}`)
    }
    if (err instanceof Error) throw err
    throw new Error('Failed to fetch historical weather data')
  }
}
