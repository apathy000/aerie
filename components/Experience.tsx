"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import Atmosphere from "./Atmosphere";
import Drawer, { type Panel } from "./Drawer";
import { Glyph, Mark } from "./Glyph";
import { chapterAt, chapters, clamp, phaseAt } from "./study";
import { useSoundscape } from "./useSoundscape";

const Scene=dynamic(()=>import("./scene/Scene"),{ssr:false});
const number=(n:number)=>String(n).padStart(2,"0");

export default function Experience() {
  const [current,setCurrent]=useState(0);
  const [panel,setPanel]=useState<Panel|null>(null);
  const [ready,setReady]=useState(false);
  const [useWebGL,setUseWebGL]=useState(false);
  const [reduced,setReduced]=useState(false);
  const [playing,setPlaying]=useState(false);
  const [atEnd,setAtEnd]=useState(false);
  const [hidden,setHidden]=useState(false);
  const [lateLight,setLateLight]=useState(false);
  const [fallback,setFallback]=useState(0);
  const [stillsOnly,setStillsOnly]=useState(false);
  const progress=useRef(0), index=useRef(0), animator=useRef<gsap.core.Tween | null>(null);
  const scroller=useRef<Lenis|null>(null), root=useRef<HTMLDivElement>(null), skyTime=useRef<HTMLSpanElement>(null);
  const {enabled,toggle}=useSoundscape();
  const chapter=chapters[current];
  const onReady=useCallback(()=>setReady(true),[]);
  const onLoss=useCallback(()=>setReady(false),[]);
  const stop=useCallback(()=>{animator.current?.kill();animator.current=null;setPlaying(false);},[]);
  const close=useCallback(()=>setPanel(null),[]);
  const move=useCallback((p:number,immediate=false)=>{
    const max=document.documentElement.scrollHeight-window.innerHeight;
    const y=Math.round(clamp(p)*max);
    if(scroller.current) scroller.current.scrollTo(y,{immediate,force:true,duration:1.2});
    else window.scrollTo({top:y,behavior:immediate || matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"});
  },[]);
  const go=useCallback((n:number)=>{
    stop();close();scroller.current?.start();
    move(chapters[n].target);
    history.replaceState(null,"",n===0?location.pathname+location.search:"#"+chapters[n].id);
  },[move,stop,close]);
  const open=useCallback((p:Panel)=>{stop();setPanel(p);},[stop]);

  useEffect(()=>{
    const reducedQuery=matchMedia("(prefers-reduced-motion: reduce)");
    const settings=new URLSearchParams(location.search);
    const forceStills=settings.get("view")==="stills";
    const change=()=>{stop();setReduced(reducedQuery.matches||forceStills);};
    const visibility=()=>setHidden(document.hidden);
    change();visibility();
    reducedQuery.addEventListener("change",change);
    document.addEventListener("visibilitychange",visibility);
    // Probe once, before mounting Fiber, so restricted browsers can use the edition stills.
    const probe=requestAnimationFrame(()=>{
    setStillsOnly(forceStills);
    if(forceStills)return;
    const test=document.createElement("canvas");
    const gl=test.getContext("webgl2",{failIfMajorPerformanceCaveat:true});
    if(gl) {gl.getExtension("WEBGL_lose_context")?.loseContext();setUseWebGL(true);}
    });
    return ()=>{cancelAnimationFrame(probe);reducedQuery.removeEventListener("change",change);document.removeEventListener("visibilitychange",visibility);};
  },[stop]);

  useEffect(()=>{
    gsap.registerPlugin(ScrollTrigger);
    const lenis=reduced?null:new Lenis({duration:1.05,smoothWheel:true,anchors:false});
    scroller.current=lenis;
    const tick=(secs:number)=>lenis?.raf(secs*1000);
    if(lenis){lenis.on("scroll",ScrollTrigger.update);gsap.ticker.add(tick);}
    const update=(p:number)=>{
      progress.current=p;
      const k=chapterAt(p);
      if(index.current!==k){index.current=k;setCurrent(k);}
      const {night,dusk,light}=phaseAt(p);
      const s=root.current?.style;
      if(s){
        s.setProperty("--night",night.toFixed(3));s.setProperty("--dusk",dusk.toFixed(3));
        s.setProperty("--progress",(p*100).toFixed(2)+"%");
        s.setProperty("--ink",night>.50?"#eeeee6":"#252a25");
      }
      const hours=8+light*14, minutes=Math.round(hours*60);
      if(skyTime.current) skyTime.current.textContent=number(Math.floor(minutes/60))+":"+number(minutes%60);
      setAtEnd(p>=.998);setLateLight(night>.6);
      setFallback(k===4?(night>.48?4:0):k);
    };
    const trigger=ScrollTrigger.create({start:0,end:"max",onUpdate:self=>update(self.progress),onRefresh:self=>update(self.progress)});
    const interrupters=["wheel","touchmove","keydown"] as const;
    function interrupt(e:Event){if(e instanceof KeyboardEvent && !["PageUp","PageDown","ArrowUp","ArrowDown","Home","End"," "].includes(e.key)) return; if(animator.current) stop();}
    for(const type of interrupters) window.addEventListener(type,interrupt,{passive:true});
    ScrollTrigger.refresh();update(trigger.progress);
    return ()=>{
      for(const type of interrupters) window.removeEventListener(type,interrupt);
      gsap.ticker.remove(tick);lenis?.destroy();scroller.current=null;trigger.kill();animator.current?.kill();
    };
  },[reduced,stop]);
  useEffect(()=>{
    function followHash(){
      const n=chapters.findIndex(ch=>"#"+ch.id===location.hash);
      if(n!==-1)move(chapters[n].target,true);
    }
    followHash();window.addEventListener("hashchange",followHash);
    return ()=>window.removeEventListener("hashchange",followHash);
  },[move]);
  useEffect(()=>{
    if(panel){
      scroller.current?.stop();
      const old=document.documentElement.style.overflow;
      document.documentElement.style.overflow="hidden";
      return ()=>{document.documentElement.style.overflow=old;scroller.current?.start();};
    }
  },[panel]);
  const playLight=()=>{
    if(playing){stop();return;}
    const playhead={p:atEnd?.735:Math.max(progress.current,.735)};
    if(atEnd)move(.735,true);
    setPlaying(true);
    animator.current=gsap.to(playhead,{p:1,ease:"none",duration:Math.max(2,(1-playhead.p)*90),
      onUpdate:()=>move(playhead.p,true), onComplete:()=>{setPlaying(false);animator.current=null;}});
  };

  const switchRenderer=()=>{
    const url=new URL(location.href);
    if(stillsOnly)url.searchParams.delete("view");
    else url.searchParams.set("view","stills");
    location.assign(url);
  };

  return <div className="experience" ref={root} data-renderer={stillsOnly?"stills":"automatic"}>
    <a className="skip-link" href="#study-content">Skip to project</a>
    <Atmosphere/>
    <div className="visual-stage" aria-hidden="true">
      <div className={"model-still"+(ready?" is-hidden":"")} style={{backgroundImage:`url('/scene/study-${fallback}.webp')`}}/>
      <div className={"live-model"+(ready?" is-ready":"")}>{useWebGL && <Scene progress={progress} reduced={reduced} onReady={onReady} onLoss={onLoss} paused={!!panel||hidden} effects={lateLight}/>}</div>
    </div>
    <header className="masthead">
      <Link className="brand inline-flex items-center" aria-label="AERIE home" href="/"><Mark/><span>AERIE</span></Link>
      <nav className="top-nav" aria-label="Main navigation">
        <Link className="project-link" href="/projects"><i/>All projects</Link>
        <Link href="/projects/aether-house/details">Project details</Link>
        <Link href="/projects/aether-house/model">Manual study</Link>
        <button onClick={()=>open("studio")}>Studio notes</button>
      </nav>
      <button className="menu-control inline-flex items-center" onClick={()=>open("index")} aria-haspopup="dialog"><span>Scene index</span><Glyph name="menu" size={18}/></button>
    </header>
    <main className="viewport-story" id="study-content" tabIndex={-1}>
      <article className="hero-copy" key={chapter.id} aria-live="polite">
        <div className="overline hero-overline"><span/>FIELD STUDY <b>001</b><i/>{current===0?"Alpine series":chapter.eyebrow}</div>
        <h1>{chapter.title[0]}{" "}<em>{chapter.title[1]}</em></h1>
        <p>{chapter.description}</p>
        {current!==4?<button className="notes-link inline-flex items-center" aria-haspopup="dialog" onClick={()=>open("dossier")}>Project dossier<Glyph name="diagonal" size={15}/></button>:
          <button className="notes-link inline-flex items-center" onClick={playLight}>{playing?"Pause light study":atEnd?"Replay light study":"Play light study"}<Glyph name={playing?"pause":atEnd?"replay":"play"} size={13}/></button>}
      </article>
      <div className="figure-note" aria-hidden="true">
        <svg viewBox="0 0 65 30" fill="none"><circle cx="3" cy="27" r="2" fill="currentColor"/><path d="M4 26 26 4h38" stroke="currentColor" strokeWidth=".8"/></svg>
        <span className="technical">{chapter.annotation}<small><span hidden={current!==4} ref={skyTime}>08:00</span><span hidden={current===4}>ELEV. 2,140 M</span></small></span>
      </div>
      <div className="figure-caption"><span className="figure-cross" aria-hidden="true">+</span><i>Fig. {number(current+1)}</i><span className="caption-divider"/><span className="technical">{chapter.figure}</span></div>
    </main>
    <footer className="footbar">
      <button className="scroll-control" onClick={()=>go(current===4?0:current+1)} aria-label={current===4?"Back to the opening scene":"Scroll to the next chapter"}>
        <span className={"round-control"+(current===4?" up":"")}><Glyph name="down" size={16}/></span>
        <span>{current===4?"Back to start":"Scroll to explore"}</span>
      </button>
      <nav className="chapter-track" aria-label="Chapter navigation">
        <span className="chapter-number">{number(current+1)}</span>
        <div className="chapter-stops">{chapters.map((ch,i)=><button aria-label={`Chapter ${i+1}, ${ch.label}`} aria-current={current===i?"step":undefined} key={ch.id} title={ch.label} onClick={()=>go(i)}><span className={i<=current?"filled":""}/></button>)}</div>
        <span className="chapter-total">05</span>
      </nav>
      <button className={"sound-control"+(enabled?" playing":"")} onClick={()=>void toggle()} aria-pressed={enabled} aria-label={enabled?"Turn ambient sound off":"Turn ambient sound on"}>
        <span className="sound-meter" aria-hidden="true">{[4,9,15,7,12,5].map((h,i)=><i key={i} style={{height:h,"--i":i} as CSSProperties}/>)}</span>
        <span>Sound {enabled?"on":"off"}</span>
      </button>
    </footer>
    <div className="scroll-reel" aria-hidden="true"/>
    {panel && <Drawer kind={panel} current={current} close={close} go={go} studio={()=>open("studio")} stillsOnly={stillsOnly} switchRenderer={switchRenderer}/>}
  </div>;
}
