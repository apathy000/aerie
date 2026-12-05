"use client";

import { usePathname } from "next/navigation";
import { footerCopy } from "../../lib/content";
import { photos } from "../../lib/photos";
import { Photo } from "./Editorial";
import MagneticLink from "./MagneticLink";

export default function FooterCallout() {
  const path = usePathname();
  if (path === "/contact") return null;

  if (path === "/projects/aether-house/details" || path === "/projects/aether-house/model") {
    return <div className="footer-top">
      <div><p className="eyebrow">Project inquiries</p><h2>Make room for <em>an idea.</em></h2><MagneticLink href="/contact" className="button button-light">Start a project</MagneticLink></div>
      <div className="footer-image"><Photo src={photos.pavilion.src} alt="Warm evening light inside a glass pavilion" sizes="(max-width: 760px) 100vw, 40vw" /></div>
    </div>;
  }

  const area = ("/" + path.split("/")[1]) as keyof typeof footerCopy;
  const copy = footerCopy[area] ?? footerCopy["/"];
  return <div className="footer-top footer-text">
    <div><h2>{copy.title}</h2><p>{copy.text}</p></div>
    <MagneticLink href="/contact" className="button button-light">Start a project</MagneticLink>
  </div>;
}
