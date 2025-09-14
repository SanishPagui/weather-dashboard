"use client"

import { useState, useEffect, useCallback } from "react"
import { weatherAPI, type WeatherData, type ForecastData } from "@/lib/weather-api-client"

export function useCurrentWeather(location: string) {
  const [data, setData] = useState<WeatherData | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!location) return

    const fetchWeather = async () => {
      setLoading(true)
      setError(null)

      try {
        const weatherData = await weatherAPI.getCurrentWeather(location)
        setData(weatherData)
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to fetch weather data")
      } finally {
        setLoading(false)
      }
    }

    fetchWeather()
  }, [location])

  return { data, loading, error }
}

export function useForecast(location: string, days = 7) {
  const [data, setData] = useState<ForecastData | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!location) return

    const fetchForecast = async () => {
      setLoading(true)
      setError(null)

      try {
        const forecastData = await weatherAPI.getForecast(location, days)
        setData(forecastData)
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to fetch forecast data")
      } finally {
        setLoading(false)
      }
    }

    fetchForecast()
  }, [location, days])

  return { data, loading, error }
}

export function useGeolocation() {
  const [location, setLocation] = useState<{
    latitude: number
    longitude: number
  } | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const getCurrentLocation = useCallback(() => {
    if (!navigator.geolocation) {
      setError("Geolocation is not supported by this browser")
      return
    }

    setLoading(true)
    setError(null)

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const coords = {
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        }
        setLocation(coords)
        setLoading(false)

        // Try to get address from coordinates
        try {
          const response = await fetch(
            `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${coords.latitude}&longitude=${coords.longitude}&localityLanguage=en`,
          )
          if (response.ok) {
            const data = await response.json()
            console.log("Location details:", data)
          }
        } catch (err) {
          console.log("Could not fetch location details:", err)
        }
      },
      (err) => {
        let errorMessage = "Unable to retrieve your location"
        switch (err.code) {
          case err.PERMISSION_DENIED:
            errorMessage = "Location access denied by user"
            break
          case err.POSITION_UNAVAILABLE:
            errorMessage = "Location information is unavailable"
            break
          case err.TIMEOUT:
            errorMessage = "Location request timed out"
            break
        }
        setError(errorMessage)
        setLoading(false)
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 300000, // 5 minutes
      },
    )
  }, [])

  const watchLocation = useCallback(() => {
    if (!navigator.geolocation) {
      setError("Geolocation is not supported by this browser")
      return null
    }

    const watchId = navigator.geolocation.watchPosition(
      (position) => {
        setLocation({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        })
        setError(null)
      },
      (err) => {
        setError(err.message)
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 60000, // 1 minute
      },
    )

    return watchId
  }, [])

  const stopWatching = useCallback((watchId: number) => {
    navigator.geolocation.clearWatch(watchId)
  }, [])

  return { location, loading, error, getCurrentLocation, watchLocation, stopWatching }
}

export function useLocationHistory() {
  const [recentLocations, setRecentLocations] = useState<string[]>([])
  const [favoriteLocations, setFavoriteLocations] = useState<string[]>([])

  useEffect(() => {
    // Load from localStorage
    const recent = localStorage.getItem("weather-recent-locations")
    const favorites = localStorage.getItem("weather-favorite-locations")

    if (recent) {
      setRecentLocations(JSON.parse(recent))
    }
    if (favorites) {
      setFavoriteLocations(JSON.parse(favorites))
    }
  }, [])

  const addRecentLocation = useCallback((location: string) => {
    setRecentLocations((prev) => {
      const updated = [location, ...prev.filter((loc) => loc !== location)].slice(0, 10)
      localStorage.setItem("weather-recent-locations", JSON.stringify(updated))
      return updated
    })
  }, [])

  const addFavoriteLocation = useCallback((location: string) => {
    setFavoriteLocations((prev) => {
      if (prev.includes(location)) return prev
      const updated = [...prev, location].slice(0, 20)
      localStorage.setItem("weather-favorite-locations", JSON.stringify(updated))
      return updated
    })
  }, [])

  const removeFavoriteLocation = useCallback((location: string) => {
    setFavoriteLocations((prev) => {
      const updated = prev.filter((loc) => loc !== location)
      localStorage.setItem("weather-favorite-locations", JSON.stringify(updated))
      return updated
    })
  }, [])

  const clearRecentLocations = useCallback(() => {
    setRecentLocations([])
    localStorage.removeItem("weather-recent-locations")
  }, [])

  return {
    recentLocations,
    favoriteLocations,
    addRecentLocation,
    addFavoriteLocation,
    removeFavoriteLocation,
    clearRecentLocations,
  }
}
