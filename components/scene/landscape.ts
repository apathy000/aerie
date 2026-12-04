import * as THREE from "three";

type Point = [number, number, number];
type Random = () => number;

const TAU = Math.PI * 2;

function randomSequence(seed: number): Random {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}

const mix = THREE.MathUtils.lerp;

function tint(base: THREE.Color, brightness: number) {
  return base.clone().multiplyScalar(brightness);
}

/** Flat triangles share a material and draw call even when their pigments differ. */
class Faces {
  private positions: number[] = [];
  private colors: number[] = [];

  triangle(a: Point, b: Point, c: Point, color: THREE.Color) {
    this.positions.push(...a, ...b, ...c);
    for (let i = 0; i < 3; i++) this.colors.push(color.r, color.g, color.b);
  }

  quad(a: Point, b: Point, c: Point, d: Point, color: THREE.Color) {
    this.triangle(a, b, d, color);
    this.triangle(d, b, c, color);
  }

  mesh(material: THREE.Material) {
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.Float32BufferAttribute(this.positions, 3));
    geometry.setAttribute("color", new THREE.Float32BufferAttribute(this.colors, 3));
    geometry.computeVertexNormals();
    geometry.computeBoundingSphere();
    return new THREE.Mesh(geometry, material);
  }
}

function shore(angle: number): [number, number] {
  const roughness =
    1 + 0.042 * Math.sin(3 * angle + 0.25) + 0.026 * Math.sin(7 * angle + 0.82)
    + 0.018 * Math.sin(12 * angle - 0.6) + 0.012 * Math.cos(19 * angle);
  return [14.1 * roughness * Math.cos(angle), 12.55 * roughness * Math.sin(angle)];
}

function groundHeight(x: number, z: number, distance: number) {
  const relief = 0.14 * Math.sin(0.75 * x + 0.4 * z) + 0.08 * Math.cos(1.45 * z - 0.3 * x);
  return distance <= 0.67 ? -0.025 : mix(-0.025, -0.12 + relief, (distance - 0.67) / 0.33);
}

function meadowPoint(angle: number, distance: number): Point {
  const [edgeX, edgeZ] = shore(angle);
  const x = edgeX * distance;
  const z = edgeZ * distance;
  return [x, groundHeight(x, z, distance), z];
}

function makeTerrain(terrain: Faces, rng: Random) {
  const slices = 67;
  const greens = ["#6E8B5B", "#83885D", "#8D946A", "#7D8D65"].map(c => new THREE.Color(c));
  const layers = [
    { y: -0.17, radius: 1.001, color: "#747855" },
    { y: -0.34, radius: 1.003, color: "#7B765B" },
    { y: -0.51, radius: 0.999, color: "#69634F" },
    { y: -0.78, radius: 1.001, color: "#A59D85" },
    { y: -1.24, radius: 0.986, color: "#958C7C" },
    { y: -1.42, radius: 0.974, color: "#7D7669" },
    { y: -2.85, radius: 0.907, color: "#918B7F" },
    { y: -3.08, radius: 0.889, color: "#756F65" },
    { y: -4.47, radius: 0.768, color: "#827E74" },
    { y: -4.68, radius: 0.755, color: "#746F65" },
    { y: -6.38, radius: 0.624, color: "#78776E" },
    { y: -7.61, radius: 0.456, color: "#73736D" },
    { y: -9.12, radius: 0.278, color: "#74736B" },
    { y: -10.15, radius: 0.122, color: "#6B6C67" },
  ];
  let previous: Point[] = [];
  const center: Point = [0, -0.025, 0];
  for (const r of [0.38, 0.64, 0.79, 0.88, 0.954, 1]) {
    const ring = Array.from({ length: slices }, (_, i) => meadowPoint(TAU * i / slices, r));
    for (let i = 0; i < slices; i++) {
      const j = (i + 1) % slices;
      const [x, , z] = ring[i];
      const pigment = Math.sin(x * 0.41 + 0.9 * Math.cos(z * 0.64)) * 0.5 + 0.5;
      const color = greens[0].clone().lerp(greens[r > 0.954 ? 1 : 2], pigment * 0.57 + (r > 0.954 ? 0.28 : 0));
      if (previous.length) terrain.quad(previous[i], previous[j], ring[j], ring[i], tint(color, 0.96 + 0.07 * rng()));
      else terrain.triangle(center, ring[j], ring[i], color);
    }
    previous = ring;
  }

  for (const { y, radius, color } of layers) {
    const depth = -y / 11;
    const base = new THREE.Color(color);
    const ring = Array.from({ length: slices }, (_, i): Point => {
      const a = TAU * i / slices;
      const [x, z] = shore(a + depth * 0.055 * Math.sin(7 * a));
      const fissure = 0.14 * Math.sin(5 * a + depth * 2.3) + 0.17 * Math.sin(11 * a + depth) + 0.09 * Math.sin(20 * a);
      const r = radius * (1 + Math.min(depth * 1.5, 0.65) * fissure);
      const contour = -0.035 + 0.16 * Math.sin(4 * a + depth) + (0.06 + 0.68 * depth) * Math.sin(7 * a - 0.9) + 0.07 * Math.cos(15 * a);
      return [x * r - 1.65 * depth, y + contour, z * r + 1.2 * depth];
    });
    for (let i = 0; i < slices; i++) {
      const j = (i + 1) % slices;
      const shade = 0.9 + 0.09 * Math.sin(i * 1.83) + rng() * 0.13;
      terrain.triangle(previous[i], previous[j], ring[j], tint(base, shade));
      terrain.triangle(previous[i], ring[j], ring[i], tint(base, shade * (0.955 + 0.09 * rng())));
    }
    previous = ring;
  }
  for (let i = 0; i < slices; i++) {
    terrain.triangle(previous[i], previous[(i + 1) % slices], [-1.75, -11.15, 1.18], new THREE.Color("#646761"));
  }
}

/** Displacement depends on position so duplicate icosahedron vertices stay welded. */
function fracture(x: number, y: number, z: number, seed: number) {
  return 0.13 * Math.sin(x * 7 + seed + 2 * z) + 0.085 * Math.cos(6 * y - seed * 2.1 + x);
}

function stone(
  faces: Faces, source: THREE.BufferAttribute | THREE.InterleavedBufferAttribute,
  origin: Point, size: Point, rotation: number, seed: number, pigment: THREE.Color, rng: Random,
) {
  const c = Math.cos(rotation);
  const s = Math.sin(rotation);
  const point = (i: number): Point => {
    const x = source.getX(i), y = source.getY(i), z = source.getZ(i);
    const d = 1 + fracture(x, y, z, seed);
    const px = x * size[0] * d;
    const pz = z * size[2] * d;
    return [origin[0] + c * px - s * pz, origin[1] + y * size[1] * d, origin[2] + s * px + c * pz];
  };
  for (let i = 0; i < source.count; i += 3) {
    faces.triangle(point(i), point(i + 1), point(i + 2), tint(pigment, 0.87 + 0.21 * rng()));
  }
}

function addGeology(terrain: Faces, rng: Random) {
  const raw = new THREE.IcosahedronGeometry(1, 1);
  const source = raw.getAttribute("position");
  const stoneColors = ["#8C897D", "#858478", "#9C9686", "#8C8A80"].map(c => new THREE.Color(c));
  // Eight interlocking, elongated outcrops break up the stratified faces of the cone.
  for (let i = 0; i < 8; i++) {
    const a = i * TAU / 8 + 0.13 + (rng() - 0.5) * 0.27;
    const [x, z] = shore(a);
    const radius = 0.63 + 0.07 * rng();
    stone(terrain, source, [x * radius - 0.6, -4.1 - 0.9 * rng(), z * radius + 0.3],
      [2.4 + 0.6 * rng(), 2.5 + 0.7 * rng(), 1.6 + 1.2 * rng()], a, i, stoneColors[i % 4], rng);
  }
  for (let island = 0; island < 24; island++) {
    const a = rng() * TAU;
    const d = 0.925 + rng() * 0.07;
    const [x, y, z] = meadowPoint(a, d);
    for (let j = 0; j < 2 + (island % 3); j++) {
      const s = 0.11 + rng() ** 2 * 0.64;
      stone(terrain, source, [x + rng() - 0.5, y + 0.025, z + rng() - 0.5],
        [s * 1.32, s * 0.59, s], rng() * TAU, j + island, stoneColors[(j + island) % 4], rng);
    }
  }
  raw.dispose();
}

function branch(faces: Faces, start: Point, end: Point, r0: number, r1: number, color: THREE.Color) {
  const a = new THREE.Vector3(...start);
  const b = new THREE.Vector3(...end);
  const axis = b.clone().sub(a).normalize();
  const u = new THREE.Vector3(0, 0, 1).cross(axis).normalize();
  const v = axis.clone().cross(u);
  const circle = (center: THREE.Vector3, r: number, i: number): Point => {
    const angle = TAU * i / 6;
    const p = center.clone().addScaledVector(u, r * Math.cos(angle)).addScaledVector(v, r * Math.sin(angle));
    return [p.x, p.y, p.z];
  };
  for (let i = 0; i < 6; i++) {
    faces.quad(circle(a, r0, i), circle(a, r0, i + 1), circle(b, r1, i + 1), circle(b, r1, i), tint(color, 0.93 + 0.07 * Math.sin(5.4 * i)));
  }
}

/** A spray has a shaded skirt, broken perimeter and a crown of smaller facets. */
function spray(faces: Faces, p: Point, width: number, height: number, foliage: THREE.Color, rng: Random) {
  const n = 7, turn = rng() * TAU, stretch = 0.7 + rng() * 0.38;
  const low: Point[] = [], high: Point[] = [];
  for (let i = 0; i < n; i++) {
    const angle = turn + TAU * (i + 0.3 * rng()) / n;
    const r = width * (0.72 + 0.29 * rng());
    const dx = Math.cos(angle) * r, dz = Math.sin(angle) * r * stretch;
    low.push([p[0] + dx, p[1] - height * (0.18 + 0.34 * rng()), p[2] + dz]);
    high.push([p[0] + dx * 0.76, p[1] + height * (0.19 + 0.34 * rng()), p[2] + dz * 0.78]);
  }
  const top: Point = [p[0] + width * 0.08, p[1] + height * 0.72, p[2]];
  const bottom: Point = [p[0], p[1] - height * 0.62, p[2]];
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n;
    faces.triangle(top, high[j], high[i], tint(foliage, 0.98 + 0.09 * rng()));
    faces.quad(high[i], high[j], low[j], low[i], tint(foliage, 0.82 + 0.14 * rng()));
    faces.triangle(bottom, low[i], low[j], tint(foliage, 0.63 + 0.09 * rng()));
  }
}

const bark = new THREE.Color("#655D4C");
const oliveBark = new THREE.Color("#8B8570");
const pineGreen = new THREE.Color("#3F5A3A");
const oliveGreen = new THREE.Color("#68795B");
const sunlitLeaf = new THREE.Color("#91A17B");

function tree(
  plants: Faces, x: number, z: number, h: number, umbrella: boolean, rng: Random,
) {
  const base: Point = [x, -0.17, z];
  const lean = (rng() - 0.5) * h * 0.13;
  const fork: Point = [x + lean, h * (umbrella ? 0.45 : 0.24), z - h * 0.035];
  const stem = umbrella ? bark : oliveBark;
  const leaf = umbrella ? pineGreen : oliveGreen;
  branch(plants, base, fork, h * (umbrella ? 0.028 : 0.036), h * 0.019, stem);
  const limbs = umbrella ? 9 : 7;
  const spread = h * (umbrella ? 0.32 : 0.34);
  const phase = rng() * TAU;
  for (let i = 0; i < limbs; i++) {
    const theta = phase + i * 2.39996 + 0.24 * (rng() - 0.5);
    const distance = spread * Math.sqrt((i + 0.55) / limbs);
    const height = h * (umbrella ? 0.83 + 0.13 * (1 - i / limbs) : 0.66 + 0.24 * (1 - i / limbs));
    const elbow: Point = [fork[0] + Math.cos(theta) * distance * 0.52, height * (0.66 + 0.09 * rng()), fork[2] + Math.sin(theta) * distance * 0.52];
    const twig: Point = [fork[0] + Math.cos(theta) * distance, height, fork[2] + Math.sin(theta) * distance];
    branch(plants, fork, elbow, h * 0.017, h * 0.011, stem);
    branch(plants, elbow, twig, h * 0.011, h * 0.004, stem);
    const shoots = umbrella ? 5 : 6;
    for (let j = 0; j < shoots; j++) {
      const t = theta + j * TAU / shoots + 0.3 * rng();
      const reach = h * (0.047 + 0.086 * rng());
      const tip: Point = [twig[0] + reach * Math.cos(t), twig[1] + (rng() - 0.31) * h * 0.11, twig[2] + reach * Math.sin(t)];
      branch(plants, twig, tip, h * 0.004, h * 0.001, stem);
      const tone = leaf.clone().lerp(sunlitLeaf, rng() * (umbrella ? 0.21 : 0.52));
      const w = h * (umbrella ? 0.125 : 0.098) * (0.68 + 0.52 * rng());
      spray(plants, tip, w, w * (umbrella ? 0.8 : 1.32), tone, rng);
      for (let k = 0; k < 3; k++) {
        const t1 = t + k * 2.1 + rng() * 0.88;
        const end: Point = [tip[0] + w * Math.cos(t1) * 0.81, tip[1] + (rng() - 0.35) * w * 0.7, tip[2] + w * Math.sin(t1) * 0.8];
        spray(plants, end, w * (0.3 + rng() * 0.19), w * 0.51, tint(tone, 0.86 + 0.24 * rng()), rng);
      }
    }
  }
}

function addPlanting(plants: Faces, grasses: Faces, rng: Random) {
  tree(plants, -8.3, -6.8, 6.8, true, rng);
  tree(plants, -10.5, -2.2, 4.9, false, rng);
  tree(plants, -4.4, -9.3, 5.7, true, rng);
  tree(plants, 4.9, -8.7, 5.0, false, rng);
  tree(plants, 8.8, -6.2, 4.2, true, rng);
  tree(plants, -10.2, 3.6, 3.15, false, rng);
  const thyme = new THREE.Color("#7C875D");
  const grassColors = ["#879067", "#9C9F73", "#77835C", "#AEAC82"].map(c => new THREE.Color(c));
  for (let i = 0; i < 160; i++) {
    const a = rng() * TAU;
    const d = 0.76 + rng() * 0.225;
    const [x, y, z] = meadowPoint(a, d);
    if (Math.abs(x) < 9.3 && Math.abs(z) < 7.4) continue;
    const w = 0.21 + 0.33 * rng();
    const color = thyme.clone().lerp(pineGreen, rng() * 0.9);
    for (let j = 0; j < 4; j++) {
      const t = j * 2.4;
      spray(plants, [x + w * 0.6 * Math.cos(t), y + w * 0.28, z + w * 0.68 * Math.sin(t)], w * (0.55 + 0.4 * rng()), w * (0.53 + 0.48 * rng()), color, rng);
    }
  }
  for (let i = 0; i < 1650; i++) {
    const a = rng() * TAU;
    const [x, y, z] = meadowPoint(a, 0.66 + rng() * 0.332);
    if (Math.abs(x) < 9.25 && Math.abs(z) < 7.35) continue;
    const h = 0.047 + rng() ** 2 * 0.26;
    const tone = grassColors[i % 4];
    for (let j = 0; j < 5; j++) {
      const direction = rng() * TAU;
      const dx = Math.cos(direction), dz = Math.sin(direction);
      const width = 0.023 + rng() * 0.018;
      const px = x + (rng() - 0.5) * 0.14, pz = z + (rng() - 0.5) * 0.14;
      grasses.triangle([px - dz * width, y - 0.01, pz + dx * width], [px + dz * width, y - 0.01, pz - dx * width], [px + dx * h * 0.5, y + h * (0.66 + rng() * 0.55), pz + dz * h * 0.5], tone);
    }
  }
}

function cloudTexture() {
  const width = 128, height = 64;
  const pixels = new Uint8Array(width * height * 4);
  const hash = (x: number, y: number) => {
    const bits = Math.imul(x + 211, 374761393) + Math.imul(y + 97, 668265263);
    return (Math.imul(bits ^ (bits >>> 13), 1274126177) >>> 0) / 4294967295;
  };
  const noise = (x: number, y: number) => {
    const ix = Math.floor(x), iy = Math.floor(y);
    const dx = x - ix, dy = y - iy;
    const u = dx * dx * (3 - 2 * dx), v = dy * dy * (3 - 2 * dy);
    return mix(mix(hash(ix, iy), hash(ix + 1, iy), u), mix(hash(ix, iy + 1), hash(ix + 1, iy + 1), u), v);
  };
  for (let j = 0; j < height; j++) {
    for (let i = 0; i < width; i++) {
      const x = i / (width - 1), y = j / (height - 1);
      const signal = 0.54 * noise(x * 7.7, y * 4.7) + 0.28 * noise(7 + x * 16, y * 8) + 0.18 * noise(x * 37, y * 19);
      const shape = Math.max(0, 1 - ((x - 0.5) * 2) ** 2 - ((y - 0.52 + 0.07 * Math.sin(x * 8)) * 2.17) ** 2);
      const alpha = Math.min(1, Math.max(0, (signal - 0.27) * 1.7)) * shape ** 1.65;
      const k = (j * width + i) * 4;
      pixels[k] = pixels[k + 1] = pixels[k + 2] = 255;
      pixels[k + 3] = Math.round(255 * alpha);
    }
  }
  const texture = new THREE.DataTexture(pixels, width, height, THREE.RGBAFormat);
  texture.magFilter = THREE.LinearFilter;
  texture.minFilter = THREE.LinearFilter;
  texture.needsUpdate = true;
  return texture;
}

export function createLandscape() {
  const rng = randomSequence(9817);
  const object = new THREE.Group();
  object.name = "Suspended meadow and limestone";
  const terrain = new Faces(), plants = new Faces(), grasses = new Faces();
  makeTerrain(terrain, rng);
  addGeology(terrain, rng);
  addPlanting(plants, grasses, rng);

  const groundMaterial = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.98, flatShading: true });
  const foliageMaterial = new THREE.MeshLambertMaterial({ vertexColors: true });
  const grassMaterial = new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide });
  const groundMesh = terrain.mesh(groundMaterial);
  groundMesh.castShadow = true;
  groundMesh.receiveShadow = true;
  const canopyMesh = plants.mesh(foliageMaterial);
  canopyMesh.castShadow = true;
  canopyMesh.receiveShadow = true;
  const grassMesh = grasses.mesh(grassMaterial);
  grassMesh.receiveShadow = true;
  object.add(groundMesh, canopyMesh, grassMesh);

  const detached = new THREE.IcosahedronGeometry(1, 0);
  const detachedMaterial = new THREE.MeshStandardMaterial({ color: "#8B897F", roughness: 1, flatShading: true });
  const satellites = [
    [-11.5, -4.6, 6.7, 0.75], [-11.95, -5.55, 7.1, 0.24],
    [12.2, -4.4, -0.7, 0.68], [12.6, -5.55, -0.15, 0.25],
    [4.6, -7.1, 8.1, 0.43], [-2.8, -9.2, 4.8, 0.31],
    [-7.0, -7.5, -6.4, 0.45],
  ].map(([x, y, z, s], i) => {
    const mesh = new THREE.Mesh(detached, detachedMaterial);
    mesh.position.set(x, y, z);
    mesh.rotation.set(rng() * 2, rng() * 2, rng() * 2);
    mesh.scale.set(s * 0.85, s * (i % 2 ? 0.95 : 1.35), s);
    object.add(mesh);
    return { mesh, y, tilt: mesh.rotation.z, phase: rng() * TAU };
  });

  const texture = cloudTexture();
  const mistMaterial = new THREE.SpriteMaterial({ map: texture, color: "#FFFAEC", depthWrite: false, transparent: true, opacity: 0.15 });
  const clouds = [
    [-14, -6.6, -5.5, 17, 2.8], [3, -10.2, -11, 25, 3.2],
    [13.5, -9.35, 0.6, 15, 1.95], [-6, -11.3, 6, 13, 1.45],
  ].map(([x, y, z, w, h], i) => {
    const sprite = new THREE.Sprite(mistMaterial);
    sprite.position.set(x, y, z);
    sprite.scale.set(w, h, 1);
    object.add(sprite);
    return { sprite, x, phase: i * 1.9 };
  });

  return {
    object,
    update(elapsed: number, night: number) {
      for (const { mesh, y, tilt, phase } of satellites) {
        mesh.position.y = y + 0.14 * Math.sin(elapsed * 0.29 + phase);
        mesh.rotation.z = tilt + 0.065 * Math.sin(elapsed * 0.19 + phase);
      }
      mistMaterial.opacity = 0.17 - night * 0.075;
      for (const { sprite, x, phase } of clouds) sprite.position.x = x + Math.sin(elapsed * 0.043 + phase) * 1.3;
    },
    dispose() {
      groundMesh.geometry.dispose();
      canopyMesh.geometry.dispose();
      grassMesh.geometry.dispose();
      groundMaterial.dispose();
      foliageMaterial.dispose();
      grassMaterial.dispose();
      detached.dispose();
      detachedMaterial.dispose();
      mistMaterial.dispose();
      texture.dispose();
    },
  };
}
