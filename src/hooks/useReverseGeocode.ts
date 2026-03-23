import { useState, useEffect } from 'react'
import axios from 'axios'
import { API_URLS } from '@/constants/api'
import type { Coordinates } from '@/types/weather'

interface NominatimResponse {
  address?: {
    city?: string
    town?: string
    village?: string
    county?: string
    state?: string
  }
}

function useReverseGeocode(coords: Coordinates | null): { cityName: string } {
  const [cityName, setCityName] = useState('Your Location')

  useEffect(() => {
    if (!coords) return

    axios
      .get<NominatimResponse>(API_URLS.NOMINATIM, {
        params: {
          lat: coords.lat,
          lon: coords.lon,
          format: 'json',
        },
        headers: {
          'User-Agent': 'WeatherScope/1.0',
        },
      })
      .then((response) => {
        const addr = response.data.address
        const name =
          addr?.city || addr?.town || addr?.village || addr?.county || addr?.state || 'Your Location'
        setCityName(name)
      })
      .catch(() => {
        setCityName('Your Location')
      })
  }, [coords?.lat, coords?.lon, coords])

  return { cityName }
}

export default useReverseGeocode
