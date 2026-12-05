import { collection, journalEdition } from "./collection";
import { photos, type PhotoSlot } from "./photos";

export const studioDescription = "AERIE is an independent architecture and interiors studio exploring the relationship between buildings, landscapes, and everyday life.";



const legacyProjects = [
  {
    slug: "aether-house",
    name: "Aether House",
    type: "Architecture",
    setting: "Alpine landscape",
    status: "Fictional concept study",
    materials: "Concrete · Natural oak · Glass · Stone",
    image: photos.aether.src,
    alt: "The original three-dimensional Aether House model on a floating alpine plinth",
    description: "Two offset volumes meet a stone terrace above the alpine meadow. An interactive study of structure, material, and the passage of light.",
    body: "A ground floor opens to the meadow while a recessed upper level makes room for shade and privacy. Oak fins soften the façade and full-height glazing makes the changing weather part of the rooms. Explore the 3D study to see the structural layers assemble and watch the house move from daylight into evening.",
    gallery: [
      { src: photos.aether.src, alt: "Three-dimensional model of both cantilevered volumes above the meadow", caption: "South-east axonometric · original 3D model" },
      { src: photos.study3.src, alt: "Three-dimensional model of the house and its stone plinth", caption: "Model of the enclosure and terrace", model: true },
      { src: photos.study4.src, alt: "Architectural model of Aether House at night", caption: "Night lighting study", model: true },
    ],
  },
  {
    slug: "stillwater-interior",
    name: "Stillwater Interior",
    type: "Interiors",
    setting: "Residential interiors",
    status: "Design concept",
    image: photos.interior.src,
    materials: "Natural oak · Black marble",
    alt: photos.interior.alt,
    description: "An interior concept organized around daylight, quiet thresholds, and the tactile grain of natural materials.",
    body: "Stillwater imagines a home in which the perimeter carries the light and the center offers retreat. Joinery gives storage a single, continuous expression. The palette is held deliberately close so the texture of wood, stone, and cloth can register as light changes through the day.",
    gallery: [
      { src: photos.interior.src, alt: photos.interior.alt, caption: "Interior atmosphere · reference photograph" },
      { src: photos.detail.src, alt: photos.detail.alt, caption: "Material palette · reference photograph" },
      { src: photos.stair.src, alt: photos.stair.alt, caption: "Joinery and thresholds · reference photograph" },
    ],
  },
  {
    slug: "courtyard-house",
    name: "Courtyard House",
    type: "Architecture",
    setting: "Sheltered landscape",
    status: "Design concept",
    image: photos.courtyardWarm.src,
    materials: "Board-formed concrete · Limestone",
    alt: photos.courtyardWarm.alt,
    description: "A residential concept that pulls daylight and planted space into the center of the plan.",
    body: "Rooms turn toward a planted central court. The layout creates shorter views at the entrance and long diagonal views once inside. Thickened walls hold storage and seating while helping the rooms retain a sense of shelter.",
    gallery: [
      { src: photos.courtyardWarm.src, alt: photos.courtyardWarm.alt, caption: "Architecture and planting · reference photograph" },
      { src: photos.detail.src, alt: photos.detail.alt, caption: "Material and light · reference photograph" },
      { src: photos.pavilion.src, alt: photos.pavilion.alt, caption: "Pavilion and planting · reference photograph" },
    ],
  },
];

const legacyArticles = [
  {
    slug: "designing-with-the-land",
    title: "Designing with the land",
    cover: photos.landscapeWarm,
    topic: "Architecture",
    image: photos.aether.src,
    alt: "Original Aether House model showing its relationship to the alpine terrain",
    summary: "What a slope, a tree line, and the movement of the sun can tell us before a first plan is drawn.",
    sections: [
      ["Read the terrain", "An early site visit is a chance to notice where the ground holds water, how views open as you walk, and where the wind changes direction. These observations can guide a building more reliably than a single view from the road."],
      ["Draw the section first", "On sloping sites, a section makes the relationship between the house and the ground explicit. It shows where to step the building, where to retain earth, and where a window can open directly to the landscape."],
      ["Leave room for change", "Deciduous shade, shifts in drainage, and changing paths across a garden all play out over time. A good site strategy makes room for those changes from the outset."],
    ],
  },
  {
    slug: "the-patina-of-materials",
    title: "The patina of materials",
    cover: photos.detail,
    topic: "Interiors",
    image: photos.detail.src,
    alt: "Sunlit concrete walls and tall windows inside a minimalist space",
    summary: "How timber, stone, and plaster acquire character through light, use, and repair.",
    sections: [
      ["Plan for contact", "A door pull, a kitchen worktop, and the edge of a stair each record use differently. Think about where hands, water, and sunlight will reach a surface before choosing how to finish it."],
      ["Work with samples", "View a sample on site in daylight and under the proposed artificial light. Placing it beside adjoining materials often reveals more than looking at it by itself."],
      ["Make repair possible", "A finish that can be cleaned, patched, or renewed gives a room options as it ages. Ask what routine care looks like and how damaged pieces can be replaced."],
    ],
  },
];

export const portfolio = [legacyProjects[0], ...collection];
export const projects = [...portfolio, ...legacyProjects.slice(1)];
export const articles = [...journalEdition, ...legacyArticles];

export const services = [
  {name:"Architectural design",text:"Plans and sections that respond to the place, people and brief. We develop the agreed idea through coordinated design decisions.",scope:"Concept plans · Spatial strategy · Design development",photo:photos.monolith},
  {name:"Interior design",text:"A room-by-room approach to light, movement, joinery and finishes. We test the details people touch, use and maintain.",scope:"Space planning · Finish palettes · Lighting and joinery",photo:photos.stair},
  {name:"Residential architecture",text:"New homes, additions and renovations shaped by daily rituals and landscape. We consider how rooms can adapt as those rituals change.",scope:"New homes · Extensions · Adaptive layouts",photo:null},
  {name:"Commercial architecture",text:"Clear, legible spaces for gathering, working and welcoming visitors. We develop options against the operational brief.",scope:"Workplaces · Hospitality concepts · Visitor circulation",photo:photos.commercialWindow},
  {name:"Landscape architecture",text:"Connections to the ground, shade, planting and water, coordinated with the building and relevant specialists.",scope:"Site layout · Planting concepts · Exterior thresholds",photo:null},
  {name:"Architectural visualization",text:"Models and images that explain material, volume and light at the points a project needs a decision.",scope:"Massing models · Lighting studies · Concept imagery",photo:null},
  {name:"Concept development",text:"Focused early design work for a brief or site. We compare options and make the assumptions behind them visible.",scope:"Site appraisal · Design options · Early brief",photo:null},
] as const;
export const specialties = [...services.map(service => service.name), "Architecture", "Interiors", "Landscape", "Site & feasibility", "General inquiry"];

export function projectHref(project: (typeof projects)[number]) { return `/projects/${project.slug}`; }
export function articleHref(article: (typeof articles)[number]) { return `/journal/${article.slug}`; }


export const homeWork: ReadonlyArray<{ project: (typeof portfolio)[number]; slot: PhotoSlot }> = [
  { project: portfolio[3], slot: "feature" },
  { project: portfolio[1], slot: "card" },
  { project: portfolio[2], slot: "card" },
];

export const homeJournal: ReadonlyArray<{ article: (typeof journalEdition)[number]; slot: PhotoSlot }> = [
  { article: journalEdition[3], slot: "feature" },
  { article: journalEdition[4], slot: "card" },
  { article: journalEdition[5], slot: "card" },
];

export const homeServices = [
  { title: "Architectural design", summary: "Set the plan, section, and relationship to the site.", href: "/services#architectural-design" },
  { title: "Interior design", summary: "Shape the light, movement, and surfaces of each room.", href: "/services#interior-design" },
  { title: "Residential architecture", summary: "Make a home fit the way you live.", href: "/services#residential-architecture" },
] as const;

export const studioOpeningPhoto = photos.detail;
export const contactPhoto = photos.retreat;
export const consultationPhotos = {
  styles: [photos.pavilion, photos.monolith, photos.landscapeWarm, null],
  moods: [photos.stair, photos.detail, photos.interior, null],
} as const;

export const footerCopy = {
  "/": { title: "Make room for an idea.", text: "Tell us about the place, the people, and what you want it to do." },
  "/studio": { title: "Let’s talk about the place.", text: "Start with what you know about the site and how you want to live." },
  "/projects": { title: "Picture what could be.", text: "Bring us a site or an idea you would like to test." },
  "/services": { title: "Tell us what you want to build.", text: "We can help you define the scope and the first decisions." },
  "/materials": { title: "Start with the surfaces you live with.", text: "We can bring finishes, light, and maintenance into the brief." },
  "/process": { title: "Ready for stage one?", text: "Tell us what needs to change and where you are starting." },
  "/journal": { title: "Have a site in mind?", text: "Start with a conversation about what you see there." },
  "/privacy": { title: "Get in touch with the studio.", text: "Use the contact page for project inquiries or a privacy question." },
} as const;

const materialTerms = {
  travertine: "travertine",
  concrete: "concrete",
  oak: "oak",
  marble: "marble",
  steel: "steel",
  glass: "glass",
  limestone: "limestone",
} as const;

export function projectMaterials(project: (typeof projects)[number]) {
  const specification = project.materials.toLowerCase();
  return (Object.keys(materialTerms) as Array<keyof typeof materialTerms>)
    .filter(id => specification.includes(materialTerms[id]));
}

export function materialHref(id: keyof typeof materialTerms) {
  return `/materials?sample=${id}`;
}
