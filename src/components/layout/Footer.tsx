import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const exploreLinks = [
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Why POA", href: "#why-us" },
  { label: "Our process", href: "#process" },
];

const solutionLinks = [
  { label: "Residential solar", href: "#services" },
  { label: "Commercial solar", href: "#services" },
  { label: "Inverters & batteries", href: "#services" },
  { label: "Maintenance & consulting", href: "#services" },
];

export default function Footer() {
  return (
    <footer
      id="contact"
      className="bg-[#0B0A09] text-[#F5F3F0] pt-10 pb-10 sm:pt-12 sm:pb-12"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Top Light Pill Banner */}
        <div className="rounded-[26px] bg-[#EEEDEB] px-6 py-7 sm:px-10 sm:py-8 text-[#14110F] shadow-[0_16px_40px_rgba(0,0,0,0.35)]">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            {/* Brand Lockup */}
            <Link href="/" className="inline-flex items-center shrink-0 group">
              <div className="flex flex-col leading-none text-[#16110E]">
                <div className="flex items-center font-black tracking-tighter text-2xl sm:text-[1.75rem]">
                  <span>PO</span>
                  <span className="relative inline-flex items-center">
                    A
                    <span
                      aria-hidden="true"
                      className="ml-0.5 inline-block h-2.5 w-2.5 rounded-full bg-[#B55E37]"
                    />
                  </span>
                </div>
                <span className="text-[7.5px] sm:text-[8px] font-extrabold tracking-[0.26em] uppercase text-[#16110E]/90 mt-0.5">
                  SOLAR CONCEPT
                </span>
                <span className="text-[5px] tracking-[0.14em] uppercase text-[#16110E]/60 mt-[1px]">
                  UNLIMITED POWER SUPPLY
                </span>
              </div>
            </Link>

            {/* Center Headline */}
            <p className="text-xl sm:text-2xl lg:text-[1.75rem] font-semibold tracking-[-0.025em] text-[#14110F] lg:text-center">
              Unlimited Power Supply.
            </p>

            {/* Right Tagline */}
            <p className="text-[10px] sm:text-[11px] font-semibold tracking-[0.2em] uppercase text-[#9E5634] lg:text-right">
              POWERING HOMES. EMPOWERING BUSINESS.
            </p>
          </div>
        </div>

        {/* Main 4-Column Footer Grid */}
        <div className="mt-14 sm:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-14 sm:pb-16">
          {/* Column 1: Brand Statement */}
          <div className="lg:col-span-5">
            <h2 className="text-xl sm:text-2xl font-semibold tracking-[-0.02em] leading-[1.2] text-white">
              Good energy.
              <br />
              For a better everyday.
            </h2>
            <p className="mt-4 max-w-xs text-xs sm:text-[13.5px] leading-relaxed text-[#7E7670]">
              Solar installation, equipment and care for homes and businesses
              across Nigeria.
            </p>
          </div>

          {/* Column 2: Explore */}
          <div className="lg:col-span-2">
            <p className="text-[10px] font-semibold tracking-[0.22em] uppercase text-[#7E7670] mb-4">
              EXPLORE
            </p>
            <ul className="space-y-3">
              {exploreLinks.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-xs sm:text-[13.5px] text-[#C8C0B9] hover:text-[#D47D54] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Solutions */}
          <div className="lg:col-span-3">
            <p className="text-[10px] font-semibold tracking-[0.22em] uppercase text-[#7E7670] mb-4">
              SOLUTIONS
            </p>
            <ul className="space-y-3">
              {solutionLinks.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-xs sm:text-[13.5px] text-[#C8C0B9] hover:text-[#D47D54] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Let's Talk */}
          <div className="lg:col-span-2">
            <p className="text-[10px] font-semibold tracking-[0.22em] uppercase text-[#7E7670] mb-4">
              LET’S TALK
            </p>
            <p className="text-base sm:text-lg font-semibold tracking-[-0.02em] leading-snug text-white">
              Your next chapter,
              <br />
              fully charged.
            </p>
            <Link
              href="#quote"
              className="mt-3.5 inline-flex items-center gap-1.5 text-xs sm:text-[13px] font-medium text-[#C46B43] hover:text-[#DC845C] transition-colors group"
            >
              <span>Start a conversation</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="pt-7 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[11px] text-[#6A635E]">
          <p>© 2026 POA Solar Concept. All rights reserved.</p>

          <div className="flex items-center gap-6">
            <Link
              href="/privacy-policy"
              className="hover:text-[#A89E96] transition-colors"
            >
              Privacy policy
            </Link>
            <Link
              href="/terms-of-service"
              className="hover:text-[#A89E96] transition-colors"
            >
              Terms of service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}