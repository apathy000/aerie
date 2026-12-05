"use client";

import Link from "next/link";
import { useState } from "react";
import { portfolio, projectHref } from "../../lib/content";
import { Photo } from "./Editorial";

const categories=["All projects","Architecture","Interiors","Landscape"] as const;

export default function ProjectFilter(){
  const [category,setCategory]=useState<(typeof categories)[number]>("All projects");
  const [feature, ...projects] = portfolio;
  const showFeature = category === "All projects" || category === feature.type;
  const shown = projects.filter(project => category === "All projects" || project.type === category);
  const total = shown.length + Number(showFeature);
  return <>
    <div className="exhibition-filter">
      <div className="filters" role="group" aria-label="Filter projects">{categories.map(item=><button key={item} type="button" aria-pressed={item===category} onClick={()=>setCategory(item)}>{item}</button>)}</div>
    </div>
    <p className="sr-only" role="status">{total} {total === 1 ? "project" : "projects"} shown</p>
    <div className="project-grid" aria-label="Concept project collection">
    {showFeature && <article className="project-feature" data-reveal>
      <div className="interior-image"><Photo src={feature.image} alt={feature.alt} sizes="(max-width: 680px) calc(100vw - 44px), 49vw" slot="modelFeature" /></div>
      <div className="project-feature-copy">
        <p className="eyebrow">{feature.type} · Concept</p>
        <h2>{feature.name}</h2>
        <p>{feature.description}</p>
        <div className="interior-actions">
          <Link href={projectHref(feature)} className="button button-dark">Enter the experience</Link>
          <Link href="/projects/aether-house/details" className="text-link">Project details</Link>
        </div>
      </div>
    </article>}
      {shown.map(project => <article className="editorial-card" data-project={project.slug} data-reveal key={project.slug}>
        <Link href={projectHref(project)} className="card-link">
          <div className="card-copy">
            <p className="eyebrow">{project.type} · Concept</p>
            <h3>{project.name}</h3>
          </div>
          <div className="card-photo"><Photo src={project.image} alt={project.alt} sizes="(max-width: 540px) calc(100vw - 44px), (max-width: 940px) 44vw, 29vw" slot="card" /></div>
        </Link>
      </article>)}
    </div>
  </>;
}
