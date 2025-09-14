"use client"

import { useState, useEffect } from "react"
import { AnimatedHeader } from "@/components/animated-header"
import { AnimatedWeatherCard } from "@/components/animated-weather-card"
import { AnimatedForecast } from "@/components/animated-forecast"
import { WeatherMap } from "@/components/weather-map"
import { EnhancedRecommendations } from "@/components/enhanced-recommendations"
import { useCurrentWeather, useForecast, useGeolocation } from "@/hooks/use-weather"
import { useFadeInUp, useSlideInLeft, useSlideInRight } from "@/hooks/use-gsap"

export default function WeatherDashboard() {
  const [selectedLocation, setSelectedLocation] = useState("New York, NY")
  const { location: geoLocation, getCurrentLocation } = useGeolocation()
  const { data: currentWeather, loading: currentLoading } = useCurrentWeather(selectedLocation)
  const { data: forecast, loading: forecastLoading } = useForecast(selectedLocation, 7)

  // Animation refs
  const mainSectionRef = useFadeInUp("", 0.5)
  const mapSectionRef = useSlideInLeft(0.8)
  const forecastSectionRef = useSlideInRight(1.0)

  useEffect(() => {
    // Try to get user's location on mount
    getCurrentLocation()
  }, [getCurrentLocation])

  useEffect(() => {
    // Update location when geolocation is available
    if (geoLocation) {
      setSelectedLocation(`${geoLocation.latitude},${geoLocation.longitude}`)
    }
  }, [geoLocation])

  return (
    <div className="min-h-screen bg-background">
      <AnimatedHeader
        selectedLocation={selectedLocation}
        onLocationChange={setSelectedLocation}
        onLocationRequest={getCurrentLocation}
      />

      <main className="container mx-auto px-4 py-8 space-y-8">
        {/* Current Weather Section */}
        <section ref={mainSectionRef} className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <AnimatedWeatherCard data={currentWeather} loading={currentLoading} />
          </div>
          <div className="space-y-4">
            <EnhancedRecommendations weather={currentWeather} forecast={forecast} />
          </div>
        </section>

        {/* Interactive Map Section */}
        <section ref={mapSectionRef}>
          <WeatherMap location={currentWeather?.location} onLocationSelect={setSelectedLocation} />
        </section>

        {/* Forecast Section */}
        <section ref={forecastSectionRef}>
          <AnimatedForecast data={forecast} loading={forecastLoading} />
        </section>
      </main>
    </div>
  )
}
