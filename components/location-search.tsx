"use client"

import { useState, useEffect, useRef } from "react"
import { Search, MapPin, Clock, Star, X } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { weatherAPI } from "@/lib/weather-api-client"

interface LocationResult {
  id: number
  name: string
  region: string
  country: string
  lat: number
  lon: number
  url: string
}

interface LocationSearchProps {
  onLocationSelect: (location: string) => void
  onLocationRequest: () => void
  className?: string
}

export function LocationSearch({ onLocationSelect, onLocationRequest, className }: LocationSearchProps) {
  const [query, setQuery] = useState("")
  const [results, setResults] = useState<LocationResult[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [isOpen, setIsOpen] = useState(false)
  const [recentSearches, setRecentSearches] = useState<string[]>([])
  const [favorites, setFavorites] = useState<string[]>([])
  const searchRef = useRef<HTMLDivElement>(null)

  // Load saved data from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("weather-recent-searches")
    if (saved) {
      setRecentSearches(JSON.parse(saved))
    }

    const savedFavorites = localStorage.getItem("weather-favorites")
    if (savedFavorites) {
      setFavorites(JSON.parse(savedFavorites))
    }
  }, [])

  // Handle search
  useEffect(() => {
    if (query.length < 2) {
      setResults([])
      return
    }

    const searchTimeout = setTimeout(async () => {
      setIsLoading(true)
      try {
        const searchResults = await weatherAPI.searchLocations(query)
        setResults(searchResults)
      } catch (error) {
        console.error("Search error:", error)
        setResults([])
      } finally {
        setIsLoading(false)
      }
    }, 300)

    return () => clearTimeout(searchTimeout)
  }, [query])

  // Handle click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  const handleLocationSelect = (location: string, name?: string) => {
    onLocationSelect(location)
    setQuery("")
    setIsOpen(false)

    // Add to recent searches
    const displayName = name || location
    const newRecent = [displayName, ...recentSearches.filter((item) => item !== displayName)].slice(0, 5)
    setRecentSearches(newRecent)
    localStorage.setItem("weather-recent-searches", JSON.stringify(newRecent))
  }

  const toggleFavorite = (location: string) => {
    const newFavorites = favorites.includes(location)
      ? favorites.filter((fav) => fav !== location)
      : [...favorites, location].slice(0, 10)

    setFavorites(newFavorites)
    localStorage.setItem("weather-favorites", JSON.stringify(newFavorites))
  }

  const clearRecentSearches = () => {
    setRecentSearches([])
    localStorage.removeItem("weather-recent-searches")
  }

  return (
    <div ref={searchRef} className={`relative ${className}`}>
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
        <Input
          type="text"
          placeholder="Search for a city or location..."
          value={query}
          onChange={(e) => {
            setQuery(e.target.value)
            setIsOpen(true)
          }}
          onFocus={() => setIsOpen(true)}
          className="pl-10 pr-12 bg-card border-border focus:ring-2 focus:ring-primary/20"
        />
        {query && (
          <Button
            variant="ghost"
            size="sm"
            className="absolute right-1 top-1/2 transform -translate-y-1/2 h-8 w-8 p-0"
            onClick={() => {
              setQuery("")
              setResults([])
            }}
          >
            <X className="w-4 h-4" />
          </Button>
        )}
      </div>

      {/* Search Results Dropdown */}
      {isOpen && (
        <Card className="absolute top-full left-0 right-0 mt-2 shadow-lg z-50 max-h-96 overflow-y-auto">
          <CardContent className="p-0">
            {/* Current Location Option */}
            <div className="p-2 border-b border-border">
              <Button
                variant="ghost"
                className="w-full justify-start text-left h-auto p-3"
                onClick={() => {
                  onLocationRequest()
                  setIsOpen(false)
                }}
              >
                <MapPin className="w-4 h-4 mr-3 text-primary" />
                <div>
                  <div className="font-medium">Use Current Location</div>
                  <div className="text-sm text-muted-foreground">Get weather for your current position</div>
                </div>
              </Button>
            </div>

            {/* Search Results */}
            {query.length >= 2 && (
              <div className="p-2">
                {isLoading ? (
                  <div className="p-4 text-center text-muted-foreground">Searching...</div>
                ) : results.length > 0 ? (
                  <div className="space-y-1">
                    <div className="text-xs font-medium text-muted-foreground px-2 py-1">Search Results</div>
                    {results.map((result) => (
                      <Button
                        key={result.id}
                        variant="ghost"
                        className="w-full justify-between text-left h-auto p-3"
                        onClick={() =>
                          handleLocationSelect(`${result.lat},${result.lon}`, `${result.name}, ${result.country}`)
                        }
                      >
                        <div className="flex items-center">
                          <MapPin className="w-4 h-4 mr-3 text-muted-foreground" />
                          <div>
                            <div className="font-medium">
                              {result.name}
                              {result.region && `, ${result.region}`}
                            </div>
                            <div className="text-sm text-muted-foreground">{result.country}</div>
                          </div>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-6 w-6 p-0"
                          onClick={(e) => {
                            e.stopPropagation()
                            toggleFavorite(`${result.name}, ${result.country}`)
                          }}
                        >
                          <Star
                            className={`w-3 h-3 ${
                              favorites.includes(`${result.name}, ${result.country}`)
                                ? "fill-yellow-400 text-yellow-400"
                                : "text-muted-foreground"
                            }`}
                          />
                        </Button>
                      </Button>
                    ))}
                  </div>
                ) : query.length >= 2 ? (
                  <div className="p-4 text-center text-muted-foreground">No locations found</div>
                ) : null}
              </div>
            )}

            {/* Favorites */}
            {!query && favorites.length > 0 && (
              <div className="p-2 border-t border-border">
                <div className="flex items-center justify-between px-2 py-1 mb-1">
                  <div className="text-xs font-medium text-muted-foreground">Favorites</div>
                </div>
                <div className="space-y-1">
                  {favorites.map((favorite, index) => (
                    <Button
                      key={index}
                      variant="ghost"
                      className="w-full justify-between text-left h-auto p-3"
                      onClick={() => handleLocationSelect(favorite)}
                    >
                      <div className="flex items-center">
                        <Star className="w-4 h-4 mr-3 text-yellow-400 fill-yellow-400" />
                        <span className="font-medium">{favorite}</span>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-6 w-6 p-0"
                        onClick={(e) => {
                          e.stopPropagation()
                          toggleFavorite(favorite)
                        }}
                      >
                        <X className="w-3 h-3 text-muted-foreground" />
                      </Button>
                    </Button>
                  ))}
                </div>
              </div>
            )}

            {/* Recent Searches */}
            {!query && recentSearches.length > 0 && (
              <div className="p-2 border-t border-border">
                <div className="flex items-center justify-between px-2 py-1 mb-1">
                  <div className="text-xs font-medium text-muted-foreground">Recent Searches</div>
                  <Button variant="ghost" size="sm" className="h-6 text-xs" onClick={clearRecentSearches}>
                    Clear
                  </Button>
                </div>
                <div className="space-y-1">
                  {recentSearches.map((recent, index) => (
                    <Button
                      key={index}
                      variant="ghost"
                      className="w-full justify-start text-left h-auto p-3"
                      onClick={() => handleLocationSelect(recent)}
                    >
                      <Clock className="w-4 h-4 mr-3 text-muted-foreground" />
                      <span>{recent}</span>
                    </Button>
                  ))}
                </div>
              </div>
            )}

            {/* Popular Locations */}
            {!query && recentSearches.length === 0 && favorites.length === 0 && (
              <div className="p-2">
                <div className="text-xs font-medium text-muted-foreground px-2 py-1 mb-1">Popular Locations</div>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    "New York, NY",
                    "London, UK",
                    "Tokyo, Japan",
                    "Paris, France",
                    "Sydney, Australia",
                    "Los Angeles, CA",
                  ].map((city) => (
                    <Badge
                      key={city}
                      variant="secondary"
                      className="justify-center cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors p-2"
                      onClick={() => handleLocationSelect(city)}
                    >
                      {city}
                    </Badge>
                  ))}
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  )
}
