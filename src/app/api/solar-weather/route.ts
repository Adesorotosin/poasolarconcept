import { NextRequest, NextResponse } from "next/server";

type VisualCrossingDay = {
  datetime?: string;
  tempmax?: number;
  tempmin?: number;
  precipprob?: number;
  cloudcover?: number;
  conditions?: string;
  icon?: string;
  solarenergy?: number;
};

type VisualCrossingResponse = {
  resolvedAddress?: string;
  currentConditions?: {
    temp?: number;
    cloudcover?: number;
    conditions?: string;
    icon?: string;
  };
  days?: VisualCrossingDay[];
};

function weatherCodeFromIcon(icon = ""): number {
  if (icon.includes("thunder")) return 95;
  if (icon.includes("rain") || icon.includes("showers")) return 61;
  if (icon.includes("snow")) return 71;
  if (icon.includes("fog")) return 45;
  if (icon.includes("cloudy")) return 3;
  if (icon.includes("partly")) return 2;
  if (icon.includes("clear")) return 0;
  return 2;
}

export async function GET(request: NextRequest) {
  const location = request.nextUrl.searchParams.get("location")?.trim();

  if (!location || location.length > 120) {
    return NextResponse.json(
      { error: "Enter a location using no more than 120 characters." },
      { status: 400 },
    );
  }

  try {
    const url = new URL(
      "https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/" +
        encodeURIComponent(location),
    );
    url.search = new URLSearchParams({
      unitGroup: "metric",
      include: "current,days",
      elements:
        "datetime,tempmax,tempmin,precipprob,cloudcover,conditions,icon,solarenergy",
      contentType: "json",
      source: "llms",
    }).toString();

    const response = await fetch(url, {
      headers: { Accept: "application/json" },
      next: { revalidate: 1800 },
    });

    if (!response.ok) {
      if (response.status === 429) {
        return NextResponse.json(
          { error: "The weather service is busy. Please try again in a little while." },
          { status: 429 },
        );
      }

      return NextResponse.json(
        { error: "The weather forecast could not be loaded for that location. Please check the spelling and try again." },
        { status: response.status === 400 ? 404 : 502 },
      );
    }

    const data = (await response.json()) as VisualCrossingResponse;
    const current = data.currentConditions;
    const days = data.days?.slice(0, 7);

    if (!current || !days?.length) {
      return NextResponse.json(
        { error: "Weather data is not available for this location right now." },
        { status: 502 },
      );
    }

    if (days.some((day) => typeof day.solarenergy !== "number")) {
      return NextResponse.json(
        { error: "Solar radiation estimates are not available for this location right now. Please try a nearby city." },
        { status: 502 },
      );
    }

    return NextResponse.json(
      {
        place: data.resolvedAddress || location,
        current: {
          temperature_2m: current.temp ?? 0,
          cloud_cover: current.cloudcover ?? 0,
          weather_code: weatherCodeFromIcon(current.icon),
          conditions: current.conditions || "Current conditions",
        },
        daily: {
          time: days.map((day) => day.datetime || ""),
          weather_code: days.map((day) => weatherCodeFromIcon(day.icon)),
          temperature_2m_max: days.map((day) => day.tempmax ?? 0),
          temperature_2m_min: days.map((day) => day.tempmin ?? 0),
          precipitation_probability_max: days.map((day) => day.precipprob ?? 0),
          // Visual Crossing solarenergy is daily solar energy in MJ/m².
          shortwave_radiation_sum: days.map((day) => day.solarenergy as number),
        },
      },
      {
        headers: {
          "Cache-Control": "public, s-maxage=1800, stale-while-revalidate=3600",
        },
      },
    );
  } catch {
    return NextResponse.json(
      { error: "Something went wrong while checking the forecast. Please try again." },
      { status: 502 },
    );
  }
}
