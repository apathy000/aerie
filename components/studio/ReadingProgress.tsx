"use client";

import {useEffect,useRef} from "react";

export default function ReadingProgress(){
  const bar=useRef<HTMLDivElement>(null);
  useEffect(()=>{
    const article=document.getElementById("journal-article");
    if(!article)return;
    let frame=0;
    function measure(){
      frame=0;
      if(!article||!bar.current)return;
      const {top,height}=article.getBoundingClientRect();
      const travel=Math.max(1,height-window.innerHeight);
      bar.current.style.transform=`scaleX(${Math.min(1,Math.max(0,-top/travel))})`;
    }
    function update(){if(!frame)frame=requestAnimationFrame(measure);}
    measure();
    const resize=new ResizeObserver(update);resize.observe(article);
    window.addEventListener("scroll",update,{passive:true});
    return ()=>{window.removeEventListener("scroll",update);resize.disconnect();cancelAnimationFrame(frame);};
  },[]);
  return <div className="reading-progress" aria-hidden="true"><div ref={bar}/></div>;
}
