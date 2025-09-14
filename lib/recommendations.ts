import type { WeatherData, ForecastData } from "./weather-api-client"

export interface Recommendation {
  id: string
  type: "clothing" | "activity" | "health" | "travel" | "outdoor"
  title: string
  description: string
  icon: string
  priority: "high" | "medium" | "low"
  color: string
  actionable?: boolean
  action?: string
}

export class RecommendationEngine {
  static generateRecommendations(weather: WeatherData | null, forecast?: ForecastData | null): Recommendation[] {
    if (!weather) return []

    const recommendations: Recommendation[] = []
    const { current } = weather
    const temp = current.temp_c
    const condition = current.condition.text.toLowerCase()
    const humidity = current.humidity
    const windSpeed = current.wind_kph
    const uvIndex = current.uv
    const precipitation = current.precip_mm

    // Clothing Recommendations
    recommendations.push(...this.getClothingRecommendations(temp, condition, windSpeed))

    // Activity Recommendations
    recommendations.push(...this.getActivityRecommendations(temp, condition, windSpeed, uvIndex, precipitation))

    // Health Recommendations
    recommendations.push(...this.getHealthRecommendations(temp, humidity, uvIndex, condition))

    // Travel Recommendations
    recommendations.push(...this.getTravelRecommendations(condition, windSpeed, precipitation))

    // Outdoor Recommendations
    recommendations.push(...this.getOutdoorRecommendations(temp, condition, uvIndex, windSpeed))

    // Sort by priority and return top recommendations
    return recommendations
      .sort((a, b) => {
        const priorityOrder = { high: 3, medium: 2, low: 1 }
        return priorityOrder[b.priority] - priorityOrder[a.priority]
      })
      .slice(0, 8)
  }

  private static getClothingRecommendations(temp: number, condition: string, windSpeed: number): Recommendation[] {
    const recommendations: Recommendation[] = []

    if (temp < 0) {
      recommendations.push({
        id: "winter-coat",
        type: "clothing",
        title: "Heavy Winter Gear",
        description: "Wear a heavy winter coat, gloves, hat, and warm boots",
        icon: "🧥",
        priority: "high",
        color: "bg-blue-100 text-blue-800",
        actionable: true,
        action: "Bundle up for freezing weather",
      })
    } else if (temp < 5) {
      recommendations.push({
        id: "warm-coat",
        type: "clothing",
        title: "Warm Coat Required",
        description: "Cold weather - wear a warm coat and layers",
        icon: "🧥",
        priority: "high",
        color: "bg-blue-100 text-blue-800",
      })
    } else if (temp < 15) {
      recommendations.push({
        id: "jacket",
        type: "clothing",
        title: "Light Jacket",
        description: "Cool weather - a light jacket or sweater recommended",
        icon: "🧥",
        priority: "medium",
        color: "bg-cyan-100 text-cyan-800",
      })
    } else if (temp < 25) {
      recommendations.push({
        id: "long-sleeves",
        type: "clothing",
        title: "Long Sleeves",
        description: "Comfortable weather - long sleeves or light layers",
        icon: "👕",
        priority: "low",
        color: "bg-green-100 text-green-800",
      })
    } else {
      recommendations.push({
        id: "light-clothing",
        type: "clothing",
        title: "Light Clothing",
        description: "Warm weather - t-shirt and shorts are perfect",
        icon: "👕",
        priority: "low",
        color: "bg-yellow-100 text-yellow-800",
      })
    }

    if (windSpeed > 25) {
      recommendations.push({
        id: "windproof",
        type: "clothing",
        title: "Windproof Layer",
        description: "Strong winds - wear a windproof jacket",
        icon: "🌬️",
        priority: "medium",
        color: "bg-gray-100 text-gray-800",
      })
    }

    return recommendations
  }

  private static getActivityRecommendations(
    temp: number,
    condition: string,
    windSpeed: number,
    uvIndex: number,
    precipitation: number,
  ): Recommendation[] {
    const recommendations: Recommendation[] = []

    if (precipitation > 0) {
      recommendations.push({
        id: "indoor-activities",
        type: "activity",
        title: "Indoor Activities",
        description: "Rainy weather - perfect time for indoor activities",
        icon: "🏠",
        priority: "medium",
        color: "bg-blue-100 text-blue-800",
        actionable: true,
        action: "Plan indoor activities",
      })
    } else if (temp > 15 && temp < 28 && windSpeed < 20) {
      recommendations.push({
        id: "outdoor-exercise",
        type: "activity",
        title: "Great for Exercise",
        description: "Perfect weather for outdoor activities and exercise",
        icon: "🏃",
        priority: "high",
        color: "bg-green-100 text-green-800",
        actionable: true,
        action: "Go for a run or bike ride",
      })
    }

    if (temp > 20 && precipitation === 0) {
      recommendations.push({
        id: "picnic-weather",
        type: "activity",
        title: "Picnic Weather",
        description: "Beautiful day for outdoor dining and picnics",
        icon: "🧺",
        priority: "medium",
        color: "bg-green-100 text-green-800",
      })
    }

    if (windSpeed > 30) {
      recommendations.push({
        id: "avoid-outdoor",
        type: "activity",
        title: "Avoid Outdoor Activities",
        description: "Strong winds - consider postponing outdoor plans",
        icon: "⚠️",
        priority: "high",
        color: "bg-red-100 text-red-800",
      })
    }

    return recommendations
  }

  private static getHealthRecommendations(
    temp: number,
    humidity: number,
    uvIndex: number,
    condition: string,
  ): Recommendation[] {
    const recommendations: Recommendation[] = []

    if (uvIndex > 6) {
      recommendations.push({
        id: "sun-protection",
        type: "health",
        title: "Sun Protection",
        description: "High UV index - wear sunscreen and sunglasses",
        icon: "🕶️",
        priority: "high",
        color: "bg-orange-100 text-orange-800",
        actionable: true,
        action: "Apply SPF 30+ sunscreen",
      })
    }

    if (humidity > 80) {
      recommendations.push({
        id: "stay-hydrated",
        type: "health",
        title: "Stay Hydrated",
        description: "High humidity - drink plenty of water",
        icon: "💧",
        priority: "medium",
        color: "bg-blue-100 text-blue-800",
      })
    }

    if (temp > 30) {
      recommendations.push({
        id: "heat-precaution",
        type: "health",
        title: "Heat Precaution",
        description: "Very hot weather - avoid prolonged sun exposure",
        icon: "🌡️",
        priority: "high",
        color: "bg-red-100 text-red-800",
        actionable: true,
        action: "Seek shade and stay cool",
      })
    }

    if (temp < 0) {
      recommendations.push({
        id: "cold-protection",
        type: "health",
        title: "Cold Protection",
        description: "Freezing weather - protect exposed skin",
        icon: "❄️",
        priority: "high",
        color: "bg-blue-100 text-blue-800",
      })
    }

    return recommendations
  }

  private static getTravelRecommendations(
    condition: string,
    windSpeed: number,
    precipitation: number,
  ): Recommendation[] {
    const recommendations: Recommendation[] = []

    if (precipitation > 5) {
      recommendations.push({
        id: "drive-carefully",
        type: "travel",
        title: "Drive Carefully",
        description: "Heavy rain - reduce speed and increase following distance",
        icon: "🚗",
        priority: "high",
        color: "bg-red-100 text-red-800",
        actionable: true,
        action: "Allow extra travel time",
      })
    }

    if (windSpeed > 40) {
      recommendations.push({
        id: "avoid-highways",
        type: "travel",
        title: "Avoid High Bridges",
        description: "Very strong winds - avoid bridges and open highways",
        icon: "🌉",
        priority: "high",
        color: "bg-red-100 text-red-800",
      })
    }

    if (condition.includes("fog")) {
      recommendations.push({
        id: "fog-warning",
        type: "travel",
        title: "Fog Advisory",
        description: "Poor visibility - use fog lights and drive slowly",
        icon: "🌫️",
        priority: "high",
        color: "bg-gray-100 text-gray-800",
      })
    }

    return recommendations
  }

  private static getOutdoorRecommendations(
    temp: number,
    condition: string,
    uvIndex: number,
    windSpeed: number,
  ): Recommendation[] {
    const recommendations: Recommendation[] = []

    if (temp > 18 && temp < 25 && condition.includes("sunny")) {
      recommendations.push({
        id: "perfect-outdoor",
        type: "outdoor",
        title: "Perfect Outdoor Day",
        description: "Ideal conditions for gardening, sports, and outdoor events",
        icon: "🌞",
        priority: "high",
        color: "bg-yellow-100 text-yellow-800",
      })
    }

    if (windSpeed > 15 && windSpeed < 30) {
      recommendations.push({
        id: "kite-flying",
        type: "outdoor",
        title: "Great for Kite Flying",
        description: "Good wind conditions for kites and wind sports",
        icon: "🪁",
        priority: "low",
        color: "bg-purple-100 text-purple-800",
      })
    }

    if (temp < 10 && condition.includes("clear")) {
      recommendations.push({
        id: "stargazing",
        type: "outdoor",
        title: "Good for Stargazing",
        description: "Clear, cold night - excellent visibility for astronomy",
        icon: "⭐",
        priority: "low",
        color: "bg-indigo-100 text-indigo-800",
      })
    }

    return recommendations
  }
}
