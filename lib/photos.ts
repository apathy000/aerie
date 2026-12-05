type Tone = "warm" | "neutral" | "cool";

function photo(
  id: string,
  src: string,
  width: number,
  height: number,
  focal: string,
  tone: Tone,
  alt: string,
  source = id,
) {
  return { id, src, width, height, focal, tone, alt, source, maxCssWidth: Math.floor(width / 1.6) };
}

const editorial = (id: string, width: number, height: number, focal: string, tone: Tone, alt: string, source = id) =>
  photo(id, `/editorial/${id}.webp`, width, height, focal, tone, alt, source);

const texture = (id: string, alt: string) =>
  photo(id, `/materials/${id}.webp`, 540, 540, "center", "neutral", alt);

const still = (index: number, alt: string) =>
  photo(`study-${index}`, `/scene/study-${index}.webp`, 1155, 1023, "center", index === 4 ? "cool" : "neutral", alt);

export const photos = {
  aether: editorial("aether-model", 1440, 960, "center", "neutral", "A three-dimensional house model on a floating alpine plinth"),
  courtyard: editorial("courtyard", 1600, 1068, "center", "cool", "Leafy trees around a paved courtyard between white buildings"),
  courtyardWarm: editorial("courtyard-warm", 1600, 1068, "54% 55%", "warm", "Leafy trees around a paved courtyard between white buildings", "courtyard"),
  detail: editorial("detail", 1600, 2139, "74% 39%", "neutral", "Tall windows lighting a concrete interior beside a dark wall"),
  commercialWindow: photo("commercial-window", "/editorial/crops/commercial-window.webp", 1200, 830, "72% 41%", "neutral", "Daylight crossing the tall window openings of a concrete interior", "detail"),
  interior: editorial("interior", 1600, 1065, "52% 54%", "warm", "A sunlit living room with timber flooring and a balcony window"),
  landscape: editorial("landscape", 1600, 1067, "center", "cool", "A furnished terrace looking towards a mountain landscape"),
  landscapeWarm: editorial("landscape-warm", 1600, 1067, "52% 40%", "warm", "A furnished terrace looking towards a mountain landscape", "landscape"),
  monolith: editorial("monolith", 764, 508, "52% 50%", "warm", "A board-formed concrete house with a deep entrance shadow and a rocky foreground"),
  pavilion: editorial("pavilion", 764, 508, "51% 56%", "warm", "A lit glass pavilion seen through trees at dusk"),
  retreat: editorial("retreat", 764, 508, "62% 50%", "warm", "A low stone and glass house with warm lights above a forested mountain slope"),
  stair: editorial("stair", 764, 508, "44% 52%", "warm", "Honed stone stairs and an oak railing in angled sunlight"),
  travertine: texture("travertine", "Honed travertine texture with parallel bands"),
  concrete: texture("concrete", "Gray cast concrete texture"),
  oak: texture("oak", "Natural oak texture with visible grain"),
  marble: texture("marble", "Black marble texture with pale veins"),
  steel: texture("steel", "Brushed steel texture with a directional finish"),
  glass: texture("glass", "Gray smoked-glass texture study"),
  limestone: texture("limestone", "Pale limestone texture with fine grain"),
  alpine: photo("alpine-air", "/scene/alpine-air.webp", 2048, 1152, "center", "neutral", "Layered alpine silhouettes"),
  study0: still(0, "The completed Aether House"),
  study1: still(1, "The Aether House plinth and terrain"),
  study2: still(2, "The frame of Aether House"),
  study3: still(3, "Aether House with its enclosed volumes and terrace"),
  study4: still(4, "Aether House lit at night"),
} as const;

export type PhotoKey = keyof typeof photos;
export const photoBySource = new Map(Object.values(photos).map(entry => [entry.src, entry]));

/** Maximum rendered image widths, in CSS pixels, for the shared layout slots. */
export const photoSlots = {
  card: 470,
  illustration: 470,
  feature: 1000,
  modelFeature: 820,
  cover: 1000,
  choice: 320,
  texture: 337,
} as const;

export type PhotoSlot = keyof typeof photoSlots;
