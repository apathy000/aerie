// Render the distant alpine terrain once. The live renderer spends its frames on the residence.
import { mkdirSync } from "node:fs";
import { deflateSync } from "node:zlib";
import sharp from "sharp";

const W = 2048, H = 1152, stride = 3 * W + 1;
const data = Buffer.alloc(stride * H);
const mix = (a,b,t) => a + (b-a)*t;
const clamp = t => Math.min(1,Math.max(0,t));
const smooth = t => t*t*(3-2*t);
function hash(x,y) {
  let n = Math.imul(x, 1597334677) ^ Math.imul(y, 3812015801);
  n = Math.imul(n ^ (n >>> 16), 2246822507);
  return ((n ^ (n >>> 13)) >>> 0) / 4294967295;
}
function noise(x,y) {
  const i=Math.floor(x),j=Math.floor(y),u=smooth(x-i),v=smooth(y-j);
  return mix(mix(hash(i,j),hash(i+1,j),u),mix(hash(i,j+1),hash(i+1,j+1),u),v);
}
function fbm(x,y) {
  return .54*noise(x,y)+.26*noise(x*2.11+19,y*2.11)+.13*noise(x*4.54,y*4.54-17)+.07*noise(x*9.43+5,y*9.43+9);
}
const layers = [
  {z:165,spread:30,amp:23,scale:.022},
  {z:113,spread:27,amp:18,scale:.032},
  {z:73,spread:19,amp:14,scale:.041},
  {z:41,spread:13,amp:8.5,scale:.062},
];
function altitude(x,z){
  let h=-4.4;
  for(let i=0;i<layers.length;i++){
    const l=layers[i], dist=(z-l.z)/l.spread;
    if(Math.abs(dist)>1.75) continue;
    const X=x*l.scale+18.16*i,Z=z*l.scale+8.6*i;
    const ridge=1-Math.abs(2*fbm(X, Z)-1);
    const spur=Math.pow(ridge,3.8);
    const details=fbm(X*3.1+8,Z*3.1);
    const peak=(.30 + .63*spur + .27*details);
    h=Math.max(h,-6.8 + Math.exp(-dist*dist*1.8)*l.amp*peak);
  }
  return h;
}
function pixel(x,y,r,g,b) {const n=y*stride+1+x*3;data[n]=r;data[n+1]=g;data[n+2]=b;}
const horizon=.677*H, focal=W*.88, ey=10;
for(let x=0;x<W;x++){
  const u=x/W;
  for(let y=0;y<H;y++){
    const v=y/H;
    const sky=clamp(v/.70);
    const w=fbm(u*4+11,v*14+3);
    const wisps=clamp((w-.44)*2.8)*(.34+.45*Math.exp(-Math.pow((v-.31)/.21,2)));
    const gr=(hash(x,y)-.5)*1.7;
    const sun=Math.exp(-2.3*((u-.14)**2+(v-.44)**2));
    const t=smooth(sky);
    const color=[mix(172,231,t)+sun*13,mix(191,228,t)+sun*11,mix(196,214,t)+sun*8];
    pixel(x,y,...color.map((c,k)=>mix(c,[247,243,231][k],wisps*.62)+gr));
  }
  let top=H;
  for(let z=8;z<245;z+=.13+z*.0016){
    const X=(u-.5)*W/focal*z+9.4;
    const height=altitude(X,z);
    const yp=Math.floor(horizon-(height-ey)*focal/z);
    if(yp>=top || top<0) continue;
    const dx=(altitude(X+.12,z)-height)/.12, dz=(altitude(X,z+.12)-height)/.12;
    const light=(.43*dx +.56-.45*dz)/Math.sqrt(1+dx*dx+dz*dz);
    const crag=fbm(X*.82+dz*2,z*.9+dx*.3);
    const distant=clamp((z-31)/143), shaded=clamp(light*.85+.16);
    const farFog=.13+distant*.48;
    const tone=shaded*27+crag*14;
    const face=[122+tone,137+tone,135+tone];
    const snow=clamp((height-7.5)*.24)*clamp((light+.05)*1.15)*(.35+crag*.65);
    for(let y=Math.max(0,yp);y<Math.min(top,H);y++){
      const v=y/H;
      const lowMist=clamp((v-.67)/.27);
      const bank=fbm(u*6.5+17,v*29+53);
      const haze=clamp(farFog+.2+(.16+lowMist)*bank*.7+lowMist*.40);
      const gr=(hash(x,y)-.5)*1.8;
      pixel(x,y,...face.map((c,k)=>mix(mix(c,[224,226,221][k],snow),[231,229,216][k],haze)+gr));
    }
    top=yp;
  }
}
const crcTable=Array.from({length:256},(_,n)=>{for(let i=0;i<8;i++)n=n&1?0xedb88320^(n>>>1):n>>>1;return n>>>0;});
function chunk(tag,bytes){const t=Buffer.from(tag),out=Buffer.alloc(bytes.length+12);out.writeUInt32BE(bytes.length);t.copy(out,4);bytes.copy(out,8);let crc=0xffffffff;for(const b of Buffer.concat([t,bytes]))crc=crcTable[(crc^b)&255]^(crc>>>8);out.writeUInt32BE((crc^0xffffffff)>>>0,bytes.length+8);return out;}
const dims=Buffer.alloc(13);dims.writeUInt32BE(W);dims.writeUInt32BE(H,4);dims[8]=8;dims[9]=2;
mkdirSync("public/scene",{recursive:true});
await sharp(Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),chunk("IHDR",dims),chunk("IDAT",deflateSync(data,{level:9})),chunk("IEND",Buffer.alloc(0))])).webp({quality:88}).toFile("public/scene/alpine-air.webp");
