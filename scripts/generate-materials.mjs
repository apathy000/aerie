import sharp from "sharp";
import {mkdir} from "node:fs/promises";

const size=540;
const rng=(x,y)=>{
  const n=Math.sin(x*127.1+y*311.7)*43758.5453;
  return n-Math.floor(n);
};
const mix=(a,b,t)=>a+(b-a)*t;
function noise(x,y){
  const ix=Math.floor(x),iy=Math.floor(y),u=x-ix,v=y-iy;
  return mix(mix(rng(ix,iy),rng(ix+1,iy),u),mix(rng(ix,iy+1),rng(ix+1,iy+1),u),v);
}
const samples=[
  ["travertine",[176,166,152],(x,y)=>noise(x/85,y/5)*35+Math.sin(y*.16+noise(x/100,y/30)*5)*12-(rng(x,y)>.975?42:0)],
  ["concrete",[136,132,123],(x,y)=>noise(x/38,y/42)*31+noise(x/4,y/4)*11-(rng(x,y)>.981?45:0)],
  ["oak",[156,112,73],(x,y)=>noise((x+12*Math.sin(y/170))/3,y/190)*48+Math.sin(x*.67+noise(x/80,y/140)*5)*13],
  ["marble",[39,38,37],(x,y)=>{const vein=Math.abs(Math.sin(x*.019+y*.021+noise(x/86,y/94)*5));return noise(x/36,y/51)*15+Math.pow(1-vein,16)*122;}],
  ["steel",[145,148,149],(x,y)=>noise(x/180,y*1.9)*32+Math.sin(x/55+y/210)*17],
  ["glass",[64,73,70],(x,y)=>Math.max(0,1-Math.abs(x-y*.75-150)/100)*57+noise(x/160,y/160)*12],
  ["limestone",[188,175,151],(x,y)=>noise(x/20,y/23)*29+noise(x/2,y/2)*13-(rng(x,y)>.986?24:0)],
];
await mkdir("public/materials",{recursive:true});
await Promise.all(samples.map(async ([id,tint,pattern])=>{
  const pixels=Buffer.alloc(size*size*3);
  for(let y=0;y<size;y++) for(let x=0;x<size;x++){
    const tone=pattern(x,y)+(rng(x,y)-.5)*13-11;
    const index=(y*size+x)*3;
    for(let ch=0;ch<3;ch++) pixels[index+ch]=Math.min(255,Math.max(0,tint[ch]+tone));
  }
  await sharp(pixels,{raw:{width:size,height:size,channels:3}}).webp({quality:86}).toFile(`public/materials/${id}.webp`);
}));
