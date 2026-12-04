import "./notes.css";

export function ResidencePlan() {
  return (
    <svg viewBox="0 0 392 226" role="img" aria-label="Schematic ground floor plan showing the library, living pavilion, pool terrace and steps to the meadow.">
      <g className="notes-drawing-faint">
        <path d="M34 63c18-26 61-33 93-34s57-8 97-2 75 2 104 18 42 28 42 56-11 53-34 66-66 16-107 23-93 13-139-1-74-32-72-63 7-43 16-63Z" />
        <path d="M42 69c17-24 56-30 88-31s56-8 94-2 73 3 99 17 37 25 37 49-11 46-31 58-63 14-102 21-89 11-132-1-68-28-66-55 6-39 13-56Z" />
      </g>
      <g className="notes-drawing-line">
        <path d="M61 49h259v139H61z" />
        <path d="M72 134h145v45H72z" />
        <path d="M75 137h139v39H75z" className="notes-water" />
        <path d="M238 188v18h74v-18m-74 4h74m-74 4h74m-74 4h74m-74 4h74" />
        <path d="M80 64h231v64H80z" strokeDasharray="3 3" opacity=".53" />
        <path d="M85 69h216v50h-27m-109 0h-20m-22 0H85V69m60 0v36" className="notes-cut-line" />
        <path d="M165 117h108m-108 4h108m30-25v25h-30m26-25v21" />
        <path d="M183 116v6m18-6v6m18-6v6m18-6v6m18-6v6m44-11h6" />
        <path d="M89 73h35v4H89zm0 8h4v24h-4zm141-9h51v6h-51z" />
        <path d="M233 90h22v9h-22zm-8-13h38v7h-38z" />
        <path d="M244 143h13v28h-13zm0 8h13m12-8h13v28h-13zm0 8h13" />
      </g>
      <g className="notes-drawing-type" textAnchor="middle">
        <text x="112" y="100">Library</text><text x="194" y="99">Living</text><text x="145" y="160">Pool</text>
      </g>
    </svg>
  );
}

export function ResidenceSection() {
  return (
    <svg viewBox="0 0 392 171" role="img" aria-label="Section sketch of the stepped roofs, recessed upper floor and stone terraces of Aether House.">
      <g className="notes-drawing-faint">
        <path d="m9 117 31-5 28 3 18-2m256 1 22 3 20-4M17 124l28-4 24 2m259 1 24 1 28-5" />
        <path d="M30 136c33-15 49-18 82-14s65-2 100 1 70-2 105 0 48 7 61-1m-333 16c38-16 65-8 89-7s42-6 65-3 81-2 104 4 39 3 53 0m-286 9c23-6 40-6 61-4m94 0c29-3 46-2 65 3" />
        <path d="M49 112c-2-12 1-22-2-35m2 25-9-11m8 4 11-12m-13 5-8-9m10 4 4-6m-16 6c-9 3-16-5-9-10-5-4 1-12 7-10 2-8 10-9 15-4 5-6 11-2 13 2 7-1 11 4 7 9 6 4 3 12-4 12-5 4-11 2-14 1-7 4-11 3-15 0Z" />
      </g>
      <g className="notes-drawing-line">
        <path d="M73 113h231v6H73zM87 74h210v5H87zm15-34h135v5H102z" className="notes-cut-fill" />
        <path d="M108 74V45h3v29m116 0V45h3v29m-71 0V45h2v29m21 0V45m26 29V45" />
        <path d="M117 46v27m3-27v27m3-27v27m3-27v27m3-27v27m3-27v27m3-27v27m3-27v27" />
        <path d="M235 72h49V62h-49m24 1v9m-157 40V79h3v33m26 0V79h2v33m38 0V79m31 33V79m31 33V79m33 33V79h3v33m-151-3v-8h9v8m21 0v-7h20v7m14 0v-5h12v5m38 0v-7h21v7" />
        <path d="M238 110h47m-48 2h50M304 115h8v2h7v2h7v2h8" />
      </g>
    </svg>
  );
}

const entries = [
  ["Typology", "Private residence"],
  ["Setting", "Alpine meadow"],
  ["Elevation", "2,140 m"],
  ["Design year", "2026"],
];

export default function ProjectNotes({ kind }: { kind: "studio" | "dossier" }) {
  if (kind === "studio") {
    return (
      <article className="project-notes">
        <h2 className="notes-title">AERIE Studio</h2>
        <p className="notes-intro">AERIE is an architecture and real-estate studio exploring how a home meets its landscape.</p>
        <figure className="notes-figure">
          <ResidenceSection />
          <figcaption><span>Aether House</span><span>Schematic section</span></figcaption>
        </figure>
        <p className="notes-copy">The living room extends beneath a projecting roof. Its shadow marks the threshold between the glass and the pool. Above, oak fins shade the private rooms and catch the low evening light.</p>
      </article>
    );
  }
  return (
    <article className="project-notes">
      <h2 className="notes-title">Aether House</h2>
      <p className="notes-intro">Two offset pavilions share a stone terrace. From the living room, the pool’s edge meets the alpine horizon.</p>
      <figure className="notes-figure">
        <ResidencePlan />
        <figcaption><span>Ground floor plan</span><span>Schematic</span></figcaption>
      </figure>
      <dl className="notes-record">{entries.map(([term, value]) => (
        <div key={term}><dt>{term}</dt><dd>{value}</dd></div>
      ))}</dl>
    </article>
  );
}
