import type {Metadata} from "next";
import Link from "next/link";
import {PageIntro,Photo} from "../../../components/studio/Editorial";
import Drawing from "../../../components/studio/Drawing";
import {studioDescription} from "../../../lib/content";

export const metadata:Metadata={title:"Studio",description:studioDescription,alternates:{canonical:"/studio"}};

const team: { name: string; role: string }[]=[];
const principles=[
  ["Retain where possible","Survey what is already there, including buildings, vegetation and routes. Explore what can be repaired, reused or adapted before settling the brief."],
  ["Work with climate","Use orientation, openings, shade and envelope design to test comfort early. Bring in the appropriate specialists where an outcome depends on measurement."],
  ["Design for care","Choose materials for how they weather and how people can maintain them. Make parts that will wear accessible for future repair."],
];

export default function StudioPage(){
  return <div className="interior-page studio-page">
    <div className="frame studio-opening">
      <PageIntro label="Studio" description={studioDescription}>Look closely. <em>Build with care.</em></PageIntro>
      <figure className="studio-photograph"><div><Photo src="/editorial/stair.webp" alt="An architectural staircase shaped by afternoon light" sizes="(max-width: 760px) 100vw, 58vw" eager /></div><figcaption>Light, stone and oak · Interior study</figcaption></figure>
      <div className="prose"><p className="eyebrow">Design manifesto</p><h2>Clarity in <em>the everyday.</em></h2><p>Architecture starts with the life around it. We pay attention to a sheltered place to stop, a view found while moving, and the feel of a surface at the end of the day.</p><p>Our aim is to translate those observations into buildings and interiors with clear plans and materials that can age and be repaired.</p><Link href="/process" className="text-link">Explore our methodology</Link></div>
    </div>
    <section className="dark-band"><div className="frame section editorial-split studio-principles">
      <div><p className="eyebrow">Sustainability principles</p><h2>Think in <em>longer spans.</em></h2><Drawing /></div>
      <div className="service-list">{principles.map(([title,body])=><section key={title}><h3>{title}</h3><p>{body}</p></section>)}</div>
    </div></section>
    <section className="frame section editorial-split">
      <div><p className="eyebrow">Studio practice</p><h2>A place to <em>test ideas.</em></h2></div>
      <div className="prose"><p>The studio process brings sections, models and material samples together. We use each one to test a different part of the problem and to make the next decision visible.</p><p>For each appointment, we agree which design disciplines and external consultants the brief needs.</p>
      {team.length>0&&<ul>{team.map(member=><li key={member.name}><strong>{member.name}</strong> · {member.role}</li>)}</ul>}
      <Link href="/contact" className="text-link">Discuss a project</Link></div>
    </section>
  </div>;
}
