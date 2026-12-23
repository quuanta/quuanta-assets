import React, { useMemo } from 'react';
import * as THREE from 'three';
import { V3, tm, ct } from '../../kit/core';

// Our own cartoon of a banknote, not a copy: 1.4 m wide so the camera can get close (use size 0.1 for the real thing). Stands upright, facing +z, bottom edge on the ground.
const K = 'note_';
const HUE: Record<number, [string, string, string]> = { 50: ['#DDE7A8', '#5E9A48', '#1E4A2E'], 100: ['#F0D8D4', '#B4586A', '#5E2434'], 200: ['#E2DAEC', '#7E64A2', '#3C2A5C'] };
const paint = (value: number) => (g: CanvasRenderingContext2D, r: () => number) => {
  const [light, mid, deep] = HUE[value] ?? HUE[50], pale0 = '#F4F2DC', W = 2048, H = 1024; g.fillStyle = light; g.fillRect(0, 0, W, H);
  // paper: warm on the left, fresh green on the right, fine wavy lines
  const wash = g.createLinearGradient(0, 0, W, 0); wash.addColorStop(0, '#E9D9BE'); wash.addColorStop(0.32, light); wash.addColorStop(1, light); g.fillStyle = wash; g.fillRect(0, 0, W, H);
  g.lineWidth = 2; for (let k = 0; k < 60; k++) { g.strokeStyle = k % 2 ? mid + '55' : deep + '1c'; g.beginPath(); for (let x = 0; x <= W; x += 16) { const y = k * 18 + Math.sin(x / 130 + k * 0.3) * 26; x ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); }
  // band along the top with a woven zigzag, and the name
  g.fillStyle = deep; g.fillRect(0, 0, W, 118); g.fillStyle = mid; for (const [x0, x1] of [[210, 560], [1420, 1960]]) for (let x = x0; x < x1; x += 60) for (let y = 0; y < 3; y++) { g.beginPath(); g.moveTo(x, 20 + y * 30); g.lineTo(x + 30, 6 + y * 30); g.lineTo(x + 60, 20 + y * 30); g.lineTo(x + 30, 34 + y * 30); g.fill(); }
  g.fillStyle = light; g.font = '900 92px "Arial Black", Arial'; g.fillText(String(value), 34, 92); g.font = '700 74px Arial'; g.fillText('NAMIBIA', 830, 84);
  // the Tintenpalast, Namibia's parliament: two floors of slim white columns, a low roof, wide steps, and palms in the garden
  g.save(); g.translate(1240, 610); g.scale(1.3, 1.3); g.strokeStyle = deep; g.fillStyle = pale0; g.lineWidth = 4; g.globalAlpha = 0.9; g.fillRect(-250, -86, 500, 128); g.strokeRect(-250, -86, 500, 128); g.fillStyle = deep; g.beginPath(); g.moveTo(-266, -86); g.lineTo(-238, -108); g.lineTo(238, -108); g.lineTo(266, -86); g.fill(); g.fillStyle = pale0; g.fillRect(-52, -124, 104, 42); g.strokeRect(-52, -124, 104, 42);
  for (const [y, h] of [[-76, 48], [-14, 52]]) { g.fillStyle = mid; g.fillRect(-240, y, 480, h); g.fillStyle = pale0; for (let i = 0; i <= 20; i++) { g.fillRect(-243 + i * 24, y, 7, h); g.strokeRect(-243 + i * 24, y, 7, h); } } g.lineWidth = 3; g.beginPath(); g.moveTo(-240, -36); g.lineTo(240, -36); g.moveTo(-240, -32); g.lineTo(240, -32); g.stroke();
  g.fillStyle = pale0; for (let i = 0; i < 4; i++) { g.fillRect(-46 - i * 9, 40 + i * 9, 92 + i * 18, 9); g.strokeRect(-46 - i * 9, 40 + i * 9, 92 + i * 18, 9); } g.fillStyle = deep; for (let i = 0; i < 26; i++) { const x = -270 + i * 21.5; if (Math.abs(x) > 78) { g.beginPath(); g.arc(x, 62, 14 + (i % 3) * 4, 0, 7); g.fill(); } }
  for (const [x, h] of [[-216, 96], [-118, 74], [118, 78], [212, 100]]) { g.fillRect(x - 4, 70 - h, 8, h); g.lineWidth = 6; for (let k = 0; k < 11; k++) { const q = Math.PI + (k / 10) * Math.PI; g.beginPath(); g.moveTo(x, 70 - h); g.quadraticCurveTo(x + Math.cos(q) * 26, 52 - h + Math.sin(q) * 20, x + Math.cos(q) * 44, 74 - h + Math.sin(q) * 14); g.stroke(); } } g.restore();
  g.fillStyle = deep; g.font = '700 120px Arial'; g.fillText('N$', 1500, 940); g.font = '900 230px "Arial Black", Arial'; g.fillText(String(value), 1650, 945); g.fillStyle = 'rgba(255,214,90,.8)'; for (let i = 0; i < 60; i++) g.fillRect(1900 + r() * 120, 150 + r() * 820, 9, 9);
  // the captain: tall hat, cloth under it, narrow eyes, grey chin, wool jacket, all in the note's own ink
  g.save(); g.translate(470, 560); g.scale(1.12, 1.12); const fill = (d: string, c: string, w = 6) => { const q = new Path2D(d); g.fillStyle = c; g.fill(q); if (w) { g.strokeStyle = deep; g.lineWidth = w; g.stroke(q); } };
  const skin = mid, pale = light;
  fill('M-380 484Q-370 250 -170 200L0 250L170 200Q370 250 380 484Z', deep, 0); fill('M-84 200L0 300L84 200Z', pale); fill('M-100 176Q-210 190 -196 300Q-90 320 -8 300Z', mid); fill('M100 176Q210 190 196 300Q90 320 8 300Z', mid);
  fill('M-340 -150Q0 -40 340 -150Q250 40 150 30H-150Q-250 40 -340 -150Z', deep, 0);
  fill('M-150 -110V40Q-150 180 -60 236Q0 262 60 236Q150 180 150 40V-110Z', skin); fill('M-156 -110Q-182 -20 -160 60L-138 40Q-140 -40 -104 -100Z', pale); fill('M156 -110Q182 -20 160 60L138 40Q140 -40 104 -100Z', pale);
  for (const s of [-1, 1]) { fill(`M${s * 26} 0Q${s * 70} -30 ${s * 118} -4Q${s * 74} 26 ${s * 26} 12Z`, pale, 5); g.fillStyle = deep; g.beginPath(); g.arc(s * 66, 2, 14, 0, 7); g.fill(); g.lineWidth = 15; g.strokeStyle = deep; g.beginPath(); g.moveTo(s * 18, -26); g.quadraticCurveTo(s * 70, -58, s * 126, -34); g.stroke(); g.lineWidth = 6; g.beginPath(); g.moveTo(s * 70, 80); g.quadraticCurveTo(s * 100, 120, s * 84, 160); g.stroke(); }
  g.lineWidth = 8; g.beginPath(); g.moveTo(-14, 14); g.quadraticCurveTo(-34, 90, 0, 92); g.quadraticCurveTo(34, 90, 22, 74); g.stroke();
  fill('M-70 142Q0 104 70 142Q30 134 0 134Q-30 134 -70 142Z', pale, 0); fill('M-60 190Q0 172 60 190Q56 236 0 244Q-56 236 -60 190Z', pale, 0); g.lineWidth = 10; g.beginPath(); g.moveTo(-54, 164); g.quadraticCurveTo(0, 146, 54, 164); g.stroke();
  fill('M-166 -150Q-170 -330 -120 -372Q0 -404 120 -372Q170 -330 166 -150Q0 -96 -166 -150Z', pale); fill('M-168 -196Q0 -140 168 -196V-150Q0 -96 -168 -150Z', mid); fill('M-350 -166Q-180 -170 -160 -146Q0 -96 160 -146Q180 -170 350 -166Q180 -60 0 -56Q-180 -60 -350 -166Z', pale);
  // engraving lines
  g.globalAlpha = 0.28; g.lineWidth = 2; g.strokeStyle = deep; for (let i = -40; i < 40; i++) { g.beginPath(); g.moveTo(i * 12 - 200, -400); g.lineTo(i * 12 + 200, 480); g.stroke(); } g.restore();
  for (let i = 0; i < 5000; i++) { g.fillStyle = r() < 0.5 ? 'rgba(40,40,30,.05)' : 'rgba(255,255,255,.08)'; g.fillRect(r() * W, r() * H, 3, 3); }
  g.strokeStyle = 'rgba(60,50,40,.16)'; g.lineWidth = 5; g.beginPath(); g.moveTo(1030, 0); g.lineTo(1022, H); g.stroke();
};
const Model: React.FC<{ p?: V3; value?: number }> = ({ p = [0, 0, 0], value = 50 }) => {
  const m = tm(K + value, ct(K + value, 2048, 1024, paint(value)), { rough: 0.8, noBump: true, side: THREE.DoubleSide });
  const g = useMemo(() => { const q = new THREE.PlaneGeometry(1.4, 0.7, 60, 20), a = q.attributes.position; for (let i = 0; i < a.count; i++) { const x = a.getX(i), y = a.getY(i); a.setZ(i, 0.03 * Math.sin(x * 4.2) + 0.012 * Math.sin(x * 11 + y * 6)); } q.computeVertexNormals(); return q; }, []);
  return <group position={p}><mesh position={[0, 0.35, 0]} geometry={g} material={m} castShadow receiveShadow /></group>;
};
export default Model;
