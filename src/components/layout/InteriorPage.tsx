import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export function PageHero({ eyebrow, title, description }: { eyebrow: string; title: ReactNode; description: string }) {
  return (
    <section className="relative overflow-hidden bg-[#120D0A] pb-16 pt-36 text-[#F5F3F0] sm:pb-20 sm:pt-40 lg:pb-24">
      <div aria-hidden="true" className="pointer-events-none absolute -right-24 top-16 h-80 w-80 rounded-full bg-[#C86D44]/15 blur-[100px]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#D18A68] sm:text-[11px]">{eyebrow}</p>
        <h1 className="max-w-4xl text-4xl font-semibold leading-[1.06] tracking-[-0.04em] sm:text-5xl lg:text-7xl">{title}</h1>
        <p className="mt-6 max-w-2xl text-sm leading-relaxed text-[#B8AFA8] sm:text-base">{description}</p>
      </div>
    </section>
  );
}

export function InteriorPage({ children }: { children: ReactNode }) {
  return <main className="min-h-screen bg-[#F7F3EE] text-[#14110F] selection:bg-[#C86D44] selection:text-white"><Navbar />{children}<Footer /></main>;
}

export function SectionHeading({ eyebrow, title, description, light = false }: { eyebrow: string; title: ReactNode; description?: string; light?: boolean }) {
  return (
    <div className="mb-10 max-w-2xl sm:mb-14">
      <p className={`mb-4 text-[10px] font-semibold uppercase tracking-[0.2em] ${light ? "text-[#D18A68]" : "text-[#9E5634]"}`}>{eyebrow}</p>
      <h2 className={`text-3xl font-semibold leading-[1.08] tracking-[-0.035em] sm:text-4xl lg:text-5xl ${light ? "text-white" : "text-[#14110F]"}`}>{title}</h2>
      {description && <p className={`mt-5 max-w-xl text-sm leading-relaxed sm:text-base ${light ? "text-[#B8AFA8]" : "text-[#5C5652]"}`}>{description}</p>}
    </div>
  );
}

export function PageCTA({ title = "Ready to explore a better way to power your space?", description = "Tell us what you need to power and start a conversation about a solar solution that fits." }: { title?: string; description?: string }) {
  return (
    <section className="bg-[#EAE8E6] px-4 py-16 sm:px-6 sm:py-20 lg:px-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-7 rounded-[26px] bg-[#120D0A] px-7 py-10 text-white sm:px-10 sm:py-14 lg:flex-row lg:items-end lg:justify-between lg:px-14">
        <div className="max-w-2xl">
          <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#D18A68]">LET'S MAKE IT PRACTICAL</p>
          <h2 className="text-3xl font-semibold leading-tight tracking-[-0.03em] sm:text-4xl">{title}</h2>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#B8AFA8]">{description}</p>
        </div>
        <Link href="/contact" className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#C86D44] px-6 py-3.5 text-sm font-medium text-white transition hover:bg-[#B55E37]">Talk to our team <ArrowUpRight className="h-4 w-4" /></Link>
      </div>
    </section>
  );
}
