export const materialSamples = [
  {id:"travertine",name:"Travertine",family:"Sedimentary stone",color:"#b0a59a",note:"Fine horizontal bedding and open pores give a honed face a quiet, directional grain.",use:"Wall cladding, sheltered floors and dry interior surfaces. Confirm slip and sealing requirements by finish."},
  {id:"concrete",name:"Concrete",family:"Cast mineral composite",color:"#8c8880",note:"Aggregate, moulds and curing conditions leave small variations across a cast surface.",use:"Structure, robust walls and exposed ceilings. Specify the formwork and test a full-size sample."},
  {id:"oak",name:"Natural oak",family:"Timber",color:"#a47d53",note:"Open grain softens reflected light. The cut changes the rhythm from straight lines to broad figure.",use:"Joinery, linings, screens and floors. Detail movement and make the finish renewable."},
  {id:"marble",name:"Black marble",family:"Metamorphic stone",color:"#292928",note:"Fine pale veins give dark stone depth. A honed face softens the jump between vein and field.",use:"Vanities, fireplace surrounds and accents. Check how the surface will respond to acids and wear."},
  {id:"steel",name:"Brushed steel",family:"Metal",color:"#a5a7a4",note:"A directional brush breaks down reflection and reveals the plane under raking light.",use:"Handrails, profiles, hardware and worktops. Keep the brush direction consistent across parts."},
  {id:"glass",name:"Smoked glass",family:"Glazing",color:"#565d5b",note:"A grey tint moderates transmitted light and makes reflections stronger in darker rooms.",use:"Partitions, cabinets and screens. Assess visibility and lighting on both sides."},
  {id:"limestone",name:"Limestone",family:"Sedimentary stone",color:"#c5bca9",note:"Fine grains and soft tonal changes become more apparent as light moves across the surface.",use:"Interior floors, masonry and façades. Select a stone and finish for the intended exposure."},
] as const;

export const editorialImages = {
  retreat:{src:"/editorial/retreat.webp",alt:"Low stone and glass retreat in a forested mountain landscape at dusk"},
  monolith:{src:"/editorial/monolith.webp",alt:"Board-formed concrete residence with a deep shadow at the entrance"},
  pavilion:{src:"/editorial/pavilion.webp",alt:"Low glass pavilion illuminated in a grove of olive trees"},
  stair:{src:"/editorial/stair.webp",alt:"Honed stone staircase and oak railing in angled natural light"},
  courtyard:{src:"/editorial/courtyard.webp",alt:"Green trees and a contemporary concrete courtyard"},
  interior:{src:"/editorial/interior.webp",alt:"Daylit living room with timber flooring"},
  detail:{src:"/editorial/detail.webp",alt:"Tall windows casting light into a minimalist concrete interior"},
  landscape:{src:"/editorial/landscape.webp",alt:"Terrace looking out toward a mountain landscape"},
} as const;

export const stages = [
  {name:"Discovery",text:"Start with the routines, requirements, budget and tradeoffs that will shape the commission.",result:"Written brief",image:"monolith"},
  {name:"Research",text:"Walk the site, trace sun and circulation, and locate the constraints worth testing early.",result:"Site observations and context",image:"courtyard"},
  {name:"Sketch",text:"Compare a small set of spatial ideas in loose drawings and sections, while changes are still easy to make.",result:"Initial design sketches",image:"sketch"},
  {name:"Blueprint",text:"Develop the chosen relationships into coordinated concept plans and sections.",result:"Schematic drawings",image:"plan"},
  {name:"3D Model",text:"Test the volume, daylight and views from different points of approach.",result:"Spatial model",image:"model"},
  {name:"Material Selection",text:"Bring samples together in daylight and check tone, touch, care and repair.",result:"Material palette",image:"travertine"},
  {name:"Final Architecture",text:"Review the proposal as a whole and agree the next documents and specialists required for delivery.",result:"Design proposal",image:"retreat"},
] as const;
