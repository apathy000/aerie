type Name = "arrow" | "diagonal" | "down" | "menu" | "close" | "play" | "pause" | "replay";
export function Glyph({name,size=16}:{name:Name;size?:number}) {
  const paths:Record<Name,React.ReactNode>={
    arrow:<path d="M3 12h17m-6-6 6 6-6 6"/>,
    diagonal:<path d="M5 19 18.5 5.5M6 5h13v13"/>,
    down:<path d="M12 3v17m-6-6 6 6 6-6"/>,
    menu:<><path d="M2 8h20M2 16h20"/></>,
    close:<path d="m5 5 14 14M19 5 5 19"/>,
    play:<path d="m7 4 12 8-12 8z"/>,
    pause:<path d="M8 5v14M16 5v14"/>,
    replay:<path d="M4 11a8 8 0 1 1 2 7M4 4v7h7"/>,
  };
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>;
}

export function Mark() {
  return <svg className="brand-mark" aria-hidden="true" viewBox="0 0 42 32" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="square">
    <path d="M2.5 27.5 19.1 4.3l10.1 14.1M10.3 27.5 21.8 11.4 33.3 27.5M18.1 27.5l7.6-10.7 7.7 10.7h6.1L22.7 4.1"/>
  </svg>;
}
