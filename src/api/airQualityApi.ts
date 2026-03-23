import axios from 'axios'
import { API_URLS, API_VARIABLES, TIMEZONE } from '@/constants/api'
import { AirQualityResponseSchema, HistoricalAQResponseSchema } from '@/schemas/airQualitySchemas'
import type { AirQualityResponse, HistoricalAQResponse } from '@/schemas/airQualitySchemas'
import type { Coordinates } from '@/types/weather'

export async function fetchAirQuality(coords: Coordinates, date: string): Promise<AirQualityResponse> {
  try {
    const response = await axios.get(API_URLS.AIR_QUALITY, {
      params: {
        latitude: coords.lat,
        longitude: coords.lon,
        hourly: API_VARIABLES.AIR_QUALITY_HOURLY.join(','),
        timezone: TIMEZONE,
        start_date: date,
        end_date: date,
      },
    })

    const parsed = AirQualityResponseSchema.safeParse(response.data)
    // console.log("aqi:", parsed)
    if (!parsed.success) {
      throw new Error('Air quality data format is invalid: ' + parsed.error.message)
    }
    return parsed.data
  } catch (err) {
    if (axios.isAxiosError(err)) {
      throw new Error(`Air quality API error: ${err.message}`)
    }
    if (err instanceof Error) throw err
    throw new Error('Failed to fetch air quality data')
  }
}

export async function fetchHistoricalAirQuality(
  coords: Coordinates,
  startDate: string,
  endDate: string
): Promise<HistoricalAQResponse> {
  try {
    const response = await axios.get(API_URLS.AIR_QUALITY, {
      params: {
        latitude: coords.lat,
        longitude: coords.lon,
        hourly: API_VARIABLES.HISTORICAL_AQ_HOURLY.join(','),
        timezone: TIMEZONE,
        start_date: startDate,
        end_date: endDate,
      },
    })

    const parsed = HistoricalAQResponseSchema.safeParse(response.data)
    if (!parsed.success) {
      throw new Error('Historical AQI data format is invalid: ' + parsed.error.message)
    }
    return parsed.data
  } catch (err) {
    if (axios.isAxiosError(err)) {
      throw new Error(`Historical air quality API error: ${err.message}`)
    }
    if (err instanceof Error) throw err
    throw new Error('Failed to fetch historical air quality data')
  }
}
