import type { Metadata } from "next";
import Experience from "../../../components/Experience";
import { projectHref, projects } from "../../../lib/content";

export const metadata: Metadata = {
  title: "Aether House | Interactive 3D study",
  description: projects[0].description,
  alternates: { canonical: projectHref(projects[0]) },
  openGraph: { images: [projects[0].image] },
};

export default function AetherHouse() {
  return <Experience />;
}
