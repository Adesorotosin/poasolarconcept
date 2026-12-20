"use client";

import { useEffect, useState } from "react";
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

  useEffect(() => {
    if (!mobileOpen) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };

    document.addEventListener("keydown", closeOnEscape);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <>
      <header className="fixed top-3 inset-x-0 z-50 px-3 sm:top-5 sm:px-6 lg:px-10">
        <nav
          aria-label="Primary Navigation"
          className="mx-auto max-w-7xl rounded-full border border-white/60 bg-[#F5F3F0]/95 px-4 py-2.5 backdrop-blur-xl sm:px-7 sm:py-3"
        >
          <div className="flex items-center justify-between">
            <Link href="/" aria-label="POA Solar Concept home" className="flex items-center">
              <Image
                src="/images/poa-solar-logo.png"
                alt="POA Solar Concept"
                width={64}
                height={64}
                priority
                className="h-10 w-10 object-contain sm:h-12 sm:w-12"
              />
            </Link>

            <ul className="hidden items-center gap-8 md:flex lg:gap-10">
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

            <div className="hidden items-center md:flex">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 rounded-full bg-[#C86D44] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#b55e37]"
              >
                <span>Get a Quote</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              aria-label="Open navigation menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[#16110E] transition-colors hover:bg-black/5 md:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </nav>
      </header>

      {mobileOpen && (
        <div
          id="mobile-menu"
          className="fixed inset-0 z-[60] flex min-h-[100svh] flex-col bg-[#F5F3F0] text-[#17120F] md:hidden"
        >
          <div className="flex items-center justify-between border-b border-[#211912]/10 px-5 py-4">
            <Link
              href="/"
              aria-label="POA Solar Concept home"
              onClick={() => setMobileOpen(false)}
              className="flex items-center"
            >
              <Image
                src="/images/poa-solar-logo.png"
                alt="POA Solar Concept"
                width={64}
                height={64}
                className="h-11 w-11 object-contain"
              />
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close navigation menu"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#211912]/15 text-[#17120F] transition-colors hover:bg-[#EAE3DC]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="flex flex-1 flex-col justify-between px-6 pb-8 pt-10 sm:px-10 sm:pt-14">
            <div>
              <p className="mb-7 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#9E5634]">
                Explore POA Solar Concept
              </p>
              <nav aria-label="Mobile Navigation">
                <ul className="space-y-1">
                  {navLinks.map((link, index) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        onClick={() => setMobileOpen(false)}
                        aria-current={isActive(link.href) ? "page" : undefined}
                        className={`flex items-center justify-between border-b border-[#211912]/10 py-4 text-[clamp(2rem,8vw,3.25rem)] font-medium leading-none tracking-[-0.055em] transition-colors ${
                          isActive(link.href)
                            ? "text-[#C86D44]"
                            : "text-[#211912] hover:text-[#C86D44]"
                        }`}
                      >
                        <span>{link.label}</span>
                        <span className="text-sm font-normal tracking-normal text-[#A59A91]">
                          0{index + 1}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>

            <div className="pt-10">
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="group flex w-full items-center justify-between rounded-full bg-[#C86D44] px-6 py-4 text-base font-medium text-white transition-colors hover:bg-[#b55e37]"
              >
                <span>Get a Quote</span>
                <ArrowUpRight className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
              <p className="mt-5 text-[10px] font-medium uppercase tracking-[0.2em] text-[#8D8279]">
                Designed for life. Built to last.
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
