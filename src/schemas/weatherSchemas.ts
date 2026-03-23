import { z } from 'zod'

const CurrentWeatherSchema = z.object({
  temperature: z.number(),
  windspeed: z.number(),
  winddirection: z.number(),
  weathercode: z.number(),
  time: z.string(),
})

const DailySchema = z.object({
  time: z.array(z.string()),
  temperature_2m_max: z.array(z.number().nullable()),
  temperature_2m_min: z.array(z.number().nullable()),
  sunrise: z.array(z.string()),
  sunset: z.array(z.string()),
  precipitation_sum: z.array(z.number().nullable()),
  windspeed_10m_max: z.array(z.number().nullable()),
  winddirection_10m_dominant: z.array(z.number().nullable()),
  uv_index_max: z.array(z.number().nullable()),
  precipitation_probability_max: z.array(z.number().nullable()),
})

const HourlySchema = z.object({
  time: z.array(z.string()),
  temperature_2m: z.array(z.number().nullable()),
  relative_humidity_2m: z.array(z.number().nullable()),
  precipitation: z.array(z.number().nullable()),
  visibility: z.array(z.number().nullable()),
  windspeed_10m: z.array(z.number().nullable()),
})

export const WeatherResponseSchema = z.object({
  current_weather: CurrentWeatherSchema.optional(),
  daily: DailySchema,
  hourly: HourlySchema,
})

const ArchiveDailySchema = z.object({
  time: z.array(z.string()),
  temperature_2m_max: z.array(z.number().nullable()),
  temperature_2m_min: z.array(z.number().nullable()),
  temperature_2m_mean: z.array(z.number().nullable()),
  sunrise: z.array(z.string()),
  sunset: z.array(z.string()),
  precipitation_sum: z.array(z.number().nullable()),
  windspeed_10m_max: z.array(z.number().nullable()),
  winddirection_10m_dominant: z.array(z.number().nullable()),
})

export const HistoricalWeatherSchema = z.object({
  daily: ArchiveDailySchema,
})

export type WeatherResponse = z.infer<typeof WeatherResponseSchema>
export type HistoricalResponse = z.infer<typeof HistoricalWeatherSchema>
export type CurrentWeather = z.infer<typeof CurrentWeatherSchema>
export type DailyWeather = z.infer<typeof DailySchema>
export type HourlyWeather = z.infer<typeof HourlySchema>
export type ArchiveDaily = z.infer<typeof ArchiveDailySchema>

export const GeocodingResultSchema = z.object({
  id: z.number(),
  name: z.string(),
  country: z.string().optional(),
  admin1: z.string().optional(),
  latitude: z.number(),
  longitude: z.number(),
})

export const GeocodingSearchResponseSchema = z.object({
  results: z.array(GeocodingResultSchema).optional(),
})

export type GeocodingResult = z.infer<typeof GeocodingResultSchema>
export type GeocodingSearchResponse = z.infer<typeof GeocodingSearchResponseSchema>
