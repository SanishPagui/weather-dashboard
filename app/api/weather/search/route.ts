import { type NextRequest, NextResponse } from "next/server"
import { weatherAPI } from "@/lib/weather-api-server"

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const query = searchParams.get("q")

    if (!query) {
      return NextResponse.json({ error: "Query parameter is required" }, { status: 400 })
    }

    const searchResults = await weatherAPI.searchLocations(query)
    return NextResponse.json(searchResults)
  } catch (error) {
    console.error("Search API error:", error)
    return NextResponse.json({ error: "Failed to search locations" }, { status: 500 })
  }
}
