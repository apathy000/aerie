export const PALETTE = {
  concrete: "#EDE9E3",
  stone: "#BDB8B0",
  oak: "#B98A5E",
  charcoal: "#1C1C1E",
  glass: "#A9C7D4",
  grass: "#6E8B5B",
  foliage: "#3F5A3A",
  amber: "#FFB067",
  navy: "#0A1024",
} as const;

export const chapters = [
  {
    id: "residence", label: "The residence", title: ["Aether", "House."], start: 0, target: 0,
    eyebrow: "A residential study", description: "A private residence suspended between earth and sky. An architectural study in weight, light, and stillness.",
    figure: "South-east axonometric", annotation: "RESIDENCE 001",
  },
  {
    id: "ground", label: "The ground", title: ["Solid", "ground."], start: .095, target: .195,
    eyebrow: "Landscape & foundation", description: "A fragment of alpine terrain carries the first stone terrace. Weathered rock gives way to a thin, level plane.",
    figure: "Terrain and plinth", annotation: "STONE PLINTH",
  },
  {
    id: "structure", label: "The structure", title: ["Open", "structure."], start: .32, target: .443,
    eyebrow: "Frame & volume", description: "Two offset volumes rise from the plinth. Deep cantilevers shelter the living spaces and open the corners to the horizon.",
    figure: "Structural assembly", annotation: "CANTILEVER",
  },
  {
    id: "enclosure", label: "The enclosure", title: ["Quiet", "material."], start: .54, target: .636,
    eyebrow: "Envelope & finish", description: "Oak fins filter the light. Full-height glazing draws the meadow into the rooms, while the pool meets the open sky.",
    figure: "Envelope and terrace", annotation: "TIMBER SCREEN",
  },
  {
    id: "light", label: "The light study", title: ["After", "hours."], start: .735, target: .805,
    eyebrow: "A passage of light", description: "Follow the last light across the terrace. As the alpine sky cools, the illuminated rooms reveal a second elevation.",
    figure: "Diurnal light study", annotation: "INTERIOR LIGHT",
  },
] as const;

export const clamp = (v: number) => Math.min(1, Math.max(0, v));
export function ease(a: number, b: number, value: number) {
  const t = clamp((value - a) / (b - a));
  return t * t * (3 - 2 * t);
}
export function assemblyAt(progress: number) {
  if (progress < .135) return 1 - ease(.012,.135,progress);
  return ease(.135,.71,progress);
}
export function phaseAt(progress: number) {
  const light = clamp((progress - .735) / .265);
  return { light, night: ease(.32,.96,light), dusk: Math.sin(Math.PI*light)**2 };
}
export function chapterAt(progress: number) {
  let index = 0;
  for (let i=1; i<chapters.length; i++) if (progress >= chapters[i].start) index=i;
  return index;
}
