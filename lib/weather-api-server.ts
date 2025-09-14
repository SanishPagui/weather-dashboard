// Server-side weather API service - API key is kept secure on the server
export interface WeatherData {
  location: {
    name: string
    country: string
    lat: number
    lon: number
  }
  current: {
    temp_c: number
    temp_f: number
    condition: {
      text: string
      icon: string
      code: number
    }
    wind_mph: number
    wind_kph: number
    wind_dir: string
    pressure_mb: number
    pressure_in: number
    precip_mm: number
    precip_in: number
    humidity: number
    cloud: number
    feelslike_c: number
    feelslike_f: number
    vis_km: number
    vis_miles: number
    uv: number
  }
}

export interface ForecastData {
  location: {
    name: string
    country: string
    lat: number
    lon: number
  }
  forecast: {
    forecastday: Array<{
      date: string
      day: {
        maxtemp_c: number
        maxtemp_f: number
        mintemp_c: number
        mintemp_f: number
        avgtemp_c: number
        avgtemp_f: number
        condition: {
          text: string
          icon: string
          code: number
        }
        maxwind_mph: number
        maxwind_kph: number
        totalprecip_mm: number
        totalprecip_in: number
        avgvis_km: number
        avgvis_miles: number
        avghumidity: number
        daily_will_it_rain: number
        daily_chance_of_rain: number
        daily_will_it_snow: number
        daily_chance_of_snow: number
        uv: number
      }
      hour: Array<{
        time: string
        temp_c: number
        temp_f: number
        condition: {
          text: string
          icon: string
          code: number
        }
        wind_mph: number
        wind_kph: number
        wind_dir: string
        pressure_mb: number
        pressure_in: number
        precip_mm: number
        precip_in: number
        humidity: number
        cloud: number
        feelslike_c: number
        feelslike_f: number
        windchill_c: number
        windchill_f: number
        heatindex_c: number
        heatindex_f: number
        dewpoint_c: number
        dewpoint_f: number
        will_it_rain: number
        chance_of_rain: number
        will_it_snow: number
        chance_of_snow: number
        vis_km: number
        vis_miles: number
        gust_mph: number
        gust_kph: number
        uv: number
      }>
    }>
  }
}

// Server-side API key - not exposed to client
const API_KEY = process.env.WEATHER_API_KEY || "demo-key"
const BASE_URL = "https://api.weatherapi.com/v1"

export class WeatherAPIServer {
  private static instance: WeatherAPIServer
  private apiKey: string

  private constructor() {
    this.apiKey = API_KEY
  }

  public static getInstance(): WeatherAPIServer {
    if (!WeatherAPIServer.instance) {
      WeatherAPIServer.instance = new WeatherAPIServer()
    }
    return WeatherAPIServer.instance
  }

  async getCurrentWeather(location: string): Promise<WeatherData> {
    try {
      const response = await fetch(
        `${BASE_URL}/current.json?key=${this.apiKey}&q=${encodeURIComponent(location)}&aqi=no`,
      )

      if (!response.ok) {
        throw new Error(`Weather API error: ${response.status}`)
      }

      return await response.json()
    } catch (error) {
      console.error("Error fetching current weather:", error)
      // Return mock data for demo purposes
      return this.getMockCurrentWeather(location)
    }
  }

  async getForecast(location: string, days = 7): Promise<ForecastData> {
    try {
      const response = await fetch(
        `${BASE_URL}/forecast.json?key=${this.apiKey}&q=${encodeURIComponent(location)}&days=${days}&aqi=no&alerts=no`,
      )

      if (!response.ok) {
        throw new Error(`Weather API error: ${response.status}`)
      }

      return await response.json()
    } catch (error) {
      console.error("Error fetching forecast:", error)
      // Return mock data for demo purposes
      return this.getMockForecast(location, days)
    }
  }

  async searchLocations(query: string): Promise<
    Array<{
      id: number
      name: string
      region: string
      country: string
      lat: number
      lon: number
      url: string
    }>
  > {
    try {
      const response = await fetch(`${BASE_URL}/search.json?key=${this.apiKey}&q=${encodeURIComponent(query)}`)

      if (!response.ok) {
        throw new Error(`Weather API error: ${response.status}`)
      }

      return await response.json()
    } catch (error) {
      console.error("Error searching locations:", error)
      return []
    }
  }

  private getMockCurrentWeather(location: string): WeatherData {
    return {
      location: {
        name: location.split(",")[0] || "New York",
        country: "United States",
        lat: 40.7128,
        lon: -74.006,
      },
      current: {
        temp_c: 22,
        temp_f: 72,
        condition: {
          text: "Partly cloudy",
          icon: "//cdn.weatherapi.com/weather/64x64/day/116.png",
          code: 1003,
        },
        wind_mph: 8.1,
        wind_kph: 13.0,
        wind_dir: "SW",
        pressure_mb: 1013.0,
        pressure_in: 29.91,
        precip_mm: 0.0,
        precip_in: 0.0,
        humidity: 65,
        cloud: 25,
        feelslike_c: 24,
        feelslike_f: 75,
        vis_km: 16.0,
        vis_miles: 9.0,
        uv: 6.0,
      },
    }
  }

  private getMockForecast(location: string, days: number): ForecastData {
    const forecastDays = Array.from({ length: days }, (_, i) => {
      const date = new Date()
      date.setDate(date.getDate() + i)

      return {
        date: date.toISOString().split("T")[0],
        day: {
          maxtemp_c: 25 + Math.random() * 10,
          maxtemp_f: 77 + Math.random() * 18,
          mintemp_c: 15 + Math.random() * 5,
          mintemp_f: 59 + Math.random() * 9,
          avgtemp_c: 20 + Math.random() * 5,
          avgtemp_f: 68 + Math.random() * 9,
          condition: {
            text: ["Sunny", "Partly cloudy", "Cloudy", "Light rain"][Math.floor(Math.random() * 4)],
            icon: "//cdn.weatherapi.com/weather/64x64/day/116.png",
            code: 1003,
          },
          maxwind_mph: 10 + Math.random() * 10,
          maxwind_kph: 16 + Math.random() * 16,
          totalprecip_mm: Math.random() * 5,
          totalprecip_in: Math.random() * 0.2,
          avgvis_km: 15 + Math.random() * 5,
          avgvis_miles: 9 + Math.random() * 3,
          avghumidity: 60 + Math.random() * 20,
          daily_will_it_rain: Math.random() > 0.7 ? 1 : 0,
          daily_chance_of_rain: Math.floor(Math.random() * 100),
          daily_will_it_snow: 0,
          daily_chance_of_snow: 0,
          uv: 5 + Math.random() * 5,
        },
        hour: [], // Simplified for demo
      }
    })

    return {
      location: {
        name: location.split(",")[0] || "New York",
        country: "United States",
        lat: 40.7128,
        lon: -74.006,
      },
      forecast: {
        forecastday: forecastDays,
      },
    }
  }
}

export const weatherAPI = WeatherAPIServer.getInstance()
