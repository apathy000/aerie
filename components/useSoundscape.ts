"use client";

import { useCallback, useEffect, useRef, useState } from "react";

// A loop of filtered, locally synthesized air. Audio only starts after an explicit gesture.
export function useSoundscape() {
  const [enabled,setEnabled]=useState(false);
  const sound=useRef<{context:AudioContext;gain:GainNode;wind:AudioBufferSourceNode}|null>(null);
  const active=useRef(false);
  const timer=useRef<ReturnType<typeof setTimeout>|undefined>(undefined);
  const toggle=useCallback(async()=>{
    clearTimeout(timer.current);
    if(!sound.current) {
      if(!window.AudioContext) return;
      const context=new AudioContext();
      const buffer=context.createBuffer(2,context.sampleRate*8,context.sampleRate);
      for(let channel=0;channel<2;channel++){
        const out=buffer.getChannelData(channel);
        let slow=0;
        for(let i=0;i<out.length;i++){
          slow=(slow+.028*(Math.random()*2-1))/1.028;
          const s=i/out.length;
          out[i]=slow*3.8*(.76+.21*Math.sin(Math.PI*2*s+channel*.4))*Math.min(1,i/400,(out.length-i)/400);
        }
      }
      const wind=context.createBufferSource(),filter=context.createBiquadFilter(),gain=context.createGain();
      wind.buffer=buffer;wind.loop=true;
      filter.type="lowpass";filter.frequency.value=780;gain.gain.value=0;
      wind.connect(filter).connect(gain).connect(context.destination);
      wind.start();
      sound.current={context,gain,wind};
    }
    const {context,gain}=sound.current;
    const next=!active.current;
    active.current=next;
    try {
      if(next) await context.resume();
      if(active.current!==next) return;
      gain.gain.cancelScheduledValues(context.currentTime);
      gain.gain.setTargetAtTime(next?.22:0,context.currentTime,.12);
      if(!next) timer.current=setTimeout(()=>{if(!active.current) void context.suspend();},650);
      setEnabled(next);
    } catch {active.current=false;setEnabled(false);}
  },[]);
  useEffect(()=>()=>{clearTimeout(timer.current);const s=sound.current;if(s){s.wind.stop();void s.context.close();sound.current=null;}},[]);
  return {enabled,toggle};
}
