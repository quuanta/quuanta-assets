// A painted wooden price board on a post. The old price drops off and the new one swings in.
import React, { useRef } from 'react';
import * as THREE from 'three';
import { V3, tm, ct } from '../../kit/core';
import { RBox, Post, Bend } from '../../kit/shapes';
import { wood } from '../../kit/surfaces';

const K = 'price-board_';
/** drop: the second when the old price falls. Leave it out to keep the old one, 0 shows the new one from the start. */
const Model: React.FC<{ p?: V3; title?: string; was?: string; now?: string; unit?: string; color?: string; drop?: number }> = ({ p = [0, 0, 0], title = 'GOLD', was = '25', now = '22', unit = 'silver coins', color = '#1F4A52', drop = -1 }) => {
  const old = useRef<THREE.Group>(null), next = useRef<THREE.Group>(null), oak = wood('#6B4224', 0.7), rim = wood('#4A2A16', 0.75), iron = tm(K + 'iron', null, { color: '#3E3A36', rough: 0.5, metal: 0.7 });
  const font = (s: number) => `900 ${s}px "Arial Rounded MT Bold", "Arial Black", Arial, sans-serif`, worn = (g: CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D, r: () => number, a: number, b: number) => { for (let i = 0; i < 90; i++) { g.fillStyle = `rgba(30,14,6,${r() * 0.12})`; g.fillRect(r() * a, r() * b, 20 + r() * 160, 1 + r() * 3); } };
  const head = tm(K + title + color, ct(K + title + color, 1024, 320, (g, r) => { g.fillStyle = color; g.fillRect(0, 0, 1024, 320); g.fillStyle = '#F6D36A'; g.textAlign = 'center'; g.textBaseline = 'middle'; let s = 230; do { s -= 6; g.font = font(s); } while (g.measureText(title).width > 900); g.fillText(title, 512, 172); worn(g as never, r, 1024, 320); }), { rough: 0.75, bump: 0.2 });
  const plate = (n: string, ink: string) => tm(K + n + unit + ink, ct(K + n + unit + ink, 1024, 720, (g, r) => { g.fillStyle = '#F1DFB6'; g.fillRect(0, 0, 1024, 720); g.fillStyle = ink; g.textAlign = 'center'; g.textBaseline = 'middle'; let s = 480; do { s -= 8; g.font = font(s); } while (g.measureText(n).width > 860); g.fillText(n, 512, 290); s = 120; do { s -= 4; g.font = font(s); } while (g.measureText(unit).width > 900); g.fillStyle = '#5A3420'; g.fillText(unit, 512, 610); worn(g as never, r, 1024, 720); }), { rough: 0.8, bump: 0.2 });
  const step = (t: number) => { const a = old.current, b = next.current; if (!a || !b || drop < 0) return; const u = t - drop; if (drop === 0) { a.visible = false; b.visible = true; b.rotation.z = 0; return; } b.visible = u > 0.1; a.visible = u < 1.1; a.rotation.z = u <= 0 ? 0 : -Math.min(1.35, u * 7) ; a.position.y = 1.62 - (u > 0.22 ? 4.9 * (u - 0.22) ** 2 : 0); b.rotation.z = u > 0.1 ? 0.3 * Math.exp(-(u - 0.1) * 5) * Math.cos((u - 0.1) * 17) : 0; };
  const Plate = ({ m }: { m: THREE.Material }) => <group position={[0.46, 0, 0]}><RBox p={[0, -0.4, 0]} a={[1.08, 0.78, 0.045]} r={0.015} m={rim} /><mesh position={[0, -0.4, 0.0235]} material={m} receiveShadow><planeGeometry args={[1, 0.7]} /></mesh></group>;
  return <group position={p} userData={{ step }}>
    <Post p={[-0.68, 0, -0.06]} h={2.5} top={0.05} foot={0.065} m={oak} /><RBox p={[0, 2.3, -0.06]} a={[1.5, 0.08, 0.08]} r={0.02} m={oak} /><Bend at={[[-0.66, 1.85, -0.06], [-0.4, 2.05, -0.06], [-0.2, 2.28, -0.06]]} r={0.022} m={iron} /><RBox p={[-0.68, 0.06, -0.06]} a={[0.42, 0.12, 0.42]} r={0.03} m={oak} />
    <RBox p={[0, 1.95, 0]} a={[1.2, 0.42, 0.06]} r={0.02} m={rim} /><mesh position={[0, 1.95, 0.032]} material={head} receiveShadow><planeGeometry args={[1.12, 0.35]} /></mesh>
    <group ref={next} position={[-0.46, 1.62, 0.01]} visible={drop === 0}><Plate m={plate(now, '#B3271E')} /></group><group ref={old} position={[-0.46, 1.62, 0.05]} visible={drop !== 0}><Plate m={plate(was, '#3A2114')} /></group>
    {[-0.46, 0.46].map((x) => <mesh key={x} position={[x, 1.66, 0.085]} rotation-x={Math.PI / 2} material={iron}><cylinderGeometry args={[0.022, 0.022, 0.03, 12]} /></mesh>)}
  </group>;
};
export default Model;
