export type DrawingVariant = "section" | "plan" | "elevation" | "site" | "axon" | "options";

/* Each variant: [grid pattern id, line work, sheet label, accessible description]. */
const sheets: Record<Exclude<DrawingVariant, "section" | "plan">, [string, string, string, string]> = {
  elevation: [
    "elevation-grid",
    "M45 372h630 M170 250h280v122 M170 250v122 M155 238h315v12H155z M300 168h240v70 M300 168v70 M288 156h268v12H288z M195 280h80v70h-80z M300 280h120v92 M340 280v92m40-92v92 M320 186h200v38H320z M370 186v38m50-38v38m50-38v38 M600 348v24 M552 300a48 48 0 1 0 96 0a48 48 0 1 0 -96 0 M95 156v216m-10-216h20m-20 216h20",
    "ELEVATION",
    "Elevation of a two-storey house with offset flat roofs beside a tree",
  ],
  site: [
    "site-grid",
    "M45 118c155-30 315 30 475-10s130-18 155-8 M45 190c145-30 305 30 465-10s130-20 165-10 M45 300c135-30 285 30 455 0s140-20 175-10 M45 378c125-28 275 28 445 5s140-15 185-8 M300 205h140v70H300z M318 223h104v34H318z M300 275c-35 40-70 85-95 140 M128 240a22 22 0 1 0 44 0a22 22 0 1 0 -44 0 M189 215a16 16 0 1 0 32 0a16 16 0 1 0 -32 0 M534 240a26 26 0 1 0 52 0a26 26 0 1 0 -52 0 M592 330a18 18 0 1 0 36 0a18 18 0 1 0 -36 0 M506 350a14 14 0 1 0 28 0a14 14 0 1 0 -28 0 M640 50v40m-9-28 9-12 9 12",
    "SITE PLAN",
    "Site plan of a house set across contour lines among trees",
  ],
  axon: [
    "axon-grid",
    "M360 110l160 80-160 80-160-80z M200 190v120l160 80 160-80V190 M360 270v120 M400 70l100 50-100 50-100-50z M300 120v50l100 50 100-50v-50 M400 170v50 M140 70h30m-30 0v30 M580 70h-30m30 0v30 M140 410h30m-30 0v-30 M580 410h-30m30 0v-30",
    "AXONOMETRIC",
    "Axonometric view of two stacked volumes inside a camera frame",
  ],
  options: [
    "options-grid",
    "M70 110h180v220H70z M270 110h180v220H270z M470 110h180v220H470z M100 190h120v60H100z M300 160h120v50h-60v70h-60z M495 170h70v50h-70z M565 230h60v60h-60z M70 360h180 M270 360h180 M470 360h180",
    "DESIGN OPTIONS",
    "Three alternative massing plans drawn side by side for comparison",
  ],
};

export default function Drawing({plan=false, variant}:{plan?:boolean; variant?:DrawingVariant}) {
  const kind = variant ?? (plan ? "plan" : "section");
  if (kind !== "plan" && kind !== "section") {
    const [grid, lines, label, description] = sheets[kind];
    return <svg className="architectural-drawing" viewBox="0 0 720 480" role="img" aria-label={description}>
      <defs><pattern id={grid} width="36" height="36" patternUnits="userSpaceOnUse"><path d="M36 0H0v36" fill="none" stroke="currentColor" strokeOpacity=".2"/></pattern></defs>
      <path d="M25 20h670v440H25z" fill={`url(#${grid})`} stroke="currentColor" strokeOpacity=".3"/>
      <g fill="none" stroke="currentColor" strokeWidth="2"><path pathLength="1" d={lines} /></g>
      <g fontFamily="monospace" fontSize="14" fill="currentColor"><text x="46" y="440">{label}</text><text x="602" y="440">AERIE</text></g>
    </svg>;
  }
  const isPlan = kind === "plan";
  return <svg className="architectural-drawing" viewBox="0 0 720 480" role="img" aria-label={isPlan?"Schematic plan with a court bordered by two parallel volumes":"Concept section of stepped pavilions cut into a slope"}>
    <defs><pattern id={isPlan?"plan-grid":"section-grid"} width="36" height="36" patternUnits="userSpaceOnUse"><path d="M36 0H0v36" fill="none" stroke="currentColor" strokeOpacity=".2"/></pattern></defs>
    <path d="M25 20h670v440H25z" fill={isPlan?"url(#plan-grid)":"url(#section-grid)"} stroke="currentColor" strokeOpacity=".3"/>
    <g fill="none" stroke="currentColor" strokeWidth="2">
      {isPlan ? <path pathLength="1" d="M134 103h438v255H134z M146 116h414v230H146z M165 140h369v68H165z M165 252h369v66H165z M270 208v44m142-44v44 M165 172h85m191 0h93m-410 49h458m-416 14h369 M115 68h480m-480-12v24m480-24v24 M120 387h465m-465-12v24m465-24v24" /> : <path pathLength="1" d="M29 340l126-29 49 5 76-11 103 20 112 33 79-2 118 42 M120 266h455v15H120z M188 181h328v12H188z M233 98h218v13H233z M247 111v70m187-70v70m-204 12v73m72-73v73m114-73v73m74-73v73m-343 15v36m389-36v63 M87 78v266m-10-266h20m-20 266h20 M561 282h18v12h18v13h18v12h18v12h18" />}
    </g>
    <g fontFamily="monospace" fontSize="14" fill="currentColor"><text x="46" y="440">{isPlan?"SCHEMATIC PLAN":"CONCEPT SECTION"}</text><text x="602" y="440">AERIE</text></g>
  </svg>;
}
