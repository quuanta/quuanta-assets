// Classic keypad phone, after the Nokia 1100 (2003). Stands upright, screen to the front. `lines` is what the screen says.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { V3, ct, tm, col } from '../../kit/core';
import { RBox, Shape } from '../../kit/shapes';

const K = 'classic-phone_', F = '"Helvetica Neue", Arial, "Liberation Sans", sans-serif';
const outline = (w: number, wide: number, h: number) => { const s = new THREE.Shape(); s.moveTo(-w * 0.6, 0); s.quadraticCurveTo(-w, 0, -w, 0.012); s.bezierCurveTo(-w, h * 0.35, -wide, h * 0.45, -wide, h * 0.66); s.quadraticCurveTo(-wide, h * 0.86, -w * 0.94, h * 0.96); s.quadraticCurveTo(-w * 0.86, h, -w * 0.5, h); s.lineTo(w * 0.5, h); s.quadraticCurveTo(w * 0.86, h, w * 0.94, h * 0.96); s.quadraticCurveTo(wide, h * 0.86, wide, h * 0.66); s.bezierCurveTo(wide, h * 0.45, w, h * 0.35, w, 0.012); s.quadraticCurveTo(w, 0, w * 0.6, 0); return s; };
const KEYS = [['1', ''], ['2', 'abc'], ['3', 'def'], ['4', 'ghi'], ['5', 'jkl'], ['6', 'mno'], ['7', 'pqrs'], ['8', 'tuv'], ['9', 'wxyz'], ['*', '+'], ['0', ''], ['#', '']];
const Model: React.FC<{ p?: V3; color?: string; lines?: string[] }> = ({ p = [0, 0, 0], color = '#1E2A44', lines = ['M-PESA', 'Send money'] }) => {
  const rim = tm(K + 'rim' + color, null, { color, rough: 0.42, env: 1.3 }), pale = tm(K + 'pale', null, { color: '#E9EAE4', rough: 0.45, env: 1.2 }), key = tm(K + 'key', null, { color: '#F7F7F1', rough: 0.35, env: 1.4 });
  const G = useMemo(() => { const ex = (w: number, wide: number, h: number, d: number, b: number) => new THREE.ExtrudeGeometry(outline(w, wide, h), { depth: d, bevelEnabled: true, bevelThickness: b, bevelSize: b, bevelSegments: 5, curveSegments: 20 }); return { back: ex(0.0195, 0.0205, 0.103, 0.011, 0.0025).translate(0, 0.0025, -0.0085), face: ex(0.0172, 0.0176, 0.098, 0.002, 0.0014).translate(0, 0.005, 0.0045) }; }, []);
  const screen = tm(K + 's' + lines.join('|'), ct(K + 's' + lines.join('|'), 640, 480, (g) => { g.fillStyle = '#B9E4F2'; g.fillRect(0, 0, 640, 480); g.fillStyle = '#12324A'; g.textAlign = 'center'; g.textBaseline = 'middle'; const n = lines.length, step = Math.min(120, 420 / n); lines.forEach((l, i) => { let z = step * 0.86; g.font = `800 ${z}px ${F}`; while (g.measureText(l).width > 590) { z -= 3; g.font = `800 ${z}px ${F}`; } g.fillText(l, 320, 244 + (i - (n - 1) / 2) * step); }); }), { rough: 0.55 });
  const label = (a: string, b: string) => tm(K + 'k' + a, ct(K + 'k' + a, 128, 96, (g) => { g.fillStyle = '#F7F7F1'; g.fillRect(0, 0, 128, 96); g.fillStyle = '#4A5058'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `700 62px ${F}`; g.fillText(a, b ? 40 : 64, 50); g.font = `600 27px ${F}`; g.fillText(b, 92, 54); }), { rough: 0.4 });
  const plate = (x: number, y: number, w: number, h: number, m: THREE.Material, z = 0.0112) => <mesh position={[x, y, z]} material={m}><planeGeometry args={[w, h]} /></mesh>;
  return <group position={p}>
    <Shape g={G.back} m={rim} /><Shape g={G.face} m={pale} />
    {[0.0985, 0.0955].map((y) => <RBox key={y} p={[0, y, 0.0078]} a={[0.011, 0.0012, 0.0014]} m={col('#3A3E44', 0.8)} r={0.0005} />)}
    <RBox p={[0, 0.0715, 0.0085]} a={[0.0335, 0.0272, 0.0042]} m={rim} r={0.002} />{plate(0, 0.0715, 0.0295, 0.0228, screen)}
    <RBox p={[0, 0.0505, 0.0088]} a={[0.0125, 0.0062, 0.004]} m={key} r={0.0018} /><RBox p={[0, 0.0505, 0.0111]} a={[0.007, 0.0014, 0.0006]} m={col('#2A5AA8', 0.5)} r={0.0002} />
    {[-1, 1].map((s) => <group key={s}><RBox p={[s * 0.0118, 0.0525, 0.0085]} a={[0.0085, 0.0052, 0.0038]} m={key} r={0.0016} rot={[0, 0, s * 0.18]} /><RBox p={[s * 0.0118, 0.0459, 0.0085]} a={[0.0085, 0.0046, 0.0038]} m={key} r={0.0016} rot={[0, 0, s * 0.1]} /></group>)}
    {KEYS.map(([a, b], i) => { const x = ((i % 3) - 1) * 0.0113, y = 0.0372 - Math.floor(i / 3) * 0.0084; return <group key={a}><RBox p={[x, y, 0.0085]} a={[0.0102, 0.0069, 0.004]} m={key} r={0.0018} />{plate(x, y, 0.0072, 0.0052, label(a, b), 0.01065)}</group>; })}
  </group>;
};
export default Model;
