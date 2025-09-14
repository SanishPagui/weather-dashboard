"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Shirt, Activity, Heart, Car, TreePine, AlertTriangle, CheckCircle, Clock, TrendingUp } from "lucide-react"
import type { WeatherData, ForecastData } from "@/lib/weather-api-client"
import { RecommendationEngine, type Recommendation } from "@/lib/recommendations"
import { useScaleIn } from "@/hooks/use-gsap"
import { useState, useEffect, useRef } from "react"
import { gsap } from "gsap"

interface EnhancedRecommendationsProps {
  weather: WeatherData | null
  forecast?: ForecastData | null
}

export function EnhancedRecommendations({ weather, forecast }: EnhancedRecommendationsProps) {
  const [recommendations, setRecommendations] = useState<Recommendation[]>([])
  const [activeTab, setActiveTab] = useState("all")
  const cardRef = useScaleIn(0.3)
  const contentRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (weather) {
      const recs = RecommendationEngine.generateRecommendations(weather, forecast)
      setRecommendations(recs)
    }
  }, [weather, forecast])

  useEffect(() => {
    if (!contentRef.current || recommendations.length === 0) return

    const items = contentRef.current.children
    gsap.set(items, { y: 20, opacity: 0 })

    gsap.to(items, {
      y: 0,
      opacity: 1,
      duration: 0.5,
      stagger: 0.1,
      ease: "power2.out",
      delay: 0.2,
    })
  }, [recommendations, activeTab])

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "clothing":
        return Shirt
      case "activity":
        return Activity
      case "health":
        return Heart
      case "travel":
        return Car
      case "outdoor":
        return TreePine
      default:
        return CheckCircle
    }
  }

  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case "high":
        return AlertTriangle
      case "medium":
        return Clock
      case "low":
        return CheckCircle
      default:
        return CheckCircle
    }
  }

  const filteredRecommendations =
    activeTab === "all" ? recommendations : recommendations.filter((rec) => rec.type === activeTab)

  const getTabCounts = () => {
    const counts = {
      all: recommendations.length,
      clothing: recommendations.filter((r) => r.type === "clothing").length,
      activity: recommendations.filter((r) => r.type === "activity").length,
      health: recommendations.filter((r) => r.type === "health").length,
      travel: recommendations.filter((r) => r.type === "travel").length,
      outdoor: recommendations.filter((r) => r.type === "outdoor").length,
    }
    return counts
  }

  const tabCounts = getTabCounts()

  if (!weather) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Smart Recommendations</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center text-muted-foreground py-4">Loading recommendations...</div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card ref={cardRef}>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <TrendingUp className="w-5 h-5" />
          <span>Smart Recommendations</span>
        </CardTitle>
        <p className="text-sm text-muted-foreground">Personalized suggestions based on current weather conditions</p>
      </CardHeader>
      <CardContent>
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-3 lg:grid-cols-6 mb-4">
            <TabsTrigger value="all" className="text-xs">
              All{" "}
              {tabCounts.all > 0 && (
                <Badge variant="secondary" className="ml-1 text-xs">
                  {tabCounts.all}
                </Badge>
              )}
            </TabsTrigger>
            <TabsTrigger value="clothing" className="text-xs">
              <Shirt className="w-3 h-3 mr-1" />
              Wear{" "}
              {tabCounts.clothing > 0 && (
                <Badge variant="secondary" className="ml-1 text-xs">
                  {tabCounts.clothing}
                </Badge>
              )}
            </TabsTrigger>
            <TabsTrigger value="activity" className="text-xs">
              <Activity className="w-3 h-3 mr-1" />
              Do{" "}
              {tabCounts.activity > 0 && (
                <Badge variant="secondary" className="ml-1 text-xs">
                  {tabCounts.activity}
                </Badge>
              )}
            </TabsTrigger>
            <TabsTrigger value="health" className="text-xs">
              <Heart className="w-3 h-3 mr-1" />
              Health{" "}
              {tabCounts.health > 0 && (
                <Badge variant="secondary" className="ml-1 text-xs">
                  {tabCounts.health}
                </Badge>
              )}
            </TabsTrigger>
            <TabsTrigger value="travel" className="text-xs">
              <Car className="w-3 h-3 mr-1" />
              Travel{" "}
              {tabCounts.travel > 0 && (
                <Badge variant="secondary" className="ml-1 text-xs">
                  {tabCounts.travel}
                </Badge>
              )}
            </TabsTrigger>
            <TabsTrigger value="outdoor" className="text-xs">
              <TreePine className="w-3 h-3 mr-1" />
              Outdoor{" "}
              {tabCounts.outdoor > 0 && (
                <Badge variant="secondary" className="ml-1 text-xs">
                  {tabCounts.outdoor}
                </Badge>
              )}
            </TabsTrigger>
          </TabsList>

          <TabsContent value={activeTab}>
            <div ref={contentRef} className="space-y-3">
              {filteredRecommendations.length > 0 ? (
                filteredRecommendations.map((rec) => {
                  const TypeIcon = getTypeIcon(rec.type)
                  const PriorityIcon = getPriorityIcon(rec.priority)

                  return (
                    <div
                      key={rec.id}
                      className="flex items-start space-x-3 p-4 bg-muted/30 rounded-lg hover:bg-muted/50 transition-all duration-300 group cursor-pointer"
                    >
                      <div className="flex-shrink-0">
                        <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                          <TypeIcon className="w-5 h-5 text-primary" />
                        </div>
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1">
                          <h4 className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
                            {rec.title}
                          </h4>
                          <div className="flex items-center space-x-2">
                            <Badge
                              variant={
                                rec.priority === "high"
                                  ? "destructive"
                                  : rec.priority === "medium"
                                    ? "default"
                                    : "secondary"
                              }
                              className="text-xs"
                            >
                              <PriorityIcon className="w-3 h-3 mr-1" />
                              {rec.priority}
                            </Badge>
                          </div>
                        </div>

                        <p className="text-sm text-muted-foreground mb-2">{rec.description}</p>

                        {rec.actionable && rec.action && (
                          <Button
                            size="sm"
                            variant="outline"
                            className="text-xs h-7 group-hover:bg-primary group-hover:text-primary-foreground transition-colors bg-transparent"
                          >
                            {rec.action}
                          </Button>
                        )}
                      </div>
                    </div>
                  )
                })
              ) : (
                <div className="text-center text-muted-foreground py-8">
                  <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="w-8 h-8 text-muted-foreground" />
                  </div>
                  <p>No {activeTab === "all" ? "" : activeTab} recommendations at this time</p>
                  <p className="text-xs mt-1">Weather conditions look good!</p>
                </div>
              )}
            </div>
          </TabsContent>
        </Tabs>

        {/* Weather Summary */}
        {weather && (
          <div className="mt-6 p-4 bg-primary/5 rounded-lg border border-primary/20">
            <h4 className="text-sm font-medium text-foreground mb-2">Current Conditions Summary</h4>
            <p className="text-sm text-muted-foreground">
              {weather.current.condition.text} with {Math.round(weather.current.temp_c)}°C.
              {weather.current.precip_mm > 0 && ` ${weather.current.precip_mm}mm precipitation expected.`}
              {weather.current.wind_kph > 15 && ` Wind speeds up to ${Math.round(weather.current.wind_kph)} km/h.`}
              {weather.current.uv > 6 && ` High UV index of ${weather.current.uv}.`}
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
