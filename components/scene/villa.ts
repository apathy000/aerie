import * as THREE from 'three';

const colors = {
  concrete: '#EDE9E3', stone: '#BDB8B0', oak: '#B98A5E', charcoal: '#1C1C1E',
  glass: '#A9C7D4', grass: '#6E8B5B', foliage: '#3F5A3A', amber: '#FFB067', night: '#0A1024',
};

type Finish = 'stone' | 'oak' | 'metal' | 'glass' | 'interior' | 'light' | 'water';
type Batch = { positions: number[]; normals: number[]; tints: number[]; uv: number[] };
type Stage = { group: THREE.Group; bins: Partial<Record<Finish, Batch>>; base: number; start: number; end: number; horizontal: boolean };

/** A little in-plane variation lets the large unbroken concrete and timber surfaces catch the light. */
function surfaceTexture(wood: boolean) {
  const size = 128;
  const pixels = new Uint8Array(size * size * 4);
  let seed = wood ? 2718 : 3141;
  const random = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const grain = Array.from({ length: size }, random);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const i = 4 * (y * size + x);
      const fiber = (x + Math.round(1.8 * Math.sin(y * 2 * Math.PI / size))) & (size - 1);
      const value = wood ? 218 + grain[fiber] * 24 + random() * 13 : 235 + random() * 20;
      pixels[i] = pixels[i + 1] = pixels[i + 2] = Math.round(value);
      pixels[i + 3] = 255;
    }
  }
  const map = new THREE.DataTexture(pixels, size, size, THREE.RGBAFormat);
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.magFilter = THREE.LinearFilter;
  map.minFilter = THREE.LinearMipmapLinearFilter;
  map.generateMipmaps = true;
  map.colorSpace = THREE.SRGBColorSpace;
  map.needsUpdate = true;
  return map;
}

const worldVertex = `
  varying vec3 vWorld;
  varying vec3 vNormalW;
  void main() {
    vec4 world = modelMatrix * vec4(position, 1.0);
    vWorld = world.xyz;
    vNormalW = normalize(mat3(modelMatrix) * normal);
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`;

function waterMaterial() {
  return new THREE.ShaderMaterial({
    uniforms: { uNight: { value: 0 }, uTime: { value: 0 } },
    vertexShader: worldVertex,
    fragmentShader: `
      varying vec3 vWorld;
      varying vec3 vNormalW;
      uniform float uTime;
      uniform float uNight;
      void main() {
        vec2 p = vWorld.xz;
        float a = sin(p.x * 3.7 + p.y * 6.4 + sin(p.x * 1.8 - uTime * .18));
        float b = sin(p.x * 5.8 - p.y * 8.0 + 1.2 * sin(p.y * 2.0 + uTime * .13));
        float light = smoothstep(.54, .96, .5 * (a + b));
        float ripples = sin(20.0 * p.y + 2.0 * a + .6 * uTime) * .5 + .5;
        float depth = .5 + .5 * sin(.35 * p.x + p.y * .8);
        vec3 noon = mix(vec3(.105,.264,.26), vec3(.255,.462,.429), .23 + depth * .56);
        noon += vec3(.10,.13,.115) * (light * .64 + ripples * .17);
        vec3 evening = vec3(.018,.096,.116) + vec3(.035,.17,.18) * (light * .45 + depth * .55);
        vec3 color = mix(noon, evening, uNight);
        gl_FragColor = vec4(color * (.76 + .24 * abs(vNormalW.y)), 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
  });
}

function glazingMaterial() {
  return new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, side: THREE.DoubleSide,
    uniforms: { uNight: { value: 0 } }, vertexShader: worldVertex,
    fragmentShader: `
      varying vec3 vWorld;
      varying vec3 vNormalW;
      uniform float uNight;
      void main() {
        vec3 eye = normalize(cameraPosition - vWorld);
        vec3 ray = reflect(-eye, normalize(vNormalW));
        float fresnel = pow(1.0 - abs(dot(eye, normalize(vNormalW))), 3.0);
        float horizon = smoothstep(-.80,-.25,ray.y + .075 * sin(ray.x * 8.) + .037 * sin(ray.z * 17.));
        vec3 day = mix(vec3(.109,.163,.159),vec3(.50,.62,.64), horizon);
        vec3 night = mix(vec3(.046,.065,.092),vec3(.14,.19,.24), horizon);
        gl_FragColor = vec4(mix(day, night, uNight), .19 + .26 * fresnel + .10 * horizon - .085 * uNight);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
  });
}

export function createVilla() {
  const object = new THREE.Group();
  object.name = 'Aerie House';
  const concreteMap = surfaceTexture(false);
  const timberMap = surfaceTexture(true);
  const makeSurface = (roughness: number, metalness = 0, map: THREE.Texture | null = null) =>
    new THREE.MeshStandardMaterial({ vertexColors: true, roughness, metalness, map });
  const glass = glazingMaterial();
  const water = waterMaterial();
  const lights = makeSurface(.72);
  lights.emissive.set('#FFB067');
  const interior = makeSurface(.84, 0, timberMap);
  interior.emissive.set('#E99A55');
  const materials = {
    stone: makeSurface(.92, 0, concreteMap), oak: makeSurface(.76, 0, timberMap),
    metal: makeSurface(.56, .21), glass, water, interior, light: lights,
  };
  const cube = new THREE.BoxGeometry(1, 1, 1).toNonIndexed();
  const round = new THREE.CylinderGeometry(.5, .5, 1, 12).toNonIndexed();
  const leaf = new THREE.IcosahedronGeometry(.5, 0);
  const matrix = new THREE.Matrix4();
  const normalMatrix = new THREE.Matrix3();
  const vector = new THREE.Vector3();
  const normal = new THREE.Vector3();
  const quaternion = new THREE.Quaternion();
  const rotation = new THREE.Euler();
  const origin = new THREE.Vector3();
  const dims = new THREE.Vector3();
  const pigment = new THREE.Color();
  const stages: Stage[] = [];

  function layer(name: string, base: number, start: number, end: number, horizontal = false): Stage {
    const group = new THREE.Group();
    group.name = name;
    object.add(group);
    const stage = { group, bins: {}, base, start, end, horizontal };
    stages.push(stage);
    return stage;
  }
  function solid(stage: Stage, shape: THREE.BufferGeometry, finish: Finish, tint: string,
    x: number, y: number, z: number, w: number, h: number, d: number, rx = 0, ry = 0, rz = 0) {
    const batch = stage.bins[finish] ??= { positions: [], normals: [], tints: [], uv: [] };
    matrix.compose(origin.set(x, y - stage.base, z), quaternion.setFromEuler(rotation.set(rx, ry, rz)), dims.set(w, h, d));
    normalMatrix.getNormalMatrix(matrix);
    pigment.set(tint);
    const positions = shape.getAttribute('position');
    const normals = shape.getAttribute('normal');
    for (let i = 0; i < positions.count; i++) {
      vector.fromBufferAttribute(positions, i).applyMatrix4(matrix);
      normal.fromBufferAttribute(normals, i).applyMatrix3(normalMatrix).normalize();
      batch.positions.push(vector.x, vector.y, vector.z);
      batch.normals.push(normal.x, normal.y, normal.z);
      batch.tints.push(pigment.r, pigment.g, pigment.b);
      const side = Math.abs(normal.x) > .6;
      const top = Math.abs(normal.y) > .6;
      batch.uv.push((side ? vector.z : vector.x) * .6, (top ? vector.z : vector.y) * .45);
    }
  }
  function box(stage: Stage, finish: Finish, tint: string, x: number, y: number, z: number,
    w: number, h: number, d: number, rx = 0, ry = 0, rz = 0) {
    solid(stage, cube, finish, tint, x, y, z, w, h, d, rx, ry, rz);
  }
  const deck = layer('Terraces and footings', 0, 0, .20, true);
  const lower = layer('Ground floor structure', .64, .12, .38);
  const furniture = layer('Ground floor glazing and joinery', .64, .24, .48);
  const middle = layer('Cantilever and balcony', 3.63, .34, .54, true);
  const upper = layer('Private quarters', 4.07, .45, .68);
  const screen = layer('Upper glazing and brise soleil', 4.07, .57, .79);
  const crown = layer('Roof and parapet', 6.75, .69, .90, true);
  const terrace = layer('Pool and landscape', .66, .76, 1);

  // A recessed structural pedestal makes the honed-stone terrace appear to hover.
  box(deck, 'stone', '#756F62', -.15, .19, .25, 17.65, .38, 11.25);
  box(deck, 'stone', colors.stone, -.12, .47, .37, 18.95, .34, 12.55);
  box(deck, 'stone', '#E0DACC', -.12, .645, .37, 18.94, .045, 12.55);
  for (let i = 0; i < 5; i++) {
    const h = .64 - i * .12;
    box(deck, 'stone', i % 2 ? '#C9C4B8' : '#DED8CA', 5.9, h * .5, 6.85 + i * .39, 5.3, h, .42);
  }
  for (let i = 0; i < 7; i++) {
    box(deck, 'stone', '#B5AEA0', 2.55 + i * .97, .672, 4.76, .012, .008, 3.72);
  }
  for (const z of [3.77, 4.74, 5.71]) box(deck, 'stone', '#B5AEA0', 5.71, .672, z, 7.35, .008, .012);

  const stoneWall = (stage: Stage, x: number, y: number, z: number, w: number, h: number, d: number) =>
    box(stage, 'stone', colors.concrete, x, y, z, w, h, d);
  function frontGlass(stage: Stage, from: number, to: number, base: number, height: number, z: number, bays: number) {
    box(stage, 'glass', colors.glass, (from + to) / 2, base + height / 2, z, to - from, height, .025);
    for (let i = 0; i <= bays; i++) {
      box(stage, 'metal', colors.charcoal, from + (to - from) * i / bays, base + height * .5, z + .005, .066, height, .10);
    }
    for (const yy of [base + .045, base + height - .055]) {
      box(stage, 'metal', '#343632', (from + to) / 2, yy, z, to - from + .07, .075, .10);
    }
  }
  function sideGlass(stage: Stage, x: number, from: number, to: number, base: number, height: number, bays: number) {
    box(stage, 'glass', colors.glass, x, base + height * .5, (from + to) * .5, .025, height, to - from);
    for (let i = 0; i <= bays; i++) {
      box(stage, 'metal', colors.charcoal, x, base + height * .5, from + (to - from) * i / bays, .10, height, .066);
    }
    for (const yy of [base + .045, base + height - .055]) {
      box(stage, 'metal', '#343632', x, yy, (from + to) * .5, .10, .075, to - from);
    }
  }
  function fins(stage: Stage, from: number, to: number, y: number, z: number, height: number, count: number, side = false) {
    const tints = ['#AE7952', '#B98356', colors.oak, '#C39568', '#AC7F57'];
    for (let i = 0; i < count; i++) {
      const v = from + i * (to - from) / (count - 1);
      if (side) box(stage, 'oak', tints[i % 5], z, y, v, .25, height, .082);
      else box(stage, 'oak', tints[i % 5], v, y, z, .082, height, .25);
    }
  }

  // Ground-level library wing and the glazed living pavilion share a continuous soffit.
  stoneWall(lower, -7.14, 2.17, -1.10, .35, 3.02, 6.92);
  stoneWall(lower, -.03, 2.17, -4.37, 14.52, 3.02, .34);
  stoneWall(lower, -6.08, 2.17, 1.97, 2.50, 3.02, .41);
  box(lower, 'interior', '#A07855', -.35, 2.14, -3.95, 9.65, 2.94, .30);
  box(lower, 'stone', '#D4C9B8', .48, .69, -.80, 14.90, .08, 6.40);
  stoneWall(lower, 7.14, 2.17, -3.24, .32, 3.02, 2.49);
  stoneWall(lower, -2.98, 2.17, -.58, .21, 3.02, 4.75);
  box(lower, 'metal', '#302E29', -4.20, 2.17, 1.82, 1.35, 2.99, .19);
  fins(furniture, -4.76, -3.64, 2.17, 1.98, 2.98, 8);
  frontGlass(furniture, -3.48, 7.15, .73, 2.90, 1.91, 6);
  sideGlass(furniture, 7.13, -1.96, 1.91, .73, 2.90, 2);
  for (const [x, z] of [[-7.12, 2.24], [7.06, 1.90], [7.06, -1.90]]) {
    box(lower, 'metal', '#383830', x, 2.15, z, .16, 2.99, .16);
  }
  // The inner wall, shelves, fireplace and furniture give the glazing actual depth.
  box(furniture, 'stone', '#AAA192', 4.50, 2.05, -3.72, 3.48, 2.72, .37);
  box(furniture, 'metal', '#343129', 4.50, 1.41, -3.48, 2.19, .55, .13);
  box(furniture, 'oak', '#C19971', .05, 1.08, -3.40, 4.49, .70, .75);
  for (const yy of [1.85, 2.41, 2.91]) box(furniture, 'oak', '#755D48', .05, yy, -3.59, 4.45, .069, .49);
  for (let i = 0; i < 14; i++) {
    const by = i % 3 === 0 ? 2.45 : 1.90;
    box(furniture, 'stone', ['#C7B7A0', '#7B7769', '#9C7D62'][i % 3], -1.79 + i * .21, by + .14, -3.55,
      .09 + (i % 2) * .05, .26 + (i % 3) * .045, .24);
  }
  function sofa(stage: Stage, x: number, base: number, z: number, width: number, tone: string) {
    box(stage, 'oak', '#6C5140', x, base + .13, z, width - .18, .24, 1.04);
    box(stage, 'stone', tone, x, base + .33, z, width, .30, 1.14);
    box(stage, 'stone', tone, x, base + .62, z - .48, width, .48, .22);
    for (const sign of [-1, 1]) box(stage, 'stone', tone, x + sign * (width * .5 - .115), base + .53, z, .23, .32, 1.14);
    for (let i = 0; i < 3; i++) box(stage, 'stone', '#E4DBCA', x + width * (i - 1) * .27,
      base + .50, z + .05, width * .26, .08, .82);
  }
  sofa(furniture, 1.37, .73, -.94, 3.23, '#CEBFA8');
  solid(furniture, round, 'stone', '#AA9580', 1.4, .94, .60, .75, .39, .75);
  solid(furniture, round, 'stone', '#DFD9CA', 1.4, 1.15, .60, 1.45, .095, 1.45);
  for (const x of [5.32, 6.56]) {
    box(furniture, 'oak', colors.oak, x, .97, -.76, .77, .43, .77);
    box(furniture, 'stone', '#DDCDB7', x, 1.25, -.70, .79, .14, .74);
    box(furniture, 'stone', '#D2C1A8', x, 1.53, -1.04, .79, .47, .13);
  }

  function slab(stage: Stage, x: number, z: number, width: number, depth: number, bottom: number, height: number, roof: boolean) {
    box(stage, 'oak', '#99724F', x, bottom + .022, z, width - .16, .052, depth - .16);
    box(stage, 'metal', '#5E5A50', x, bottom + .066, z, width - .035, .061, depth - .035);
    box(stage, 'stone', colors.concrete, x, bottom + .095 + (height - .095) / 2, z, width, height - .095, depth);
    const top = bottom + height;
    box(stage, 'stone', roof ? '#C7C2B6' : '#DAD4C8', x, top + .022, z, width - .15, .044, depth - .15);
    const lip = roof ? .155 : .061;
    for (const end of [-1, 1]) {
      box(stage, 'stone', '#E5E0D6', x, top + lip * .5, z + end * (depth * .5 - .093), width, lip, .186);
      box(stage, 'stone', '#E5E0D6', x + end * (width * .5 - .093), top + lip * .5, z, .186, lip, depth - .372);
    }
  }
  slab(middle, .04, -1.00, 17.08, 8.07, 3.63, .45, false);
  box(middle, 'oak', '#AB805C', -.05, 3.642, 2.25, 15.30, .032, 1.21);
  slab(crown, -1.80, -1.09, 12.10, 7.38, 6.76, .43, true);
  box(crown, 'stone', '#C3BBAF', -5.72, 7.45, -3.43, 1.07, .68, .82);
  box(crown, 'metal', '#57554D', -5.72, 7.82, -3.43, 1.10, .08, .85);

  stoneWall(upper, -6.87, 5.44, -.97, .24, 2.72, 5.34);
  stoneWall(upper, -1.92, 5.44, -3.57, 10.12, 2.72, .25);
  box(upper, 'interior', '#B89472', -2.0, 5.42, -3.35, 9.54, 2.62, .18);
  box(upper, 'stone', '#CDBFAE', -.30, 5.43, -.78, .19, 2.66, 4.97);
  box(upper, 'interior', '#AA7F58', 2.66, 5.42, -1.96, 1.01, 2.66, 2.95);
  box(upper, 'metal', '#494940', -5.55, 5.41, 1.36, 2.49, 2.61, .26);
  frontGlass(screen, -4.43, 3.10, 4.16, 2.59, 1.56, 4);
  sideGlass(screen, 3.10, -1.88, 1.56, 4.16, 2.59, 2);
  fins(screen, -6.80, -4.36, 5.43, 1.71, 2.67, 16);
  fins(screen, 1.15, 2.96, 5.43, 1.76, 2.67, 11);
  fins(screen, -3.51, -.79, 5.43, 3.29, 2.67, 16, true);
  box(upper, 'oak', '#8B694E', -4.13, 4.33, -1.04, 3.12, .43, 2.23);
  box(upper, 'stone', '#DECFB8', -4.13, 4.59, -.91, 3.03, .23, 2.27);
  box(upper, 'stone', '#F1E8D6', -4.13, 4.72, -1.65, 2.54, .20, .52);
  sofa(upper, 1.11, 4.14, -.96, 1.80, '#C3AD93');
  // A slender glass guardrail leaves the eastern half of the first roof legible as a balcony.
  const edge = 8.13;
  frontGlass(upper, 3.97, edge, 4.14, .76, 2.49, 3);
  sideGlass(upper, edge, -4.63, 2.49, 4.14, .76, 4);
  for (const xx of [5.12, 6.61]) {
    box(upper, 'oak', '#A9805D', xx, 4.30, 1.15, .73, .27, .77);
    box(upper, 'stone', '#D6CDBD', xx, 4.49, 1.12, .74, .12, .77);
    box(upper, 'stone', '#D6CDBD', xx, 4.68, .78, .74, .46, .12);
  }

  // Pool with a dark overflow slot, fine stone coping and a glazed turquoise infinity edge.
  box(terrace, 'stone', '#7F9E96', -3.54, .71, 4.56, 10.55, .13, 3.49);
  box(terrace, 'water', colors.glass, -3.54, .79, 4.56, 10.31, .21, 3.27);
  for (const x of [-8.82, 1.73]) box(terrace, 'stone', '#DED8C9', x, .79, 4.56, .22, .24, 3.60);
  box(terrace, 'stone', '#E3DDCF', -3.54, .79, 2.82, 10.45, .24, .19);
  box(terrace, 'metal', '#676E64', -3.54, .741, 6.285, 10.37, .15, .085);
  box(terrace, 'stone', '#D8D5C7', -3.54, .706, 6.38, 10.76, .10, .12);
  function lounger(x: number) {
    const z = 4.65;
    for (const sign of [-1, 1]) {
      box(terrace, 'oak', '#99744F', x + sign * .39, .795, z, .078, .27, 2.03);
    }
    box(terrace, 'oak', '#B18761', x, .925, z, 1.03, .12, 2.25);
    box(terrace, 'stone', '#E7DCC6', x, 1.032, z + .37, .94, .12, 1.35);
    box(terrace, 'stone', '#E2D6BD', x, 1.245, z - .67, .94, .14, .84, .54);
    box(terrace, 'stone', '#F1E7D1', x, 1.49, z - .87, .78, .13, .23, .54);
  }
  lounger(3.72);
  lounger(5.42);
  solid(terrace, round, 'oak', '#8E6C4E', 4.57, .98, 4.37, .51, .55, .51);
  solid(terrace, round, 'stone', '#D1BEA1', 4.57, 1.27, 4.37, .60, .07, .60);

  function planter(stage: Stage, x: number, floor: number, z: number, width: number, depth: number, count: number) {
    const h = .43;
    box(stage, 'stone', '#B6AF9E', x, floor + h * .5, z, width, h, depth);
    box(stage, 'stone', '#54533F', x, floor + h + .005, z, width - .12, .018, depth - .12);
    for (let i = 0; i < count; i++) {
      const t = count > 1 ? i / (count - 1) - .5 : 0;
      const xx = x + (width - .63) * t;
      const zz = z + .095 * Math.sin(i * 11.25);
      const height = .45 + .18 * (Math.cos(i * 5.37) * .5 + .5);
      solid(stage, leaf, 'stone', ['#788163', '#657355', '#74835E', '#53664D'][i % 4], xx,
        floor + h + height * .31, zz, .75, height, .60, .11, i * .71, .07);
    }
  }
  planter(terrace, -6.20, .67, 2.48, 3.99, .61, 8);
  planter(upper, 5.78, 4.14, -3.75, 3.65, .72, 9);
  for (const [x, y, z, w] of [[.35, 3.61, 2.25, 9.26], [-1.64, 6.743, 1.98, 8.34], [1.34, 3.00, -3.63, 3.15],
    [2.32, 2.96, -3.66, 1.65], [4.50, 1.29, -3.40, 1.87]]) {
    box(y > 5 ? crown : y > 3.6 ? middle : furniture, 'light', '#E3C6A0', x, y, z, w, .044, .035);
  }
  for (let i = 0; i < 3; i++) box(terrace, 'light', '#CEB394', 5.90, .53 - .12 * i, 7.045 + .39 * i, 4.90, .024, .023);

  const geometries: THREE.BufferGeometry[] = [];
  for (const stage of stages) {
    for (const [key, batch] of Object.entries(stage.bins)) {
      const finish = key as Finish;
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(batch.positions, 3));
      geo.setAttribute('normal', new THREE.Float32BufferAttribute(batch.normals, 3));
      if (finish !== 'glass' && finish !== 'water') {
        geo.setAttribute('color', new THREE.Float32BufferAttribute(batch.tints, 3));
        geo.setAttribute('uv', new THREE.Float32BufferAttribute(batch.uv, 2));
      }
      geo.computeBoundingSphere();
      const mesh = new THREE.Mesh(geo, materials[finish]);
      mesh.name = `${stage.group.name} · ${finish}`;
      mesh.castShadow = finish !== 'glass' && finish !== 'light' && finish !== 'water';
      mesh.receiveShadow = finish !== 'glass' && finish !== 'water';
      if (finish === 'glass') mesh.renderOrder = 2;
      if (finish === 'water') mesh.onBeforeRender = () => { water.uniforms.uTime.value = performance.now() * .001; };
      stage.group.add(mesh);
      geometries.push(geo);
    }
    stage.bins = {};
  }
  cube.dispose();
  round.dispose();
  leaf.dispose();
  let lastBuild = -1;
  let lastNight = -1;
  const update = (assembly: number, night: number) => {
    if (assembly !== lastBuild) {
      for (const stage of stages) {
        const t = THREE.MathUtils.smoothstep(assembly, stage.start, stage.end);
        stage.group.visible = t > .001;
        stage.group.position.y = stage.base + (stage.horizontal && stage.base > 2 ? (1 - t) * 1.8 : 0);
        if (stage.horizontal) stage.group.scale.set(.045 + .955 * t, .08 + .92 * t, .20 + .80 * t);
        else stage.group.scale.set(1, Math.max(.001, t), 1);
      }
      lastBuild = assembly;
    }
    if (night !== lastNight) {
      const amount = THREE.MathUtils.clamp(night, 0, 1);
      glass.uniforms.uNight.value = amount;
      water.uniforms.uNight.value = amount;
      interior.emissiveIntensity = .013 + amount * .79;
      lights.emissiveIntensity = .045 + amount * 2.4;
      lastNight = night;
    }
  };
  update(1, 0);
  function dispose() {
    for (const geometry of geometries) geometry.dispose();
    for (const material of Object.values(materials)) material.dispose();
    concreteMap.dispose();
    timberMap.dispose();
  }
  return { object, update, dispose };
}
