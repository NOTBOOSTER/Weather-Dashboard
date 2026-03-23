export interface Coordinates {
  lat: number
  lon: number
}

export interface FetchState<T> {
  loading: boolean
  data: T | null
  error: string | null
}

export type TempUnit = 'celsius' | 'fahrenheit'

export interface DateRange {
  startDate: string
  endDate: string
}
