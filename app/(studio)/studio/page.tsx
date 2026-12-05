import type {Metadata} from "next";
import Link from "next/link";
import {PageIntro,Photo} from "../../../components/studio/Editorial";
import {studioDescription,studioOpeningPhoto} from "../../../lib/content";

export const metadata:Metadata={title:"Studio",description:studioDescription,alternates:{canonical:"/studio"}};

const principles=[
  ["Retain where possible","Survey what is already there, including buildings, vegetation and routes. Explore what can be repaired, reused or adapted before settling the brief."],
  ["Work with climate","Use orientation, openings, shade and envelope design to test comfort early. Bring in the appropriate specialists where an outcome depends on measurement."],
  ["Design for care","Choose materials for how they weather and how people can maintain them. Make parts that will wear accessible for future repair."],
];

const workingPrinciples = [
  ["Walk the approach", "Follow the route from the street to the front door. Record where the ground rises, where the view opens, and where shade falls."],
  ["Draw the section early", "Test floor levels, window heights, and roof edges together before spending time on finishes."],
  ["Look at samples in place", "Set materials beside one another in the light they will receive. Check what changes after rain, use, and repair."],
] as const;

export default function StudioPage(){
  return <div className="interior-page studio-page" data-page-motion>
    <div className="frame studio-opening">
      <PageIntro label="Studio" description={studioDescription}>Look closely. <em>Build with care.</em></PageIntro>
      <figure className="studio-photograph" data-reveal><div><Photo {...studioOpeningPhoto} sizes="(max-width: 680px) calc(100vw - 44px), 46vw" slot="feature" /></div><figcaption>Light on concrete · Interior reference</figcaption></figure>
      <div className="prose"><p className="eyebrow">Design manifesto</p><h2>Clarity in <em>the everyday.</em></h2><p>Architecture starts with the life around it. We pay attention to a sheltered place to stop, a view found while moving, and the feel of a surface at the end of the day.</p><p>Our aim is to translate those observations into buildings and interiors with clear plans and materials that can age and be repaired.</p><Link href="/process" className="text-link">Explore our methodology</Link></div>
    </div>
    <section className="dark-band"><div className="frame section editorial-split studio-principles" data-reveal>
      <div><p className="eyebrow">Sustainability principles</p><h2>Think in <em>longer spans.</em></h2></div>
      <div className="service-list">{principles.map(([title,body])=><section key={title}><h3>{title}</h3><p>{body}</p></section>)}</div>
    </div></section>
    <section className="frame section studio-working" data-reveal>
      <div className="section-heading"><h2>How we <em>work.</em></h2><Link href="/contact" className="text-link">Discuss a project</Link></div>
      <ol>{workingPrinciples.map(([title, text], i) => <li key={title}>
        <span className="eyebrow" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span><h3>{title}</h3><p>{text}</p>
      </li>)}</ol>
    </section>
  </div>;
}
