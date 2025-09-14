"use client"

import type React from "react"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Map, Layers, Satellite, Navigation, Thermometer, Droplets, Wind, Eye } from "lucide-react"
import { useState, useEffect, useRef } from "react"

interface WeatherMapProps {
  location?: {
    name: string
    lat: number
    lon: number
  }
  onLocationSelect: (location: string) => void
}

interface MapMarker {
  id: string
  lat: number
  lon: number
  temp: number
  condition: string
  icon: string
  name: string
}

export function WeatherMap({ location, onLocationSelect }: WeatherMapProps) {
  const [mapType, setMapType] = useState<"satellite" | "terrain" | "weather">("weather")
  const [selectedLayer, setSelectedLayer] = useState<"temperature" | "precipitation" | "wind" | "visibility">(
    "temperature",
  )
  const [markers, setMarkers] = useState<MapMarker[]>([])
  const [hoveredMarker, setHoveredMarker] = useState<MapMarker | null>(null)
  const mapRef = useRef<HTMLDivElement>(null)

  // Mock weather data for different locations
  useEffect(() => {
    const mockMarkers: MapMarker[] = [
      {
        id: "1",
        lat: 40.7128,
        lon: -74.006,
        temp: 22,
        condition: "Partly cloudy",
        icon: "//cdn.weatherapi.com/weather/64x64/day/116.png",
        name: "New York",
      },
      {
        id: "2",
        lat: 34.0522,
        lon: -118.2437,
        temp: 28,
        condition: "Sunny",
        icon: "//cdn.weatherapi.com/weather/64x64/day/113.png",
        name: "Los Angeles",
      },
      {
        id: "3",
        lat: 41.8781,
        lon: -87.6298,
        temp: 18,
        condition: "Cloudy",
        icon: "//cdn.weatherapi.com/weather/64x64/day/119.png",
        name: "Chicago",
      },
      {
        id: "4",
        lat: 25.7617,
        lon: -80.1918,
        temp: 32,
        condition: "Thunderstorm",
        icon: "//cdn.weatherapi.com/weather/64x64/day/200.png",
        name: "Miami",
      },
      {
        id: "5",
        lat: 47.6062,
        lon: -122.3321,
        temp: 15,
        condition: "Light rain",
        icon: "//cdn.weatherapi.com/weather/64x64/day/296.png",
        name: "Seattle",
      },
    ]
    setMarkers(mockMarkers)
  }, [])

  const handleMapClick = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!mapRef.current) return

    const rect = mapRef.current.getBoundingClientRect()
    const x = event.clientX - rect.left
    const y = event.clientY - rect.top

    // Convert click position to mock coordinates
    const lat = 40.7128 + (y - rect.height / 2) * 0.02
    const lon = -74.006 + (x - rect.width / 2) * 0.02

    onLocationSelect(`${lat.toFixed(4)},${lon.toFixed(4)}`)
  }

  const handleMarkerClick = (marker: MapMarker) => {
    onLocationSelect(`${marker.lat},${marker.lon}`)
  }

  const getLayerOverlay = () => {
    switch (selectedLayer) {
      case "temperature":
        return (
          <>
            <div className="absolute top-1/4 left-1/3 w-32 h-32 bg-red-400/40 rounded-full blur-lg"></div>
            <div className="absolute top-1/2 right-1/4 w-24 h-24 bg-orange-400/40 rounded-full blur-lg"></div>
            <div className="absolute bottom-1/3 left-1/2 w-28 h-28 bg-blue-400/40 rounded-full blur-lg"></div>
          </>
        )
      case "precipitation":
        return (
          <>
            <div className="absolute top-1/3 left-1/4 w-20 h-20 bg-blue-500/50 rounded-full blur-md animate-pulse"></div>
            <div className="absolute bottom-1/4 right-1/3 w-16 h-16 bg-blue-600/50 rounded-full blur-md animate-pulse"></div>
          </>
        )
      case "wind":
        return (
          <>
            <div className="absolute top-1/2 left-1/3 w-40 h-8 bg-green-400/30 rounded-full blur-sm transform rotate-45"></div>
            <div className="absolute bottom-1/3 right-1/4 w-32 h-6 bg-green-500/30 rounded-full blur-sm transform -rotate-12"></div>
          </>
        )
      case "visibility":
        return (
          <>
            <div className="absolute top-1/4 right-1/3 w-24 h-24 bg-gray-400/60 rounded-full blur-xl"></div>
            <div className="absolute bottom-1/2 left-1/4 w-20 h-20 bg-gray-500/60 rounded-full blur-xl"></div>
          </>
        )
      default:
        return null
    }
  }

  const getMarkerPosition = (marker: MapMarker) => {
    // Convert lat/lon to pixel position (simplified for demo)
    const centerLat = 39.8283
    const centerLon = -98.5795
    const mapWidth = 100
    const mapHeight = 100

    const x = ((marker.lon - centerLon) / 50) * mapWidth + 50
    const y = ((centerLat - marker.lat) / 25) * mapHeight + 50

    return {
      left: `${Math.max(5, Math.min(95, x))}%`,
      top: `${Math.max(5, Math.min(95, y))}%`,
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Map className="w-5 h-5" />
            <span>Interactive Weather Map</span>
          </div>
          <div className="flex items-center space-x-2">
            <Button
              variant={mapType === "weather" ? "default" : "outline"}
              size="sm"
              onClick={() => setMapType("weather")}
            >
              <Layers className="w-4 h-4 mr-1" />
              Weather
            </Button>
            <Button
              variant={mapType === "satellite" ? "default" : "outline"}
              size="sm"
              onClick={() => setMapType("satellite")}
            >
              <Satellite className="w-4 h-4 mr-1" />
              Satellite
            </Button>
            <Button
              variant={mapType === "terrain" ? "default" : "outline"}
              size="sm"
              onClick={() => setMapType("terrain")}
            >
              <Navigation className="w-4 h-4 mr-1" />
              Terrain
            </Button>
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Weather Layer Controls */}
        {mapType === "weather" && (
          <div className="flex items-center space-x-2 p-2 bg-muted/50 rounded-lg">
            <span className="text-sm font-medium">Layers:</span>
            <Button
              variant={selectedLayer === "temperature" ? "default" : "ghost"}
              size="sm"
              onClick={() => setSelectedLayer("temperature")}
            >
              <Thermometer className="w-4 h-4 mr-1" />
              Temperature
            </Button>
            <Button
              variant={selectedLayer === "precipitation" ? "default" : "ghost"}
              size="sm"
              onClick={() => setSelectedLayer("precipitation")}
            >
              <Droplets className="w-4 h-4 mr-1" />
              Rain
            </Button>
            <Button
              variant={selectedLayer === "wind" ? "default" : "ghost"}
              size="sm"
              onClick={() => setSelectedLayer("wind")}
            >
              <Wind className="w-4 h-4 mr-1" />
              Wind
            </Button>
            <Button
              variant={selectedLayer === "visibility" ? "default" : "ghost"}
              size="sm"
              onClick={() => setSelectedLayer("visibility")}
            >
              <Eye className="w-4 h-4 mr-1" />
              Visibility
            </Button>
          </div>
        )}

        {/* Map Container */}
        <div className="relative">
          <div
            ref={mapRef}
            className="relative w-full h-96 bg-gradient-to-br from-blue-100 to-green-100 rounded-lg overflow-hidden cursor-crosshair"
            onClick={handleMapClick}
          >
            {/* Base Map */}
            <div
              className={`absolute inset-0 ${
                mapType === "satellite"
                  ? "bg-gradient-to-br from-green-800 to-blue-900"
                  : mapType === "terrain"
                    ? "bg-gradient-to-br from-amber-200 to-green-300"
                    : "bg-gradient-to-br from-blue-200/50 to-green-200/50"
              }`}
            >
              {/* Weather Layer Overlay */}
              {mapType === "weather" && getLayerOverlay()}

              {/* Weather Markers */}
              {markers.map((marker) => {
                const position = getMarkerPosition(marker)
                return (
                  <div
                    key={marker.id}
                    className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer group"
                    style={position}
                    onClick={(e) => {
                      e.stopPropagation()
                      handleMarkerClick(marker)
                    }}
                    onMouseEnter={() => setHoveredMarker(marker)}
                    onMouseLeave={() => setHoveredMarker(null)}
                  >
                    {/* Marker */}
                    <div className="relative">
                      <div className="w-8 h-8 bg-primary rounded-full border-2 border-white shadow-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                        <span className="text-xs font-bold text-primary-foreground">{Math.round(marker.temp)}°</span>
                      </div>

                      {/* Hover Tooltip */}
                      {hoveredMarker?.id === marker.id && (
                        <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 bg-white rounded-lg shadow-lg p-3 min-w-48 z-10">
                          <div className="flex items-center space-x-2 mb-2">
                            <img src={marker.icon || "/placeholder.svg"} alt={marker.condition} className="w-8 h-8" />
                            <div>
                              <div className="font-semibold text-sm">{marker.name}</div>
                              <div className="text-xs text-muted-foreground">{marker.condition}</div>
                            </div>
                          </div>
                          <div className="text-lg font-bold text-center">{Math.round(marker.temp)}°C</div>
                        </div>
                      )}
                    </div>
                  </div>
                )
              })}

              {/* Current Location Marker */}
              {location && (
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                  <div className="w-6 h-6 bg-destructive rounded-full border-2 border-white shadow-lg animate-pulse"></div>
                  <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 bg-white px-2 py-1 rounded shadow text-xs whitespace-nowrap">
                    {location.name}
                  </div>
                </div>
              )}
            </div>

            {/* Map Controls */}
            <div className="absolute top-4 right-4 space-y-2">
              <Button size="sm" variant="secondary" className="w-8 h-8 p-0">
                +
              </Button>
              <Button size="sm" variant="secondary" className="w-8 h-8 p-0">
                -
              </Button>
            </div>

            {/* Click Instruction */}
            <div className="absolute bottom-4 left-4 bg-black/70 text-white px-3 py-2 rounded text-sm">
              Click anywhere or on markers to get weather data
            </div>
          </div>

          {/* Map Legend */}
          {mapType === "weather" && (
            <div className="mt-4 p-3 bg-muted/50 rounded-lg">
              <div className="text-sm font-medium mb-2">Legend - {selectedLayer}</div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs">
                {selectedLayer === "temperature" && (
                  <>
                    <div className="flex items-center space-x-2">
                      <div className="w-4 h-4 bg-blue-400 rounded-full"></div>
                      <span>Cold (&lt;10°C)</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-4 h-4 bg-orange-400 rounded-full"></div>
                      <span>Warm (20-30°C)</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-4 h-4 bg-red-400 rounded-full"></div>
                      <span>Hot (&gt;30°C)</span>
                    </div>
                  </>
                )}
                {selectedLayer === "precipitation" && (
                  <>
                    <div className="flex items-center space-x-2">
                      <div className="w-4 h-4 bg-blue-300 rounded-full"></div>
                      <span>Light Rain</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-4 h-4 bg-blue-500 rounded-full"></div>
                      <span>Moderate Rain</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-4 h-4 bg-blue-700 rounded-full"></div>
                      <span>Heavy Rain</span>
                    </div>
                  </>
                )}
                {selectedLayer === "wind" && (
                  <>
                    <div className="flex items-center space-x-2">
                      <div className="w-4 h-4 bg-green-300 rounded-full"></div>
                      <span>Light Wind</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-4 h-4 bg-green-500 rounded-full"></div>
                      <span>Strong Wind</span>
                    </div>
                  </>
                )}
                {selectedLayer === "visibility" && (
                  <>
                    <div className="flex items-center space-x-2">
                      <div className="w-4 h-4 bg-gray-300 rounded-full"></div>
                      <span>Good Visibility</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-4 h-4 bg-gray-500 rounded-full"></div>
                      <span>Poor Visibility</span>
                    </div>
                  </>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Active Markers Summary */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
          {markers.slice(0, 5).map((marker) => (
            <Badge
              key={marker.id}
              variant="secondary"
              className="justify-center cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors"
              onClick={() => handleMarkerClick(marker)}
            >
              {marker.name}: {Math.round(marker.temp)}°C
            </Badge>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
