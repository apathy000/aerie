// Rebuild the first-paint and reduced-capability images with Node 22.18 or newer.
// All triangles, surfaces, and pigments come directly from the live Three.js models.
import { mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import * as THREE from 'three';
import sharp from 'sharp';
import { createLandscape } from '../components/scene/landscape.ts';
import { createVilla } from '../components/scene/villa.ts';

const output = fileURLToPath(new URL('../public/scene/', import.meta.url));
const width = 1155, height = 1023, samples = 2;
const eye = new THREE.Vector3(29, 19, 38).normalize();
const center = new THREE.Vector3(0, -1.7, 0);
const sunlight = new THREE.Vector3(-12, 22, 15).normalize();
const ambientDirections = [[.15, 1, .22], [.76, .55, .61], [-.75, .50, -.50], [.65, .45, -.70], [-.69, .45, .58]]
  .map(components => new THREE.Vector3(...components).normalize());
const clamp = (v, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));
const mix = THREE.MathUtils.lerp;

function trianglesFrom(scene) {
  scene.updateMatrixWorld(true);
  const out = [];
  scene.traverseVisible(mesh => {
    if (!mesh.isMesh) return;
    const material = mesh.material;
    const finish = mesh.name.includes(' · ') ? mesh.name.split(' · ').at(-1) : 'landscape';
    const geometry = mesh.geometry;
    const position = geometry.getAttribute('position');
    const tint = geometry.getAttribute('color');
    const index = geometry.index;
    const count = index ? index.count : position.count;
    const vertices = Array.from({ length: position.count }, (_, i) => new THREE.Vector3().fromBufferAttribute(position, i).applyMatrix4(mesh.matrixWorld));
    for (let j = 0; j < count; j += 3) {
      const ids = index ? [index.getX(j), index.getX(j + 1), index.getX(j + 2)] : [j, j + 1, j + 2];
      const points = ids.map(i => vertices[i]);
      const norm = points[2].clone().sub(points[1]).cross(points[0].clone().sub(points[1])).normalize();
      const from = ids[0];
      const color = tint ? [tint.getX(from), tint.getY(from), tint.getZ(from)] : material.color?.toArray() ?? [1, 1, 1];
      out.push({ points, norm, color, finish, double: material.side === THREE.DoubleSide, cast: mesh.castShadow, receive: mesh.receiveShadow });
    }
  });
  return out;
}

function projection(direction, w, h, span, target) {
  const RIGHT = new THREE.Vector3(0, 1, 0).cross(direction).normalize();
  const TOP = direction.clone().cross(RIGHT).normalize();
  const rate = w / span;
  return {
    direction, w, h, rx: RIGHT.x * rate, ry: RIGHT.y * rate, rz: RIGHT.z * rate,
    ux: -TOP.x * rate, uy: -TOP.y * rate, uz: -TOP.z * rate,
    ox: w * .5 - target.dot(RIGHT) * rate, oy: h * .5 + target.dot(TOP) * rate,
  };
}

function project(p, view) {
  return [p.x * view.rx + p.y * view.ry + p.z * view.rz + view.ox, p.x * view.ux + p.y * view.uy + p.z * view.uz + view.oy, p.dot(view.direction)];
}

// Rasterize at pixel centers with an affine barycentric interpolator (orthographic camera).
function drawTriangle(triangle, view, pixel) {
  const [a, b, c] = triangle.points.map(p => project(p, view));
  const det = (b[1] - c[1]) * (a[0] - c[0]) + (c[0] - b[0]) * (a[1] - c[1]);
  if (Math.abs(det) < 1e-7) return;
  const minX = Math.max(0, Math.floor(Math.min(a[0], b[0], c[0]))), maxX = Math.min(view.w - 1, Math.ceil(Math.max(a[0], b[0], c[0])));
  const minY = Math.max(0, Math.floor(Math.min(a[1], b[1], c[1]))), maxY = Math.min(view.h - 1, Math.ceil(Math.max(a[1], b[1], c[1])));
  const adx = (b[1] - c[1]) / det, ady = (c[0] - b[0]) / det;
  const bdx = (c[1] - a[1]) / det, bdy = (a[0] - c[0]) / det;
  const dx = minX + .5 - c[0];
  for (let y = minY; y <= maxY; y++) {
    const dy = y + .5 - c[1];
    let w0 = adx * dx + ady * dy, w1 = bdx * dx + bdy * dy;
    for (let index = y * view.w + minX, x = minX; x <= maxX; x++, index++, w0 += adx, w1 += bdx) {
      const w2 = 1 - w0 - w1;
      if (w0 >= -1e-7 && w1 >= -1e-7 && w2 >= -1e-7) pixel(index, w0, w1, w2, a[2] * w0 + b[2] * w1 + c[2] * w2);
    }
  }
}

function shadowMap(triangles, light, resolution) {
  const view = projection(light, resolution, resolution, 38, center);
  const depths = new Float32Array(resolution * resolution).fill(-Infinity);
  for (const tri of triangles) {
    if (tri.cast) drawTriangle(tri, view, (i, _a, _b, _c, d) => { if (d > depths[i]) depths[i] = d; });
  }
  return { ...view, depths };
}

function visibility(map, x, y, z, radius, bias) {
  const px = x * map.rx + y * map.ry + z * map.rz + map.ox;
  const py = x * map.ux + y * map.uy + z * map.uz + map.oy;
  const depth = x * map.direction.x + y * map.direction.y + z * map.direction.z + bias;
  if (px < radius || py < radius || px + radius >= map.w || py + radius >= map.h) return 1;
  const x0 = Math.floor(px - radius), x1 = Math.floor(px + radius);
  const y0 = Math.floor(py - radius) * map.w, y1 = Math.floor(py + radius) * map.w;
  const coverage = Number(depth >= map.depths[y0 + x0]) + Number(depth >= map.depths[y1 + x1])
    + Number(depth >= map.depths[y0 + x1]) + Number(depth >= map.depths[y1 + x0]);
  return coverage * .25;
}

function byte(x) {
  // Soft shoulder with a neutral midrange, preserving the pale limestone and dark mullions.
  x = Math.max(0, x);
  x = x < .65 ? x : .65 + .35 * (1 - Math.exp(-2.48 * (x - .65)));
  return Math.round(255 * (x < .0031308 ? x * 12.92 : 1.055 * Math.pow(x, 1 / 2.4) - .055));
}

function render(triangles, night) {
  const view = projection(eye, width * samples, height * samples, 35, center);
  const depth = new Float32Array(view.w * view.h).fill(-Infinity);
  const rgba = new Uint8Array(view.w * view.h * 4);
  const sun = shadowMap(triangles, sunlight, 1450);
  const sky = ambientDirections.map(direction => shadowMap(triangles, direction, 520));
  const opaque = triangles.filter(t => t.finish !== 'glass');
  const glass = triangles.filter(t => t.finish === 'glass').sort((a, b) => a.points[0].dot(eye) - b.points[0].dot(eye));

  for (const tri of [...opaque, ...glass]) {
    const { norm, color, finish, points } = tri;
    const facing = norm.dot(eye);
    if (facing < 1e-4 && (!tri.double || finish === 'glass')) continue;
    const n = facing >= 0 ? norm : norm.clone().negate();
    const sunCos = Math.max(0, n.dot(sunlight));
    const hemi = ambientDirections.map(direction => Math.max(0, n.dot(direction)));
    const hemiMax = hemi.reduce((a, b) => a + b, 0);
    const fresnel = (1 - Math.abs(facing)) ** 3;
    const [a, b, c] = points;
    drawTriangle(tri, view, (i, w0, w1, w2, d) => {
      if (d < depth[i] - .00001) return;
      const x = w0 * a.x + w1 * b.x + w2 * c.x;
      const y = w0 * a.y + w1 * b.y + w2 * c.y;
      const z = w0 * a.z + w1 * b.z + w2 * c.z;
      const idx = i * 4;
      if (finish === 'glass') {
        const skyline = .5 + .5 * Math.sin(.49 * x - .25 * z + .62 * y);
        const opacity = (night ? .13 : .25) + fresnel * .31 + .08 * skyline;
        const glaze = night ? [69 + 13 * skyline, 84 + 12 * skyline, 105 + 11 * skyline] : [127 + 38 * skyline, 153 + 36 * skyline, 160 + 30 * skyline];
        for (let k = 0; k < 3; k++) rgba[idx + k] = mix(rgba[idx + k], glaze[k], opacity);
        rgba[idx + 3] = 255 * (opacity + (1 - opacity) * rgba[idx + 3] / 255);
        return;
      }
      depth[i] = d;
      rgba[idx + 3] = 255;
      if (finish === 'water') {
        const f = Math.sin(x * 3.7 + z * 6.4 + Math.sin(x * 1.8));
        const g = Math.sin(x * 5.8 - z * 8 + 1.2 * Math.sin(z * 2));
        const caustic = clamp(((f + g) * .5 - .54) / .42);
        const ripples = Math.sin(20 * z + 2 * f) * .5 + .5;
        const basin = .5 + .5 * Math.sin(.35 * x + z * .8);
        const t = .22 + basin * .58 + caustic * .34 + ripples * .08;
        const waterColor = night ? [.016 + t * .026, .057 + .105 * t, .078 + .11 * t] : [.098 + .14 * t, .247 + .22 * t, .242 + .19 * t];
        const factor = (.70 + .30 * Math.abs(n.y)) * (.86 + .14 * visibility(sun, x, y, z, 1, .085));
        for (let k = 0; k < 3; k++) rgba[idx + k] = byte(waterColor[k] * factor);
        return;
      }
      const direct = sunCos > 0 ? sunCos * visibility(sun, x, y, z, 1.10, .045 + .07 * (1 - sunCos)) : 0;
      let ambient = 0;
      for (let k = 0; k < sky.length; k++) {
        if (hemi[k] > 0) ambient += hemi[k] * visibility(sky[k], x, y, z, 1.28, .18);
      }
      const occ = hemiMax > .01 ? ambient / hemiMax : .26;
      const skyLight = .15 + .26 * occ + .17 * ambient + .045 * Math.max(0, n.y);
      let red = night ? .084 + skyLight * .115 + direct * .085 : skyLight * .94 + direct * 1.06;
      let green = night ? .095 + skyLight * .155 + direct * .14 : skyLight * 1.00 + direct * .94;
      let blue = night ? .139 + skyLight * .25 + direct * .22 : skyLight * 1.025 + direct * .78;
      let noise = Math.sin(x * 62.77 + y * 86.73 + z * 46.71) * Math.cos(z * 101.23 - x * 77.43);
      if (finish === 'oak' || finish === 'interior') noise += .68 * Math.sin(x * 116.32 + z * 93.45 + Math.sin(y * 2.4));
      let texture = 1 + .037 * noise;
      if (finish === 'landscape' && y < -.30) texture += .033 * Math.sin(y * 18.7 + x * .75 + Math.sin(z * .92));
      if (night && y > .55 && y < 6.80 && finish !== 'landscape') {
        // Bounced light beside the two recessed window walls, fading across the terrace.
        const under = Math.max(0, 1 - Math.abs(z - 1.76) / 3.5) * Math.max(0, 1 - Math.abs(x) / 9.35);
        red += .47 * under;
        green += .20 * under;
        blue += .053 * under;
      }
      const glow = finish === 'interior' ? (night ? .91 : .014) : finish === 'light' ? (night ? 2.4 : .04) : 0;
      rgba[idx] = byte(color[0] * red * texture + glow);
      rgba[idx + 1] = byte(color[1] * green * texture + glow * .36);
      rgba[idx + 2] = byte(color[2] * blue * texture + glow * .085);
    });
  }
  return sharp(rgba, { raw: { width: view.w, height: view.h, channels: 4 } })
    .resize(width, height, { kernel: 'lanczos3' }).webp({ quality: 89, alphaQuality: 100, effort: 5 });
}

await mkdir(output, { recursive: true });
const landscape = createLandscape();
const villa = createVilla();
const model = new THREE.Group().add(landscape.object, villa.object);
const studies = [[1, 0], [.14, 0], [.49, 0], [.82, 0], [1, 1]];
for (const [index, [assembly, night]] of studies.entries()) {
  landscape.update(0, night);
  villa.update(assembly, night);
  const frame = render(trianglesFrom(model), night);
  const { size } = await frame.toFile(`${output}study-${index}.webp`);
  console.log(`Study ${index} · ${width} × ${height} · ${Math.round(size / 1024)} KiB`);
}
landscape.dispose();
villa.dispose();
