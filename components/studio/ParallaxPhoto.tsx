"use client";

import { useEffect, useRef } from "react";
import { Photo } from "./Editorial";

export default function ParallaxPhoto({ src, alt }: { src: string; alt: string }) {
  const container = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = container.current;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    if (!element) return;
    let frame = 0;
    function paint() {
      frame = 0;
      if (!element) return;
      const { top, bottom } = element.getBoundingClientRect();
      const travel = Math.max(0, Math.min(56, -top * .12));
      if (motion.matches) element.style.removeProperty("--parallax");
      else if (bottom > 0) element.style.setProperty("--parallax", `${travel}px`);
    }
    function queue() {
      if (!frame) frame = requestAnimationFrame(paint);
    }
    window.addEventListener("scroll", queue, { passive: true });
    motion.addEventListener("change", queue);
    queue();
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", queue);
      motion.removeEventListener("change", queue);
    };
  }, []);
  return <div className="hero-photo" ref={container}><Photo src={src} alt={alt} sizes="100vw" eager /></div>;
}
