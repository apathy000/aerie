import Link from "next/link";

export default function StudioNotFound() {
  return <div className="frame error-page">
    <p className="eyebrow">404 / Page not found</p>
    <h1>That page is not <em>part of the plan.</em></h1>
    <p>The address may have changed. Return to the studio and continue from there.</p>
    <Link href="/" className="button button-dark">Return home</Link>
  </div>;
}
