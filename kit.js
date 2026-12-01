// Shared "Building Kit" look for every model in the game.
// The Building Kit paints everything from one colour-palette texture. We load the other kits (city, houses, furniture),
// the zombie and the guns, and re-paint them from that same palette, so they all read as one asset pack.
import * as THREE from 'three';
import { GLTFLoader } from './vendor/jsm/loaders/GLTFLoader.js';

const PAL = [[0.0156,0.2812,168,120,232],[0.0781,0.2812,157,111,225],[0.0781,0.3438,134,92,211],[0.1094,0.3438,140,97,214],[0.0781,0.4062,115,77,199],[0.0781,0.4688,100,64,189],[0.0156,0.5312,242,191,153],[0.0781,0.5312,237,184,146],[0.1094,0.5312,234,179,141],[0.1406,0.5312,253,228,199],[0.2031,0.5312,252,225,193],[0.2656,0.5312,97,203,139],[0.3281,0.5312,89,195,135],[0.3906,0.5312,255,192,68],[0.4531,0.5312,255,205,94],[0.5156,0.5312,255,126,68],[0.5781,0.5312,255,152,68],[0.6406,0.5312,207,83,79],[0.7031,0.5312,250,106,65],[0.7656,0.5312,103,148,217],[0.8281,0.5312,100,136,212],[0.8594,0.5312,101,141,214],[0.8906,0.5312,208,232,255],[0.9531,0.5312,193,220,250],[0.0781,0.5938,227,169,130],[0.1094,0.5938,223,163,124],[0.2031,0.5938,249,217,180],[0.3281,0.5938,71,177,127],[0.3594,0.5938,67,173,125],[0.4531,0.5938,255,190,82],[0.5781,0.5938,255,142,68],[0.7031,0.5938,237,99,69],[0.8281,0.5938,96,120,204],[0.8594,0.5938,97,125,207],[0.9531,0.5938,166,199,240],[0.0781,0.6562,217,153,114],[0.2031,0.6562,247,211,168],[0.3281,0.6562,53,159,118],[0.4531,0.6562,255,171,65],[0.4844,0.6562,255,175,69],[0.5781,0.6562,255,129,68],[0.7031,0.6562,223,92,74],[0.8281,0.6562,93,108,199],[0.9531,0.6562,143,180,232],[0.0781,0.7188,205,138,98],[0.1094,0.7188,203,135,96],[0.2031,0.7188,244,204,156],[0.3281,0.7188,32,137,107],[0.4531,0.7188,255,152,50],[0.5781,0.7188,255,119,68],[0.7031,0.7188,214,87,76],[0.8281,0.7188,89,95,193],[0.8594,0.7188,88,90,191],[0.9531,0.7188,116,159,222],[0.0156,0.7812,233,160,116],[0.0781,0.7812,222,151,109],[0.1406,0.7812,56,56,61],[0.2031,0.7812,69,70,80],[0.2656,0.7812,134,139,161],[0.3281,0.7812,130,135,159],[0.3906,0.7812,79,82,96],[0.4531,0.7812,80,83,99],[0.5156,0.7812,160,168,201],[0.5781,0.7812,186,195,234],[0.6406,0.7812,255,255,255],[0.7031,0.7812,247,247,250],[0.7656,0.7812,241,151,108],[0.8281,0.7812,233,144,103],[0.8906,0.7812,176,96,65],[0.9531,0.7812,172,95,65],[0.0781,0.8438,199,134,95],[0.2031,0.8438,64,64,72],[0.3281,0.8438,117,122,145],[0.4531,0.8438,74,77,91],[0.5781,0.8438,165,172,207],[0.6094,0.8438,169,177,213],[0.7031,0.8438,231,231,240],[0.8281,0.8438,217,131,92],[0.9531,0.8438,158,91,65],[0.0781,0.9062,180,120,83],[0.2031,0.9062,60,60,66],[0.3281,0.9062,102,108,131],[0.4531,0.9062,69,72,85],[0.5781,0.9062,148,155,186],[0.7031,0.9062,216,216,231],[0.8281,0.9062,200,116,81],[0.9531,0.9062,145,88,65],[0.0781,0.9688,158,103,71],[0.2031,0.9688,53,53,57],[0.3281,0.9688,92,97,122],[0.4531,0.9688,61,64,76],[0.5781,0.9688,127,132,156],[0.7031,0.9688,195,195,217],[0.8281,0.9688,185,104,71],[0.9531,0.9688,134,85,66]];            // [u, v, r, g, b] swatches sampled from the Building Kit colour map
const loader = new GLTFLoader();
const cache = {};               // key -> styled source scene
let colormap = null, kitMat = null;

/* ---- colour matching (CIE Lab, hue-weighted) ---- */
function lab(r, g, b) {
  const f = v => { v /= 255; return v > .04045 ? Math.pow((v + .055) / 1.055, 2.4) : v / 12.92; };
  const R = f(r), G = f(g), B = f(b);
  let x = (R * .4124 + G * .3576 + B * .1805) / .95047, y = R * .2126 + G * .7152 + B * .0722, z = (R * .0193 + G * .1192 + B * .9505) / 1.08883;
  const h = t => t > .008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116; x = h(x); y = h(y); z = h(z);
  return [116 * y - 16, 500 * (x - y), 200 * (y - z)];
}
const PALLAB = PAL.map(p => lab(p[2], p[3], p[4]));
const nearCache = new Map();
function nearest(r, g, b) {
  const key = (r >> 2) << 12 | (g >> 2) << 6 | (b >> 2); let i = nearCache.get(key); if (i !== undefined) return i;
  const L = lab(r, g, b); let best = 0, bd = 1e9;
  for (let k = 0; k < PAL.length; k++) { const q = PALLAB[k], d = (L[0] - q[0]) ** 2 * .8 + (L[1] - q[1]) ** 2 * 1.5 + (L[2] - q[2]) ** 2 * 1.5; if (d < bd) { bd = d; best = k; } }
  nearCache.set(key, best); return best;
}
export function swatch(hex) { const p = PAL[nearest(hex >> 16 & 255, hex >> 8 & 255, hex & 255)]; return p; }

/* paint a whole geometry with one palette colour (sets every UV to that swatch) */
export function paintGeo(geo, hex) {
  const p = swatch(hex), n = geo.attributes.position.count, uv = new Float32Array(n * 2);
  for (let i = 0; i < n; i++) { uv[i * 2] = p[0]; uv[i * 2 + 1] = p[1]; }
  geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); return geo;
}

/* ---- shared materials ---- */
export function material() { return kitMat; }
const litWin = new THREE.MeshLambertMaterial({ color: 0x8a7b5a, emissive: 0xffb45a, emissiveIntensity: .95 });
const darkWin = new THREE.MeshLambertMaterial({ color: 0x3a4a6a, emissive: 0x0c1220, emissiveIntensity: 1 });
export function windowsRandom(root, lit = .3) { root.traverse(o => { if (o.isMesh && o.userData.win) o.material = Math.random() < lit ? litWin : darkWin; }); }

/* ---- posterise a textured model (the zombie) into the palette ---- */
const postCache = new Map();
function posterise(tex) {
  if (postCache.has(tex)) return postCache.get(tex);
  const img = tex.image, w = img.width, h = img.height, c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d'); g.drawImage(img, 0, 0); const d = g.getImageData(0, 0, w, h), a = d.data;
  for (let i = 0; i < a.length; i += 4) { const p = PAL[nearest(a[i], a[i + 1], a[i + 2])]; a[i] = p[2]; a[i + 1] = p[3]; a[i + 2] = p[4]; }
  g.putImageData(d, 0, 0);
  const t = new THREE.CanvasTexture(c); t.flipY = tex.flipY; t.colorSpace = THREE.SRGBColorSpace; t.magFilter = THREE.NearestFilter; t.minFilter = THREE.NearestFilter;
  postCache.set(tex, t); return t;
}

function convert(mesh, m) {
  const name = (m.name || '').toLowerCase();
  if (name === 'glass' || name === 'window') { mesh.userData.win = true; return darkWin; }
  if (m.emissive && (m.emissive.r + m.emissive.g + m.emissive.b) > .05) return m;           // lamps keep their glow
  if (m.map && name === 'colormap') return kitMat;                                         // Building Kit: already palette-textured
  if (m.map) return new THREE.MeshLambertMaterial({ map: posterise(m.map) });
  paintGeo(mesh.geometry, m.color ? m.color.getHex(THREE.SRGBColorSpace) : 0xffffff); return kitMat;
}
/* re-paint a loaded scene into the Building Kit palette (done once on the cached source) */
export function style(root) {
  root.traverse(o => {
    if (!o.isMesh) return;
    if (Array.isArray(o.material)) o.material = o.material.map(m => convert(o, m)); else o.material = convert(o, o.material);
  });
  return root;
}

/* ---- loading ---- */
export async function init(manifest, extra = {}) {
  // the colour map comes from any Building Kit file
  const first = Object.keys(manifest).find(k => k.startsWith('b_'));
  const g0 = await loader.loadAsync(manifest[first]);
  g0.scene.traverse(o => { if (o.isMesh && o.material.map && !colormap) colormap = o.material.map; });
  kitMat = new THREE.MeshLambertMaterial({ map: colormap });
  cache[first] = style(g0.scene);
  await Promise.all(Object.entries(manifest).filter(([k]) => k !== first).map(async ([k, url]) => {
    try { const g = await loader.loadAsync(url); cache[k] = style(g.scene); } catch (e) { console.warn('kit piece missing', k); }
  }));
  return kitMat;
}
export function styleExternal(scene) { return style(scene); }     // zombie / guns loaded elsewhere
export const has = k => !!cache[k];
export function size(k) { const b = new THREE.Box3().setFromObject(cache[k]); return b.getSize(new THREE.Vector3()); }
/* a fresh copy of a piece; opts.height / opts.width / opts.scale fit it to a size in metres */
export function piece(k, opts = {}) {
  const src = cache[k]; if (!src) return null;
  const g = new THREE.Group(), m = src.clone(true); g.add(m); windowsRandom(m, opts.lit ?? .3);
  const b = new THREE.Box3().setFromObject(m), s = b.getSize(new THREE.Vector3());
  let sc = opts.scale ?? 1; if (opts.height) sc = opts.height / s.y; else if (opts.width) sc = opts.width / Math.max(s.x, s.z);
  if (opts.centre) { const c = b.getCenter(new THREE.Vector3()); m.position.set(-c.x, -b.min.y, -c.z); }   // stand on the floor, centred
  g.scale.setScalar(sc); g.userData.size = s.clone().multiplyScalar(sc); return g;
}
/* many copies of one single-material piece as GPU instances (floor tiles, wall runs...) */
export function instanced(k, mats4) {
  const src = cache[k]; if (!src || !mats4.length) return [];
  src.updateMatrixWorld(true); const out = [];
  src.traverse(o => {
    if (!o.isMesh) return;
    const geo = o.geometry.clone().applyMatrix4(o.matrixWorld), im = new THREE.InstancedMesh(geo, o.material, mats4.length);
    mats4.forEach((m, i) => im.setMatrixAt(i, m)); im.frustumCulled = false; out.push(im);
  });
  return out;
}
