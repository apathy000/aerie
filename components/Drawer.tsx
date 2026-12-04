"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { chapters } from "./study";
import { Glyph } from "./Glyph";
import ProjectNotes from "./ProjectNotes";

export type Panel = "index" | "dossier" | "studio";
export default function Drawer({kind,current,close,go,studio,stillsOnly,switchRenderer}:{kind:Panel;current:number;close:()=>void;go:(n:number)=>void;studio:()=>void;stillsOnly:boolean;switchRenderer:()=>void}){
  const panel=useRef<HTMLDialogElement>(null);
  useEffect(()=>{
    const dialog=panel.current;
    const previous=document.activeElement as HTMLElement | null;
    dialog?.showModal();
    return ()=>{dialog?.close();previous?.focus({preventScroll:true});};
  },[]);
  return <dialog ref={panel} className="drawer" onCancel={e=>{e.preventDefault();close();}} onClick={e=>{if(e.target===panel.current)close();}} aria-labelledby="drawer-label">
    <div className="drawer-inner" data-lenis-prevent>
      <div className="drawer-mast"><span id="drawer-label" className="technical">AERIE &nbsp;/&nbsp; {kind==="index"?"Scene index":kind==="studio"?"Studio notes":"Project dossier"}</span>
        <button onClick={close} aria-label="Close panel" className="round-control"><Glyph name="close" size={17}/></button>
      </div>
      {kind==="index"?<div className="index-content">
        <div className="overline"><span/>FIELD STUDY 001</div>
        <h2>Scene <em>index.</em></h2>
        <p className="index-intro">Explore Aether House in five chapters.</p>
        <nav aria-label="Scene chapters" className="index-list">
          {chapters.map((ch,i)=><button key={ch.id} onClick={()=>go(i)} aria-current={current===i?"step":undefined}>
            <span className="technical">0{i+1}</span><span>{ch.label}</span><Glyph name="arrow" size={20}/>
          </button>)}
        </nav>
        <div className="scene-index-links">
          <button className="notes-link" onClick={studio}>Studio notes<Glyph name="arrow" size={15}/></button>
          <Link className="notes-link" href="/projects/aether-house/details" onClick={close}>Project details</Link>
          <Link className="notes-link" href="/projects" onClick={close}>All projects</Link>
          <Link className="notes-link" href="/projects/aether-house/model" onClick={close}>Manual model study</Link>
          <button type="button" className="notes-link" onClick={switchRenderer}>{stillsOnly?"Enable live 3D":"Use low-power stills"}</button>
        </div>
      </div>:<ProjectNotes kind={kind}/>}
    </div>
  </dialog>;
}
