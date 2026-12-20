"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, MoveDownRight } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="story-hero relative isolate flex min-h-[92svh] items-end overflow-hidden bg-[#120D0A] pb-8 pt-36 text-[#F7F3EE] sm:min-h-svh sm:pb-12 lg:pb-14">
      <Image
        src="/images/poa-hero-solar.webp"
        alt="A Nigerian family looking towards their solar-powered home at sunset"
        fill
        priority
        sizes="100vw"
        className="story-hero-image -z-20 object-cover object-[58%_center] sm:object-center"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(18,13,10,0.76)_0%,rgba(18,13,10,0.48)_38%,rgba(18,13,10,0.12)_76%,rgba(18,13,10,0.04)_100%)]" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,rgba(18,13,10,0.78)_0%,rgba(18,13,10,0.12)_48%,rgba(18,13,10,0.08)_100%)]" />

      <div className="mx-auto w-full max-w-7xl px-5 sm:px-7 lg:px-10">
        <div className="grid items-end gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="max-w-3xl lg:col-span-8">
            <p className="story-hero-kicker mb-6 inline-flex w-fit max-w-full rounded-full border border-[#C86D44] px-4 py-2 text-[9px] font-semibold uppercase tracking-[0.2em] text-[#F0C1A8] sm:px-5 sm:py-2.5 sm:text-[10px] sm:tracking-[0.24em]">
              POA SOLAR CONCEPT / ENERGY, REIMAGINED
            </p>

            <h1 className="story-hero-title max-w-5xl text-[clamp(3.4rem,9.2vw,8.8rem)] font-semibold leading-[0.88] tracking-[-0.075em]">
              A better day
              <br />
              begins with
              <br />
              <span className="font-serif font-normal italic text-[#D98963]">better power.</span>
            </h1>

            <div className="mt-8 flex max-w-3xl flex-col gap-7 sm:mt-10 sm:flex-row sm:items-end sm:justify-between">
              <p className="max-w-md text-sm leading-7 text-[#E1D8D1] sm:text-base">
                Your home. Your business. The things that cannot wait.
                We design solar energy solutions around the way you live and work.
              </p>

              <div className="flex shrink-0 flex-wrap items-center gap-3">
                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-3 rounded-full bg-[#C86D44] px-6 py-4 text-sm font-semibold text-white shadow-[0_12px_36px_rgba(200,109,68,0.28)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#D47D54]"
                >
                  Plan your solar solution
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                </Link>
                <Link
                  href="#the-story"
                  className="inline-flex items-center gap-2 rounded-full border border-white/35 px-5 py-4 text-sm font-medium text-white transition-colors hover:border-white/70 hover:bg-white/10"
                >
                  Explore the story <ArrowDown className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>

          <div className="hidden lg:col-span-4 lg:flex lg:justify-end">
            <div className="story-hero-note max-w-[220px] border-l border-[#D98963]/70 pl-5 pb-1">
              <MoveDownRight className="mb-7 h-5 w-5 text-[#D98963]" />
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/55">A more considered approach</p>
              <p className="mt-3 font-serif text-2xl italic leading-snug text-white">
                Power that gives your plans room to move.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-16 flex items-center justify-between border-t border-white/20 pt-5 text-[9px] font-medium uppercase tracking-[0.22em] text-white/55 sm:mt-24 sm:text-[10px]">
          <span>Designed around the way you live and work</span>
          <span className="hidden sm:block">Scroll to discover <span className="ml-2 text-[#D98963]">↓</span></span>
        </div>
      </div>
    </section>
  );
}
