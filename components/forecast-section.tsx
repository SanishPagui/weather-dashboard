"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, TrendingUp, TrendingDown } from "lucide-react"
import type { ForecastData } from "@/lib/weather-api-client"

interface ForecastSectionProps {
  data: ForecastData | null
  loading: boolean
}

export function ForecastSection({ data, loading }: ForecastSectionProps) {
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
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Calendar className="w-5 h-5" />
          <span>7-Day Forecast</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-7 gap-4">
          {data.forecast.forecastday.map((day, index) => (
            <div
              key={day.date}
              className="p-4 bg-card border border-border rounded-lg hover:shadow-md transition-shadow"
            >
              <div className="text-center space-y-3">
                {/* Date */}
                <div className="text-sm font-medium text-foreground">{formatDate(day.date)}</div>

                {/* Weather Icon */}
                <img
                  src={day.day.condition.icon || "/placeholder.svg"}
                  alt={day.day.condition.text}
                  className="w-12 h-12 mx-auto"
                />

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
                  <Badge variant="secondary" className="text-xs">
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
