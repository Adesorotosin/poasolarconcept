import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Check } from "lucide-react";
import ProcessSection from "@/components/sections/ProcessSection";
import { InteriorPage, PageHero, PageCTA, SectionHeading } from "@/components/layout/InteriorPage";

export const metadata: Metadata = { title: "About POA Solar Concept", description: "Learn about POA Solar Concept's approach to practical solar energy for homes and businesses." };

const principles = [
  ["Start with the need", "Understand the property, its energy use and what reliable power should make possible."],
  ["Design with intention", "Choose a system direction based on real requirements, not a one-size-fits-all package."],
  ["Care beyond installation", "Make room for clear handover, practical guidance and ongoing system care."],
];

export default function AboutPage() {
  return (
    <InteriorPage>
      <PageHero eyebrow="ABOUT POA / OUR APPROACH" title={<>Power should make<br /><span className="text-[#C86D44]">more possible.</span></>} description="POA Solar Concept is focused on helping homes and businesses explore practical solar energy solutions, from early planning to installation and system care." />
      <section className="bg-[#F7F3EE] px-4 py-16 sm:px-6 sm:py-24 lg:px-10">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="relative aspect-[5/4] overflow-hidden rounded-[26px] bg-[#261E19]"><Image src="/images/why-choose-us.jpg" alt="Solar installation work on a rooftop" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" /></div>
          <div><SectionHeading eyebrow="THE POA DIFFERENCE" title={<>Less guesswork.<br />More confidence.</>} description="Choosing solar is a meaningful decision. It affects how a home runs, how a business operates and how people plan for the day. Our approach is to make the process clearer and the solution more considered." /><ul className="space-y-6">{principles.map(([title, description]) => <li key={title} className="flex gap-3"><Check className="mt-1 h-4 w-4 shrink-0 text-[#9E5634]" /><div><h3 className="font-semibold">{title}</h3><p className="mt-1 text-sm leading-relaxed text-[#5C5652]">{description}</p></div></li>)}</ul><Link href="/services" className="mt-9 inline-flex items-center gap-2 rounded-full bg-[#120D0A] px-6 py-3.5 text-sm font-medium text-white hover:bg-[#C86D44]">Explore our services <ArrowUpRight className="h-4 w-4" /></Link></div>
        </div>
      </section>
      <div id="process"><ProcessSection /></div>
      <section className="bg-[#120D0A] px-4 py-16 text-white sm:px-6 sm:py-20 lg:px-10"><div className="mx-auto max-w-7xl"><SectionHeading light eyebrow="WHAT GUIDES THE WORK" title={<>Good energy.<br />Thoughtful execution.</>} description="We believe a good solar experience should be understandable at every stage: what is being designed, why components are being selected and how to care for the system once it is running." /><div className="grid gap-4 md:grid-cols-3">{["Clarity at every step", "Equipment with a purpose", "Support after switch-on"].map((item, i) => <div key={item} className="rounded-[20px] border border-white/10 bg-white/[0.04] p-6"><p className="text-xs tracking-[0.2em] text-[#D18A68]">0{i + 1}</p><h3 className="mt-6 text-xl font-semibold">{item}</h3></div>)}</div></div></section>
      <PageCTA title="Let's make your next power decision a clearer one." />
    </InteriorPage>
  );
}
