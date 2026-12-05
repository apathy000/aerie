import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro, Photo } from "../../../components/studio/Editorial";
import ConsultationForm from "../../../components/studio/ConsultationForm";
import InquiryForm from "../../../components/studio/InquiryForm";
import { contactPhoto, projects, specialties } from "../../../lib/content";

const description = "Send a message or put together a project brief for AERIE.";
export const metadata: Metadata = { title: "Project Consultation", description, alternates: { canonical: "/contact" } };
type Props = { searchParams: Promise<{ project?: string | string[]; service?: string | string[]; path?: string | string[] }> };

export default async function ContactPage({ searchParams }: Props) {
  const { project: slug, service, path } = await searchParams;
  const project = projects.find(entry => entry.slug === slug);
  const initialService = specialties.find(item => item === service) || project?.type || "General inquiry";
  const related = project && { slug: project.slug, name: project.name };
  const brief = path === "brief";
  const webhook = process.env.INQUIRY_WEBHOOK_URL;
  const unavailable = webhook ? !URL.canParse(webhook) || new URL(webhook).protocol !== "https:" : Boolean(process.env.VERCEL);
  const query = {
    ...(project && { project: project.slug }),
    ...(typeof service === "string" && specialties.includes(service) && { service }),
  };

  return <div className="interior-page contact-page" data-page-motion>
    <PageIntro label="Contact" description={unavailable ? "For project and studio inquiries." : description}>Talk to <em>the studio.</em></PageIntro>
    <div className="frame interior-contact-grid">
      <div>
        {unavailable ? <section className="contact-offline" aria-labelledby="contact-status">
          <h2 id="contact-status">Online inquiries are currently unavailable.</h2>
          <p>Both the message form and the project brief are closed to submissions.</p>
          <Link href="/projects" className="text-link">Explore the studio’s work</Link>
        </section> : <>
          <nav className="contact-paths" aria-label="Ways to contact the studio">
            <Link href={{ pathname: "/contact", query }} scroll={false} className={`button ${brief ? "button-outline" : "button-dark"}`} aria-current={!brief ? "true" : undefined}>Send a message</Link>
            <Link href={{ pathname: "/contact", query: { ...query, path: "brief" } }} scroll={false} className={`button ${brief ? "button-dark" : "button-outline"}`} aria-current={brief ? "true" : undefined}>Build a project brief</Link>
          </nav>
          <section className="contact-panel" id={brief ? "project-brief" : "standard-form"} aria-label={brief ? "Build a project brief" : "Send a message"}>
            {brief
              ? <ConsultationForm service={initialService} project={related} unavailable={false} />
              : <InquiryForm initialService={initialService} project={related} />}
          </section>
        </>}
      </div>
      <figure className="contact-portrait" data-reveal>
        <div className="interior-image"><Photo {...contactPhoto} sizes="(max-width: 680px) calc(100vw - 44px), 32vw" slot="illustration" /></div>
        <figcaption>Horizon Retreat · Architectural concept</figcaption>
      </figure>
    </div>
  </div>;
}
