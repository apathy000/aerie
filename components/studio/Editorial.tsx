import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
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
  return <Image src={src} alt={alt} sizes={eager ? sizes : `auto, ${sizes}`} fill preload={eager} loading={eager ? undefined : "lazy"} />;
}

function revealProps(index: number | undefined) {
  return index === undefined ? {} : { "data-reveal": "", style: { "--i": Math.min(4, index) } as CSSProperties };
}

export function ProjectCard({ project, number, reveal }: { project: Project; number?: number; reveal?: number }) {
  return (
    <article className="editorial-card" data-project={project.slug} {...revealProps(reveal)}>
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

export function ArticleCard({ article, reveal }: { article: Article; reveal?: number }) {
  return (
    <article className="editorial-card" {...revealProps(reveal)}>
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
