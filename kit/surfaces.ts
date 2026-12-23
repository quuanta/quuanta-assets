// Ready surfaces that many assets share: wood, bark, cloth, steel sheet, leaves.
import * as THREE from 'three';
import { ct, lerp, tm } from './core';
import { photo } from './photos';

const mix = (hex: string, to: string, u: number) => '#' + new THREE.Color(hex).lerp(new THREE.Color(to), u).getHexString();
/** Sawn wood. The grain runs along x, or along y with up = true. */
export const wood = (color = '#B07A46', rough = 0.7, up = false) => tm(`wood_${color}${rough}${up}`, ct(`wood_${color}${up}`, 512, 512, (g, r) => {
  if (up) { g.translate(512, 0); g.rotate(Math.PI / 2); }
  g.fillStyle = color; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 150; i++) { const y = r() * 512, bend = lerp(-7, 7, r()), dark = r() < 0.6; g.strokeStyle = mix(color, dark ? '#2A1408' : '#FFF0D0', lerp(0.15, 0.5, r())); g.globalAlpha = lerp(0.12, 0.4, r()); g.lineWidth = lerp(0.6, 3.4, r()); g.beginPath(); g.moveTo(0, y); g.bezierCurveTo(170, y + bend, 340, y - bend, 512, y); g.stroke(); }
  for (let i = 0; i < 2; i++) { const x = r() * 512, y = r() * 512; for (let k = 5; k > 0; k--) { g.globalAlpha = 0.22; g.strokeStyle = mix(color, '#2A1408', 0.6); g.lineWidth = 2; g.beginPath(); g.ellipse(x, y, k * 7, k * 2.6, 0, 0, 7); g.stroke(); } }
}), { rough, bump: 0.6 });
/** Rough bark. */
export const bark = (color = '#6E5440') => tm(`bark_${color}`, ct(`bark_${color}`, 256, 512, (g, r) => {
  g.fillStyle = color; g.fillRect(0, 0, 256, 512);
  for (let i = 0; i < 420; i++) { const x = r() * 256, y = r() * 512, l = lerp(20, 90, r()); g.strokeStyle = mix(color, r() < 0.62 ? '#180E08' : '#E8D2B0', 0.5); g.globalAlpha = lerp(0.2, 0.6, r()); g.lineWidth = lerp(1, 5, r()); g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + lerp(-8, 8, r()), y + l / 2, x + lerp(-5, 5, r()), y + l); g.stroke(); }
}), { rough: 0.95, bump: 3 });
/** Woven cloth. */
export const cloth = (color: string, stripe?: string, bands = 8) => tm(`cloth_${color}${stripe}${bands}`, ct(`cloth_${color}${stripe}${bands}`, 512, 512, (g, r) => {
  g.fillStyle = color; g.fillRect(0, 0, 512, 512); if (stripe) { g.fillStyle = stripe; for (let i = 0; i < bands; i += 2) g.fillRect((i * 512) / bands, 0, 512 / bands, 512); }
  for (let i = 0; i < 512; i += 4) { g.fillStyle = `rgba(0,0,0,${lerp(0.02, 0.1, r())})`; g.fillRect(i, 0, 2, 512); g.fillStyle = `rgba(255,255,255,${lerp(0.02, 0.09, r())})`; g.fillRect(0, i, 512, 2); }
}), { rough: 0.92, bump: 0.5, side: THREE.DoubleSide });
/** Corrugated steel sheet. */
export const tinSheet = (color = '#C9CDD0', rep: [number, number] = [2, 1]) => tm(`tin_${color}${rep}`, photo('corrugated_iron_02'), { color, rough: 0.55, metal: 0.3, env: 1.3, bump: 3, rep, side: THREE.DoubleSide });
export const plaster = (color = '#F2EBDD', rep: [number, number] = [2, 1]) => tm(`plaster_${color}${rep}`, ct('plaster', 512, 512, (g, r) => {
  g.fillStyle = '#FBFBF9'; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 700; i++) { g.fillStyle = r() < 0.6 ? `rgba(90,80,66,${r() * 0.035})` : `rgba(255,255,255,${r() * 0.25})`; g.beginPath(); g.ellipse(r() * 512, r() * 512, lerp(4, 40, r()), lerp(3, 16, r()), r() * 3, 0, 7); g.fill(); }
  for (let i = 0; i < 6000; i++) { g.fillStyle = `rgba(70,60,50,${r() * 0.07})`; g.fillRect(r() * 512, r() * 512, 1.5, 1.5); }
}), { color, rough: 0.92, rep, bump: 0.8 });
export const concrete = (color = '#D6D2C8', rep: [number, number] = [1, 1]) => tm(`concrete_${color}${rep}`, photo('concrete_pavement'), { color, rough: 0.92, rep });
/** A sprig of small leaves on a clear background, for leaf cards. wide = leaf width against its length. */
export const sprig = (color: string, wide = 0.45, pairs = 6) => tm(`sprig_${color}${wide}${pairs}`, ct(`sprig_${color}${wide}${pairs}`, 256, 256, (g, r) => {
  g.clearRect(0, 0, 256, 256); g.strokeStyle = mix(color, '#3A2A14', 0.5); g.lineWidth = 5; g.beginPath(); g.moveTo(128, 252); g.quadraticCurveTo(136, 128, 128, 16); g.stroke();
  const leaf = (x: number, y: number, turn: number, l: number) => { g.save(); g.translate(x, y); g.rotate(turn); g.fillStyle = mix(color, r() < 0.5 ? '#123010' : '#F4F0A0', lerp(0, 0.28, r())); g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(l * wide, -l * 0.5, 0, -l); g.quadraticCurveTo(-l * wide, -l * 0.5, 0, 0); g.fill(); g.restore(); };
  for (let i = 0; i < pairs; i++) { const y = lerp(222, 44, i / (pairs - 1)), l = lerp(96, 60, i / (pairs - 1)); leaf(130, y, 0.95, l); leaf(130, y, -0.95, l); } leaf(128, 50, 0, 48);
}), { rough: 0.75, alpha: 0.4, side: THREE.DoubleSide, noBump: true });
