import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="story-hero relative isolate flex min-h-[92svh] items-end overflow-hidden bg-[#120D0A] pb-12 pt-36 text-[#F7F3EE] sm:min-h-svh sm:pb-16 lg:pb-20">
      <Image
        src="/images/hero-solar.jpg"
        alt="Solar panels capturing the last light of the day"
        fill
        priority
        sizes="100vw"
        className="story-hero-image -z-20 object-cover object-center"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(18,13,10,0.94)_0%,rgba(18,13,10,0.72)_48%,rgba(18,13,10,0.16)_100%)]" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,rgba(18,13,10,0.78)_0%,transparent_48%)]" />

      <div className="mx-auto w-full max-w-7xl px-5 sm:px-7 lg:px-10">
        <div className="max-w-4xl">
          <p className="story-hero-kicker mb-6 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.26em] text-[#E6B69D] sm:text-xs">
            <span className="h-px w-9 bg-[#C86D44]" />
            POA SOLAR CONCEPT · BUILT FOR NIGERIA
          </p>

          <h1 className="story-hero-title max-w-4xl text-[clamp(3.35rem,9vw,7.7rem)] font-semibold leading-[0.91] tracking-[-0.065em]">
            Your day
            <br />
            should never
            <br />
            <span className="font-serif font-normal italic text-[#D98963]">wait for power.</span>
          </h1>

          <div className="mt-8 flex max-w-2xl flex-col gap-7 sm:mt-10 sm:flex-row sm:items-end sm:justify-between">
            <p className="max-w-md text-sm leading-7 text-[#E1D8D1] sm:text-base">
              The work you do. The people you care for. The plans you make.
              Energy should move with you — not hold you back.
            </p>

            <div className="flex shrink-0 flex-wrap items-center gap-3">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-3 rounded-full bg-[#C86D44] px-6 py-4 text-sm font-semibold text-white shadow-[0_12px_36px_rgba(200,109,68,0.28)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#D47D54]"
              >
                Start your energy story
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
              </Link>
              <Link
                href="#the-story"
                className="inline-flex items-center gap-2 rounded-full border border-white/30 px-5 py-4 text-sm font-medium text-white transition-colors hover:border-white/70 hover:bg-white/10"
              >
                Discover how
                <ArrowDown className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-16 flex items-center justify-between border-t border-white/20 pt-5 text-[9px] font-medium uppercase tracking-[0.22em] text-white/55 sm:mt-24 sm:text-[10px]">
          <span>Designed around the way you live and work</span>
          <span className="hidden sm:block">01 / A better relationship with energy</span>
        </div>
      </div>
    </section>
  );
}
