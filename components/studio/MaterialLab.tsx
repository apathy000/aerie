"use client";

import {useState} from "react";
import type {CSSProperties} from "react";
import {materialSamples} from "../../lib/exhibition";
import {Photo} from "./Editorial";

export default function MaterialLab() {
  const [sample,select]=useState(0);
  const [oblique,setOblique]=useState(false);
  const current=materialSamples[sample];
  return <section className="frame material-lab" aria-label="Material samples">
    <div className="material-index">
      <fieldset><legend className="eyebrow">Select a material</legend>
        {materialSamples.map((item,i)=><label key={item.id} className={sample===i?"selected":""}>
          <input type="radio" name="material-sample" checked={sample===i} onChange={()=>select(i)} />
          <span className="sample-chip" style={{backgroundColor:item.color}} aria-hidden="true" />
          <span>{item.name}</span>
        </label>)}
      </fieldset>
    </div>
    <section className="material-spec" aria-labelledby="current-material">
      <div className="material-heading">
        <div aria-live="polite" aria-atomic="true">
          <p className="eyebrow">{current.family}</p>
          <h2 id="current-material">{current.name}</h2>
        </div>
        <button className="button button-outline" type="button" aria-pressed={oblique} onClick={()=>setOblique(!oblique)}>Oblique view</button>
      </div>
      <div className="material-preview">
        <div className="material-display" data-oblique={oblique} style={{"--sample":current.color} as CSSProperties}>
          <div className="sample-plane" key={current.id}><Photo src={`/materials/${current.id}.webp`} alt={`Procedural texture study of ${current.name.toLowerCase()}`} sizes="(max-width: 680px) 75vw, 370px" /></div>
        </div>
        <dl className="material-properties">
          <div><dt>Texture and character</dt><dd>{current.note}</dd></div>
          <div><dt>Applications</dt><dd>{current.use}</dd></div>
        </dl>
      </div>
    </section>
    <p className="material-disclaimer">Digital texture studies. Check physical samples for specification.</p>
  </section>;
}
