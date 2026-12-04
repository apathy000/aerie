import Image from "next/image";
import Link from "next/link";
import { articleHref, articles, projectHref, projects } from "../../lib/content";

type Project = (typeof projects)[number];
type Article = (typeof articles)[number];

export function PageIntro({ label, children, description }: { label: string; children: React.ReactNode; description: string }) {
  return (
    <header className="frame page-intro">
      <p className="eyebrow">{label}</p>
      <h1>{children}</h1>
      <p className="intro-description">{description}</p>
    </header>
  );
}

export function Photo({ src, alt, sizes, eager }: { src: string; alt: string; sizes: string; eager?: boolean }) {
  return <Image src={src} alt={alt} sizes={sizes} fill preload={eager} />;
}

export function ProjectCard({ project, number }: { project: Project; number?: number }) {
  return (
    <article className="editorial-card" data-project={project.slug}>
      <Link href={projectHref(project)} className="card-link">
        <div className="card-photo"><Photo src={project.image} alt={project.alt} sizes="(max-width: 680px) 100vw, 50vw" /></div>
        <div className="card-copy">
          <p className="eyebrow">{number!==undefined&&<span>{String(number).padStart(2,"0")} / </span>}{project.type}</p>
          <h3>{project.name}</h3>
          <p>{project.description}</p>
        </div>
      </Link>
    </article>
  );
}

export function ArticleCard({ article }: { article: Article }) {
  return (
    <article className="editorial-card">
      <Link href={articleHref(article)} className="card-link">
        <div className="card-photo"><Photo src={article.image} alt={article.alt} sizes="(max-width: 680px) 100vw, 50vw" /></div>
        <div className="card-copy">
          <p className="eyebrow">{article.topic}</p>
          <h3>{article.title}</h3>
          <p>{article.summary}</p>
        </div>
      </Link>
    </article>
  );
}
