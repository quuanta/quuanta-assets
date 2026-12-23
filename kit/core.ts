// The small shared toolbox every asset may use. Sizes are in metres, y is up, the ground is y = 0.
import * as THREE from 'three';

export type V3 = [number, number, number];
export const lerp = (from: number, to: number, u: number) => from * (1 - u) + to * u;

/** The same number every time for the same input, 0 to 1. Use it instead of Math.random, so an asset never flickers. */
export const rnd = (n: number) => { let h = Math.imul(Math.round(n * 1000) ^ 0x9e3779b9, 0x85ebca6b); h = Math.imul(h ^ (h >>> 13), 0xc2b2ae35); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };

const textures = new Map<string, THREE.CanvasTexture>(), materials = new Map<string, THREE.Material>();
type Draw = (g: CanvasRenderingContext2D, random: () => number) => void;

/** Canvas texture: draw a picture once, reuse it by key. Start the key with your asset's name. */
export const ct = (key: string, width: number, height: number, draw: Draw, options: { srgb?: boolean; repeat?: [number, number] } = {}) => {
  let tex = textures.get(key);
  if (!tex) {
    const canvas = Object.assign(document.createElement('canvas'), { width, height });
    let n = 0; for (const ch of key) n = (n * 31 + ch.charCodeAt(0)) % 99991;
    draw(canvas.getContext('2d')!, () => rnd(n++));
    tex = new THREE.CanvasTexture(canvas); tex.name = key; tex.anisotropy = 8; tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    if (options.srgb !== false) tex.colorSpace = THREE.SRGBColorSpace;
    if (options.repeat) tex.repeat.set(...options.repeat);
    textures.set(key, tex);
  }
  return tex;
};

export type Look = {
  color?: string; rough?: number; metal?: number;
  env?: number;                      // how strongly it mirrors the surroundings, 1 is normal
  rep?: [number, number];            // tile the picture
  bump?: number; noBump?: boolean;   // the picture also gives a little relief unless noBump
  emissive?: string; emi?: number; emiMap?: boolean;   // glow colour, strength, and "glow in the shape of the picture"
  transparent?: boolean; opacity?: number; alpha?: number; side?: THREE.Side;
};
/** Textured material, made once per key. tm('taxi_paint', picture or null, { rough: 0.4 }) */
export const tm = (key: string, picture: THREE.Texture | null, look: Look = {}): THREE.MeshStandardMaterial => {
  const known = materials.get(key); if (known) return known as THREE.MeshStandardMaterial;
  let map = picture;
  if (map && look.rep) { map = map.clone(); map.wrapS = map.wrapT = THREE.RepeatWrapping; map.repeat.set(...look.rep); map.needsUpdate = true; }
  const m = new THREE.MeshStandardMaterial({ name: key, color: look.color ?? '#FFFFFF', roughness: look.rough ?? 0.8, metalness: look.metal ?? 0, envMapIntensity: look.env ?? 1, side: look.side ?? THREE.FrontSide });
  if (map) { m.map = map; if (!look.noBump) { m.bumpMap = map; m.bumpScale = look.bump ?? 1; } }
  if (look.emissive) { m.emissive.set(look.emissive); m.emissiveIntensity = look.emi ?? 1; if (look.emiMap) m.emissiveMap = map; }
  if (look.transparent) { m.transparent = true; m.opacity = look.opacity ?? 1; m.depthWrite = false; }
  if (look.alpha) m.alphaTest = look.alpha;
  materials.set(key, m); return m;
};

/** A soft round spot of light, for halos. */
export const glowTex = () => ct('core_glow', 128, 128, (g) => { const spot = g.createRadialGradient(64, 64, 2, 64, 64, 62); spot.addColorStop(0, '#FFFFFF'); spot.addColorStop(0.35, 'rgba(255,255,255,0.35)'); spot.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = spot; g.fillRect(0, 0, 128, 128); });
/** Glow material: a see-through picture that adds light. */
export const gm = (key: string, picture: THREE.Texture, color: string, opacity = 1) => {
  const k = 'glow_' + key + color + opacity; let m = materials.get(k);
  if (!m) { m = new THREE.MeshBasicMaterial({ name: k, map: picture, color, opacity, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }); materials.set(k, m); }
  return m;
};
/** Plain painted, plastic or metal surface. The same values always give the same material. */
export const col = (color: string, rough = 0.7, metal = 0, env = 1) => tm(`col_${color}_${rough}_${metal}_${env}`, null, { color, rough, metal, env });
