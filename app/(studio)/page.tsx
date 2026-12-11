import type {Metadata} from "next";
import type { CSSProperties } from "react";
import Link from "next/link";
import {ArticleCard,Photo,ProjectCard} from "../../components/studio/Editorial";
import HeroModel from "../../components/studio/HeroModel";
import MagneticLink from "../../components/studio/MagneticLink";
import ParallaxPhoto from "../../components/studio/ParallaxPhoto";
import {articleHref,homeJournal,homeServices,homeWork,portfolio,projectHref,studioDescription} from "../../lib/content";
import {materialSamples,stages} from "../../lib/exhibition";
import {photos} from "../../lib/photos";
import Drawing from "../../components/studio/Drawing";

export const metadata:Metadata={title:{absolute:"AERIE — Beyond Space. Beyond Form."},alternates:{canonical:"/"}};
const serviceDrawings = ["section", "plan", "elevation"] as const;

export default function Home(){
  const [{project:flagship}, ...secondary] = homeWork;
  const [lead, ...articles] = homeJournal;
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

    <section className="home-body-section home-intro">
      <div className="frame">
        <div className="home-statement">
          <div data-reveal><p className="eyebrow">The studio</p><h2>Grounded in <em>place.</em></h2></div>
          <div><p>{studioDescription}</p><Link className="text-link" href="/studio">Meet AERIE</Link></div>
        </div>
        <dl className="home-facts">
          <div><dt>Concept studies</dt><dd>{portfolio.length}</dd></div>
          <div><dt>Design stages</dt><dd>{stages.length}</dd></div>
          <div><dt>Disciplines <span>Architecture · Interiors · Landscape</span></dt><dd>{new Set(portfolio.map(project => project.type)).size}</dd></div>
        </dl>
      </div>
    </section>

    <section className="home-body-section home-work dark-band">
      <div className="frame">
        <div className="section-heading" data-reveal><h2>Selected <em>work.</em></h2><Link className="text-link" href="/projects">Browse the projects</Link></div>
        <article className="home-flagship" data-reveal>
          <Link href={projectHref(flagship)} className="card-link">
            <div className="home-feature-photo"><Photo src={flagship.image} alt={flagship.alt} slot="feature" sizes="(max-width: 680px) calc(100vw - 44px), 64vw" /></div>
            <div className="home-feature-copy"><p className="eyebrow">{flagship.type} · Concept</p><h3>{flagship.name}</h3><p>{flagship.description}</p><span className="text-link">View the study</span></div>
          </Link>
        </article>
        <div className="home-work-grid">{secondary.map(({project}, i) => <ProjectCard key={project.slug} project={project} reveal={i} />)}</div>
      </div>
    </section>

    <section className="home-body-section home-services">
      <div className="frame">
        <div className="section-heading" data-reveal><h2>From site <em>to interior.</em></h2><Link className="text-link" href="/services">All services</Link></div>
        <div className="home-service-grid">{homeServices.map((service, i) => <article key={service.title} data-reveal style={{ "--i": i } as CSSProperties}>
          <div className="home-service-art"><Drawing variant={serviceDrawings[i]} /></div>
          <div><h3>{service.title}</h3><p>{service.summary}</p><Link href={service.href} className="text-link" aria-label={`Explore ${service.title.toLowerCase()}`}>Explore service</Link></div>
        </article>)}</div>
      </div>
    </section>

    <section className="home-body-section dark-band home-materials">
      <div className="frame home-materials-grid">
        <div className="home-section-drawing" data-reveal>
          <h2>Draw the <em>space between.</em></h2>
          <p>Study the building and its ground in section. Light, shelter, and thresholds show up there first.</p>
          <Drawing />
          <Link href="/studio" className="text-link">Read our approach</Link>
        </div>
        <div className="home-material-copy" data-reveal>
          <div className="home-swatches">{materialSamples.slice(0,3).map(sample => <div key={sample.id}>
            <div className="home-swatch-photo"><Photo {...photos[sample.id]} slot="texture" sizes="(max-width: 680px) 27vw, 13vw" /></div>
            <span>{sample.name}</span>
          </div>)}</div>
          <h2>In good <em>material.</em></h2>
          <p>Compare texture, tone, and where each surface works.</p>
          <Link href="/materials" className="text-link">Explore the material lab</Link>
        </div>
      </div>
    </section>

    <section className="home-body-section home-process">
      <div className="frame">
        <div className="section-heading" data-reveal><h2>From a line <em>to a place.</em></h2><Link href="/process" className="text-link">See the process</Link></div>
        <ol className="home-stage-strip">{stages.map((stage,i) => <li key={stage.name}>
          <Link href={`/process#stage-${i+1}`}><span className="eyebrow">{String(i+1).padStart(2,"0")}</span><span>{stage.name}</span></Link>
        </li>)}</ol>
      </div>
    </section>

    <section className="home-body-section home-journal section-rule">
      <div className="frame">
        <div className="section-heading" data-reveal><h2>Notes from <em>the studio.</em></h2><Link href="/journal" className="text-link">Read the journal</Link></div>
        <div className="home-journal-grid">
          <article className="home-journal-lead" data-reveal><Link className="card-link" href={articleHref(lead.article)}>
            <div className="home-feature-photo"><Photo src={lead.article.image} alt={lead.article.alt} slot={lead.slot} sizes="(max-width: 680px) calc(100vw - 44px), 54vw" /></div>
            <div className="card-copy"><p className="eyebrow">{lead.article.topic}</p><h3>{lead.article.title}</h3><p>{lead.article.summary}</p></div>
          </Link></article>
          <div className="home-journal-secondary">{articles.map(({article}, i) => <ArticleCard key={article.slug} article={article} reveal={i} />)}</div>
        </div>
      </div>
    </section>
  </>;
}
