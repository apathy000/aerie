"use client";

import {useEffect,useRef,useState} from "react";
import {materialSamples,stages} from "../../lib/exhibition";
import {Photo} from "./Editorial";
import Drawing from "./Drawing";

function StageArt({index}:{index:number}){
  const {visual}=stages[index];
  if (visual === "swatches") {
    return <div className="process-swatches" role="img" aria-label="Travertine, concrete and oak color samples">
      {materialSamples.slice(0,3).map(sample => <span key={sample.id} style={{backgroundColor:sample.color}} />)}
    </div>;
  }
  if (typeof visual === "string") return <Drawing plan={visual==="plan"} />;
  return <Photo {...visual} sizes="(max-width: 680px) calc(100vw - 44px), 24vw" slot="illustration" />;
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
  return <section className="frame process-exhibition" data-reading={reading} aria-label="Design stages">
    <div className="process-index">
      <nav aria-label="Jump to a stage">
        <ol>{stages.map((stage, i) => <li key={stage.name}>
          <a aria-current={i === selected ? "step" : undefined} href={`#stage-${i+1}`} onClick={() => setSelected(i)}>
            <span className="eyebrow" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>{stage.name}
          </a>
        </li>)}</ol>
      </nav>
      <button type="button" className="button button-outline" aria-pressed={reading} onClick={() => setReading(!reading)}>Reading mode</button>
    </div>
    <ol className="process-stages" ref={list}>
      {stages.map((stage, i) => <li key={stage.name} id={`stage-${i+1}`}>
        <div className="process-copy" data-reveal>
          <h2>{stage.name}</h2>
          <p>{stage.text}</p>
          <p className="process-output"><strong>Output</strong> {stage.result}</p>
        </div>
        {!reading && <div className="timeline-art"><StageArt index={i} /></div>}
      </li>)}
    </ol>
  </section>;
}
