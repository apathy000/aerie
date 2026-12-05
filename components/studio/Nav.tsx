"use client";

import Link, { useLinkStatus } from "next/link";
import {usePathname, useRouter} from "next/navigation";
import { PrefetchKind } from "next/dist/client/components/router-reducer/router-reducer-types";
import {useEffect,useRef,useState} from "react";
import {Photo} from "./Editorial";
import MagneticLink from "./MagneticLink";
import Drawing from "./Drawing";
import { photos } from "../../lib/photos";

export const navigation=[
  ["Home","/",photos.aether],["Studio","/studio",photos.stair],["Projects","/projects",photos.retreat],["Services","/services",photos.monolith],
  ["Materials","/materials",photos.detail],["Process","/process",photos.courtyard],["Journal","/journal",photos.interior],["Contact","/contact",photos.pavilion],
] as const;

function isCurrent(path:string,href:string){return href==="/" ? path===href : (path===href||path.startsWith(href+"/"));}

function needsFullPrefetch(href: string) {
  return href === "/contact" || href === "/materials";
}

function NavigationStatus({ label }: { label: string }) {
  const { pending } = useLinkStatus();
  return <>
    <span className="sr-only" role="status">{pending ? `Opening ${label}` : ""}</span>
    {pending && <span className="studio-link-pending" aria-hidden="true" />}
  </>;
}

export default function Nav() {
  const path=usePathname();
  const router=useRouter();
  const [preview,setPreview]=useState(0);
  const [openedAt,setOpenedAt]=useState<string|null>(null);
  const open=openedAt===path;
  const modal=useRef<HTMLDialogElement>(null);
  const trigger=useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (process.env.NODE_ENV !== "production" || !matchMedia("(max-width: 1110px)").matches) return;
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (connection?.saveData) return;

    // The inline links are hidden at this width, so viewport prefetch waits for the dialog.
    function prefetchMenu() {
      for (const [, href] of navigation.slice(1)) {
        router.prefetch(href, needsFullPrefetch(href) ? { kind: PrefetchKind.FULL } : undefined);
      }
    }

    if ("requestIdleCallback" in window) {
      const idle = window.requestIdleCallback(prefetchMenu, { timeout: 1000 });
      return () => window.cancelIdleCallback(idle);
    }
    const timer = setTimeout(prefetchMenu, 250);
    return () => clearTimeout(timer);
  }, [router]);
  useEffect(()=>{
    const dialog=modal.current;
    if(!dialog) return;
    if(open&&!dialog.open) dialog.showModal();
    if(!open&&dialog.open) dialog.close();
    if(!open) return;
    const before=document.documentElement.style.overflow;
    document.documentElement.style.overflow="hidden";
    return ()=>{document.documentElement.style.overflow=before;};
  },[open]);
  function dismiss(focus=false){setOpenedAt(null);if(focus)requestAnimationFrame(()=>trigger.current?.focus());}
  return <>
    <nav className="studio-nav" aria-label="Main navigation">
      {navigation.slice(1).map(([label,href])=><Link key={href} href={href} prefetch={needsFullPrefetch(href) ? true : undefined} aria-current={isCurrent(path,href)?"page":undefined}>
        {label}<NavigationStatus label={label} />
      </Link>)}
    </nav>
    {path!=="/contact"&&<MagneticLink href="/contact" className="button button-outline header-inquiry">Start a project</MagneticLink>}
    <button ref={trigger} type="button" className="studio-menu exhibition-menu" aria-expanded={open} aria-controls="exhibition-menu" aria-haspopup="dialog" onClick={()=>setOpenedAt(path)}>Menu <span className="menu-lines" aria-hidden="true" /></button>
    <dialog ref={modal} id="exhibition-menu" className="exhibition-dialog" aria-labelledby="exhibition-menu-title"
      onCancel={event=>{event.preventDefault();dismiss(true);}}
      onClose={()=>{if(!modal.current?.open)setOpenedAt(null);}}>
      <div className="frame exhibition-menu-inner">
        <div className="menu-heading"><p id="exhibition-menu-title" className="eyebrow">AERIE / Navigation</p><button className="button button-outline" onClick={()=>dismiss(true)}>Close menu</button></div>
        <nav aria-label="Exhibition pages">{navigation.map(([label,href],i)=>
          <Link key={href} href={href} prefetch={needsFullPrefetch(href) ? true : undefined} aria-current={isCurrent(path,href)?"page":undefined}
            onNavigate={()=>{if(path===href)dismiss(true);}} onFocus={()=>setPreview(i)} onPointerEnter={()=>setPreview(i)}>
            <span className="eyebrow">{String(i+1).padStart(2,"0")}</span>{label}<NavigationStatus label={label} />
          </Link>)}</nav>
        {path === "/projects/aether-house/details" || path === "/projects/aether-house/model"
          ? <div className="menu-preview" aria-hidden="true"><Photo key={preview} src={navigation[preview][2].src} alt="" sizes="45vw" /></div>
          : <div className="menu-preview menu-linework" aria-hidden="true"><Drawing plan={preview % 2 === 1} /></div>}
      </div>
    </dialog>
  </>;
}
