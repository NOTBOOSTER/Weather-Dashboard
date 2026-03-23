import { z } from 'zod'

const AirQualityHourlySchema = z.object({
  time: z.array(z.string()),
  pm10: z.array(z.number().nullable()),
  pm2_5: z.array(z.number().nullable()),
  carbon_monoxide: z.array(z.number().nullable()),
  carbon_dioxide: z.array(z.number().nullable()),
  nitrogen_dioxide: z.array(z.number().nullable()),
  
  sulphur_dioxide: z.array(z.number().nullable()),
  european_aqi: z.array(z.number().nullable()),
})

export const AirQualityResponseSchema = z.object({
  hourly: AirQualityHourlySchema,


})

const HistoricalAQHourlySchema = z.object({
  time: z.array(z.string()),
  pm10: z.array(z.number().nullable()),
  pm2_5: z.array(z.number().nullable()),
})

export const HistoricalAQResponseSchema = z.object({
  hourly: HistoricalAQHourlySchema,
})

export type AirQualityResponse = z.infer<typeof AirQualityResponseSchema>


export type HistoricalAQResponse = z.infer<typeof HistoricalAQResponseSchema>
export type AirQualityHourly = z.infer<typeof AirQualityHourlySchema>
