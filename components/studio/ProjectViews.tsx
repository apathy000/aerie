"use client";

import { useRef, useState, type MouseEvent } from "react";
import { Photo } from "./Editorial";

type View = { src: string; alt: string; caption: string };

export default function ProjectViews({ views, notes }: { views: readonly View[]; notes: readonly [string, string][] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);

  function expand(event: MouseEvent<HTMLButtonElement>, selected: number) {
    trigger.current = event.currentTarget;
    setIndex(selected);
    setOpen(true);
    dialog.current?.showModal();
  }

  function step(amount: number) {
    setIndex(current => (current + amount + views.length) % views.length);
  }

  return <section className="project-views" aria-label="Project reference images">
    {views.map((view, i) => <article className="project-view-row" data-lead={i === 0} key={view.src}>
      <figure className="project-view" data-lead={i === 0} data-reveal>
        <div className="gallery-image">
          <Photo {...view} sizes={i === 0 ? "(max-width: 1100px) 89vw, 1000px" : "(max-width: 680px) calc(100vw - 44px), 470px"} slot={i === 0 ? "cover" : "illustration"} />
        </div>
        <figcaption>
          <span>{view.caption}</span>
          <button className="button button-outline" type="button" aria-haspopup="dialog" onClick={event => expand(event, i)} aria-label={`Fullscreen view ${i + 1}`}>Fullscreen</button>
        </figcaption>
      </figure>
      {notes[i - 1] && <div className="project-view-note"><h2>{notes[i - 1][0]}</h2><p>{notes[i - 1][1]}</p></div>}
    </article>)}
    <dialog ref={dialog} className="gallery-modal" aria-label="Fullscreen project gallery"
      onClose={() => { setOpen(false); trigger.current?.focus(); }}
      onKeyDown={event => {
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          step(event.key === "ArrowRight" ? 1 : -1);
        }
      }}>
      {open && <>
        <div className="gallery-modal-controls">
          <button type="button" className="button button-outline" onClick={() => step(-1)}>Previous image</button>
          <button type="button" className="button button-outline" onClick={() => step(1)}>Next image</button>
          <button type="button" className="button button-light" onClick={() => dialog.current?.close()}>Close gallery</button>
        </div>
        <figure>
          <div className="gallery-image"><Photo key={views[index].src} {...views[index]} slot={index === 0 ? "cover" : "illustration"} sizes="(max-width: 1100px) 89vw, 1000px" /></div>
          <figcaption aria-live="polite">{index + 1} / {views.length} · {views[index].caption}</figcaption>
        </figure>
      </>}
    </dialog>
  </section>;
}
