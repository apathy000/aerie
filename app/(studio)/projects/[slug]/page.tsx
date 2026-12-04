import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProjectDetail from "../../../../components/studio/ProjectDetail";
import { projectHref, projects } from "../../../../lib/content";

const entries = projects.slice(1);
type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() { return entries.map(({ slug }) => ({ slug })); }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = entries.find(item => item.slug === slug);
  if (!project) notFound();
  return { title: project.name, description: project.description, alternates: { canonical: projectHref(project) }, openGraph: { images: [project.image] } };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = entries.find(item => item.slug === slug);
  if (!project) notFound();
  return <ProjectDetail project={project} />;
}
