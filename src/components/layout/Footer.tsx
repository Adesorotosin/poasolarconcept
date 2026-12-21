import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

const exploreLinks = [
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "Why POA", href: "/about" },
  { label: "Our process", href: "/about#process" },
];

const solutionLinks = [
  { label: "Residential solar", href: "/services/residential-solar" },
  { label: "Commercial solar", href: "/services/commercial-solar" },
  { label: "Inverters & batteries", href: "/services/inverters-batteries" },
  { label: "Maintenance & consulting", href: "/services/maintenance-support" },
];

export default function Footer() {
  return (
    <footer
      className="bg-[#0B0A09] text-[#F5F3F0] pt-10 pb-10 sm:pt-12 sm:pb-12"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Top Light Pill Banner */}
        <div className="rounded-[26px] bg-[#EEEDEB] px-6 py-7 sm:px-10 sm:py-8 text-[#14110F] shadow-none">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            {/* Brand Lockup */}
            <Link href="/" className="inline-flex items-center shrink-0 group">
              <Image
                src="/images/poa-solar-logo.png"
                alt="POA Solar Concept"
                width={180}
                height={100}
                className="h-16 w-auto object-contain"
              />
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
            <div className="mt-6 flex items-center gap-3" aria-label="Social media">
              <span
                aria-label="Instagram profile link coming soon"
                title="Instagram link coming soon"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-[#C8C0B9]"
              >
                <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
                </svg>
              </span>
              <span
                aria-label="Facebook page link coming soon"
                title="Facebook link coming soon"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-[#C8C0B9]"
              >
                <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="currentColor" aria-hidden="true">
                  <path d="M13.4 21v-8h2.7l.4-3.1h-3.1v-2c0-.9.3-1.5 1.6-1.5h1.7V3.6c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.1H7.2V13H10v8h3.4Z" />
                </svg>
              </span>
            </div>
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
              href="/contact"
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