export type Inspection = {
  angle: number;
  light: number;
  exploded: boolean;
  wireframe: boolean;
  level: "all" | "ground" | "upper";
};

const groundParts = [0, 1, 2, 7];
const upperParts = [3, 4, 5];

export function inspectionPart(index: number, originalY: number, inspection: Inspection) {
  const { exploded, level } = inspection;
  return {
    y: originalY + (exploded && index !== 7 ? index * .58 : 0),
    visible: level === "all" || (level === "ground" ? groundParts : upperParts).includes(index),
  };
}
