import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ArrowDown } from "lucide-react";

const stats = [
  {
    value: "500+",
    label: "Installations",
    elevated: false,
  },
  {
    value: "25-Year",
    label: "Warranty",
    elevated: true,
  },
  {
    value: "24/7",
    label: "Power",
    elevated: false,
  },
];

export default function HeroSection() {
  return (
    <section className="relative min-h-svh overflow-hidden bg-[#120D0A] text-[#F5F3F0] pt-32 pb-10 sm:pt-36 lg:pt-40 flex flex-col justify-between">
      {/* Ambient Warm Radial Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/4 right-[-10%] h-[560px] w-[560px] rounded-full bg-[#C86D44]/15 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-[-8%] h-[420px] w-[420px] rounded-full bg-[#C86D44]/8 blur-[120px]"
      />

      {/* Main Content Container */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10 my-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-12 lg:gap-8">
          {/* Left Column: Copy & CTAs */}
          <div className="lg:col-span-6 flex flex-col items-start [&>*]:animate-fade-up">
            <p className="text-[11px] sm:text-xs font-medium tracking-[0.22em] uppercase text-[#A89E96] mb-5">
              BUILT FOR NIGERIA. POWERED BY THE SUN.
            </p>

            <h1 className="font-bold tracking-[-0.03em] leading-[1.03] text-5xl sm:text-6xl xl:text-[4.5rem]">
              <span className="block text-[#C86D44]">Unlimited</span>
              <span className="block text-[#F5F3F0]">Power. Zero</span>
              <span className="block text-[#F5F3F0]">Limits.</span>
            </h1>

            <p className="mt-6 max-w-md text-base sm:text-lg leading-relaxed text-[#B8AFA8]">
              Smart solar for homes and businesses across Nigeria.
            </p>

            {/* CTA Buttons */}
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-3 rounded-full bg-[#C86D44] px-7 py-4 text-sm sm:text-base font-medium text-white shadow-[0_10px_30px_rgba(200,109,68,0.3)] hover:bg-[#b55e37] active:scale-[0.98] transition-all group"
              >
                <span>Get a Free Solar Quote</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>

              <Link
                href="#projects"
                className="inline-flex items-center gap-3 rounded-full border border-white/25 bg-transparent px-7 py-4 text-sm sm:text-base font-medium text-[#F5F3F0] hover:border-[#C86D44] hover:bg-white/[0.04] active:scale-[0.98] transition-all group"
              >
                <span>See Our Projects</span>
                <ArrowUpRight className="h-4 w-4 text-[#C86D44] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </div>

          {/* Right Column: Visual Showcase & Staggered Stats */}
          <div className="lg:col-span-6 relative flex flex-col items-center">
            {/* Visual Composition Wrapper */}
            <div className="relative w-full max-w-[540px] pt-4 pb-6">
              {/* Warm Copper Decorative Ring Behind Image */}
              <div
                aria-hidden="true"
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-[54%] h-[330px] w-[330px] sm:h-[430px] sm:w-[430px] rounded-full border-[38px] sm:border-[52px] border-[#C86D44]/40 pointer-events-none"
              />

              {/* Tilted Hero Solar Card */}
              <div className="hero-image-reveal relative z-10 mx-auto w-full aspect-[4/3] rounded-2xl overflow-hidden shadow-[0_28px_60px_rgba(0,0,0,0.65)] bg-[#1D1511]">
                <Image
                  src="/images/hero-solar.jpg"
                  alt="Residential rooftop solar panel installation at sunset"
                  fill
                  priority
                  className="object-cover object-center scale-[1.21]"
                  sizes="(max-width: 768px) 92vw, 500px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#120D0A]/45 via-transparent to-transparent" />
              </div>

              {/* Overlapping Lightning Bolt SVG Accent */}
              <div
                aria-hidden="true"
                className="hero-bolt-float pointer-events-none absolute -top-5 right-0 sm:-top-6 sm:right-1 z-20 drop-shadow-[0_14px_28px_rgba(200,109,68,0.45)]"
              >
                <svg
                  width="116"
                  height="196"
                  viewBox="0 0 116 196"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-20 h-36 sm:w-28 sm:h-48"
                >
                  <defs>
                    <linearGradient
                      id="boltGradient"
                      x1="58"
                      y1="0"
                      x2="58"
                      y2="196"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop offset="0%" stopColor="#F5C3A8" />
                      <stop offset="50%" stopColor="#D77C52" />
                      <stop offset="100%" stopColor="#9C4D2B" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M68 4L8 106H55L44 192L108 86H61L68 4Z"
                    fill="url(#boltGradient)"
                    stroke="#F8D5C1"
                    strokeWidth="2"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </div>

            {/* Staggered Metric Cards */}
            <div className="hero-stats relative z-20 -mt-6 sm:-mt-8 w-full max-w-[560px] grid grid-cols-3 gap-3 sm:gap-4 items-end">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className={`rounded-2xl border backdrop-blur-md px-4 py-5 sm:px-6 sm:py-6 transition-transform duration-300 hover:-translate-y-1 ${
                    stat.elevated
                      ? "-translate-y-3 sm:-translate-y-5 bg-[#2A1D16]/90 border-[#C86D44]/30 shadow-[0_16px_36px_rgba(0,0,0,0.55)]"
                      : "bg-[#1A130F]/85 border-white/10 shadow-[0_12px_28px_rgba(0,0,0,0.45)]"
                  }`}
                >
                  <div className="text-xl sm:text-2xl lg:text-[1.7rem] font-bold tracking-tight text-[#F5F3F0]">
                    {stat.value}
                  </div>
                  <div className="mt-1 text-xs sm:text-sm text-[#A89E96]">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Hero Micro-Bar */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10 pt-12 sm:pt-16">
        <div className="flex items-center justify-between text-[10px] sm:text-xs tracking-[0.2em] uppercase text-[#7E746D]">
          <span>CLEAN ENERGY. UNCOMPROMISING FREEDOM.</span>
          <a
            href="#services"
            className="inline-flex items-center gap-2 hover:text-[#C86D44] transition-colors"
          >
            <span>SCROLL TO EXPLORE</span>
            <ArrowDown className="h-3.5 w-3.5 text-[#C86D44]" />
          </a>
        </div>
      </div>
    </section>
  );
}