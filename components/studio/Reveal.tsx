"use client";

import { useEffect } from "react";

let observer: IntersectionObserver | undefined;

export default function Reveal() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || !window.IntersectionObserver) return;
    observer ??= new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.intersectionRatio < .15) continue;
        entry.target.classList.add("is-in");
        observer?.unobserve(entry.target);
      }
    }, { threshold: .15, rootMargin: "0px 0px -8% 0px" });

    const elements = document.querySelectorAll("[data-reveal]");
    for (const element of elements) {
      element.setAttribute("data-reveal-ready", "");
      observer.observe(element);
    }
    return () => {
      for (const element of elements) {
        observer?.unobserve(element);
        element.removeAttribute("data-reveal-ready");
      }
    };
  }, []);

  return null;
}
