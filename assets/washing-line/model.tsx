// Washing line with clothes
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { V3, tm, ct, col } from '../../kit/core';
import { RBox, Post, Bend, Shape } from '../../kit/shapes';
import { wood, bark } from '../../kit/surfaces';

const K = 'washing-line_';
const piece = (w: number, h: number, i: number) => { const g = new THREE.PlaneGeometry(w, h, 14, 14).translate(0, -h / 2, 0), a = g.attributes.position; for (let k = 0; k < a.count; k++) { const x = a.getX(k), y = a.getY(k); a.setZ(k, Math.sin(x * 14 + i) * 0.03 * (-y / h + 0.15) + (-y) ** 2 * 0.12); } g.computeVertexNormals(); return g; };
const shape = (kind: 'shirt' | 'trousers' | 'sheet', c: string, band: string) => tm(K + kind + c, ct(K + kind + c, 512, 512, (g, r) => { g.clearRect(0, 0, 512, 512); g.fillStyle = c; g.beginPath(); if (kind === 'sheet') g.rect(0, 0, 512, 512); else (kind === 'shirt' ? [[130, 0], [200, 0], [256, 46], [312, 0], [382, 0], [512, 130], [440, 210], [390, 160], [390, 512], [122, 512], [122, 160], [72, 210], [0, 130]] : [[110, 0], [402, 0], [430, 512], [280, 512], [256, 150], [232, 512], [82, 512]]).forEach(([x, y]) => g.lineTo(x, y)); g.closePath(); g.fill(); g.clip(); g.fillStyle = band; if (kind === 'sheet') for (let i = 0; i < 6; i++) g.fillRect(i * 90 + 20, 0, 22, 512); else if (kind === 'shirt') g.fillRect(100, 250, 312, 54); else g.fillRect(0, 0, 512, 26); for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(0,0,0,${r() * 0.07})`; g.fillRect(r() * 512, 0, 6 + r() * 14, 512); } }), { rough: 0.95, alpha: 0.5, side: THREE.DoubleSide, noBump: true });
const Model: React.FC<{ p?: V3; length?: number }> = ({ p = [0, 0, 0], length = 5 }) => {
  const H = length / 2, sag = (x: number) => 1.9 - 0.16 * (1 - (x / H) ** 2), pole = bark('#8A7056'), items = useMemo(() => ([['shirt', '#E2602F', '#FFF1D2', 0.62, 0.7], ['sheet', '#F2EEE2', '#7FB2C8', 1.1, 1.05], ['trousers', '#35506E', '#22344A', 0.5, 0.95], ['shirt', '#F2C24A', '#2E6A4A', 0.55, 0.62], ['shirt', '#F6F2EA', '#C8382E', 0.62, 0.72], ['trousers', '#6A5A48', '#4A3E30', 0.42, 0.7]] as const).map(([k, c, b, w, h], i) => ({ m: shape(k, c, b), g: piece(w, h, i), w, x: -H + 0.62 + [0, 0.98, 1.92, 2.53, 3.2, 3.8][i] * (length / 5) })), [length]);
  return <group position={p}>
    {[-H, H].map((x) => <group key={x}><Post p={[x, 0, 0]} h={2.02} top={0.035} foot={0.05} m={pole} /><RBox p={[x, 1.92, 0]} a={[0.05, 0.05, 0.6]} m={pole} r={0.01} /></group>)}
    <Bend at={[-1, -0.5, 0, 0.5, 1].map((u) => [u * H, sag(u * H), 0] as V3)} r={0.005} m={col('#D8DCDE', 0.4, 0.6)} />
    {items.map(({ m, g, x, w }, i) => <group key={i}><Shape g={g} m={m} p={[x, sag(x), 0]} />{[-0.3, 0.3].map((q) => <RBox key={q} p={[x + q * w, sag(x), 0]} a={[0.014, 0.075, 0.02]} m={wood('#D2A468')} r={0.004} />)}</group>)}
  </group>;
};
export default Model;
