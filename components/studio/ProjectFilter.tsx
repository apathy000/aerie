"use client";

import {useState} from "react";
import {portfolio} from "../../lib/content";
import {ProjectCard} from "./Editorial";

const categories=["All projects","Architecture","Interiors","Landscape"] as const;

export default function ProjectFilter(){
  const [category,setCategory]=useState<(typeof categories)[number]>("All projects");
  const shown=portfolio.filter(project=>category==="All projects"||project.type===category);
  return <>
    <div className="exhibition-filter">
      <div className="filters" role="group" aria-label="Filter projects">{categories.map(item=><button key={item} type="button" aria-pressed={item===category} onClick={()=>setCategory(item)}>{item}</button>)}</div>
    </div>
    <p className="sr-only" role="status">{shown.length} {shown.length===1?"project":"projects"} shown</p>
    <div className="card-grid project-grid" aria-label="Concept project collection">
      {shown.map(project=><ProjectCard key={project.slug} project={project} number={portfolio.indexOf(project)+1}/>)}
    </div>
  </>;
}
