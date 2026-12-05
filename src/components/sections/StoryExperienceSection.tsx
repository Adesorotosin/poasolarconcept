"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowUpRight,
  BatteryCharging,
  Building2,
  House,
  Sun,
  Zap,
} from "lucide-react";

type Scenario = "home" | "business" | "backup";

const scenarios: Record<
  Scenario,
  { label: string; title: string; description: string; detail: string }
> = {
  home: {
    label: "A home",
    title: "Make room for the moments that matter.",
    description:
      "From the first light in the morning to the last conversation at night, a thoughtfully planned solar system can help your home feel more dependable.",
    detail: "A system designed around your household, appliances and daily routine.",
  },
  business: {
    label: "A business",
    title: "Keep your plans moving.",
    description:
      "Your workspace has its own rhythm. The right energy solution starts by understanding your operations, essential equipment and the cost of interruptions.",
    detail: "A system planned around your operating hours and business priorities.",
  },
  backup: {
    label: "Essential backup",
    title: "Keep what matters within reach.",
    description:
      "Not every space needs the same solution. Start with the essentials you want to keep running, then build a system around those priorities.",
    detail: "A practical backup plan for the loads that matter most.",
  },
};

const systemStages = [
  { label: "Capture", title: "Solar panels", icon: Sun, note: "Sunlight is captured" },
  { label: "Convert", title: "Inverter", icon: Zap, note: "Power is converted" },
  { label: "Store", title: "Battery", icon: BatteryCharging, note: "Energy can be stored" },
  { label: "Use", title: "Your space", icon: House, note: "Power where it is needed" },
];

export default function StoryExperienceSection() {
  const [scenario, setScenario] = useState<Scenario>("home");
  const active = scenarios[scenario];

  return (
    <>
      <section id="the-story" className="relative overflow-hidden bg-[#120D0A] py-24 text-[#F7F3EE] sm:py-32 lg:py-40">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-7 lg:grid-cols-12 lg:gap-16 lg:px-10">
          <div className="lg:col-span-5">
            <p className="mb-6 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#D98963] sm:text-xs">
              <span className="h-px w-8 bg-[#C86D44]" />
              02 / The everyday reality
            </p>
            <h2 className="max-w-xl text-4xl font-semibold leading-[1.04] tracking-[-0.045em] sm:text-5xl lg:text-[4.2rem]">
              Life does not pause.
              <span className="mt-2 block font-serif font-normal italic text-[#D98963]">Why should your power?</span>
            </h2>
            <p className="mt-7 max-w-lg text-sm leading-7 text-[#BEB2A9] sm:text-base">
              A workday, a family dinner, a customer waiting, a plan that cannot
              be put on hold. Reliable energy is not just about keeping the
              lights on. It is about having more freedom to get on with life.
            </p>
            <Link href="/about" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[#F0B18F] transition-colors hover:text-white">
              Get to know POA <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="relative lg:col-span-7">
            <div className="story-image-frame relative aspect-[5/4] overflow-hidden rounded-[1.6rem] bg-[#2A1D16] sm:aspect-[6/4]">
              <Image
                src="/images/why-choose-us.jpg"
                alt="Solar installation work showing the people and expertise behind a dependable energy system"
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#120D0A]/65 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4 sm:bottom-8 sm:left-8 sm:right-8">
                <p className="max-w-xs text-lg font-medium leading-snug text-white sm:text-2xl">
                  Energy should work around your life.
                </p>
                <span className="hidden rounded-full border border-white/35 bg-black/20 px-4 py-2 text-[9px] uppercase tracking-[0.2em] text-white/80 backdrop-blur sm:inline-flex">
                  The POA perspective
                </span>
              </div>
            </div>
            <div aria-hidden="true" className="pointer-events-none absolute -bottom-5 -left-5 -z-0 h-28 w-28 rounded-full border border-[#C86D44]/50 sm:-bottom-8 sm:-left-8 sm:h-40 sm:w-40" />
          </div>
        </div>
      </section>

      <section id="how-solar-works" className="relative overflow-hidden bg-[#F2EDE6] py-24 text-[#17120F] sm:py-32 lg:py-36">
        <div aria-hidden="true" className="pointer-events-none absolute -right-36 top-20 h-96 w-96 rounded-full bg-[#C86D44]/10 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-7 lg:px-10">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="mb-6 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#925334] sm:text-xs">
                <span className="h-px w-8 bg-[#C86D44]" />
                03 / The technology, made simple
              </p>
              <h2 className="max-w-3xl text-4xl font-semibold leading-[1.02] tracking-[-0.05em] sm:text-5xl lg:text-[4.4rem]">
                From sunlight
                <br />
                to <span className="font-serif font-normal italic text-[#A65A38]">your everyday.</span>
              </h2>
            </div>
            <p className="max-w-md text-sm leading-7 text-[#625850] lg:col-span-5 lg:justify-self-end lg:pb-2 sm:text-base">
              Solar is a system, not a single product. Explore the journey and
              see how the pieces work together — then choose the situation
              closest to yours.
            </p>
          </div>

          <div className="mt-12 flex flex-wrap gap-2 border-b border-[#D8CEC3] pb-5 sm:mt-16">
            {(Object.keys(scenarios) as Scenario[]).map((key) => {
              const Icon = key === "business" ? Building2 : key === "backup" ? BatteryCharging : House;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setScenario(key)}
                  aria-pressed={scenario === key}
                  className={`inline-flex items-center gap-2 rounded-full border px-5 py-3 text-xs font-semibold transition-all duration-300 sm:text-sm ${
                    scenario === key
                      ? "border-[#17120F] bg-[#17120F] text-white shadow-lg"
                      : "border-[#CFC4B8] bg-transparent text-[#5F554D] hover:border-[#A65A38] hover:text-[#17120F]"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {scenarios[key].label}
                </button>
              );
            })}
          </div>

          <div className="grid gap-12 pt-9 lg:grid-cols-12 lg:gap-16 lg:pt-12">
            <div className="lg:col-span-4">
              <div key={scenario} className="story-scenario-copy">
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#A65A38]">A solution shaped around you</p>
                <h3 className="mt-5 text-3xl font-semibold leading-[1.08] tracking-[-0.04em] sm:text-4xl">{active.title}</h3>
                <p className="mt-5 text-sm leading-7 text-[#625850] sm:text-base">{active.description}</p>
                <p className="mt-6 border-l-2 border-[#C86D44] pl-4 text-xs leading-6 text-[#766A60]">{active.detail}</p>
                <Link href="/services" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[#925334] transition-colors hover:text-[#17120F]">
                  Explore our solutions <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-8">
              <div className="relative overflow-hidden rounded-[1.5rem] border border-[#DED4C9] bg-[#E8E0D6] p-5 sm:p-8 lg:p-10">
                <div className="absolute right-0 top-0 h-56 w-56 rounded-full bg-white/50 blur-3xl" />
                <div className="relative">
                  <div className="mb-8 flex items-center justify-between gap-4">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8C7C70]">A simple view of the system</p>
                    <span className="rounded-full bg-white/70 px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.15em] text-[#925334]">01 — 04</span>
                  </div>
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-0">
                    {systemStages.map((stage, index) => {
                      const Icon = stage.icon;
                      return (
                        <div key={stage.title} className="story-system-stage relative flex flex-col items-center text-center">
                          <div className="relative flex h-20 w-20 items-center justify-center rounded-full border border-[#C86D44]/35 bg-[#F8F4EF] text-[#A65A38] shadow-[0_10px_25px_rgba(45,30,20,0.07)] sm:h-24 sm:w-24">
                            <Icon className="h-8 w-8 stroke-[1.5] sm:h-9 sm:w-9" />
                            {index < systemStages.length - 1 && (
                              <span aria-hidden="true" className="story-energy-pulse absolute -right-3 top-1/2 hidden h-1 w-6 rounded-full bg-[#C86D44] sm:block" />
                            )}
                          </div>
                          <p className="mt-4 text-[9px] font-semibold uppercase tracking-[0.18em] text-[#A65A38]">{stage.label}</p>
                          <h4 className="mt-1 text-sm font-semibold text-[#211A15] sm:text-base">{stage.title}</h4>
                          <p className="mt-1 text-[10px] text-[#7A6D62] sm:text-xs">{stage.note}</p>
                        </div>
                      );
                    })}
                  </div>
                  <div className="mt-9 flex items-center gap-3 border-t border-[#D5C9BD] pt-5">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#17120F] text-[#F7F3EE]">
                      <Zap className="h-4 w-4" />
                    </span>
                    <p className="text-xs leading-5 text-[#625850] sm:text-sm">
                      The right configuration depends on your energy use, site conditions and the loads you want to support.
                    </p>
                  </div>
                </div>
              </div>
              <p className="mt-4 text-[10px] leading-5 text-[#81746A]">
                Conceptual illustration. Actual system design and component configuration vary by project.
              </p>
            </div>
          </div>

          <div className="mt-20 flex flex-col gap-5 border-t border-[#D8CEC3] pt-8 sm:mt-28 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-2xl text-2xl font-medium leading-snug tracking-[-0.03em] sm:text-3xl">
              Better energy begins with <span className="font-serif italic text-[#A65A38]">understanding what you need.</span>
            </p>
            <Link href="/contact" className="group inline-flex shrink-0 items-center gap-3 self-start rounded-full bg-[#17120F] px-6 py-4 text-sm font-semibold text-white transition-all hover:-translate-y-1 hover:bg-[#A65A38] sm:self-auto">
              Talk to POA <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
