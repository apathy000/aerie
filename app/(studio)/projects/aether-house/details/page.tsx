import type { Metadata } from "next";
import ProjectDetail from "../../../../../components/studio/ProjectDetail";
import { projects } from "../../../../../lib/content";

export const metadata: Metadata = {
  title: "Aether House | Project details",
  description: projects[0].description,
  alternates: { canonical: "/projects/aether-house/details" },
  openGraph: { images: [projects[0].image] },
};

export default function AetherDetails() { return <ProjectDetail project={projects[0]} />; }
