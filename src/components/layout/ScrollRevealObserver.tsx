"use client";

import { useEffect } from "react";

export default function ScrollRevealObserver() {
  useEffect(() => {
    const targets = document.querySelectorAll<HTMLElement>(
      "main section[id] > div.mx-auto"
    );

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          const element = entry.target as HTMLElement;
          element.classList.add("is-visible");
          observer.unobserve(element);
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -48px 0px",
      }
    );

    targets.forEach((element) => {
      Array.from(element.children).forEach((child, index) => {
        (child as HTMLElement).style.setProperty(
          "--reveal-delay",
          `${Math.min(index * 75, 300)}ms`
        );
      });

      element.classList.add("scroll-reveal", "is-ready");
      observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  return null;
}
