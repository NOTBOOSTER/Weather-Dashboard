import dayjs from 'dayjs'
import utc from 'dayjs/plugin/utc'
import timezone from 'dayjs/plugin/timezone'

dayjs.extend(utc)

dayjs.extend(timezone)

export function formatToIST(isoString: string): string {
  return dayjs(isoString).tz('Asia/Kolkata').format('h:mm A')
}

export function celsiusToFahrenheit(c: number): number {
  return Math.round(((c * 9) / 5 + 32) * 10) / 10
}

export function formatDate(date: Date): string {
  return dayjs(date).format('YYYY-MM-DD')
}

export function metersToKm(meters: number): string {
  return `${(meters / 1000).toFixed(1)} km`
}

export function degreesToCompass(degrees: number): string {
  const dirs = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW']
  const index = Math.round(((degrees % 360) + 360) % 360 / 45) % 8
  return dirs[index]
}

export function hourLabel(isoString: string): string {
  return isoString.substring(11, 16)
}
