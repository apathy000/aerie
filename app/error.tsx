"use client";

import Link from "next/link";
import {Header,Footer} from "../components/studio/Shell";
import "./(studio)/studio.css";

export default function ErrorPage({reset}:{error:Error & {digest?:string};reset:()=>void}){
  return <div className="studio-site">
    <a href="#main-content" className="skip-link">Skip to content</a>
    <Header />
    <main id="main-content" className="frame error-page" tabIndex={-1}>
      <p className="eyebrow">A brief interruption</p>
      <h1>We need to <em>redraw this page.</em></h1>
      <p>Something prevented this page from opening. You can try again or return to the studio.</p>
      <div className="error-actions"><button type="button" className="button button-dark" onClick={reset}>Try again</button><Link href="/" className="text-link">Return home</Link></div>
    </main>
    <Footer />
  </div>;
}
