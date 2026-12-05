"use client";

import {useRef,useState} from "react";
import {Photo} from "./Editorial";

type View={src:string;alt:string;caption:string;model?:boolean};

export default function Gallery({views}:{views:readonly View[]}){
  const [index,setIndex]=useState(0);
  const modal=useRef<HTMLDialogElement>(null);
  const trigger=useRef<HTMLButtonElement>(null);
  const view=views[index];
  function step(amount:number){setIndex(current=>(current+amount+views.length)%views.length);}
  function close(){modal.current?.close();trigger.current?.focus();}
  function image(contentMode=false){
    return <figure>
      <div className={view.model?"gallery-image model-image":"gallery-image"} key={view.src}>
        <Photo src={view.src} alt={view.alt} sizes={contentMode?"100vw":"(max-width: 900px) 100vw, 84vw"} eager={!contentMode&&index===0}/>
      </div>
      <figcaption aria-live="polite">{index+1} / {views.length} &nbsp; {view.caption}</figcaption>
    </figure>;
  }
  return <section className="gallery" aria-label="Project gallery">
    {image()}
    <div className="gallery-controls">
      <div className="gallery-navigation">
        <button className="button button-outline" onClick={()=>step(-1)}>Previous image</button>
        <button className="button button-outline" onClick={()=>step(1)}>Next image</button>
        <button className="button button-outline" ref={trigger} aria-haspopup="dialog" onClick={()=>modal.current?.showModal()}>Fullscreen</button>
      </div>
      <div className="gallery-thumbs" role="group" aria-label="Choose an image">{views.map((item,i)=><button key={item.src} type="button" aria-label={item.caption} aria-pressed={index===i} onClick={()=>setIndex(i)}>
        <Photo src={item.src} alt="" sizes="104px" />
      </button>)}</div>
    </div>
    <dialog ref={modal} className="gallery-modal" aria-label="Fullscreen project gallery" onCancel={e=>{e.preventDefault();close();}}
      onKeyDown={e=>{if(e.key==="ArrowLeft"){e.preventDefault();step(-1);}if(e.key==="ArrowRight"){e.preventDefault();step(1);}}}>
      <div className="gallery-modal-controls">
        <button className="button button-outline" onClick={()=>step(-1)}>Previous image</button>
        <button className="button button-outline" onClick={()=>step(1)}>Next image</button>
        <button className="button button-light" onClick={close}>Close gallery</button>
      </div>
      {image(true)}
    </dialog>
  </section>;
}
