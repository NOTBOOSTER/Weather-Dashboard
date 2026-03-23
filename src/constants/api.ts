export const API_URLS = {
  FORECAST: 'https://api.open-meteo.com/v1/forecast',
  ARCHIVE: 'https://archive-api.open-meteo.com/v1/archive',
  AIR_QUALITY: 'https://air-quality-api.open-meteo.com/v1/air-quality',
  NOMINATIM: 'https://nominatim.openstreetmap.org/reverse',
  GEOCODING: 'https://geocoding-api.open-meteo.com/v1/search',
} as const

export const API_VARIABLES = {
  FORECAST_DAILY: [
    'temperature_2m_max',
    'temperature_2m_min',
    'sunrise',
    'sunset',
    'precipitation_sum',
    'windspeed_10m_max',
    'winddirection_10m_dominant',
    'uv_index_max',
    'precipitation_probability_max',
  ] as const,

  FORECAST_HOURLY: [
    'temperature_2m',
    'relative_humidity_2m',
    'precipitation',
    'visibility',
    'windspeed_10m',
  ] as const,

  ARCHIVE_DAILY: [
    'temperature_2m_max',
    'temperature_2m_min',
    'temperature_2m_mean',
    'sunrise',
    'sunset',
    'precipitation_sum',
    'windspeed_10m_max',
    'winddirection_10m_dominant',
  ] as const,

  AIR_QUALITY_HOURLY: [
    'pm10',
    'pm2_5',
    'carbon_dioxide',
    'carbon_monoxide',
    'nitrogen_dioxide',
    'sulphur_dioxide',
    'european_aqi',
  ] as const,

  HISTORICAL_AQ_HOURLY: ['pm10', 'pm2_5'] as const,
} as const

export const TIMEZONE = 'Asia/Kolkata' as const

export const MAX_HISTORICAL_DAYS = 730
