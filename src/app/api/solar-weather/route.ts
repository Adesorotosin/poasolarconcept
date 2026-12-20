import { NextRequest, NextResponse } from "next/server";

type GeocodingResult = {
  name: string;
  country?: string;
  admin1?: string;
  latitude: number;
  longitude: number;
};

type GeocodingResponse = {
  results?: GeocodingResult[];
};

type ForecastResponse = {
  current?: {
    temperature_2m?: number;
    cloud_cover?: number;
    weather_code?: number;
  };
  daily?: {
    time?: string[];
    weather_code?: number[];
    temperature_2m_max?: number[];
    temperature_2m_min?: number[];
    precipitation_probability_max?: number[];
    shortwave_radiation_sum?: number[];
  };
};

export async function GET(request: NextRequest) {
  const location = request.nextUrl.searchParams.get("location")?.trim();

  if (!location || location.length > 120) {
    return NextResponse.json(
      { error: "Enter a location using no more than 120 characters." },
      { status: 400 },
    );
  }

  const apiKey = process.env.OPEN_METEO_API_KEY;
  const isDevelopment = process.env.NODE_ENV === "development";

  // The public Open-Meteo endpoints are for evaluation and non-commercial use.
  // Production requests must use the commercial customer endpoints and key.
  if (!apiKey && !isDevelopment) {
    return NextResponse.json(
      {
        error:
          "The weather service needs to be configured before it can be used. Please contact POA Solar Concept.",
      },
      { status: 503 },
    );
  }

  const geocodingHost = apiKey
    ? "https://customer-geocoding-api.open-meteo.com"
    : "https://geocoding-api.open-meteo.com";
  const forecastHost = apiKey
    ? "https://customer-api.open-meteo.com"
    : "https://api.open-meteo.com";

  try {
    const geocodingUrl = new URL("/v1/search", geocodingHost);
    geocodingUrl.search = new URLSearchParams({
      name: location,
      count: "1",
      language: "en",
      format: "json",
      ...(apiKey ? { apikey: apiKey } : {}),
    }).toString();

    const geocodingResponse = await fetch(geocodingUrl, {
      cache: "no-store",
    });

    if (!geocodingResponse.ok) {
      return NextResponse.json(
        { error: "Location search is temporarily unavailable." },
        { status: 502 },
      );
    }

    const geocodingData =
      (await geocodingResponse.json()) as GeocodingResponse;
    const place = geocodingData.results?.[0];

    if (!place) {
      return NextResponse.json(
        { error: "We couldn't find that location. Try a nearby city or town." },
        { status: 404 },
      );
    }

    const forecastUrl = new URL("/v1/forecast", forecastHost);
    forecastUrl.search = new URLSearchParams({
      latitude: String(place.latitude),
      longitude: String(place.longitude),
      current: "temperature_2m,cloud_cover,weather_code",
      daily:
        "weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,shortwave_radiation_sum",
      forecast_days: "7",
      timezone: "auto",
      ...(apiKey ? { apikey: apiKey } : {}),
    }).toString();

    const forecastResponse = await fetch(forecastUrl, {
      cache: "no-store",
    });

    if (!forecastResponse.ok) {
      return NextResponse.json(
        { error: "The weather forecast could not be loaded." },
        { status: 502 },
      );
    }

    const forecast =
      (await forecastResponse.json()) as ForecastResponse;

    if (
      !forecast.current ||
      !forecast.daily?.time ||
      !forecast.daily.shortwave_radiation_sum
    ) {
      return NextResponse.json(
        {
          error:
            "Solar radiation data is not available for this location right now.",
        },
        { status: 502 },
      );
    }

    const placeName = [place.name, place.admin1, place.country]
      .filter(
        (part, index, values) =>
          Boolean(part) && values.indexOf(part) === index,
      )
      .join(", ");

    return NextResponse.json({
      place: placeName,
      current: forecast.current,
      daily: forecast.daily,
    });
  } catch {
    return NextResponse.json(
      {
        error:
          "Something went wrong while checking the forecast. Please try again.",
      },
      { status: 502 },
    );
  }
}
