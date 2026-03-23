import { useState, useEffect } from 'react'
import axios from 'axios'
import { GeocodingSearchResponseSchema } from '@/schemas/weatherSchemas'
import type { GeocodingResult } from '@/schemas/weatherSchemas'
import { API_URLS } from '@/constants/api'

export default function useLocationSearch(query: string) {
  const [results, setResults] = useState<GeocodingResult[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (query.length < 3) {
      setResults([])
      setLoading(false)
      setError(null)
      return
    }

    const timer = setTimeout(async () => {
      setLoading(true)

      setError(null)
      try {
        const response = await axios.get(API_URLS.GEOCODING, {
          params: {
            name: query,
            count: 5,
            language: 'en',
            format: 'json'
          }
        })
        const parsed = GeocodingSearchResponseSchema.safeParse(response.data)
        // console.log(parsed)
        if (parsed.success) {
          setResults(parsed.data.results || [])
        } else {
          setError('Invalid data format')
          setResults([])
        }
      } catch (err) {
        setError('Failed to fetch locations - ' + (err instanceof Error ? err.message : 'Unknown error'))
        setResults([])
      } finally {
        setLoading(false)
      }
    }, 400)

    return () => clearTimeout(timer)
  }, [query])

  return { results, loading, error }
}
