"use client";

import Link from "next/link";

/* Renders inside the studio layout (header, footer and stylesheet already present).
   app/error.tsx remains the fallback for errors in the layout itself. */
export default function StudioError({reset}:{error:Error & {digest?:string};reset:()=>void}) {
  return <div className="frame error-page">
    <p className="eyebrow">A brief interruption</p>
    <h1>We need to <em>redraw this page.</em></h1>
    <p>Something prevented this page from opening. You can try again or return to the studio.</p>
    <div className="error-actions"><button type="button" className="button button-dark" onClick={reset}>Try again</button><Link href="/" className="text-link">Return home</Link></div>
  </div>;
}
