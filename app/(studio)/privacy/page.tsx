import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "../../../components/studio/Editorial";

const description = "How AERIE handles the information you share through its inquiry form.";
export const metadata: Metadata = { title: "Privacy", description, alternates: { canonical: "/privacy" } };

export default function PrivacyPage() {
  return <div className="interior-page privacy-page reading-page" data-page-motion>
    <PageIntro label="Privacy" description={description}>Your <em>information.</em></PageIntro>
    <div className="frame article-body prose">
      <section><h2>Information you share</h2><p>The inquiry form asks for your name, email, and the details you choose to share about your project. The consultation also asks for project type, preferred style, interior atmosphere, materials, size, budget and location. A related project or service may be included when you arrive from a project or service page.</p></section>
      <section><h2>How inquiries are handled</h2><p>We use inquiry details to review your request, reply, and discuss potential work. The site stores inquiries in a private server inbox or sends them to the configured form receiver so the studio can retrieve them. Please leave financial, identification, or other sensitive information out of your message.</p></section>
      <section><h2>Your choices</h2><p>You can browse the portfolio and use the 3D study without submitting personal details. If you want to ask about or request removal of an inquiry, get in touch through the <Link className="text-link" href="/contact">contact form</Link>.</p></section>
    </div>
  </div>;
}
