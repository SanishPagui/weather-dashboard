"use client"

import { Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import { LocationSearch } from "@/components/location-search"
import { useSlideInLeft, useSlideInRight, useFadeInUp } from "@/hooks/use-gsap"

interface AnimatedHeaderProps {
  selectedLocation: string
  onLocationChange: (location: string) => void
  onLocationRequest: () => void
}

export function AnimatedHeader({ selectedLocation, onLocationChange, onLocationRequest }: AnimatedHeaderProps) {
  const logoRef = useSlideInLeft(0)
  const searchRef = useFadeInUp("", 0.2)
  const actionsRef = useSlideInRight(0.4)

  return (
    <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div ref={logoRef} className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center hover:scale-110 transition-transform duration-300">
              <span className="text-primary-foreground font-bold text-sm">W</span>
            </div>
            <h1 className="text-xl font-bold text-foreground">WeatherPro</h1>
          </div>

          {/* Search Bar */}
          <div ref={searchRef} className="flex-1 max-w-md mx-8">
            <LocationSearch
              onLocationSelect={onLocationChange}
              onLocationRequest={onLocationRequest}
              className="w-full"
            />
          </div>

          {/* Actions */}
          <div ref={actionsRef} className="flex items-center space-x-2">
            <Button variant="ghost" size="sm" className="md:hidden hover:scale-105 transition-transform duration-200">
              <Menu className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Current Location Display */}
        <div className="mt-2 text-sm text-muted-foreground opacity-0 animate-fade-in-delay">
          Current: {selectedLocation}
        </div>
      </div>
    </header>
  )
}
