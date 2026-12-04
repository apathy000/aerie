"use client";

import Link from "next/link";
import {useRef,useState,type FormEvent} from "react";
import {architecturalStyles,atmospheres,projectTypes,sizes} from "../../lib/consultation";
import {materialSamples,editorialImages as photos} from "../../lib/exhibition";
import {budgets,validateInquiry} from "../../lib/inquiries";
import {Photo} from "./Editorial";

const stages=["Project type","Design direction","Materials & size","Budget & location","Contact details","Review"];
const stylePhotos=[photos.retreat,photos.monolith,photos.pavilion,photos.stair];
const moodPhotos=[photos.stair,photos.detail,photos.pavilion,photos.interior];

function Choices({name,label,options,photos:images,value,change}:{name:string;label:string;options:readonly string[];photos?:readonly {src:string;alt:string}[];value:string;change:(value:string)=>void}){
  return <fieldset className="wizard-choices"><legend>{label}</legend><div className={images?"choice-grid image-choices":"choice-grid"}>
    {options.map((option,i)=><label key={option} data-selected={option===value}>
      <input name={name} type="radio" value={option} checked={option===value} onChange={()=>change(option)}/>
      {images&&<div><Photo {...images[i]} alt="" sizes="(max-width: 560px) 45vw, 20vw"/></div>}
      <span>{option}</span>
    </label>)}
  </div></fieldset>;
}

export default function ConsultationForm({service,project,unavailable}:{service:string;project?:{slug:string;name:string};unavailable:boolean}){
  const [step,setStep]=useState(0);
  const [brief,setBrief]=useState({projectType:"",style:"",atmosphere:"",materials:[] as string[],size:"",location:"",budget:"",name:"",email:"",message:""});
  const [beforeEdit,setBeforeEdit]=useState<typeof brief|null>(null);
  const [message,setMessage]=useState("");
  const [receipt,setReceipt]=useState("");
  const [busy,setBusy]=useState(false);
  const heading=useRef<HTMLHeadingElement>(null);
  const error=useRef<HTMLParagraphElement>(null);
  const inFlight=useRef(false);
  const payload={name:brief.name,email:brief.email,service,location:brief.location,budget:brief.budget,message:brief.message,project:project?.slug||""};
  function set(key:keyof typeof brief,value:string|string[]){setBrief(current=>({...current,[key]:value}));}
  function jump(next:number){setMessage("");setStep(next);requestAnimationFrame(()=>heading.current?.focus());}
  function edit(index:number){setBeforeEdit(brief);jump(index);}
  function finishEdit(cancel=false){
    if(cancel&&beforeEdit)setBrief(beforeEdit);
    setBeforeEdit(null);
    jump(stages.length-1);
  }
  function invalid(result:string){setMessage(result);requestAnimationFrame(()=>error.current?.focus());}
  async function submit(event:FormEvent<HTMLFormElement>){
    event.preventDefault();
    if(inFlight.current||receipt)return;
    const validated=validateInquiry(payload);
    const notices=[
      !brief.projectType&&"Choose a project type.",
      (!brief.style||!brief.atmosphere)&&"Choose an architectural style and an interior atmosphere.",
      (!brief.materials.length||!brief.size)&&"Choose at least one material and a size range.",
      (!brief.budget||!brief.location.trim())&&"Enter the project location and choose a budget range.",
      validated.errors.name||validated.errors.email||validated.errors.message,
    ];
    if(notices[step]){invalid(String(notices[step]));return;}
    if(beforeEdit){finishEdit();return;}
    if(step<stages.length-1){jump(step+1);return;}
    if(unavailable){invalid("Online submission is unavailable until a form receiver is configured.");return;}
    inFlight.current=true;setBusy(true);setMessage("");
    const website=new FormData(event.currentTarget).get("website");
    const {projectType,style,atmosphere,materials,size}=brief;
    try {
      const response=await fetch("/api/inquiries",{method:"POST",headers:{"Content-Type":"application/json"},
        body:JSON.stringify({...validated.inquiry,website,consultation:{projectType,style,atmosphere,materials,size}})});
      const result=await response.json();
      if(response.status===201&&typeof result.id==="string"){
        setReceipt(result.id);requestAnimationFrame(()=>heading.current?.focus());
      } else {invalid(result.message||Object.values(result.errors||{}).join(" ")||"Your inquiry could not be saved. Please try again.");}
    } catch {invalid("The inquiry service could not be reached. Your details are still here.");}
    finally{inFlight.current=false;setBusy(false);}
  }
  const field=(key:"location"|"name"|"email"|"message",label:string,type="text",max=140)=>
    <label className="form-field" key={key}>{label}{key==="message"?
      <textarea name={key} rows={5} value={brief[key]} required minLength={20} maxLength={max} onChange={e=>set(key,e.target.value)} />:
      <input type={type} name={key} value={brief[key]} required maxLength={max} autoComplete={key==="name"?"name":key==="email"?"email":undefined} onChange={e=>set(key,e.target.value)}/>}</label>;
  const summaries=[
    [brief.projectType],
    [brief.style,brief.atmosphere],
    [brief.materials.map(id=>materialSamples.find(item=>item.id===id)?.name).join(", "),brief.size],
    [brief.budget,brief.location],
    [brief.name,brief.email,brief.message],
  ];
  if(receipt)return <section className="consultation-confirm"><h2 ref={heading} tabIndex={-1}>Inquiry received.</h2><p role="status">Your reference is <strong>{receipt}</strong>.</p><Link className="text-link" href="/projects">Return to projects</Link></section>;
  return <form className="consultation" onSubmit={submit} method="post" action="/api/inquiries">
    <noscript><p>Enable JavaScript to complete the consultation.</p></noscript>
    <div className="wizard-heading">
      <p className="eyebrow">Step {step+1} / {stages.length}{project? ` · ${project.name}`:""}</p>
      <progress value={step+1} max={stages.length} aria-label="Consultation progress" />
      <h2 ref={heading} tabIndex={-1}>{stages[step]}</h2>
    </div>
    {message&&<p className="field-error" role="alert" ref={error} tabIndex={-1}>{message}</p>}
    <div className="form-trap" aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
    {step===0&&<Choices name="projectType" label="What are you planning?" options={projectTypes} value={brief.projectType} change={value=>set("projectType",value)} />}
    {step===1&&<><Choices name="style" label="Architectural style" options={architecturalStyles} photos={stylePhotos} value={brief.style} change={value=>set("style",value)} />
      <Choices name="atmosphere" label="Interior atmosphere" options={atmospheres} photos={moodPhotos} value={brief.atmosphere} change={value=>set("atmosphere",value)} /></>}
    {step===2&&<><fieldset className="wizard-choices"><legend>Materials</legend><div className="choice-grid material-choices">{materialSamples.map(item=><label data-selected={brief.materials.includes(item.id)} key={item.id}>
      <input type="checkbox" checked={brief.materials.includes(item.id)} onChange={e=>set("materials",e.target.checked?[...brief.materials,item.id]:brief.materials.filter(id=>id!==item.id))} />
      <span className="sample-chip" style={{backgroundColor:item.color}}/>{item.name}
    </label>)}</div></fieldset><Choices name="size" label="Approximate size" options={sizes} value={brief.size} change={value=>set("size",value)} /></>}
    {step===3&&<><Choices name="budget" label="Estimated budget in USD" options={budgets} value={brief.budget} change={value=>set("budget",value)} /><div className="form-grid">{field("location","Project location")}</div></>}
    {step===4&&<><div className="form-grid">{field("name","Name","text",100)}{field("email","Email","email",254)}<div className="full-field">{field("message","Tell us about your project","text",2400)}</div></div><p className="form-privacy">Read how we handle inquiries. <Link className="text-link" href="/privacy">Privacy</Link></p></>}
    {step===5&&<dl className="wizard-summary">{summaries.map((items,i)=><div key={stages[i]}>
      <dt>{stages[i]}</dt><dd>{items.map((item,j)=><span key={j}>{item}</span>)}</dd><button type="button" className="text-link" disabled={busy} aria-label={`Edit ${stages[i].toLowerCase()}`} onClick={()=>edit(i)}>Edit</button>
    </div>)}</dl>}
    <div className="wizard-actions">
      {beforeEdit
        ? <button type="button" className="button button-outline" onClick={()=>finishEdit(true)}>Cancel edit</button>
        : step>0&&<button type="button" className="button button-outline" disabled={busy} onClick={()=>jump(step-1)}>Back</button>}
      <button type="submit" className="button button-dark" disabled={busy||(step===5&&unavailable)}>{busy?"Sending…":step===5?"Send project inquiry":beforeEdit?"Save changes":"Continue"}</button>
    </div>
  </form>;
}
