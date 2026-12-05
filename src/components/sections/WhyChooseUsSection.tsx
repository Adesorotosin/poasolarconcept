import Image from "next/image";
import Link from "next/link";
import { Check, ArrowUpRight } from "lucide-react";

interface ValueProp {
  title: string;
  description: string;
}

const valueProps: ValueProp[] = [
  {
    title: "Engineered around you",
    description:
      "Your energy needs lead the design. Not a one-size-fits-all package.",
  },
  {
    title: "Quality you can count on",
    description:
      "Carefully selected equipment, precise installation and long-term thinking.",
  },
  {
    title: "With you after switch-on",
    description:
      "Maintenance, advice and support to keep your system working for you.",
  },
];

export default function WhyChooseUsSection() {
  return (
    <section
      id="why-us"
      className="bg-[#F7F3EE] text-[#14110F] py-24 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-12 lg:gap-16">
          {/* Left Column: Feature Photo + Floating Overlay Card */}
          <div className="lg:col-span-6">
            <div className="relative aspect-[4/4.2] w-full overflow-hidden rounded-[26px] bg-[#261E19] shadow-[0_24px_60px_rgba(20,17,15,0.12)]">
              <Image
                src="/images/why-choose-us.jpg"
                alt="POA Solar engineers installing rooftop solar panels"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />

              {/* Subtle bottom vignette for badge legibility */}
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black/55 via-black/20 to-transparent"
              />

              {/* Bottom Floating Badge Card */}
              <div className="absolute inset-x-4 bottom-4 sm:inset-x-6 sm:bottom-6 rounded-2xl bg-[#1A1512]/88 backdrop-blur-md border border-white/10 px-5 py-4 sm:px-6 sm:py-4.5 shadow-[0_14px_34px_rgba(0,0,0,0.45)] flex items-center gap-4">
                {/* Copper Ring Icon */}
                <span
                  aria-hidden="true"
                  className="shrink-0 h-9 w-9 rounded-full border-[5px] border-[#8F4D2E]"
                />

                <div>
                  <p className="text-sm sm:text-base font-semibold tracking-tight text-[#F5F3F0]">
                    Built right. From day one.
                  </p>
                  <p className="text-xs sm:text-[13px] text-[#B8AFA8] mt-0.5">
                    Expert hands. Thoughtful engineering.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Copy & Value Propositions */}
          <div className="lg:col-span-6 lg:pl-4">
            <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#8A4E32] mb-4">
              / 02 — THE POA DIFFERENCE
            </p>

            <h2 className="text-4xl sm:text-5xl lg:text-[3.35rem] font-semibold tracking-[-0.03em] leading-[1.06] text-[#14110F]">
              Less downtime.
              <br />
              More living.
            </h2>

            <p className="mt-6 max-w-lg text-sm sm:text-base leading-relaxed text-[#5C5652]">
              Solar should make life simpler. We bring the expertise, the right
              technology and the care to make that happen.
            </p>

            {/* Value Propositions List */}
            <ul className="mt-9 space-y-6">
              {valueProps.map((item) => (
                <li key={item.title} className="flex items-start gap-4">
                  <span className="mt-1 shrink-0 text-[#9E5634]">
                    <Check className="h-4 w-4 stroke-[2.2]" />
                  </span>
                  <div>
                    <h3 className="text-[15px] sm:text-base font-semibold text-[#14110F]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs sm:text-[13.5px] leading-relaxed text-[#5F5954]">
                      {item.description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            {/* Dark Pill CTA */}
            <div className="mt-10">
              <Link
                href="#contact"
                className="inline-flex items-center gap-2.5 rounded-full bg-[#181513] px-6 py-3.5 text-xs sm:text-sm font-medium text-[#F5F3F0] shadow-sm hover:bg-[#C86D44] active:scale-[0.98] transition-all group"
              >
                <span>Get to know POA</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}