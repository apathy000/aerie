import Link from "next/link";
import { portfolio, projects, projectHref } from "../../lib/content";
import { PageIntro } from "./Editorial";
import ProjectViews from "./ProjectViews";

type Project = (typeof projects)[number];

export default function ProjectStory({ project }: { project: Project }) {
  const index = portfolio.findIndex(item => item.slug === project.slug);
  const next = portfolio[(index + 1) % portfolio.length];
  return <div className="interior-page project-detail-page">
    <div className="frame">
      <div className="project-opening">
        <PageIntro label={`${project.type} / ${project.status}`} description={project.description}>{project.name}</PageIntro>
        <section className="prose project-brief">
          <h2>The brief</h2>
          <p>{project.body}</p>
        </section>
      </div>
      <ProjectViews views={project.gallery} />
      <div className="project-closing">
        <section className="next-project"><h2 className="eyebrow">Next project</h2><Link href={projectHref(next)}>{next.name}</Link></section>
        <Link className="button button-outline" href={`/contact?project=${project.slug}`}>Inquire about a similar project</Link>
      </div>
    </div>
  </div>;
}
