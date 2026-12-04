import { collection, journalEdition } from "./collection";
import { editorialImages } from "./exhibition";

export const studioDescription = "AERIE is an independent architecture and interiors studio exploring the relationship between buildings, landscapes, and everyday life.";



const legacyProjects = [
  {
    slug: "aether-house",
    name: "Aether House",
    type: "Architecture",
    setting: "Alpine landscape",
    status: "Fictional concept study",
    materials: "Concrete · Natural oak · Glass · Stone",
    image: "/editorial/aether-model.webp",
    alt: "The original three-dimensional Aether House model on a floating alpine plinth",
    description: "Two offset volumes meet a stone terrace above the alpine meadow. An interactive study of structure, material, and the passage of light.",
    body: "A ground floor opens to the meadow while a recessed upper level makes room for shade and privacy. Oak fins soften the façade and full-height glazing makes the changing weather part of the rooms. Explore the 3D study to see the structural layers assemble and watch the house move from daylight into evening.",
    gallery: [
      { src: "/editorial/aether-model.webp", alt: "Three-dimensional model of both cantilevered volumes above the meadow", caption: "South-east axonometric · original 3D model" },
      { src: "/scene/study-3.webp", alt: "Three-dimensional model of the house and its stone plinth", caption: "Model of the enclosure and terrace", model: true },
      { src: "/scene/study-4.webp", alt: "Architectural model of Aether House at night", caption: "Night lighting study", model: true },
    ],
  },
  {
    slug: "stillwater-interior",
    name: "Stillwater Interior",
    type: "Interiors",
    setting: "Residential interiors",
    status: "Design concept",
    image: "/editorial/interior.webp",
    alt: "A quiet contemporary interior with natural materials",
    description: "An interior concept organized around daylight, quiet thresholds, and the tactile grain of natural materials.",
    body: "Stillwater imagines a home in which the perimeter carries the light and the center offers retreat. Joinery gives storage a single, continuous expression. The palette is held deliberately close so the texture of wood, stone, and cloth can register as light changes through the day.",
    gallery: [
      { src: "/editorial/interior.webp", alt: "Reference photograph of a contemporary interior", caption: "Interior atmosphere · reference photograph" },
      { src: "/editorial/detail.webp", alt: "Reference photograph of light falling across concrete walls inside a minimalist space", caption: "Material palette · reference photograph" },
    ],
  },
  {
    slug: "courtyard-house",
    name: "Courtyard House",
    type: "Architecture",
    setting: "Sheltered landscape",
    status: "Design concept",
    image: "/editorial/courtyard.webp",
    alt: "A contemporary building framed by vegetation and natural materials",
    description: "A residential concept that pulls daylight and planted space into the center of the plan.",
    body: "Rooms turn toward a planted central court. The layout creates shorter views at the entrance and long diagonal views once inside. Thickened walls hold storage and seating while helping the rooms retain a sense of shelter.",
    gallery: [
      { src: "/editorial/courtyard.webp", alt: "Reference photograph of modern architecture among planting", caption: "Architecture and planting · reference photograph" },
      { src: "/editorial/detail.webp", alt: "Reference photograph of tall windows illuminating a minimalist concrete interior", caption: "Material and light · reference photograph" },
    ],
  },
];

const legacyArticles = [
  {
    slug: "designing-with-the-land",
    title: "Designing with the land",
    topic: "Architecture",
    image: "/editorial/aether-model.webp",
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
    topic: "Interiors",
    image: "/editorial/detail.webp",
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
  {name:"Architectural design",text:"Plans and sections that respond to the place, people and brief. We develop the agreed idea through coordinated design decisions.",scope:"Concept plans · Spatial strategy · Design development",photo:editorialImages.monolith},
  {name:"Interior design",text:"A room-by-room approach to light, movement, joinery and finishes. We test the details people touch, use and maintain.",scope:"Space planning · Finish palettes · Lighting and joinery",photo:editorialImages.stair},
  {name:"Residential architecture",text:"New homes, additions and renovations shaped by daily rituals and landscape. We consider how rooms can adapt as those rituals change.",scope:"New homes · Extensions · Adaptive layouts",photo:editorialImages.retreat},
  {name:"Commercial architecture",text:"Clear, legible spaces for gathering, working and welcoming visitors. We develop options against the operational brief.",scope:"Workplaces · Hospitality concepts · Visitor circulation",photo:editorialImages.detail},
  {name:"Landscape architecture",text:"Connections to the ground, shade, planting and water, coordinated with the building and relevant specialists.",scope:"Site layout · Planting concepts · Exterior thresholds",photo:editorialImages.courtyard},
  {name:"Architectural visualization",text:"Models and images that explain material, volume and light at the points a project needs a decision.",scope:"Massing models · Lighting studies · Concept imagery",photo:editorialImages.pavilion},
  {name:"Concept development",text:"Focused early design work for a brief or site. We compare options and make the assumptions behind them visible.",scope:"Site appraisal · Design options · Early brief",photo:editorialImages.retreat},
] as const;
export const specialties = [...services.map(service => service.name), "Architecture", "Interiors", "Landscape", "Site & feasibility", "General inquiry"];

export function projectHref(project: (typeof projects)[number]) { return `/projects/${project.slug}`; }
export function articleHref(article: (typeof articles)[number]) { return `/journal/${article.slug}`; }
