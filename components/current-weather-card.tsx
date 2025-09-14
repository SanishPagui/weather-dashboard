"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Wind, Droplets, Eye, Gauge, Sun } from "lucide-react"
import type { WeatherData } from "@/lib/weather-api-client"

interface CurrentWeatherCardProps {
  data: WeatherData | null
  loading: boolean
}

export function CurrentWeatherCard({ data, loading }: CurrentWeatherCardProps) {
  if (loading) {
    return (
      <Card className="h-full">
        <CardHeader>
          <CardTitle>Current Weather</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="animate-pulse space-y-4">
            <div className="h-20 bg-muted rounded"></div>
            <div className="grid grid-cols-2 gap-4">
              <div className="h-16 bg-muted rounded"></div>
              <div className="h-16 bg-muted rounded"></div>
            </div>
          </div>
        </CardContent>
      </Card>
    )
  }

  if (!data) {
    return (
      <Card className="h-full">
        <CardHeader>
          <CardTitle>Current Weather</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center text-muted-foreground py-8">No weather data available</div>
        </CardContent>
      </Card>
    )
  }

  const { location, current } = data

  return (
    <Card className="h-full bg-gradient-to-br from-card to-card/50">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>Current Weather</span>
          <Badge variant="secondary" className="text-xs">
            Live
          </Badge>
        </CardTitle>
        <div className="text-sm text-muted-foreground">
          {location.name}, {location.country}
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Main Temperature Display */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <img
              src={current.condition.icon || "/placeholder.svg"}
              alt={current.condition.text}
              className="w-16 h-16"
            />
            <div>
              <div className="text-4xl font-bold text-foreground">{Math.round(current.temp_c)}°C</div>
              <div className="text-lg text-muted-foreground">{current.condition.text}</div>
            </div>
          </div>
          <div className="text-right">
            <div className="text-2xl text-muted-foreground">{Math.round(current.temp_f)}°F</div>
            <div className="text-sm text-muted-foreground">Feels like {Math.round(current.feelslike_c)}°C</div>
          </div>
        </div>

        {/* Weather Details Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          <div className="flex items-center space-x-2 p-3 bg-muted/50 rounded-lg">
            <Wind className="w-4 h-4 text-primary" />
            <div>
              <div className="text-sm font-medium">{current.wind_kph} km/h</div>
              <div className="text-xs text-muted-foreground">Wind {current.wind_dir}</div>
            </div>
          </div>

          <div className="flex items-center space-x-2 p-3 bg-muted/50 rounded-lg">
            <Droplets className="w-4 h-4 text-primary" />
            <div>
              <div className="text-sm font-medium">{current.humidity}%</div>
              <div className="text-xs text-muted-foreground">Humidity</div>
            </div>
          </div>

          <div className="flex items-center space-x-2 p-3 bg-muted/50 rounded-lg">
            <Eye className="w-4 h-4 text-primary" />
            <div>
              <div className="text-sm font-medium">{current.vis_km} km</div>
              <div className="text-xs text-muted-foreground">Visibility</div>
            </div>
          </div>

          <div className="flex items-center space-x-2 p-3 bg-muted/50 rounded-lg">
            <Gauge className="w-4 h-4 text-primary" />
            <div>
              <div className="text-sm font-medium">{current.pressure_mb} mb</div>
              <div className="text-xs text-muted-foreground">Pressure</div>
            </div>
          </div>

          <div className="flex items-center space-x-2 p-3 bg-muted/50 rounded-lg">
            <Sun className="w-4 h-4 text-primary" />
            <div>
              <div className="text-sm font-medium">{current.uv}</div>
              <div className="text-xs text-muted-foreground">UV Index</div>
            </div>
          </div>

          <div className="flex items-center space-x-2 p-3 bg-muted/50 rounded-lg">
            <Droplets className="w-4 h-4 text-primary" />
            <div>
              <div className="text-sm font-medium">{current.precip_mm} mm</div>
              <div className="text-xs text-muted-foreground">Precipitation</div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
