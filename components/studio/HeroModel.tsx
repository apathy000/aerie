"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { chapterAt, chapters } from "../study";
import { Photo } from "./Editorial";

const Scene = dynamic(() => import("../scene/Scene"), { ssr: false });

export default function HeroModel() {
  const model = useRef<HTMLDivElement>(null);
  const progress = useRef(0);
  const [showLive, setShowLive] = useState(false);
  const [ready, setReady] = useState(false);
  const [paused, setPaused] = useState(true);
  const [selected,setSelected]=useState(0);
  const selectedRef=useRef(0);
  const [building,setBuilding]=useState(false);
  const buildInProgress=useRef(false);
  const [buildComplete,setBuildComplete]=useState(false);
  const [hasBuilt,setHasBuilt]=useState(false);
  const [buildStatus,setBuildStatus]=useState("");
  const buildButton=useRef<HTMLButtonElement>(null);
  const fallbackTimers=useRef<number[]>([]);
  const [assetCount,setAssetCount]=useState(0);
  const [showIntro,setShowIntro]=useState(false);
  const tween=useRef<gsap.core.Tween|gsap.core.Timeline|null>(null);
  const selectStep=(index:number)=>{
    if(selectedRef.current!==index){selectedRef.current=index;setSelected(index);}
  };
  const setFill=(value:number)=>buildButton.current?.style.setProperty("--build",String(value));
  function updateBuilding(isBuilding: boolean) {
    buildInProgress.current = isBuilding;
    setBuilding(isBuilding);
  }

  const kill=()=>{
    tween.current?.kill();
    tween.current=null;
    fallbackTimers.current.forEach(window.clearTimeout);
    fallbackTimers.current=[];
    updateBuilding(false);
  };
  const pick=(index:number)=>{
    kill();
    setBuildComplete(false);
    setBuildStatus("");
    setFill(0);
    selectStep(index);
    const target=index===4?1:chapters[index].target;
    if(matchMedia("(prefers-reduced-motion: reduce)").matches||!showLive){progress.current=target;return;}
    tween.current=gsap.to(progress,{current:target,duration:index===4?3.8:1.45,ease:"power2.inOut"});
  };
  const build=()=>{
    if (buildInProgress.current) return;
    kill();
    setHasBuilt(true);
    setBuildComplete(false);
    setBuildStatus("Building the house");
    setFill(0);
    const reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finish=()=>{
      progress.current=.71;
      selectStep(chapterAt(progress.current));
      setFill(1);
      updateBuilding(false);
      setBuildComplete(true);
      setBuildStatus("Build complete");
      tween.current=null;
      fallbackTimers.current=[];
    };
    if(reduced){finish();return;}
    updateBuilding(true);
    if(!showLive){
      [1,2,3].forEach((index,i)=>{
        fallbackTimers.current.push(window.setTimeout(()=>{
          progress.current=chapters[index].target;
          selectStep(index);
          setFill((i+1)/3);
          if(index===3)finish();
        },i*1000));
      });
      return;
    }
    tween.current=gsap.timeline({onComplete:finish})
      .to(progress,{current:.135,duration:.55,ease:"sine.inOut",onUpdate:()=>selectStep(chapterAt(progress.current))})
      .to(progress,{current:.71,duration:3.3,ease:"sine.inOut",onUpdate:()=>{
        selectStep(chapterAt(progress.current));
        setFill((progress.current-.135)/(.71-.135));
      }});
  };
  const onReady = useCallback(() => setReady(true), []);
  const onLoss = useCallback(() => setReady(false), []);

  useEffect(()=>{
    const openingFrame=requestAnimationFrame(()=>{
      try {
        if(!sessionStorage.getItem("aerie-intro-seen")){setShowIntro(true);sessionStorage.setItem("aerie-intro-seen","true");}
      } catch {}
    });
    let active=true;
    const images=["/scene/alpine-air.webp","/scene/study-0.webp"].map(path=>{
      const image=new Image();
      image.onload=()=>{if(active)setAssetCount(count=>count+1);};
      image.src=path;
      return image;
    });
    const timeout=window.setTimeout(()=>setShowIntro(false),2200);
    return ()=>{active=false;cancelAnimationFrame(openingFrame);images.forEach(image=>{image.onload=null;});clearTimeout(timeout);tween.current?.kill();fallbackTimers.current.forEach(window.clearTimeout);};
  },[]);

  useEffect(() => {
    const element = model.current;
    if (!element) return;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    let supported: boolean | undefined;

    function update() {
      const active = visible && !document.hidden && !motion.matches;
      if (active && supported === undefined) {
        const probe = document.createElement("canvas").getContext("webgl2", { failIfMajorPerformanceCaveat: true });
        supported = Boolean(probe);
        probe?.getExtension("WEBGL_lose_context")?.loseContext();
      }
      if (motion.matches) {
        setShowLive(false);
        setReady(false);
      } else if (active && supported) {
        setShowLive(true);
      }
      setPaused(!active);
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    observer.observe(element);
    motion.addEventListener("change", update);
    document.addEventListener("visibilitychange", update);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", update);
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  return <>
  <div className="home-model" ref={model} data-night={selected===4}>
    {showIntro&&assetCount<2&&!ready&&<div className="opening-load"><span>AERIE</span><progress max={2} value={assetCount} aria-label="Opening image assets loaded"/><span>{assetCount*50}%</span></div>}
    <div className="home-model-still" data-ready={ready}>
      <Photo src={`/scene/study-${selected}.webp`} alt={`Original Aether House study — ${chapters[selected].label}`} sizes="(max-width: 430px) 100vw, (max-width: 900px) 430px, 60vw" eager />
    </div>
    <div className="home-model-live" data-ready={ready} aria-hidden="true">
      {showLive && <Scene progress={progress} reduced={false} onReady={onReady} onLoss={onLoss} paused={paused} effects={false} />}
    </div>
  </div>
  <div className="hero-build-controls">
    <button ref={buildButton} type="button" className="hero-build-button" data-untouched={!hasBuilt} aria-disabled={building} aria-busy={building} aria-label={building?"Building the house":buildComplete?"Replay build":"Build the house"} onClick={build}>
      <span className="hero-build-icon" aria-hidden="true">▶</span><span>{building?"Building…":buildComplete?"Replay build":"Build the house"}</span>
    </button>
    <span className="sr-only" aria-live="polite">{buildStatus}</span>
    <div className="hero-chapters" role="group" aria-label="Build steps">
      <span className="eyebrow">Build steps</span>
      <div className="hero-step-buttons">{chapters.map(({id,label},i)=><button type="button" key={id} aria-label={`Step ${i+1}: ${label}`} title={label} aria-pressed={i===selected} onClick={()=>pick(i)}>{String(i+1).padStart(2,"0")}</button>)}</div>
      <span className="hero-stage-name">{chapters[selected].label}</span>
    </div>
  </div>
  </>;
}
