import type {Metadata} from "next";
import Link from "next/link";
import {PageIntro,Photo} from "../../../components/studio/Editorial";
import Drawing, {type DrawingVariant} from "../../../components/studio/Drawing";
import {services} from "../../../lib/content";

/* One distinct drawing per service that has no photograph. */
const serviceDrawings: Record<string, DrawingVariant> = {
  "Residential architecture": "elevation",
  "Landscape architecture": "site",
  "Architectural visualization": "axon",
  "Concept development": "options",
};

const description="Architectural design, interiors, landscape and visualization, from the first sketch to a coordinated design.";
export const metadata:Metadata={title:"Services",description,alternates:{canonical:"/services"}};

export default function ServicesPage(){
  return <div className="interior-page services-page" data-page-motion>
    <PageIntro label="Services" description={description}>Ways to <em>work together.</em></PageIntro>
    <nav className="frame service-index" aria-label="Browse services">
      <ul>{services.map(service => <li key={service.name}>
        <a href={`#${serviceAnchor(service.name)}`}>{service.name}</a>
      </li>)}</ul>
    </nav>
    <div className="frame service-edition">
      {services.map(service => <section key={service.name} id={serviceAnchor(service.name)} className="service-entry">
        <div className="service-copy">
          <h2>{service.name}</h2>
          <p>{service.text}</p>
          <p className="service-scope"><strong>Deliverables</strong> {service.scope}</p>
          <Link className="text-link" href={`/contact?service=${encodeURIComponent(service.name)}`}>Inquire about {service.name.toLowerCase()}</Link>
        </div>
        {service.photo
          ? <div className="service-illustration" data-reveal><Photo {...service.photo} sizes="(max-width: 680px) calc(100vw - 44px), 32vw" slot="illustration" /></div>
          : <div className="service-illustration service-linework" data-reveal><Drawing variant={serviceDrawings[service.name]} /></div>}
      </section>)}
    </div>
  </div>;
}

function serviceAnchor(name: string) {
  return name.toLowerCase().replaceAll(" ", "-");
}
