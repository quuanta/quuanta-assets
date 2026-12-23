import React, { useMemo } from 'react';
import * as THREE from 'three';
import { V3, tm, ct } from '../../kit/core';

// Our own cartoon of a banknote, not a copy: 1.4 m wide so the camera can get close (use size 0.1 for the real thing). Stands upright, facing +z, bottom edge on the ground.
const K = 'note_';
const HUE: Record<number, [string, string, string]> = { 50: ['#DCE8CC', '#4E8A5E', '#1F4A34'], 100: ['#F0D8D4', '#B4586A', '#5E2434'], 200: ['#E2DAEC', '#7E64A2', '#3C2A5C'] };
const paint = (value: number) => (g: CanvasRenderingContext2D, r: () => number) => {
  const [light, mid, deep] = HUE[value] ?? HUE[50], W = 2048, H = 1024; g.fillStyle = light; g.fillRect(0, 0, W, H);
  g.lineWidth = 2; for (let k = 0; k < 46; k++) { g.strokeStyle = k % 2 ? mid + '55' : deep + '22'; g.beginPath(); for (let x = 0; x <= W; x += 16) { const y = H / 2 + Math.sin(x / 150 + k * 0.22) * (90 + k * 9) + (k - 23) * 10; x ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); }
  for (const [cx, cy, rad] of [[420, 520, 300], [1000, 560, 210]]) for (let k = 0; k < 40; k++) { g.strokeStyle = mid + '66'; g.beginPath(); g.ellipse(cx, cy, rad, rad * 0.42, (k / 40) * Math.PI, 0, 7); g.stroke(); }
  g.strokeStyle = deep; g.lineWidth = 10; g.strokeRect(26, 26, W - 52, H - 52); g.lineWidth = 3; g.strokeRect(46, 46, W - 92, H - 92);
  g.fillStyle = deep; g.font = '900 250px "Arial Black", Arial'; g.fillText(String(value), 92, 300); g.font = '700 74px Georgia, serif'; g.fillText('NAMIBIA', 100, 420); g.font = '900 170px "Arial Black", Arial'; g.fillText(String(value), 96, 930); g.font = 'italic 60px Georgia, serif'; g.fillText('dollars', 100, 500);
  // silver thread
  g.fillStyle = 'rgba(190,196,200,.95)'; for (let y = 0; y < H; y += 90) g.fillRect(800, y, 26, 56);
  // the captain: tall hat, cloth under it, narrow eyes, grey chin, wool jacket, all in the note's own ink
  g.save(); g.translate(1440, 540); const fill = (d: string, c: string, w = 6) => { const q = new Path2D(d); g.fillStyle = c; g.fill(q); if (w) { g.strokeStyle = deep; g.lineWidth = w; g.stroke(q); } };
  g.fillStyle = light; g.beginPath(); g.ellipse(0, -30, 430, 440, 0, 0, 7); g.fill(); g.strokeStyle = mid; g.lineWidth = 6; g.stroke();
  const skin = mid, pale = light;
  fill('M-380 484Q-370 250 -170 200L0 250L170 200Q370 250 380 484Z', deep, 0); fill('M-96 190L0 330L96 190Z', pale); fill('M-100 176Q-210 190 -196 300Q-90 320 -8 300Z', mid); fill('M100 176Q210 190 196 300Q90 320 8 300Z', mid);
  fill('M-340 -150Q0 -40 340 -150Q250 40 150 30H-150Q-250 40 -340 -150Z', deep, 0);
  fill('M-150 -110V40Q-150 180 -60 236Q0 262 60 236Q150 180 150 40V-110Z', skin); fill('M-156 -110Q-182 -20 -160 60L-138 40Q-140 -40 -104 -100Z', pale); fill('M156 -110Q182 -20 160 60L138 40Q140 -40 104 -100Z', pale);
  for (const s of [-1, 1]) { fill(`M${s * 26} 0Q${s * 70} -30 ${s * 118} -4Q${s * 74} 26 ${s * 26} 12Z`, pale, 5); g.fillStyle = deep; g.beginPath(); g.arc(s * 66, 2, 14, 0, 7); g.fill(); g.lineWidth = 15; g.strokeStyle = deep; g.beginPath(); g.moveTo(s * 18, -26); g.quadraticCurveTo(s * 70, -58, s * 126, -34); g.stroke(); g.lineWidth = 6; g.beginPath(); g.moveTo(s * 70, 80); g.quadraticCurveTo(s * 100, 120, s * 84, 160); g.stroke(); }
  g.lineWidth = 8; g.beginPath(); g.moveTo(-14, 14); g.quadraticCurveTo(-34, 90, 0, 92); g.quadraticCurveTo(34, 90, 22, 74); g.stroke();
  fill('M-70 142Q0 104 70 142Q30 134 0 134Q-30 134 -70 142Z', pale, 0); fill('M-60 190Q0 170 60 190Q58 246 0 256Q-58 246 -60 190Z', pale, 0); g.lineWidth = 10; g.beginPath(); g.moveTo(-54, 164); g.quadraticCurveTo(0, 146, 54, 164); g.stroke();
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
