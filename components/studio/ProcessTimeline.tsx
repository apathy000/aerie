"use client";

import {useEffect,useRef,useState} from "react";
import {editorialImages,stages} from "../../lib/exhibition";
import {Photo} from "./Editorial";
import Drawing from "./Drawing";

function StageArt({index}:{index:number}){
  const {image}=stages[index];
  if(image==="sketch"||image==="plan") return <Drawing plan={image==="plan"} />;
  const photo=image==="model"?{src:"/editorial/aether-model.webp",alt:"Aether House axonometric model"}:
    image==="travertine"?{src:"/materials/travertine.webp",alt:"Honed travertine texture study"}:editorialImages[image];
  return <Photo {...photo} sizes="(max-width: 760px) 100vw, 47vw" eager={index===0} />;
}

export default function ProcessTimeline(){
  const [selected,setSelected]=useState(0);
  const [reading,setReading]=useState(false);
  const list=useRef<HTMLOListElement>(null);
  useEffect(()=>{
    if (!list.current) return;
    const items = Array.from(list.current.children);
    let frame = 0;
    let threshold = 0;
    function update() {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const lastPassed = items.findLastIndex(item => item.getBoundingClientRect().top <= threshold);
        setSelected(Math.max(0, lastPassed));
      });
    }
    function resize() {
      threshold = parseFloat(getComputedStyle(items[0]).scrollMarginTop) + 2;
      update();
    }
    function followHash() {
      const index = items.findIndex(item => "#" + item.id === location.hash);
      if (index >= 0) {
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(() => {
          frame = 0;
          setSelected(index);
        });
      }
    }
    resize();
    followHash();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", resize);
    window.addEventListener("hashchange", followHash);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", resize);
      window.removeEventListener("hashchange", followHash);
    };
  },[reading]);
  return <section className="frame process-exhibition">
    <div className="process-tools"><div className="process-jump" aria-label="Jump to a stage">{stages.map((stage,i)=><a aria-label={stage.name} aria-current={i===selected?"step":undefined} key={stage.name} href={`#stage-${i+1}`} onClick={()=>setSelected(i)}>{String(i+1).padStart(2,"0")}</a>)}</div>
      <button className="button button-outline" aria-pressed={reading} onClick={()=>setReading(!reading)}>Reading mode</button>
    </div>
    <div className={reading?"timeline reading":"timeline"} data-static={reading}>
      {!reading&&<div className="timeline-visual"><div className="timeline-art" key={selected}><StageArt index={selected}/></div><p className="eyebrow">{stages[selected].result} · Concept stage</p></div>}
      <ol ref={list}>{stages.map((stage,i)=><li key={stage.name} id={`stage-${i+1}`}>
        <p className="eyebrow">Stage {String(i+1).padStart(2,"0")}</p><h2>{stage.name}</h2><p>{stage.text}</p><p className="service-scope">{stage.result}</p>
      </li>)}</ol>
    </div>
  </section>;
}
