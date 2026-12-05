import Link from "next/link";
import { portfolio, projects, projectHref } from "../../lib/content";
import { PageIntro } from "./Editorial";
import Gallery from "./Gallery";
import { ResidencePlan, ResidenceSection } from "../ProjectNotes";
import MagneticLink from "./MagneticLink";

type Project = (typeof projects)[number];

export default function ProjectDetail({ project }: { project: Project }) {
  const aether = project.slug === "aether-house";
  const index=portfolio.findIndex(entry=>entry.slug===project.slug);
  const next=portfolio[(index+1)%portfolio.length];
  return <div className="interior-page project-detail-page">
    <div className="frame">
      <div className="project-opening">
        <PageIntro label={`${project.type} / ${project.status}`} description={project.description}>{project.name}</PageIntro>
        <section className="prose project-brief" aria-labelledby="brief-heading">
          <h2 id="brief-heading">The brief</h2>
          <p>{project.body}</p>
          {aether && <div className="interior-actions">
            <MagneticLink className="button button-dark" href="/projects/aether-house">Enter the 3D experience</MagneticLink>
            <Link className="text-link" href="/projects/aether-house/model">Manual model study</Link>
          </div>}
        </section>
      </div>
      <Gallery views={project.gallery} />
      <dl className="project-facts">
        <div><dt>Discipline</dt><dd>{project.type}</dd></div>
        <div><dt>Setting</dt><dd>{project.setting}</dd></div>
        <div><dt>Status</dt><dd>{project.status}</dd></div>
        {"materials" in project && <div><dt>Material palette</dt><dd>{project.materials}</dd></div>}
      </dl>
      {aether&&<section className="section-rule project-drawings">
        <h2>Plan &amp; <em>section.</em></h2>
        <div className="card-grid"><figure className="notes-figure"><ResidencePlan/><figcaption>Ground floor · Schematic plan</figcaption></figure><figure className="notes-figure"><ResidenceSection/><figcaption>Pavilions · Schematic section</figcaption></figure></div>
      </section>}
      <div className="project-closing">
        <section className="next-project"><h2 className="eyebrow">Next project</h2><Link href={projectHref(next)}>{next.name}</Link></section>
        <Link className="button button-outline" href={`/contact?project=${project.slug}`}>Inquire about a similar project</Link>
      </div>
    </div>
  </div>;
}
