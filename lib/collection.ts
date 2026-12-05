import { photos } from "./photos";

type View = {src:string;alt:string;caption:string;model?:boolean};
type ProjectInput = [string,string,string,string,string,keyof typeof photos,[keyof typeof photos,keyof typeof photos,keyof typeof photos],string,string];
const concepts: ProjectInput[] = [
  ["the-still-house","The Still House","Interiors","Sheltered woodland","Rooms arranged around soft morning light and a single oak joinery wall.","stair",["interior","stair","detail"],"A darker arrival hall makes the living spaces feel brighter without enlarging the windows. Joinery continues through openings to make storage and passage read as one architectural element.","Limestone · Natural oak"],
  ["monolith-residence","Monolith Residence","Architecture","Dry rocky landscape","A single cast volume cut by deep openings and an entrance held in shadow.","monolith",["detail","monolith","stair"],"A solid outer edge tempers the afternoon sun. Window openings are cut at different depths according to where a person sits, stands or passes through the room.","Board-formed concrete · Brushed steel"],
  ["casa-forma","Casa Forma","Interiors","Urban infill","A stair and a tall window organize a compact series of rooms.","detail",["detail","stair","interior"],"The stair becomes a room in itself. The adjoining openings borrow light while their differing proportions give each level its own character.","Travertine · Natural oak"],
  ["horizon-retreat","Horizon Retreat","Architecture","Mountain forest","A low residence threading through trees along the contour of the site.","retreat",["landscapeWarm","retreat","pavilion"],"The roof follows a steady datum. Small changes in floor level bring different rooms into contact with the ground as the slope falls away.","Limestone · Smoked glass"],
  ["olive-house","Olive House","Landscape","Mediterranean grove","A sequence of shaded garden rooms and a planted threshold at the house.","courtyardWarm",["courtyardWarm","pavilion","landscapeWarm"],"Hard surfaces give way to porous ground between the terraces. Existing trees would guide the layout, providing a rhythm to the walk and shade at places to stop.","Limestone · Brushed steel"],
  ["the-glass-pavilion","The Glass Pavilion","Architecture","Olive grove","A thin roof on a bronze-toned frame shelters a single transparent room.","pavilion",["courtyardWarm","pavilion","retreat"],"A low floor plane sits close to the meadow. The roof projects far enough to create a sheltered edge, while an opaque service bay gives the open room a visual anchor.","Smoked glass · Brushed steel"],
  ["terra-residence","Terra Residence","Landscape","Terraced hillside","Stone retaining walls define a series of outdoor rooms down a slope.","landscapeWarm",["landscapeWarm","retreat","courtyardWarm"],"The descent is broken into small landings. Each terrace has its own degree of enclosure, from a sheltered arrival court to a lower outlook open to the landscape.","Travertine · Limestone"],
];

export const collection = concepts.map(([slug,name,type,setting,description,image,views,body,materials]) => {
  const gallery: View[] = views.map((view, i) => ({
    src: photos[view].src,
    alt: photos[view].alt,
    caption: i === 0 ? "Opening view · Concept reference" : "Supporting view · Concept reference",
  }));
  return {slug,name,type,setting,description,image:photos[image].src,alt:photos[image].alt,body,materials,gallery,status:"Fictional concept study"};
});

const entries = [
  {slug:"the-architecture-of-silence",title:"The Architecture of Silence",topic:"Practice",photo:"detail",cover:"detail",summary:"How threshold, acoustics and fewer competing views can make a room feel at ease.",quote:"Quiet can be designed into the route as much as into the room.",sections:[
    ["Make arrival gradual","A deep threshold can slow the rhythm of the street before a room comes into view. Try plotting a visitor’s first five steps and identify the moment when light level, floor texture or enclosure changes."],
    ["Listen to the empty room","Hard parallel surfaces make voices linger. Test a partly furnished room before fixing the final finishes. A soft ceiling treatment, curtain or upholstered bench can reduce reflections without changing the plan."],
    ["Give attention a place to rest","A single window or low wall can orient a room more clearly than many openings competing for attention. Draw sightlines at seated and standing height before choosing where the strongest view belongs."]]},
  {slug:"designing-with-natural-light",title:"Designing with Natural Light",topic:"Light",photo:"stair",cover:"interior",summary:"A practical way to give daylight a role in the plan, from the first site visit through material samples.",quote:"The opening gives light a direction. The room gives it a surface.",sections:[
    ["Watch the sky before placing the window","Visit at two times of day if you can. Note direct sun, reflected light and the shadows cast by neighbouring buildings. Put rooms with incompatible light needs on different edges when the site allows it."],
    ["Use depth as a design variable","A deep reveal can make a bright opening more comfortable by giving the eye a transition. Model the thickness of the wall along with the glass and look at the result from a seat."],
    ["Measure comfort after dark","Work with samples in daylight and under the intended fittings. Light, pale finishes help a dim room, while darker surfaces can make a glare-prone room easier to inhabit."]]},
  {slug:"the-beauty-of-concrete",title:"The Beauty of Concrete",topic:"Materials",photo:"monolith",cover:"detail",summary:"Formwork, aggregate and curing leave a record of the way a concrete wall was made.",quote:"A sample should show a joint, an edge and the field between them.",sections:[
    ["Draw the formwork","The lines between boards or panels become part of the finished elevation. Decide where corners turn, where a pour stops and how the pattern meets other materials."],
    ["Look beyond the colour chip","Cast a trial panel at a useful scale and examine it sideways in sun. Check tie holes, surface air voids, streaking and the difference between wet and dry appearances."],
    ["Detail for water and repair","Rain leaves marks where drips return against the face. Work out the path water will take, and discuss what a patch or a future repair will look like before accepting the finish."]]},
  {slug:"minimalism-and-human-experience",title:"Minimalism and Human Experience",topic:"Interiors",photo:"interior",cover:"interior",summary:"Fewer visual decisions can make everyday rituals easier when the details do enough work.",quote:"A calm room depends on somewhere to put the things people use.",sections:[
    ["Map the ordinary movements","Follow a day from arriving home to clearing dinner. Locate bags, shoes and serving dishes in the plan before you start simplifying walls or joinery."],
    ["Design useful edges","A deep ledge can serve as a seat and a place to set something down. Choose its height through a physical mock-up and check the clear path past it."],
    ["Let details be felt","A handle, stair tread or wall lining offers the hand a cue. Test these moments personally, especially if your palette has few strong visual changes."]]},
  {slug:"architecture-in-harmony-with-nature",title:"Architecture in Harmony with Nature",topic:"Landscape",photo:"pavilion",cover:"landscapeWarm",summary:"What the ground, trees and water tell us about where a building might sit.",quote:"Start with the relationships already present on site.",sections:[
    ["Read the site in section","Mark the steepest route, the lowest wet area and the place where shelter begins. A cross-section can reveal a modest shift in floor level that saves a long retaining wall."],
    ["Make space for trees","Record crown spread and ask a specialist about rooting areas before planning access. Allow for seasonal shade, growth and maintenance well beyond the first photographs."],
    ["Leave an edge that can change","More porous paths and adaptable planting give a landscape room to evolve. Choose which transitions need crisp construction and which can remain a looser boundary."]]},
  {slug:"the-future-of-sustainable-living",title:"The Future of Sustainable Living",topic:"Sustainability",photo:"courtyardWarm",cover:"courtyardWarm",summary:"Begin with retained fabric, comfortable temperatures and the possibility of repair.",quote:"A building that can adapt gives its next occupants more choices.",sections:[
    ["Start with what can stay","For an existing structure, survey foundations, framing and service routes before committing to demolition. Compare options against your budget, programme and likely replacements."],
    ["Reduce recurring demand","Consider daylight, shading, ventilation and insulation together. Use project-specific energy advice to test the design before choosing systems or promising outcomes."],
    ["Design for the next use","Keep common wear parts accessible and record how the assemblies come apart. A suitable bay, floor-to-floor height or service route can make later adaptation less wasteful."]]},
] satisfies Array<{slug:string;title:string;topic:string;photo:keyof typeof photos;cover:keyof typeof photos;summary:string;quote:string;sections:string[][]}>;
export const journalEdition = entries.map(({photo,cover,...entry})=>({...entry,image:photos[photo].src,alt:photos[photo].alt,cover:photos[cover]}));

export const projectNotes: Record<string, readonly [string, string][]> = {
  "the-still-house": [
    ["A slower arrival", "A darker arrival hall gives the eye time to adjust before the morning light opens into the living spaces."],
    ["One continuous edge", "Carry the oak storage wall through the thresholds so the doors, cupboards, and passage share a single rhythm."],
  ],
  "monolith-residence": [
    ["Hold the entrance in shade", "A deep opening makes a sheltered pause between the exposed rock and the interior."],
    ["Size the opening from inside", "Set each reveal by the view and the amount of sun needed from a seat or a standing position."],
  ],
  "casa-forma": [
    ["Give the stair a room", "Let the stair share light with the rooms on either level through a tall window and carefully placed openings."],
    ["Measure the light on each landing", "Keep the finishes close in tone so that a change in light, height, or enclosure marks the transition."],
  ],
  "horizon-retreat": [
    ["Follow a contour", "Carry a low roof along the slope. Leave room between the building and the tree line."],
    ["Let floors meet the hill", "Step the floor where the ground falls away, so each room can open naturally to a different level of the site."],
  ],
  "olive-house": [
    ["Start with established trees", "Use existing canopy to locate the pauses and shaded thresholds along the walk."],
    ["Open the garden to rain", "Break paved terraces with planted, porous ground that changes with the seasons."],
  ],
  "the-glass-pavilion": [
    ["Sit low in the meadow", "Hold the floor close to the ground and extend the roof to make a shaded threshold."],
    ["Give the glass a solid edge", "Group service spaces in an opaque bay to keep the main room open and legible."],
  ],
  "terra-residence": [
    ["Descend in short landings", "Break the slope into small terraces and use low walls to mark each change in level."],
    ["Vary the degree of shelter", "Give the arrival court a protected edge and open the lower terrace to the longest view."],
  ],
  "stillwater-interior": [
    ["Put daylight at the perimeter", "Keep the rooms along the windows open and give the center of the plan a quieter character."],
    ["Let finishes age together", "Use continuous oak joinery and small honed marble accents, with accessible edges for repair."],
  ],
  "courtyard-house": [
    ["Bring daylight into the plan", "Open each principal room to the planted court so greenery stays visible from the center of the home."],
    ["Make the walls useful", "Use the deeper concrete and stone edges for seating and storage beside the courtyard."],
  ],
};
