"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import {useCallback,useEffect,useRef,useState} from "react";
import type {Inspection} from "../scene/inspection";
import {Photo} from "./Editorial";

const Scene=dynamic(()=>import("../scene/Scene"),{ssr:false});
const start:Inspection={angle:0,light:0,exploded:false,wireframe:false,level:"all"};
const details=[
  ["Stone terrace","The original model’s plinth carries the lower floor and pool terrace at meadow level."],
  ["Oak screen","Vertical oak fins shade the upper glazing and mark the private rooms."],
  ["Glazed enclosure","The lower glazing gives the living room a continuous view across the terrace."],
  ["Height study","The roof parapet begins at 6.75 model units above the terrace datum. The source study places the site at 2,140 m elevation. Neither is a construction dimension."],
];

export default function ModelInspector(){
  const [state,setState]=useState<Inspection>(start);
  const [ready,setReady]=useState(false);
  const [detected,setDetected]=useState<boolean|null>(null);
  const [hotspot,setHotspot]=useState(0);
  const progress=useRef(0);
  const onReady=useCallback(()=>setReady(true),[]);
  const onLoss=useCallback(()=>{setReady(false);setDetected(false);},[]);
  useEffect(()=>{
    const frame=requestAnimationFrame(()=>{
      const gl=document.createElement("canvas").getContext("webgl2",{failIfMajorPerformanceCaveat:true});
      if(gl)gl.getExtension("WEBGL_lose_context")?.loseContext();
      setDetected(Boolean(gl));
    });
    return ()=>cancelAnimationFrame(frame);
  },[]);
  function set<T extends keyof Inspection>(key:T,value:Inspection[T]){setState(current=>({...current,[key]:value}));}
  const light=ready ? state.light : state.light===1 ? 1 : 0;
  const fallback=light===1?4:0;
  return <section className="frame model-inspector">
    <div className="model-workbench" data-blueprint={ready&&state.wireframe} data-dark={light===1}>
      <div className="inspection-fallback" data-ready={ready} aria-hidden={ready}><Photo src={`/scene/study-${fallback}.webp`} alt={`Aether House in ${light===1?"night light":"daylight"}`} sizes="(max-width: 760px) 100vw, 72vw"/></div>
      <div className="inspection-canvas" aria-hidden="true">
        {detected&&<Scene progress={progress} inspection={state} reduced onReady={onReady} onLoss={onLoss} paused={false} effects={false} />}
      </div>
      <div className="bench-label"><span>Original Aether House geometry</span><span role="status">{ready?"Live schematic model":detected===false?"Still-image fallback":"Loading model"}</span></div>
    </div>
    <div className="model-tools">
      <fieldset><legend>Viewpoint</legend><select disabled={!ready} value={state.angle} onChange={e=>set("angle",Number(e.target.value))} aria-label="Viewpoint"><option value={0}>South-east</option><option value={-1.5}>South-west</option><option value={1.6}>North-east</option><option value={3}>North-west</option></select></fieldset>
      <fieldset><legend>Light</legend><select value={light} onChange={e=>set("light",Number(e.target.value))} aria-label="Light"><option value={0}>Daylight</option><option value={.865} disabled={!ready}>Sunset</option><option value={1}>Night</option></select></fieldset>
      <fieldset><legend>Floor study</legend><select disabled={!ready} value={state.level} onChange={e=>set("level",e.target.value as Inspection["level"])} aria-label="Floor study"><option value="all">All levels</option><option value="ground">Ground floor</option><option value="upper">Upper floor cutaway</option></select></fieldset>
      <button className="button button-outline" disabled={!ready} aria-pressed={ready&&state.exploded} onClick={()=>set("exploded",!state.exploded)}>Exploded</button>
      <button className="button button-outline" disabled={!ready} aria-pressed={ready&&state.wireframe} onClick={()=>set("wireframe",!state.wireframe)}>Blueprint</button>
      <button className="button button-outline" onClick={()=>{setState(start);setHotspot(0);}}>Reset model</button>
    </div>
    <div className="model-hotspots">
      <div role="group" aria-label="Architectural hotspots">{details.map(([title],i)=><button key={title} aria-pressed={hotspot===i} className="text-link" onClick={()=>setHotspot(i)}>{title}</button>)}</div>
      <p aria-live="polite">{details[hotspot][1]}</p>
    </div>
    <Link className="button button-light" href="/projects/aether-house">Return to the guided experience</Link>
  </section>;
}
