import Link from "next/link";
import {Mark} from "../Glyph";
import Nav from "./Nav";
import FooterCallout from "./FooterCallout";

export function Header() {
  return <header className="studio-header"><div className="frame header-inner">
    <Link href="/" className="studio-brand" aria-label="AERIE home"><Mark /><span>AERIE</span></Link>
    <Nav />
  </div></header>;
}

export function Footer() {
  return <footer className="studio-footer"><div className="frame">
    <FooterCallout />
    <div className="footer-bottom">
      <Link href="/" className="studio-brand" aria-label="AERIE home"><Mark /><span>AERIE</span></Link>
      <span>Architecture &amp; interiors</span>
      <Link href="/privacy">Privacy</Link>
    </div>
  </div></footer>;
}
