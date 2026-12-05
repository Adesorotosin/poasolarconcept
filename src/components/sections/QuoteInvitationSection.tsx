import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function QuoteInvitationSection() {
  return (
    <section
      id="quote"
      className="bg-[#EAE8E6] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="relative overflow-hidden rounded-[28px] bg-[#0F0D0C] px-7 py-14 sm:px-12 sm:py-16 lg:px-16 lg:py-20 shadow-[0_14px_38px_rgba(15,13,12,0.10)]">
          {/* Warm Copper Ambient Glow Behind Graphic */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-[-6%] top-1/2 -translate-y-1/2 h-[360px] w-[360px] sm:h-[440px] sm:w-[440px] rounded-full bg-[#C86D44]/20 blur-[90px]"
          />

          {/* Decorative Copper Ring & Lightning Bolt Emblem */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 sm:-right-16 lg:-right-10 top-1/2 -translate-y-1/2 opacity-35 sm:opacity-80 lg:opacity-95"
          >
            <svg
              width="460"
              height="460"
              viewBox="0 0 460 460"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-[300px] h-[300px] sm:w-[400px] sm:h-[400px] lg:w-[460px] lg:h-[460px]"
            >
              <defs>
                <linearGradient
                  id="ctaRingGradient"
                  x1="60"
                  y1="80"
                  x2="400"
                  y2="380"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop offset="0%" stopColor="#B8623B" />
                  <stop offset="55%" stopColor="#8C4829" />
                  <stop offset="100%" stopColor="#5C2E19" />
                </linearGradient>
                <linearGradient
                  id="ctaBoltGradient"
                  x1="230"
                  y1="115"
                  x2="230"
                  y2="345"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop offset="0%" stopColor="#DC8156" />
                  <stop offset="100%" stopColor="#9E4F2C" />
                </linearGradient>
              </defs>

              {/* Thick Outer Ring */}
              <circle
                cx="230"
                cy="230"
                r="186"
                stroke="url(#ctaRingGradient)"
                strokeWidth="36"
              />

              {/* Centered Sharp Lightning Bolt */}
              <path
                d="M245 112L180 236H226L212 348L282 218H236L245 112Z"
                fill="url(#ctaBoltGradient)"
              />
            </svg>
          </div>

          {/* Left Editorial Content & Buttons */}
          <div className="relative z-10 max-w-xl">
            <p className="text-[10.5px] sm:text-[11px] font-semibold tracking-[0.22em] uppercase text-[#C9A896] mb-5">
              READY FOR A BRIGHTER EVERYDAY?
            </p>

            <h2 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold tracking-[-0.03em] leading-[1.06] text-white">
              The future is{" "}
              <span className="text-[#D47D54]">bright</span>.
              <br />
              Let’s power yours.
            </h2>

            <p className="mt-5 text-sm sm:text-base leading-relaxed text-[#A89E96]">
              Tell us what you want to power. We’ll design a smarter way to do
              it.
            </p>

            {/* CTA Buttons */}
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2.5 rounded-full bg-[#B55E37] px-7 py-4 text-xs sm:text-sm font-medium text-white shadow-[0_10px_28px_rgba(181,94,55,0.3)] hover:bg-[#9E4F2C] active:scale-[0.98] transition-all group"
              >
                <span>Get a Free Solar Quote</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>

              <Link
                href="/services"
                className="inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-transparent px-7 py-4 text-xs sm:text-sm font-medium text-white hover:border-[#D47D54] hover:bg-white/[0.05] active:scale-[0.98] transition-all group"
              >
                <span>Explore Our Services</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}