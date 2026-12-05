"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

type AudienceType = "home" | "business";

const MIN_SPEND = 20_000;
const MAX_SPEND = 500_000;
const STEP_SPEND = 5_000;
const OFFSET_RATE = 0.7;

function formatNaira(amount: number): string {
  return `₦${Math.round(amount).toLocaleString("en-NG")}`;
}

export default function SavingsCalculatorSection() {
  const [audience, setAudience] = useState<AudienceType>("home");
  const [monthlySpend, setMonthlySpend] = useState<number>(120_000);

  const handleAudienceChange = (nextAudience: AudienceType) => {
    setAudience(nextAudience);
    // Keep ₦120,000 as the default home example, or bump default when switching to business if untouched
    if (nextAudience === "business" && monthlySpend === 120_000) {
      setMonthlySpend(250_000);
    } else if (nextAudience === "home" && monthlySpend === 250_000) {
      setMonthlySpend(120_000);
    }
  };

  const monthlySavings = Math.round(monthlySpend * OFFSET_RATE);
  const annualSavings = monthlySavings * 12;
  const progressPercent =
    ((monthlySpend - MIN_SPEND) / (MAX_SPEND - MIN_SPEND)) * 100;

  return (
    <section
      id="calculator"
      className="bg-[#F7F3EE] text-[#14110F] py-24 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Top Header Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 lg:gap-12 mb-14 sm:mb-16">
          <div className="max-w-xl">
            <p className="mb-5 inline-flex w-fit max-w-full rounded-full border border-[#C86D44] px-4 py-2 text-[9px] font-semibold uppercase tracking-[0.18em] text-[#8A4E32] sm:px-5 sm:py-2.5 sm:text-[10px] sm:tracking-[0.2em]">
              WHEN THE NUMBERS START TO MAKE SENSE
            </p>
            <h2 className="text-4xl sm:text-5xl lg:text-[3.35rem] font-semibold tracking-[-0.03em] leading-[1.06] text-[#14110F]">
              Less spent on power.
              <br />
              More for everything else.
            </h2>
          </div>

          <p className="max-w-sm text-sm sm:text-[15px] leading-relaxed text-[#5C5652] lg:pb-1">
            Your sunlight has value. Get a first look at what switching to solar
            could mean for your budget.
          </p>
        </div>

        {/* Split Interactive Calculator Card */}
        <div className="overflow-hidden rounded-[26px] border border-[#E6DFD7] bg-white shadow-[0_12px_36px_rgba(20,17,15,0.035)] grid grid-cols-1 lg:grid-cols-12">
          {/* Left Panel: Controls */}
          <div className="lg:col-span-7 p-7 sm:p-10 lg:p-12 flex flex-col justify-between">
            <div>
              {/* Card Title + EXAMPLE Pill */}
              <div className="flex items-center justify-between gap-4 mb-7">
                <h3 className="text-2xl sm:text-[1.7rem] font-semibold tracking-[-0.02em] text-[#14110F]">
                  Your power. Your potential.
                </h3>
                <span className="shrink-0 rounded-full bg-[#F3EFEA] px-3.5 py-1.5 text-[10px] font-semibold tracking-[0.16em] uppercase text-[#6E6761]">
                  EXAMPLE
                </span>
              </div>

              {/* Segmented Audience Toggle */}
              <div
                role="tablist"
                aria-label="Property type"
                className="grid grid-cols-2 rounded-full bg-[#F5F1EC] p-1.5 mb-9"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={audience === "home"}
                  onClick={() => handleAudienceChange("home")}
                  className={`rounded-full py-3 px-4 text-xs sm:text-sm font-medium transition-all duration-200 ${
                    audience === "home"
                      ? "bg-[#0F0D0C] text-white shadow-sm"
                      : "text-[#5C5652] hover:text-[#14110F]"
                  }`}
                >
                  For my home
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={audience === "business"}
                  onClick={() => handleAudienceChange("business")}
                  className={`rounded-full py-3 px-4 text-xs sm:text-sm font-medium transition-all duration-200 ${
                    audience === "business"
                      ? "bg-[#0F0D0C] text-white shadow-sm"
                      : "text-[#5C5652] hover:text-[#14110F]"
                  }`}
                >
                  For my business
                </button>
              </div>

              {/* Monthly Spend Display */}
              <div className="mb-4">
                <label
                  htmlFor="monthly-spend-slider"
                  className="block text-xs sm:text-[13px] font-medium text-[#6B645E] mb-2"
                >
                  Monthly electricity &amp; generator spend
                </label>

                <div className="flex items-baseline justify-between gap-4">
                  <span className="text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold tracking-tight text-[#14110F]">
                    {formatNaira(monthlySpend)}
                  </span>
                  <span className="text-xs sm:text-[13px] text-[#7A726C]">
                    per month
                  </span>
                </div>
              </div>

              {/* Custom Range Slider */}
              <div className="relative pt-2 pb-1">
                <div className="group relative flex items-center h-5">
                  {/* Track Background */}
                  <div className="w-full h-1.5 rounded-full bg-[#E8E2DC] overflow-hidden">
                    <div
                      className="h-full bg-[#B55E37] rounded-full transition-all duration-75"
                      style={{ width: `${progressPercent}%` }}
                    />
                  </div>

                  {/* Custom Circular Thumb Indicator */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute h-4 w-4 -translate-x-1/2 rounded-full bg-white border-[3px] border-[#B55E37] shadow-sm transition-all duration-75 group-has-[:focus-visible]:ring-4 group-has-[:focus-visible]:ring-[#B55E37]/30"
                    style={{ left: `${progressPercent}%` }}
                  />

                  {/* Accessible Native Range Input Overlay */}
                  <input
                    id="monthly-spend-slider"
                    type="range"
                    min={MIN_SPEND}
                    max={MAX_SPEND}
                    step={STEP_SPEND}
                    value={monthlySpend}
                    onChange={(e) => setMonthlySpend(Number(e.target.value))}
                    aria-label="Monthly electricity and generator spend in Naira"
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  />
                </div>

                {/* Min / Max Bounds */}
                <div className="mt-2 flex items-center justify-between text-[11px] font-medium text-[#7A726C]">
                  <span>₦20,000</span>
                  <span>₦500,000</span>
                </div>
              </div>
            </div>

            {/* Bottom CTA Button */}
            <div className="mt-9 pt-2">
              <Link
                href="/contact"
                className="inline-flex items-center gap-3 rounded-full bg-[#B55E37] px-7 py-4 text-xs sm:text-sm font-medium text-white shadow-[0_10px_26px_rgba(181,94,55,0.28)] hover:bg-[#9E4F2C] active:scale-[0.98] transition-all group"
              >
                <span>Get My Personalised Estimate</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </div>

          {/* Right Panel: Roasted Copper Savings Output */}
          <div className="lg:col-span-5 bg-[#744126] text-[#F7F3EE] p-7 sm:p-10 lg:p-12 flex flex-col justify-between">
            <div>
              <p className="text-[10.5px] font-semibold tracking-[0.2em] uppercase text-[#E5C9B8]/80 mb-5">
                WHAT IF SOLAR OFFSET 70%?
              </p>

              <div className="text-4xl sm:text-5xl lg:text-[3.1rem] font-semibold tracking-tight text-white">
                {formatNaira(annualSavings)}
              </div>
              <p className="mt-1.5 text-xs sm:text-sm text-[#E5C9B8]/85">
                illustrative annual savings
              </p>

              {/* Divider */}
              <hr className="my-7 border-white/15" />

              {/* Monthly Breakdown Row */}
              <div className="flex items-center justify-between gap-4">
                <span className="text-xs sm:text-sm text-[#E5C9B8]/85">
                  Every month
                </span>
                <span className="text-xl sm:text-2xl font-semibold tracking-tight text-white">
                  {formatNaira(monthlySavings)}
                </span>
              </div>
            </div>

            {/* Bottom Editorial Note & Disclaimer */}
            <div className="mt-10 pt-2">
              <p className="text-xl sm:text-[1.4rem] font-medium leading-snug tracking-[-0.01em] text-[#F7F3EE]">
                Imagine what you could do
                <br />
                with that energy.
              </p>

              <p className="mt-5 text-[11px] leading-relaxed text-[#E5C9B8]/70">
                Example only: {formatNaira(monthlySpend)} × 70% × 12. Actual
                savings depend on your usage, system and site assessment.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}