import Link from "next/link";
import {Mark} from "../Glyph";
import Nav from "./Nav";
import MagneticLink from "./MagneticLink";
import {Photo} from "./Editorial";

export function Header() {
  return <header className="studio-header"><div className="frame header-inner">
    <Link href="/" className="studio-brand" aria-label="AERIE home"><Mark /><span>AERIE</span></Link>
    <Nav />
  </div></header>;
}

export function Footer() {
  return <footer className="studio-footer"><div className="frame">
    <div className="footer-top">
      <div><p className="eyebrow">Project inquiries</p><h2>Make room for <em>an idea.</em></h2><MagneticLink href="/contact" className="button button-light">Start a project</MagneticLink></div>
      <div className="footer-image"><Photo src="/editorial/pavilion.webp" alt="Warm evening light inside a glass pavilion" sizes="(max-width: 760px) 100vw, 40vw" /></div>
    </div>
    <div className="footer-bottom">
      <Link href="/" className="studio-brand" aria-label="AERIE home"><Mark /><span>AERIE</span></Link>
      <span>Architecture &amp; interiors</span>
      <Link href="/privacy">Privacy</Link>
    </div>
  </div></footer>;
}
