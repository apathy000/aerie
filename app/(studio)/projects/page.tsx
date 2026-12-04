import type { Metadata } from "next";
import { PageIntro } from "../../../components/studio/Editorial";
import ProjectFilter from "../../../components/studio/ProjectFilter";

const description = "Eight fictional concept studies in architecture, interiors and landscape, including the original interactive Aether House.";
export const metadata: Metadata = { title: "Projects", description, alternates: { canonical: "/projects" } };

export default function ProjectsPage() {
  return <>
    <PageIntro label="Projects" description={description}>An index of <em>possibilities.</em></PageIntro>
    <section className="frame project-list" aria-label="Projects"><h2 className="sr-only">Browse the portfolio</h2><ProjectFilter /></section>
  </>;
}
