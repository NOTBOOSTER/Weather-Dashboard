import { MAX_HISTORICAL_DAYS } from '@/constants/api'
import { hourLabel } from './formatters'
import dayjs from 'dayjs'

export function getAqiInfo(aqi: number): { label: string; color: string; bg: string } {
  if (aqi <= 20) return { label: 'Good', color: 'text-emerald-400', bg: 'bg-emerald-400/20' }
  if (aqi <= 40) return { label: 'Fair', color: 'text-lime-400', bg: 'bg-lime-400/20' }
  if (aqi <= 60) return { label: 'Moderate', color: 'text-yellow-400', bg: 'bg-yellow-400/20' }
  if (aqi <= 80) return { label: 'Poor', color: 'text-orange-400', bg: 'bg-orange-400/20' }
  if (aqi <= 100) return { label: 'Very Poor', color: 'text-red-400', bg: 'bg-red-400/20' }
  return { label: 'Extremely Por', color: 'text-rose-400', bg: 'bg-rose-400/20' }
}

export function sliceHourlyForDate(
  times: string[],
  values: number[],
  date: string
): { hour: string; value: number }[] {
  const result: { hour: string; value: number }[] = []
  for (let i = 0; i < times.length; i++) {
    if (times[i].startsWith(date)) {
      result.push({ hour: hourLabel(times[i]), value: values[i] })
    }
  }
  return result
}

export function sliceHourlyNullable(
  times: string[],
  values: (number | null)[],
  date: string
): { hour: string; value: number | null }[] {
  const result: { hour: string; value: number | null }[] = []
  for (let i = 0; i < times.length; i++) {
    if (times[i].startsWith(date)) {
      result.push({ hour: hourLabel(times[i]), value: values[i] })
    }
  }
  return result
}

export function isDateRangeValid(startDate: string, endDate: string): boolean {
  const start = dayjs(startDate)
  const end = dayjs(endDate)
  if (end.isBefore(start)) return false
  const diffDays = end.diff(start, 'day')
  return diffDays <= MAX_HISTORICAL_DAYS
}
