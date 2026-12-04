export const projectTypes=["New residence","Renovation or addition","Interior fit-out","Commercial","Landscape","Feasibility study"] as const;
export const architecturalStyles=["Quiet modernism","Material brutalism","Organic architecture","Open to exploration"] as const;
export const atmospheres=["Warm & tactile","Light & restrained","Dark & intimate","Open to exploration"] as const;
export const sizes=["Under 100 m²","100–250 m²","250–500 m²","Over 500 m²","Still exploring"] as const;

export type Consultation={projectType:string;style:string;atmosphere:string;materials:string[];size:string};

export function validateConsultation(input:unknown,materialIds:readonly string[]):Consultation|null {
  if(!input||typeof input!=="object")return null;
  const values=input as Record<string,unknown>;
  const choose=(options:readonly string[],value:unknown)=>options.find(option=>option===value);
  const projectType=choose(projectTypes,values.projectType);
  const style=choose(architecturalStyles,values.style);
  const atmosphere=choose(atmospheres,values.atmosphere);
  const size=choose(sizes,values.size);
  const materials=values.materials;
  if(!projectType||!style||!atmosphere||!size||!Array.isArray(materials)||materials.length<1||materials.length>materialIds.length||
    !materials.every((item):item is string=>typeof item==="string"&&materialIds.includes(item)))return null;
  return {projectType,style,atmosphere,size,materials:[...new Set(materials)]};
}
