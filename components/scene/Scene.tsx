"use client";

import { Component, useEffect, useMemo, useRef, type ReactNode, type RefObject } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrthographicCamera } from "@react-three/drei";
import { Bloom, EffectComposer } from "@react-three/postprocessing";
import * as THREE from "three";
import { createLandscape } from "./landscape";
import { createVilla } from "./villa";
import { inspectionPart, type Inspection } from "./inspection";
import { assemblyAt, ease, PALETTE, phaseAt } from "../study";

interface Props {
  progress: RefObject<number>;
  onReady: () => void;
  onLoss: () => void;
  reduced: boolean;
  paused: boolean;
  effects: boolean;
  inspection?: Inspection;
}

const sunDay = new THREE.Color("#fff1d9"), sunDusk = new THREE.Color(PALETTE.amber), moon = new THREE.Color("#92a9df");
const skyDay = new THREE.Color("#eff3fa"), skyNight = new THREE.Color("#92a8d7");
const soilDay = new THREE.Color("#a8a38e"), soilNight = new THREE.Color("#3b4055");

function Residence({progress,reduced,onReady,onLoss,inspection}: Pick<Props,"progress"|"reduced"|"onReady"|"onLoss"|"inspection">) {
  const model = useMemo(()=>{
    const villa=createVilla();
    return {land:createLandscape(),villa,partHeights:villa.object.children.map(part=>part.position.y)};
  },[]);
  const root = useRef<THREE.Group>(null);
  const cam = useRef<THREE.OrthographicCamera>(null);
  const sun = useRef<THREE.DirectionalLight>(null);
  const ambient = useRef<THREE.HemisphereLight>(null);
  const living = useRef<THREE.PointLight>(null), bedroom = useRef<THREE.PointLight>(null);
  const first = useRef(0), lastShadow = useRef(-1), lastNight = useRef(-1);
  const {size,gl,invalidate,setDpr}=useThree();
  const sample = useRef({frames:0,seconds:0,ratio:1});
  useEffect(()=>{
    if(!inspection?.wireframe)return;
    const wire=new THREE.MeshBasicMaterial({color:0xefe6d5,wireframe:true,transparent:true,opacity:.68});
    const original=new Map<THREE.Mesh,THREE.Material|THREE.Material[]>();
    model.villa.object.traverse(child=>{
      if(child instanceof THREE.Mesh){original.set(child,child.material);child.material=wire;}
    });
    invalidate();
    return ()=>{original.forEach((material,mesh)=>{mesh.material=material;});wire.dispose();invalidate();};
  },[inspection?.wireframe,model,invalidate]);
  useEffect(()=>{if(inspection)invalidate();},[inspection,invalidate]);
  useEffect(()=>{
    const maximum=Math.min(window.devicePixelRatio,1.55,Math.sqrt(3600000/(size.width*size.height)));
    sample.current={frames:0,seconds:0,ratio:maximum};
    setDpr(maximum);
  },[size.width,size.height,setDpr]);
  useEffect(()=>{
    if(!reduced) return;
    const redraw=()=>invalidate();
    window.addEventListener("scroll",redraw,{passive:true});
    redraw();
    return ()=>window.removeEventListener("scroll",redraw);
  },[reduced,invalidate]);
  const shadowRes=size.width<770?1024:2048;

  useEffect(()=>{
    function lost(e:Event){e.preventDefault();first.current=0;onLoss();}
    function restored(){first.current=0;lastShadow.current=-1;invalidate();}
    const canvas=gl.domElement;
    canvas.addEventListener("webglcontextlost",lost);
    canvas.addEventListener("webglcontextrestored",restored);
    return ()=>{
      canvas.removeEventListener("webglcontextlost",lost);
      canvas.removeEventListener("webglcontextrestored",restored);
    };
  },[gl,invalidate,onLoss]);

  useEffect(()=>()=>{model.land.dispose();model.villa.dispose();},[model]);

  useFrame(({clock,gl:renderer},delta)=>{
    if(!root.current || !cam.current || !sun.current || !ambient.current) return;
    const p=inspection?.light ?? progress.current, {light,night,dusk}=phaseAt(p);
    const assembly=inspection?1:assemblyAt(p), t=reduced||inspection?0:clock.elapsedTime;
    const mobile=size.width<600 || (size.width<760 && size.height>520) || (size.width<1000 && size.height>size.width*1.03);
    const narrowDesktop=!mobile && size.width<1050;
    const width=Math.min(size.width*(mobile?1.08:narrowDesktop?.618:.656),size.height*(mobile?.565:size.height<520?.93:1.028));
    const zoom=(inspection?Math.min(size.width*.9,size.height*1.05):width)/35;
    const cx=size.width*(inspection?.5:mobile?.5:.687),cy=size.height*(inspection?.54:mobile?.643:.514);
    const c=cam.current;
    c.left=-cx/zoom;c.right=(size.width-cx)/zoom;
    c.top=cy/zoom;c.bottom=-(size.height-cy)/zoom;
    const turn=inspection?.angle ?? (reduced?0:.105*ease(.12,.55,p)-.17*ease(.65,1,p));
    const a=Math.atan2(29,38)+turn, distance=48;
    c.position.set(Math.sin(a)*distance,17.3+(reduced?0:2.6*Math.sin(Math.PI*p)),Math.cos(a)*distance);
    c.lookAt(0,-1.7,0);
    c.updateProjectionMatrix();
    root.current.position.y=Math.sin(t*.25)*.145;
    root.current.rotation.y=Math.sin(t*.097)*.011;
    model.villa.update(assembly,night);
    if(inspection){
      model.villa.object.children.forEach((part,index)=>{
        const {y,visible}=inspectionPart(index,model.partHeights[index],inspection);
        part.position.y=y;
        part.visible=visible;
      });
      renderer.shadowMap.needsUpdate=true;
    }
    model.land.update(t,night);

    sun.current.position.set(-16+light*6,26-light*14,19-16*light);
    sun.current.color.copy(sunDay).lerp(sunDusk,dusk*.88).lerp(moon,night);
    sun.current.intensity=2.55-.5*dusk-1.85*night;
    ambient.current.color.copy(skyDay).lerp(skyNight,night);
    ambient.current.groundColor.copy(soilDay).lerp(soilNight,night);
    ambient.current.intensity=1.35-night*.66;
    if(living.current) living.current.intensity=inspection?.level==="upper"?0:night*102;
    if(bedroom.current) bedroom.current.intensity=inspection?.level==="ground"?0:night*72;
    if(Math.abs(lastShadow.current-assembly)>.002 || Math.abs(lastNight.current-light)>.008){
      renderer.shadowMap.needsUpdate=true;lastShadow.current=assembly;lastNight.current=light;
    }
    if(first.current<3){
      if(++first.current===3) onReady();
      else invalidate();
    }
    if(!reduced && delta>0 && delta<.2){
      const window=sample.current;
      window.seconds+=delta;
      if(++window.frames>=60){
        if(window.seconds/window.frames>1/44 && window.ratio>.88){
          window.ratio=Math.max(.85,window.ratio*.84);
          setDpr(window.ratio);
        }
        window.seconds=0;window.frames=0;
      }
    }
  });

  return <>
    <OrthographicCamera ref={cam} makeDefault manual near={.1} far={175} position={[29,17.3,38]}/>
    <hemisphereLight ref={ambient} args={["#eff3fa","#a8a38e",1.35]}/>
    <directionalLight ref={sun} position={[-16,26,19]} castShadow intensity={2.55} shadow-mapSize-width={shadowRes} shadow-mapSize-height={shadowRes}
      shadow-camera-left={-21} shadow-camera-right={21} shadow-camera-top={21} shadow-camera-bottom={-21} shadow-camera-near={.5}
      shadow-camera-far={76} shadow-normalBias={.026} shadow-bias={-.00021} shadow-radius={2.1}/>
    <group ref={root}>
      <primitive object={model.land.object} dispose={null}/><primitive object={model.villa.object} dispose={null}/>
      <pointLight ref={living} color="#ffc080" position={[1.7,2.95,-.15]} intensity={0} distance={10} decay={2}/>
      <pointLight ref={bedroom} color="#ffbd76" position={[-1.8,6.25,-.12]} intensity={0} distance={8} decay={2}/>
    </group>
  </>;
}

class WebGLBoundary extends Component<{children:ReactNode;onLoss:()=>void},{broken:boolean}> {
  state={broken:false};
  static getDerivedStateFromError(){return {broken:true};}
  componentDidCatch(){this.props.onLoss();}
  render(){return this.state.broken?null:this.props.children;}
}

export default function Scene(props:Props) {
  return <WebGLBoundary onLoss={props.onLoss}>
    <Canvas dpr={[1,1.55]} shadows={{type:THREE.PCFShadowMap}} frameloop={props.paused||props.reduced?"demand":"always"}
      gl={{antialias:true,alpha:true,powerPreference:"high-performance",stencil:false,toneMapping:THREE.ACESFilmicToneMapping}}
      onCreated={({gl})=>{gl.setClearColor(0,0);gl.shadowMap.autoUpdate=false;gl.shadowMap.needsUpdate=true;gl.toneMappingExposure=.99;}}
      fallback={null} style={{pointerEvents:"none"}}>
      <Residence {...props}/>
      {props.effects && !props.reduced && <EffectComposer multisampling={0} resolutionScale={.5}><Bloom luminanceThreshold={.98} intensity={.16} mipmapBlur levels={3}/></EffectComposer>}
    </Canvas>
  </WebGLBoundary>;
}
