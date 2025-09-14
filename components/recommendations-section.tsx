"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { WeatherData } from "@/lib/weather-api-client"

interface RecommendationsSectionProps {
  weather: WeatherData | null
}

export function RecommendationsSection({ weather }: RecommendationsSectionProps) {
  if (!weather) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Recommendations</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center text-muted-foreground py-4">Loading recommendations...</div>
        </CardContent>
      </Card>
    )
  }

  const { current } = weather

  const getClothingRecommendation = () => {
    const temp = current.temp_c
    if (temp < 0) return { text: "Heavy winter coat, gloves, hat", icon: "Shirt", color: "bg-blue-100 text-blue-800" }
    if (temp < 10) return { text: "Warm jacket or coat", icon: "Shirt", color: "bg-blue-100 text-blue-800" }
    if (temp < 20) return { text: "Light jacket or sweater", icon: "Shirt", color: "bg-green-100 text-green-800" }
    if (temp < 25) return { text: "Long sleeves or light layers", icon: "Shirt", color: "bg-green-100 text-green-800" }
    return { text: "T-shirt and shorts", icon: "Shirt", color: "bg-yellow-100 text-yellow-800" }
  }

  const getActivityRecommendations = () => {
    const recommendations = []

    if (current.precip_mm > 0) {
      recommendations.push({
        text: "Bring an umbrella",
        icon: "Umbrella",
        color: "bg-blue-100 text-blue-800",
      })
    }

    if (current.uv > 6) {
      recommendations.push({
        text: "Wear sunglasses and sunscreen",
        icon: "Sunglasses",
        color: "bg-orange-100 text-orange-800",
      })
    }

    if (current.temp_c < 5) {
      recommendations.push({
        text: "Perfect weather for hot coffee",
        icon: "Coffee",
        color: "bg-amber-100 text-amber-800",
      })
    }

    if (current.wind_kph > 30) {
      recommendations.push({
        text: "Drive carefully - windy conditions",
        icon: "Car",
        color: "bg-red-100 text-red-800",
      })
    } else if (current.temp_c > 15 && current.temp_c < 25 && current.precip_mm === 0) {
      recommendations.push({
        text: "Great weather for cycling",
        icon: "Bike",
        color: "bg-green-100 text-green-800",
      })
    }

    return recommendations
  }

  const clothingRec = getClothingRecommendation()
  const activityRecs = getActivityRecommendations()

  return (
    <Card>
      <CardHeader>
        <CardTitle>Recommendations</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Clothing Recommendation */}
        <div className="space-y-2">
          <h4 className="text-sm font-medium text-muted-foreground">What to Wear</h4>
          <div className="flex items-center space-x-3 p-3 bg-muted/50 rounded-lg">
            {/* Updated icon rendering */}
            <div className={`w-5 h-5 text-primary ${clothingRec.icon}`}></div>
            <span className="text-sm">{clothingRec.text}</span>
          </div>
        </div>

        {/* Activity Recommendations */}
        {activityRecs.length > 0 && (
          <div className="space-y-2">
            <h4 className="text-sm font-medium text-muted-foreground">Activity Tips</h4>
            <div className="space-y-2">
              {activityRecs.map((rec, index) => (
                <div key={index} className="flex items-center space-x-3 p-3 bg-muted/50 rounded-lg">
                  {/* Updated icon rendering */}
                  <div className={`w-5 h-5 text-primary ${rec.icon}`}></div>
                  <span className="text-sm">{rec.text}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Weather Summary */}
        <div className="space-y-2">
          <h4 className="text-sm font-medium text-muted-foreground">Today's Summary</h4>
          <div className="p-3 bg-primary/10 rounded-lg">
            <p className="text-sm text-foreground">
              {current.condition.text.toLowerCase()} with temperatures around {Math.round(current.temp_c)}°C.
              {current.precip_mm > 0 && ` Expect ${current.precip_mm}mm of precipitation.`}
              {current.wind_kph > 15 && ` Windy conditions with speeds up to ${Math.round(current.wind_kph)} km/h.`}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
