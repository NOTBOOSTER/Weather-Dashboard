import { useState, useEffect } from 'react'
import type { Coordinates } from '@/types/weather'

interface GeolocationState {
  coords: Coordinates | null
  error: string | null
  loading: boolean
}

const DELHI_FALLBACK: Coordinates = { lat: 28.6139, lon: 77.209 }

function useGeolocation(): GeolocationState {
  const [state, setState] = useState<GeolocationState>(() => {
    if (typeof navigator !== 'undefined' && !navigator.geolocation) {
      return {
        coords: DELHI_FALLBACK,
        error: 'Geo Location is not supported by your browser. Search for your location.',
        loading: false,
      }
    }
    return {
      coords: null,
      error: null,
      loading: true,
    }
  })

  useEffect(() => {
    if (!navigator.geolocation) return

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setState({
          coords: {
            lat: position.coords.latitude,
            lon: position.coords.longitude,
          },
          error: null,
          loading: false,
        })
      },
      () => {
        setState({
          coords: DELHI_FALLBACK,
          error: 'Location access denied. Showing fallback location.',
          loading: false,
        })
      }
    )
  }, [])

  return state
}

export default useGeolocation
