export default function Drawing({plan=false}:{plan?:boolean}) {
  return <svg className="architectural-drawing" viewBox="0 0 720 480" role="img" aria-label={plan?"Schematic plan with a court bordered by two parallel volumes":"Concept section of stepped pavilions cut into a slope"}>
    <defs><pattern id={plan?"plan-grid":"section-grid"} width="36" height="36" patternUnits="userSpaceOnUse"><path d="M36 0H0v36" fill="none" stroke="currentColor" strokeOpacity=".2"/></pattern></defs>
    <path d="M25 20h670v440H25z" fill={plan?"url(#plan-grid)":"url(#section-grid)"} stroke="currentColor" strokeOpacity=".3"/>
    <g fill="none" stroke="currentColor" strokeWidth="2">
      {plan ? <path pathLength="1" d="M134 103h438v255H134z M146 116h414v230H146z M165 140h369v68H165z M165 252h369v66H165z M270 208v44m142-44v44 M165 172h85m191 0h93m-410 49h458m-416 14h369 M115 68h480m-480-12v24m480-24v24 M120 387h465m-465-12v24m465-24v24" /> : <path pathLength="1" d="M29 340l126-29 49 5 76-11 103 20 112 33 79-2 118 42 M120 266h455v15H120z M188 181h328v12H188z M233 98h218v13H233z M247 111v70m187-70v70m-204 12v73m72-73v73m114-73v73m74-73v73m-343 15v36m389-36v63 M87 78v266m-10-266h20m-20 266h20 M561 282h18v12h18v13h18v12h18v12h18" />}
    </g>
    <g fontFamily="monospace" fontSize="14" fill="currentColor"><text x="46" y="440">{plan?"SCHEMATIC PLAN":"CONCEPT SECTION"}</text><text x="602" y="440">AERIE</text></g>
  </svg>;
}
