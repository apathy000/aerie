import type {Metadata} from "next";
import Link from "next/link";
import {PageIntro,Photo} from "../../../components/studio/Editorial";
import Drawing from "../../../components/studio/Drawing";
import {services} from "../../../lib/content";

const description="Architectural design, interiors, landscape and visualization, from the first sketch to a coordinated design.";
export const metadata:Metadata={title:"Services",description,alternates:{canonical:"/services"}};

export default function ServicesPage(){
  return <>
    <PageIntro label="Services" description={description}>Ways to <em>work together.</em></PageIntro>
    <div className="frame service-edition">
      {services.map((service,i)=><section key={service.name} className="service-entry">
        <div className="service-illustration"><Photo {...service.photo} sizes="(max-width: 760px) 100vw, 50vw" eager={i===0} /></div>
        <div><p className="eyebrow">Service {String(i+1).padStart(2,"0")}</p><h2>{service.name}</h2><p>{service.text}</p><p className="service-scope">{service.scope}</p><Link className="text-link" href={`/contact?service=${encodeURIComponent(service.name)}`}>Inquire about {service.name.toLowerCase()}</Link>
          <div className="service-drawing"><Drawing plan={i%2===0}/></div>
        </div>
      </section>)}
    </div>
  </>;
}
