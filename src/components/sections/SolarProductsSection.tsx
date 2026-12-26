"use client";

import { ArrowUpRight, BatteryCharging, Cable, Sun, Zap } from "lucide-react";
import Link from "next/link";

const categories = [
  { title: "Solar panels", copy: "Explore panel options for homes, businesses and larger installations.", icon: Sun },
  { title: "Inverters", copy: "Find inverter solutions for reliable power conversion and backup.", icon: Zap },
  { title: "Batteries", copy: "Discover energy storage options for the backup duration you need.", icon: BatteryCharging },
  { title: "Accessories", copy: "The supporting components that help bring a solar system together.", icon: Cable },
];

export default function SolarProductsSection() {
  return (
    <section id="solar-products" className="bg-[#F7F3EE] px-4 py-20 text-[#14110F] sm:px-6 sm:py-24 lg:px-10 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="mb-5 inline-flex rounded-full border border-[#C86D44] px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8A4E32]">THE RIGHT COMPONENTS MATTER</p>
            <h2 className="text-4xl font-semibold leading-[1.06] tracking-[-0.04em] sm:text-5xl">Explore the building blocks of better power.</h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#6B625B]">Browse the main product categories POA can help you source and specify. Availability and pricing are confirmed when you enquire.</p>
        </div>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map(({ title, copy, icon: Icon }, index) => (
            <article key={title} className="group flex min-h-[260px] flex-col rounded-[22px] border border-[#E3DAD0] bg-white p-6 transition-colors hover:border-[#C86D44] sm:p-7">
              <div className="flex items-center justify-between">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F4E9E1] text-[#A65A35]"><Icon className="h-5 w-5" /></span>
                <span className="text-[10px] font-semibold tracking-[0.16em] text-[#A99D93]">0{index + 1}</span>
              </div>
              <h3 className="mt-9 text-xl font-semibold">{title}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-[#746A62]">{copy}</p>
              <p className="mt-6 text-xs font-semibold text-[#9E5634]">Price on request</p>
            </article>
          ))}
        </div>
        <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-[22px] bg-[#120D0A] p-7 text-white sm:flex-row sm:items-center sm:p-9">
          <div><p className="text-lg font-semibold">Looking for a particular product?</p><p className="mt-1 text-sm text-[#C9BEB6]">Tell us what you need and we’ll help you explore suitable options.</p></div>
          <Link href="/contact" className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#C86D44] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#AD5935]">Enquire about products <ArrowUpRight className="h-4 w-4" /></Link>
        </div>
      </div>
    </section>
  );
}
