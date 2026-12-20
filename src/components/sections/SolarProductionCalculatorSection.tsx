"use client";

import { FormEvent, useState } from "react";
import {
  ArrowUpRight,
  CalendarDays,
  Cloud,
  CloudRain,
  CloudSun,
  LoaderCircle,
  MapPin,
  Search,
  Sun,
  Thermometer,
  Zap,
} from "lucide-react";
import Link from "next/link";

type GeoResult = {
  name: string;
  country?: string;
  admin1?: string;
  latitude: number;
  longitude: number;
};

type WeatherDay = {
  date: string;
  code: number;
  high: number;
  low: number;
  rainChance: number;
  radiation: number;
};

type WeatherResult = {
  place: string;
  current: {
    temperature: number;
    cloudCover: number;
    code: number;
  };
  days: WeatherDay[];
};

type GeocodingResponse = {
  results?: GeoResult[];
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

const PERFORMANCE_RATIO = 0.8;

function weatherDescription(code: number): string {
  if (code === 0) return "Clear sky";
  if ([1, 2].includes(code)) return "Partly cloudy";
  if (code === 3) return "Overcast";
  if ([45, 48].includes(code)) return "Fog";
  if ([51, 53, 55, 56, 57].includes(code)) return "Drizzle";
  if ([61, 63, 65, 66, 67].includes(code)) return "Rain";
  if ([71, 73, 75, 77].includes(code)) return "Snow";
  if ([80, 81, 82].includes(code)) return "Rain showers";
  if ([85, 86].includes(code)) return "Snow showers";
  if ([95, 96, 99].includes(code)) return "Thunderstorm";
  return "Variable conditions";
}

function formatNumber(value: number, digits = 1): string {
  return value.toLocaleString("en-NG", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
}

function formatDate(value: string): string {
  return new Date(value + "T12:00:00").toLocaleDateString("en", {
    weekday: "short",
    day: "numeric",
  });
}

function getWeatherIcon(code: number) {
  if ([0, 1].includes(code)) return Sun;
  if ([2, 3, 45, 48].includes(code)) return CloudSun;
  if ([51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82, 95, 96, 99].includes(code)) return CloudRain;
  return Cloud;
}

export default function SolarProductionCalculatorSection() {
  const [location, setLocation] = useState("Lagos, Nigeria");
  const [panelCount, setPanelCount] = useState(8);
  const [panelWattage, setPanelWattage] = useState(550);
  const [tariff, setTariff] = useState(250);
  const [weather, setWeather] = useState<WeatherResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const systemCapacity = (panelCount * panelWattage) / 1000;
  const weeklyProduction = weather
    ? weather.days.reduce(
        (total, day) => total + day.radiation * systemCapacity * PERFORMANCE_RATIO,
        0,
      )
    : 0;
  const averageDailyProduction =
    weather && weather.days.length > 0
      ? weeklyProduction / weather.days.length
      : 0;
  const monthlyProjection = averageDailyProduction * 30;
  const estimatedMonthlyValue = monthlyProjection * tariff;
  const highestDailyProduction = weather
    ? Math.max(
        ...weather.days.map((day) => day.radiation * systemCapacity * PERFORMANCE_RATIO),
        0,
      )
    : 0;

  async function loadForecast(event?: FormEvent<HTMLFormElement>) {
    event?.preventDefault();
    const searchTerm = location.trim();
    if (!searchTerm) {
      setError("Enter a city or town to check its solar forecast.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const geocodingUrl = new URL("https://geocoding-api.open-meteo.com/v1/search");
      geocodingUrl.search = new URLSearchParams({
        name: searchTerm,
        count: "1",
        language: "en",
        format: "json",
      }).toString();

      const geoResponse = await fetch(geocodingUrl.toString());
      if (!geoResponse.ok) throw new Error("Location search is temporarily unavailable.");
      const geoData = (await geoResponse.json()) as GeocodingResponse;
      const place = geoData.results?.[0];

      if (!place) {
        throw new Error("We couldn't find that location. Try a nearby city or town.");
      }

      const forecastUrl = new URL("https://api.open-meteo.com/v1/forecast");
      forecastUrl.search = new URLSearchParams({
        latitude: String(place.latitude),
        longitude: String(place.longitude),
        current: "temperature_2m,cloud_cover,weather_code",
        daily:
          "weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,shortwave_radiation_sum",
        forecast_days: "7",
        timezone: "auto",
      }).toString();

      const forecastResponse = await fetch(forecastUrl.toString());
      if (!forecastResponse.ok) throw new Error("The weather forecast could not be loaded.");
      const forecast = (await forecastResponse.json()) as ForecastResponse;
      const daily = forecast.daily;

      if (
        !daily?.time ||
        !daily.shortwave_radiation_sum ||
        !forecast.current
      ) {
        throw new Error("Solar radiation data is not available for this location right now.");
      }

      const days = daily.time.map((date, index) => {
        const radiationMj = daily.shortwave_radiation_sum?.[index] ?? 0;
        const radiationKwh = radiationMj / 3.6;
        return {
          date,
          code: daily.weather_code?.[index] ?? 0,
          high: daily.temperature_2m_max?.[index] ?? 0,
          low: daily.temperature_2m_min?.[index] ?? 0,
          rainChance: daily.precipitation_probability_max?.[index] ?? 0,
          radiation: radiationKwh,
        };
      });

      setWeather({
        place:
          [place.name, place.admin1, place.country]
            .filter((part, index, values) => Boolean(part) && values.indexOf(part) === index)
            .join(", "),
        current: {
          temperature: forecast.current.temperature_2m ?? 0,
          cloudCover: forecast.current.cloud_cover ?? 0,
          code: forecast.current.weather_code ?? 0,
        },
        days,
      });
    } catch (caught) {
      setError(
        caught instanceof Error
          ? caught.message
          : "Something went wrong while checking the forecast. Please try again.",
      );
      setWeather(null);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section
      id="calculator"
      className="bg-[#F7F3EE] py-24 text-[#14110F] sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="mb-14 flex flex-col justify-between gap-6 sm:mb-16 lg:flex-row lg:items-end lg:gap-12">
          <div className="max-w-2xl">
            <p className="mb-5 inline-flex w-fit max-w-full rounded-full border border-[#C86D44] px-4 py-2 text-[9px] font-semibold uppercase tracking-[0.18em] text-[#8A4E32] sm:px-5 sm:py-2.5 sm:text-[10px] sm:tracking-[0.2em]">
              LET THE SUNLIGHT DO THE MATH
            </p>
            <h2 className="text-4xl font-semibold leading-[1.06] tracking-[-0.03em] text-[#14110F] sm:text-5xl lg:text-[3.35rem]">
              See what your roof
              <br />
              could be producing.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#5C5652] sm:text-[15px] lg:pb-1">
            Set your panel configuration and location. We&apos;ll use the local
            seven-day solar radiation forecast to estimate the energy your
            system could generate.
          </p>
        </div>

        <div className="overflow-hidden rounded-[26px] border border-[#E6DFD7] bg-white shadow-[0_12px_36px_rgba(20,17,15,0.035)]">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-5 lg:p-12">
              <div>
                <div className="mb-8 flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#F4E9E1] text-[#A65A35]">
                    <Sun className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold tracking-tight">Build your solar setup</h3>
                    <p className="mt-0.5 text-xs text-[#7A726C]">Adjust the details to match your plans.</p>
                  </div>
                </div>

                <form onSubmit={loadForecast} className="space-y-7">
                  <div>
                    <label htmlFor="solar-location" className="mb-2 block text-xs font-medium text-[#6B645E]">
                      Installation location
                    </label>
                    <div className="flex gap-2">
                      <div className="relative min-w-0 flex-1">
                        <MapPin className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9A8F86]" />
                        <input
                          id="solar-location"
                          value={location}
                          onChange={(event) => setLocation(event.target.value)}
                          placeholder="e.g. Lagos, Nigeria"
                          className="h-12 w-full rounded-xl border border-[#E6DFD7] bg-[#FCFAF8] pl-10 pr-3 text-sm outline-none transition focus:border-[#C86D44] focus:ring-2 focus:ring-[#C86D44]/15"
                        />
                      </div>
                      <button
                        type="submit"
                        disabled={loading}
                        aria-label="Check weather forecast"
                        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#B55E37] text-white transition hover:bg-[#9E4F2C] disabled:cursor-not-allowed disabled:opacity-60"
                      >
                        {loading ? <LoaderCircle className="h-4 w-4 animate-spin" /> : <Search className="h-4 w-4" />}
                      </button>
                    </div>
                    <p className="mt-2 text-[11px] text-[#8A817A]">Weather data is matched to the location you enter.</p>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="panel-count" className="mb-2 block text-xs font-medium text-[#6B645E]">
                        Number of panels
                      </label>
                      <input
                        id="panel-count"
                        type="number"
                        min="1"
                        max="200"
                        value={panelCount}
                        onChange={(event) => setPanelCount(Math.min(200, Math.max(1, Number(event.target.value) || 1)))}
                        className="h-12 w-full rounded-xl border border-[#E6DFD7] bg-[#FCFAF8] px-3 text-sm outline-none focus:border-[#C86D44] focus:ring-2 focus:ring-[#C86D44]/15"
                      />
                    </div>
                    <div>
                      <label htmlFor="panel-wattage" className="mb-2 block text-xs font-medium text-[#6B645E]">
                        Panel rating (W)
                      </label>
                      <input
                        id="panel-wattage"
                        type="number"
                        min="100"
                        max="800"
                        step="10"
                        value={panelWattage}
                        onChange={(event) => setPanelWattage(Math.min(800, Math.max(100, Number(event.target.value) || 100)))}
                        className="h-12 w-full rounded-xl border border-[#E6DFD7] bg-[#FCFAF8] px-3 text-sm outline-none focus:border-[#C86D44] focus:ring-2 focus:ring-[#C86D44]/15"
                      />
                    </div>
                  </div>

                  <div className="rounded-2xl bg-[#F8F5F1] p-4">
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-xs font-medium text-[#6B645E]">Installed panel capacity</span>
                      <span className="text-lg font-semibold tracking-tight text-[#14110F]">{formatNumber(systemCapacity, 2)} kWp</span>
                    </div>
                    <p className="mt-1 text-[11px] leading-relaxed text-[#8A817A]">
                      {panelCount} panels × {panelWattage} W each
                    </p>
                  </div>

                  <div>
                    <label htmlFor="solar-tariff" className="mb-2 block text-xs font-medium text-[#6B645E]">
                      Your electricity tariff (₦ per kWh)
                    </label>
                    <input
                      id="solar-tariff"
                      type="number"
                      min="0"
                      max="10000"
                      value={tariff}
                      onChange={(event) => setTariff(Math.min(10000, Math.max(0, Number(event.target.value) || 0)))}
                      className="h-12 w-full rounded-xl border border-[#E6DFD7] bg-[#FCFAF8] px-3 text-sm outline-none focus:border-[#C86D44] focus:ring-2 focus:ring-[#C86D44]/15"
                    />
                    <p className="mt-2 text-[11px] text-[#8A817A]">Used only to estimate the equivalent value of generated energy.</p>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="inline-flex w-full items-center justify-center gap-3 rounded-full bg-[#B55E37] px-6 py-4 text-sm font-medium text-white transition hover:bg-[#9E4F2C] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {loading ? "Checking local solar conditions..." : "Calculate my solar potential"}
                    {loading ? <LoaderCircle className="h-4 w-4 animate-spin" /> : <ArrowUpRight className="h-4 w-4" />}
                  </button>
                </form>
                {error ? (
                  <p role="alert" className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs leading-relaxed text-red-700">
                    {error}
                  </p>
                ) : null}
              </div>
            </div>

            <div className="bg-[#744126] p-7 text-[#F7F3EE] sm:p-10 lg:col-span-7 lg:p-12">
              {weather ? (
                <>
                  <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-start">
                    <div>
                      <p className="mb-2 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#E5C9B8]/75">
                        <MapPin className="h-3.5 w-3.5" />
                        LOCAL SOLAR OUTLOOK
                      </p>
                      <h3 className="text-xl font-semibold text-white sm:text-2xl">{weather.place}</h3>
                      <p className="mt-1 text-xs text-[#E5C9B8]/75">Current conditions · {weatherDescription(weather.current.code)}</p>
                    </div>
                    <div className="flex items-center gap-3 rounded-2xl border border-white/15 bg-white/5 px-4 py-3">
                      <Thermometer className="h-5 w-5 text-[#E8B18E]" />
                      <div>
                        <p className="text-2xl font-semibold text-white">{Math.round(weather.current.temperature)}°C</p>
                        <p className="text-[10px] text-[#E5C9B8]/75">{Math.round(weather.current.cloudCover)}% cloud cover</p>
                      </div>
                    </div>
                  </div>

                  <div className="my-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
                    <div className="rounded-2xl bg-[#5E321F]/55 p-4">
                      <Zap className="mb-3 h-4 w-4 text-[#E8B18E]" />
                      <p className="text-2xl font-semibold text-white">{formatNumber(averageDailyProduction)} <span className="text-xs font-medium">kWh</span></p>
                      <p className="mt-1 text-[10px] text-[#E5C9B8]/75">Average per day</p>
                    </div>
                    <div className="rounded-2xl bg-[#5E321F]/55 p-4">
                      <CalendarDays className="mb-3 h-4 w-4 text-[#E8B18E]" />
                      <p className="text-2xl font-semibold text-white">{formatNumber(weeklyProduction)} <span className="text-xs font-medium">kWh</span></p>
                      <p className="mt-1 text-[10px] text-[#E5C9B8]/75">Next 7 days</p>
                    </div>
                    <div className="col-span-2 rounded-2xl border border-[#D98963]/40 bg-[#8B5031]/55 p-4 sm:col-span-1">
                      <Sun className="mb-3 h-4 w-4 text-[#F0C1A8]" />
                      <p className="text-2xl font-semibold text-white">{formatNumber(monthlyProjection, 0)} <span className="text-xs font-medium">kWh</span></p>
                      <p className="mt-1 text-[10px] text-[#E5C9B8]/75">30-day projection*</p>
                    </div>
                  </div>

                  <div className="mb-7">
                    <div className="mb-4 flex items-center justify-between gap-3">
                      <h4 className="text-sm font-semibold text-white">The week ahead</h4>
                      <span className="text-[10px] text-[#E5C9B8]/70">Estimated daily generation</span>
                    </div>
                    <div className="grid grid-cols-7 gap-2">
                      {weather.days.map((day) => {
                        const WeatherIcon = getWeatherIcon(day.code);
                        const dailyEnergy = day.radiation * systemCapacity * PERFORMANCE_RATIO;
                        const barHeight = highestDailyProduction > 0
                          ? Math.max(8, (dailyEnergy / highestDailyProduction) * 100)
                          : 8;
                        return (
                          <div key={day.date} className="min-w-0 text-center">
                            <p className="mb-3 text-[10px] font-medium text-[#E5C9B8]/75">{formatDate(day.date)}</p>
                            <WeatherIcon className="mx-auto mb-2 h-4 w-4 text-[#F0C1A8]" />
                            <p className="mb-1 text-[10px] font-semibold text-white">{Math.round(day.high)}°</p>
                            <div className="mx-auto flex h-16 w-3 items-end overflow-hidden rounded-full bg-white/10">
                              <div
                                className="w-full rounded-full bg-[#E8B18E]"
                                style={{ height: barHeight + "%" }}
                                title={formatNumber(dailyEnergy) + " kWh estimated"}
                              />
                            </div>
                            <p className="mt-2 text-[10px] font-semibold text-white">{formatNumber(dailyEnergy)} </p>
                            <p className="text-[9px] text-[#E5C9B8]/65">kWh</p>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 rounded-2xl border border-white/15 bg-white/5 p-4">
                    <div>
                      <p className="text-[10px] text-[#E5C9B8]/75">Potential monthly energy value</p>
                      <p className="mt-1 text-lg font-semibold text-white">₦{Math.round(estimatedMonthlyValue).toLocaleString("en-NG")}</p>
                      <p className="mt-1 text-[9px] text-[#E5C9B8]/65">At your entered tariff</p>
                    </div>
                    <div className="border-l border-white/15 pl-4">
                      <p className="text-[10px] text-[#E5C9B8]/75">Rain chance today</p>
                      <p className="mt-1 text-lg font-semibold text-white">{Math.round(weather.days[0]?.rainChance ?? 0)}%</p>
                      <p className="mt-1 text-[9px] text-[#E5C9B8]/65">Forecast probability</p>
                    </div>
                  </div>
                </>
              ) : (
                <div className="flex min-h-[520px] flex-col justify-between">
                  <div>
                    <p className="mb-2 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#E5C9B8]/75">
                      <CloudSun className="h-4 w-4" />
                      YOUR LOCAL SOLAR OUTLOOK
                    </p>
                    <h3 className="max-w-md text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl">
                      Every location has its own relationship with the sun.
                    </h3>
                    <p className="mt-4 max-w-md text-sm leading-relaxed text-[#E5C9B8]/80">
                      Check the forecast to see how much solar energy your panel setup could produce over the coming week.
                    </p>
                  </div>
                  <div className="my-10 grid grid-cols-7 items-end gap-2" aria-hidden="true">
                    {[38, 62, 48, 84, 68, 94, 58].map((height, index) => (
                      <div key={index} className="flex flex-col items-center gap-3">
                        <Sun className="h-4 w-4 text-[#E8B18E]/80" />
                        <div className="flex h-36 w-full items-end rounded-full bg-white/10 p-1">
                          <div className="w-full rounded-full bg-[#C77A51]/80" style={{ height: height + "%" }} />
                        </div>
                      </div>
                    ))}
                  </div>
                  <p className="text-xs leading-relaxed text-[#E5C9B8]/70">
                    Start with Lagos or enter the town where your solar system will be installed. Your forecast and production estimate will appear here.
                  </p>
                </div>
              )}
            </div>
          </div>
          <div className="flex flex-col gap-3 border-t border-[#E6DFD7] bg-[#FCFAF8] px-7 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-10">
            <p className="max-w-3xl text-[10px] leading-relaxed text-[#827970]">
              *The 30-day figure extends the next seven-day average; it is not a seasonal forecast. Estimates use forecast global horizontal solar radiation and an assumed 80% system performance ratio. Actual output varies with panel tilt, orientation, shading, temperature, dust, inverter and installation quality. Energy value is not a guaranteed bill saving.
            </p>
            <Link
              href="/contact"
              className="inline-flex shrink-0 items-center gap-2 text-xs font-semibold text-[#9B512F] transition hover:text-[#71371F]"
            >
              Discuss your system <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="border-t border-[#E6DFD7] px-7 py-3 text-[10px] text-[#827970] sm:px-10">
            Weather and solar radiation data by Open-Meteo · <a href="https://open-meteo.com/" target="_blank" rel="noreferrer" className="underline underline-offset-2 hover:text-[#9B512F]">Data source and attribution</a>
          </div>
        </div>
      </div>
    </section>
  );
}
