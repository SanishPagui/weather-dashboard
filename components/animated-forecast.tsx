"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, TrendingUp, TrendingDown } from "lucide-react"
import type { ForecastData } from "@/lib/weather-api-client"
import { useFadeInUp } from "@/hooks/use-gsap"
import { useEffect, useRef } from "react"
import { gsap } from "gsap"

interface AnimatedForecastProps {
  data: ForecastData | null
  loading: boolean
}

export function AnimatedForecast({ data, loading }: AnimatedForecastProps) {
  const headerRef = useFadeInUp()
  const cardsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!cardsRef.current || !data) return

    const cards = cardsRef.current.children
    gsap.set(cards, { y: 50, opacity: 0 })

    gsap.to(cards, {
      y: 0,
      opacity: 1,
      duration: 0.6,
      stagger: 0.1,
      ease: "power2.out",
      delay: 0.3,
    })
  }, [data])

  if (loading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>7-Day Forecast</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="animate-pulse">
            <div className="grid grid-cols-1 md:grid-cols-7 gap-4">
              {Array.from({ length: 7 }).map((_, i) => (
                <div key={i} className="h-32 bg-muted rounded-lg"></div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    )
  }

  if (!data) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>7-Day Forecast</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center text-muted-foreground py-8">No forecast data available</div>
        </CardContent>
      </Card>
    )
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    const today = new Date()
    const tomorrow = new Date(today)
    tomorrow.setDate(tomorrow.getDate() + 1)

    if (date.toDateString() === today.toDateString()) {
      return "Today"
    } else if (date.toDateString() === tomorrow.toDateString()) {
      return "Tomorrow"
    } else {
      return date.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })
    }
  }

  return (
    <Card>
      <CardHeader ref={headerRef}>
        <CardTitle className="flex items-center space-x-2">
          <Calendar className="w-5 h-5" />
          <span>7-Day Forecast</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-7 gap-4">
          {data.forecast.forecastday.map((day, index) => (
            <div
              key={day.date}
              className="p-4 bg-card border border-border rounded-lg hover:shadow-lg hover:scale-105 transition-all duration-300 cursor-pointer group"
            >
              <div className="text-center space-y-3">
                {/* Date */}
                <div className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">
                  {formatDate(day.date)}
                </div>

                {/* Weather Icon */}
                <div className="group-hover:scale-110 transition-transform duration-300">
                  <img
                    src={day.day.condition.icon || "/placeholder.svg"}
                    alt={day.day.condition.text}
                    className="w-12 h-12 mx-auto"
                  />
                </div>

                {/* Condition */}
                <div className="text-xs text-muted-foreground text-center">{day.day.condition.text}</div>

                {/* Temperature */}
                <div className="space-y-1">
                  <div className="flex items-center justify-center space-x-1">
                    <TrendingUp className="w-3 h-3 text-destructive" />
                    <span className="text-sm font-semibold">{Math.round(day.day.maxtemp_c)}°</span>
                  </div>
                  <div className="flex items-center justify-center space-x-1">
                    <TrendingDown className="w-3 h-3 text-primary" />
                    <span className="text-sm text-muted-foreground">{Math.round(day.day.mintemp_c)}°</span>
                  </div>
                </div>

                {/* Rain Chance */}
                {day.day.daily_chance_of_rain > 0 && (
                  <Badge
                    variant="secondary"
                    className="text-xs group-hover:bg-primary group-hover:text-primary-foreground transition-colors"
                  >
                    {day.day.daily_chance_of_rain}% rain
                  </Badge>
                )}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
