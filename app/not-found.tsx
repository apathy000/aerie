import Link from "next/link";
import {Header,Footer} from "../components/studio/Shell";
import "./(studio)/studio.css";

export default function NotFound(){
  return <div className="studio-site">
    <a href="#main-content" className="skip-link">Skip to content</a>
    <Header />
    <main id="main-content" className="frame error-page" tabIndex={-1}>
      <p className="eyebrow">404 / Page not found</p>
      <h1>That page is not <em>part of the plan.</em></h1>
      <p>The address may have changed. Return to the studio and continue from there.</p>
      <Link href="/" className="button button-dark">Return home</Link>
    </main>
    <Footer />
  </div>;
}
