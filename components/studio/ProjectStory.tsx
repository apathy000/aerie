import Link from "next/link";
import { materialHref, portfolio, projectMaterials, projects, projectHref } from "../../lib/content";
import { projectNotes } from "../../lib/collection";
import { materialSamples } from "../../lib/exhibition";
import { PageIntro } from "./Editorial";
import ProjectViews from "./ProjectViews";

type Project = (typeof projects)[number];

export default function ProjectStory({ project }: { project: Project }) {
  const others = portfolio.filter(item => item.slug !== project.slug);
  const related = [...others.filter(item => item.type === project.type), ...others.filter(item => item.type !== project.type)].slice(0, 2);
  const palette = projectMaterials(project);
  return <div className="interior-page project-detail-page" data-page-motion>
    <div className="frame">
      <div className="project-opening">
        <PageIntro label={`${project.type} / ${project.status}`} description={project.description}>{project.name}</PageIntro>
        <section className="prose project-brief">
          <h2>The brief</h2>
          <p>{project.body}</p>
        </section>
      </div>
      <ProjectViews views={project.gallery} notes={projectNotes[project.slug]} />
      <section className="project-palette" aria-label="Material palette" data-reveal>
        <p className="eyebrow">Material palette</p>
        <div>{materialSamples.filter(sample => palette.includes(sample.id)).map(sample => <Link key={sample.id} href={materialHref(sample.id)}>
          <span className="sample-chip" style={{ backgroundColor: sample.color }} aria-hidden="true" />{sample.name}
        </Link>)}</div>
      </section>
      <div className="project-closing" data-reveal>
        <section className="related-projects">
          <h2>Related projects</h2>
          <div>{related.map(item => <Link key={item.slug} href={projectHref(item)}>
            <span className="eyebrow">{item.type} · Concept</span><h3>{item.name}</h3><p>{item.description}</p>
          </Link>)}</div>
        </section>
        <Link className="button button-outline" href={`/contact?project=${project.slug}`}>Inquire about a similar project</Link>
      </div>
    </div>
  </div>;
}
