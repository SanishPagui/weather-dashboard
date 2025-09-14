"use client"
import { Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import { LocationSearch } from "@/components/location-search"

interface WeatherHeaderProps {
  selectedLocation: string
  onLocationChange: (location: string) => void
  onLocationRequest: () => void
}

export function WeatherHeader({ selectedLocation, onLocationChange, onLocationRequest }: WeatherHeaderProps) {
  return (
    <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-sm">W</span>
            </div>
            <h1 className="text-xl font-bold text-foreground">WeatherPro</h1>
          </div>

          {/* Search Bar - replaced simple search with enhanced LocationSearch component */}
          <div className="flex-1 max-w-md mx-8">
            <LocationSearch
              onLocationSelect={onLocationChange}
              onLocationRequest={onLocationRequest}
              className="w-full"
            />
          </div>

          {/* Actions */}
          <div className="flex items-center space-x-2">
            <Button variant="ghost" size="sm" className="md:hidden">
              <Menu className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Current Location Display */}
        <div className="mt-2 text-sm text-muted-foreground">Current: {selectedLocation}</div>
      </div>
    </header>
  )
}
