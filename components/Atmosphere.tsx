import type { CSSProperties } from "react";

export default function Atmosphere() {
  return <div className="atmosphere" aria-hidden="true">
    <div className="sky-plate" />
    <div className="sky-amber" />
    <div className="sky-night" />
    <div className="stars">
      {Array.from({length:82},(_,i)=><i key={i} style={{"--x":((i*37.174+5)%100)+"%","--y":((i*i*7.31+5.1)%72)+"%","--s":i%7===0?"2px":"1px","--b":.32+((i*23)%50)/100} as CSSProperties}/>)}
    </div>
  </div>;
}
