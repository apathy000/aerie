"use client";

import Link from "next/link";
import type { PointerEvent, ReactNode } from "react";

export default function MagneticLink({ href, className, children }: { href: string; className: string; children: ReactNode }) {
  function move(event: PointerEvent<HTMLAnchorElement>) {
    if (event.pointerType !== "mouse" || !matchMedia("(prefers-reduced-motion: no-preference)").matches) return;
    const { left, top, width, height } = event.currentTarget.getBoundingClientRect();
    const style = event.currentTarget.style;
    style.setProperty("--magnet-x", `${(event.clientX - left - width / 2) * .12}px`);
    style.setProperty("--magnet-y", `${(event.clientY - top - height / 2) * .24}px`);
  }
  function reset(event: PointerEvent<HTMLAnchorElement>) {
    event.currentTarget.style.removeProperty("--magnet-x");
    event.currentTarget.style.removeProperty("--magnet-y");
  }
  return <Link href={href} className={className} onPointerMove={move} onPointerLeave={reset}><span>{children}</span></Link>;
}
