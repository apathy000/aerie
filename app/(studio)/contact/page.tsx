import type {Metadata} from "next";
import {PageIntro,Photo} from "../../../components/studio/Editorial";
import ConsultationForm from "../../../components/studio/ConsultationForm";
import InquiryForm from "../../../components/studio/InquiryForm";
import StandardFormLink from "../../../components/studio/StandardFormLink";
import {projects,specialties} from "../../../lib/content";

const description="Build a project brief with AERIE or send a message to start a consultation.";
export const metadata:Metadata={title:"Project Consultation",description,alternates:{canonical:"/contact"}};
type Props={searchParams:Promise<{project?:string|string[];service?:string|string[]}>};

export default async function ContactPage({searchParams}:Props){
  const {project:slug,service}=await searchParams;
  const project=projects.find(entry=>entry.slug===slug);
  const initialService=specialties.find(item=>item===service)||project?.type||"General inquiry";
  const related=project&&{slug:project.slug,name:project.name};
  const unavailable=Boolean(process.env.VERCEL)&&!process.env.INQUIRY_WEBHOOK_URL;
  return <>
    <div className="dark-band contact-opening"><PageIntro label="Consultations" description={description}>Let’s make <em>something.</em></PageIntro>
      <div className="contact-image"><Photo src="/editorial/retreat.webp" alt="A forest retreat lit from within at dusk" sizes="(max-width: 760px) 100vw, 45vw" eager /></div>
    </div>
    <section className="frame consultation-layout">
      <aside><p className="eyebrow">Your brief</p><h2>Start with <em>what you know.</em></h2><p>Choose the conditions that matter to you. You can review and change your answers before sending.</p><StandardFormLink />
      {unavailable&&<p role="status">Online submissions are unavailable until the studio configures a form receiver.</p>}</aside>
      <ConsultationForm service={initialService} project={related} unavailable={unavailable}/>
      <details className="standard-contact" id="standard-form">
        <summary>Standard contact form</summary>
        {unavailable?<p>Online submissions are unavailable until the form receiver is configured.</p>:<InquiryForm initialService={initialService} project={related}/>}
      </details>
    </section>
  </>;
}
