// Stands a paper person in a 3D scene. Load the drawings first, then swap them: one drawing per mouth and pose, no tweening.
import React from 'react';
import * as THREE from 'three';
import { Acting, drawPerson, FOOT, H, Person, Style, TALL, W } from './paper';

const ready = new Map<string, THREE.Texture>(), key = (c: Person, a: Acting, s: Style) => JSON.stringify([c, a, s]);
/** Paper grain and a fine weave, laid over the drawing. Darker threads one way, lighter the other. */
let weave: HTMLCanvasElement | null = null;
const grain = () => { if (weave) return weave; weave = Object.assign(document.createElement('canvas'), { width: 256, height: 256 }); const g = weave.getContext('2d')!; let n = 7; const r = () => ((n = (n * 16807) % 2147483647) / 2147483647); g.fillStyle = '#808080'; g.fillRect(0, 0, 256, 256); for (let i = 0; i < 256; i += 4) { g.fillStyle = `rgba(0,0,0,${0.1 + r() * 0.2})`; g.fillRect(i, 0, 2, 256); g.fillStyle = `rgba(255,255,255,${0.1 + r() * 0.2})`; g.fillRect(0, i, 256, 2); } for (let i = 0; i < 2600; i++) { g.fillStyle = r() < 0.5 ? `rgba(0,0,0,${r() * 0.3})` : `rgba(255,255,255,${r() * 0.34})`; g.fillRect(r() * 256, r() * 256, 1 + r() * 5, 1 + r() * 1.5); } return weave; };
/** Call and wait for this before drawing, with every pose and mouth the shot needs. */
export const loadCutouts = (c: Person, acts: Acting[], style: Style = {}, scale = 2) => Promise.all(acts.map(async (a) => {
  const k = key(c, a, style); if (ready.has(k)) return; const img = new Image(); await new Promise((ok, no) => { img.onload = ok; img.onerror = no; img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(drawPerson(c, a, style)); });
  const cv = Object.assign(document.createElement('canvas'), { width: W * scale, height: H * scale }); cv.getContext('2d')!.drawImage(img, 0, 0, cv.width, cv.height); if (style.paper !== false) { const g = cv.getContext('2d')!; g.save(); g.globalCompositeOperation = 'soft-light'; g.globalAlpha = 0.42; g.fillStyle = g.createPattern(grain(), 'repeat')!; g.fillRect(0, 0, cv.width, cv.height); g.globalAlpha = 1; g.globalCompositeOperation = 'destination-in'; g.drawImage(img, 0, 0, cv.width, cv.height); g.restore(); } const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; ready.set(k, t);
}));
/** The drawing itself, for your own mesh. */
export const cutoutTexture = (c: Person, a: Acting, style: Style = {}) => ready.get(key(c, a, style)) ?? null;
/** Frees every loaded drawing. */
export const dropCutouts = () => { ready.forEach((t) => t.dispose()); ready.clear(); };
/** p is where the feet stand. The drawing keeps its own colours, whatever the light, and still throws a shadow. */
export const Cutout: React.FC<{ c: Person; a?: Acting; style?: Style; p?: [number, number, number]; turn?: number }> = ({ c, a = {}, style = {}, p = [0, 0, 0], turn = 0 }) => {
  const t = ready.get(key(c, a, style)); if (!t) throw new Error('call loadCutouts() with this pose first'); const u = (c.height ?? 1.75) / TALL;
  return <group position={p} rotation-y={turn}><mesh position={[0, (FOOT - H / 2) * u, 0]} castShadow><planeGeometry args={[W * u, H * u]} /><meshBasicMaterial map={t} alphaTest={0.5} alphaToCoverage side={THREE.DoubleSide} toneMapped={false} /></mesh></group>;
};
