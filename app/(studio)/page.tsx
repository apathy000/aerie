import type {Metadata} from "next";
import Link from "next/link";
import {ArticleCard,Photo,ProjectCard} from "../../components/studio/Editorial";
import HeroModel from "../../components/studio/HeroModel";
import MagneticLink from "../../components/studio/MagneticLink";
import ParallaxPhoto from "../../components/studio/ParallaxPhoto";
import {portfolio,services,studioDescription} from "../../lib/content";
import {journalEdition} from "../../lib/collection";
import {materialSamples,stages} from "../../lib/exhibition";
import Drawing from "../../components/studio/Drawing";
import Reveal from "../../components/studio/Reveal";

export const metadata:Metadata={title:{absolute:"AERIE — Beyond Space. Beyond Form."},alternates:{canonical:"/"}};

export default function Home(){
  return <>
    <section className="home-hero exhibition-opening">
      <ParallaxPhoto src="/scene/alpine-air.webp" alt="" />
      <div className="frame hero-content">
        <p className="eyebrow">AERIE / Architecture &amp; interiors</p>
        <h1><span className="sr-only">AERIE — </span>Beyond Space.<br/><em>Beyond Form.</em></h1>
        <p>Architecture shaped by nature, light and human experience.</p>
        <div className="hero-actions">
          <MagneticLink href="/projects/aether-house" className="button button-light">Enter the Experience</MagneticLink>
          <Link href="/projects" className="text-link">Explore Our Projects</Link>
        </div>
      </div>
      <HeroModel />
    </section>

    <section className="frame section editorial-split home-intro">
      <div data-reveal><p className="eyebrow">The studio</p><h2>Grounded in <em>place.</em></h2></div>
      <div><p>{studioDescription} We follow the clues a site gives us and work at every scale, from the ground plane to the way a handle meets the hand.</p><Link className="text-link" href="/studio">Meet AERIE</Link></div>
    </section>

    <section className="frame section section-rule">
      <div className="section-heading" data-reveal><div><p className="eyebrow">Project index / 01–08</p><h2>Selected <em>work.</em></h2></div><Link className="text-link" href="/projects">View the full collection</Link></div>
      <div className="card-grid project-grid home-projects">{[0,1,2].map(i=><ProjectCard key={portfolio[i].slug} project={portfolio[i]} number={i+1} reveal={i} />)}</div>
    </section>

    <section className="dark-band philosophy"><div className="frame section editorial-split">
      <div data-reveal><p className="eyebrow">Architectural philosophy</p><h2>Draw the <em>space between.</em></h2><p>Between a building and its site are the details that make it feel at home. A sheltered terrace, a staircase in filtered light, and a wall that stays cool all begin on the drawing board.</p><Link className="text-link" href="/studio">Read our manifesto</Link></div>
      <Drawing/>
    </div></section>

    <section className="frame section material-feature">
      <div className="material-highlight">{materialSamples.slice(0,3).map(sample=><div key={sample.id}><Photo src={`/materials/${sample.id}.webp`} alt={`${sample.name} texture study`} sizes="25vw"/></div>)}</div>
      <div className="prose" data-reveal><p className="eyebrow">Materials / 01</p><h2>In good <em>material.</em></h2><p>Look at grain, tone and texture at a scale where the differences matter. Examine seven surfaces and see where each one works.</p><Link className="text-link" href="/materials">Enter the material laboratory</Link></div>
    </section>

    <section className="frame section editorial-split section-rule">
      <div data-reveal><p className="eyebrow">Services</p><h2>From site <em>to interior.</em></h2><Link className="text-link" href="/services">Explore all services</Link></div>
      <div className="service-list">{services.slice(0,3).map(service=><div key={service.name}><h3>{service.name}</h3><p>{service.text}</p></div>)}</div>
    </section>

    <section className="dark-band process-feature"><div className="frame section editorial-split">
      <div data-reveal><p className="eyebrow">Process</p><h2>From a line <em>to a place.</em></h2><Link className="text-link" href="/process">Follow our design process</Link></div>
      <ol>{stages.map((stage,i)=><li key={stage.name}><a href={`/process#stage-${i+1}`}><span>{String(i+1).padStart(2,"0")}</span>{stage.name}</a></li>)}</ol>
    </div></section>

    <section className="frame section">
      <div className="section-heading" data-reveal><div><p className="eyebrow">Journal</p><h2>Notes from <em>the studio.</em></h2></div><Link className="text-link" href="/journal">Read the journal</Link></div>
      <div className="card-grid">{journalEdition.slice(0,2).map((article,i)=><ArticleCard key={article.slug} article={article} reveal={i} />)}</div>
    </section>
    <Reveal />
  </>;
}
