"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";

const navLinks = [
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "Why Us", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="fixed top-5 inset-x-0 z-50 px-4 sm:px-6 lg:px-10">
      <nav
        aria-label="Primary Navigation"
        className="mx-auto max-w-7xl rounded-full bg-[#F5F3F0]/90 backdrop-blur-xl px-5 py-2.5 sm:px-7 sm:py-3 shadow-[0_12px_40px_rgba(0,0,0,0.45)] border border-white/60 transition-all"
      >
        <div className="flex items-center justify-between">
          {/* Brand Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <Image
              src="/images/poa-solar-logo.png"
              alt="POA Solar Concept"
              width={64}
              height={64}
              priority
              className="h-12 w-12 object-contain"
            />
          </Link>

          {/* Desktop Links */}
          <ul className="hidden md:flex items-center gap-8 lg:gap-10">
            {navLinks.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  aria-current={isActive(link.href) ? "page" : undefined}
                  className={`text-sm font-medium transition-colors ${
                    isActive(link.href)
                      ? "text-[#C86D44]"
                      : "text-[#1E1916]/85 hover:text-[#C86D44]"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-[#C86D44] px-5 py-2.5 text-sm font-medium text-white shadow-sm hover:bg-[#b55e37] active:scale-[0.98] transition-all group"
            >
              <span>Get a Quote</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label="Toggle navigation menu"
            className="md:hidden inline-flex items-center justify-center rounded-full p-2 text-[#16110E] hover:bg-black/5 transition-colors"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile Dropdown */}
        {mobileOpen && (
          <div id="mobile-menu" className="md:hidden mt-3 pt-3 pb-2 border-t border-black/10 flex flex-col gap-3">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="px-2 py-1.5 text-sm font-medium text-[#1E1916] hover:text-[#C86D44] transition-colors"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="mt-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#C86D44] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#b55e37] transition-colors"
            >
              <span>Get a Quote</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        )}
      </nav>
    </header>
  );
}