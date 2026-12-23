// First National Building, Oklahoma City (1931), 33 floors: limestone shaft with dark window strips, stepped shoulders, a sloped metal roof and a tall mast.
// Faces +z. night lights some of the windows. The back is not in the photos: it repeats the front.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { V3 } from '../../kit/core';
import { tm } from '../../kit/core';
import { ct } from '../../kit/core';
const K = 'first-national-okc1_', FL = 3.7;
// one repeat = 4 bays by 4 floors
const wallT = (glow: boolean) => ct(K + (glow ? 'glow' : 'wall'), 512, 512, (g, r) => { g.fillStyle = glow ? '#000' : '#D6C8AC'; g.fillRect(0, 0, 512, 512); if (!glow) for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${r() < 0.5 ? '255,248,230' : '120,100,70'},0.12)`; g.fillRect(r() * 512, r() * 512, 3 + r() * 14, 2 + r() * 5); }
  for (let b = 0; b < 4; b++) { const x = b * 128 + 26; if (!glow) { g.fillStyle = '#A89A80'; g.fillRect(x - 5, 0, 86, 512); g.fillStyle = '#B9AB90'; g.fillRect(x + 34, 0, 8, 512); } for (let f = 0; f < 4; f++) for (const q of [0, 42]) { const y = f * 128 + 20; if (glow) { if (r() > 0.62) { g.fillStyle = r() > 0.4 ? '#FFD890' : '#FFB860'; g.fillRect(x + q, y, 34, 74); } } else { g.fillStyle = '#33424C'; g.fillRect(x + q, y, 34, 74); g.fillStyle = 'rgba(190,215,225,0.35)'; g.fillRect(x + q, y, 34, 20 + r() * 26); g.fillStyle = '#C8BBA0'; g.fillRect(x + q, y + 36, 34, 4); } } } });
const FirstNational: React.FC<{ p?: V3; r?: number; s?: number; night?: boolean }> = ({ p = [0, 0, 0], r = 0, s = 1, night = false }) => {
  const face = (w: number, h: number) => { const m = tm(K + 'f' + night, wallT(false), { rough: 0.85, bump: 1.4, rep: [Math.max(1, Math.round(w / 9)), h / (FL * 4)] }); if (night && !m.emissiveMap) { const e = wallT(true).clone(); e.wrapS = e.wrapT = THREE.RepeatWrapping; e.repeat.set(Math.max(1, Math.round(w / 9)), h / (FL * 4)); e.needsUpdate = true; m.emissiveMap = e; m.emissive.set('#FFD8A0'); m.emissiveIntensity = 1.5; m.needsUpdate = true; } return m; };
  const st = tm(K + 'stone', null, { color: '#D6C8AC', rough: 0.85 }), roof = tm(K + 'roof', null, { color: '#9AA4A6', rough: 0.45, metal: 0.45, env: 1.8 }), dark = tm(K + 'dark', null, { color: '#2A2A2E', rough: 0.3, metal: 0.2, env: 2 });
  const Blk = ({ x = 0, z = 0, y, w, d, f }: { x?: number; z?: number; y: number; w: number; d: number; f: number }) => { const h = f * FL, F1 = face(w, h), S1 = face(d, h); return <group position={[x, y, z]}><mesh position={[0, h / 2, 0]} material={[S1, S1, st, st, F1, F1]} castShadow receiveShadow><boxGeometry args={[w, h, d]} /></mesh><mesh position={[0, h + 0.35, 0]} material={st} castShadow><boxGeometry args={[w + 0.5, 0.9, d + 0.5]} /></mesh>{Array.from({ length: Math.round(w / 4.5) }, (_, i) => <mesh key={i} position={[(i - (Math.round(w / 4.5) - 1) / 2) * 4.5, h + 1.1, d / 2 - 0.1]} material={st}><boxGeometry args={[1.1, 1.6, 0.9]} /></mesh>)}</group>; };
  const hip = useMemo(() => { const g = new THREE.CylinderGeometry(6.4 * Math.SQRT1_2 * 1.15, 11.4 * Math.SQRT1_2 * 1.15, 8.5, 4, 1); g.rotateY(Math.PI / 4); return g; }, []);
  return <group position={p} rotation={[0, r, 0]} scale={s}>
    <mesh position={[0, 4, 0]} material={dark} castShadow><boxGeometry args={[42, 8, 30]} /></mesh>{Array.from({ length: 12 }, (_, i) => <mesh key={i} position={[-20.4 + i * 3.71, 4, 15]} material={st}><boxGeometry args={[0.8, 8, 0.7]} /></mesh>)}<mesh position={[0, 8.4, 0]} material={st}><boxGeometry args={[42.8, 1, 30.8]} /></mesh>
    <Blk x={-9} y={8.8} w={24} d={29} f={12} /><Blk x={5} y={8.8} w={27} d={27} f={22} /><Blk x={5} y={8.8 + 22 * FL} w={23.5} d={23.5} f={3} /><Blk x={5} y={8.8 + 25 * FL} w={20} d={20} f={3} /><Blk x={5} y={8.8 + 28 * FL} w={16.5} d={16.5} f={2} />
    <group position={[5, 8.8 + 30 * FL + 0.8, 0]}><mesh position={[0, 4.25, 0]} geometry={hip} material={roof} scale={[1.55, 1, 1.55]} castShadow />{[-4, 0, 4].map((x) => <mesh key={x} position={[x, 2.6, 6.6]} material={dark}><boxGeometry args={[1.3, 1.5, 1.2]} /></mesh>)}<mesh position={[0, 8.9, 0]} material={roof}><boxGeometry args={[8.6, 0.9, 8.6]} /></mesh>
      <mesh position={[0, 14, 0]} material={roof} castShadow><cylinderGeometry args={[1.15, 1.6, 10, 8]} /></mesh><mesh position={[0, 20.2, 0]} material={night ? tm(K + 'bea', null, { color: '#FFF4D0', emissive: '#FFE9B0', emi: 3 }) : dark}><cylinderGeometry args={[0.9, 0.9, 2.6, 8]} /></mesh><mesh position={[0, 21.9, 0]} material={roof}><cylinderGeometry args={[0.5, 1.2, 0.9, 8]} /></mesh><mesh position={[0, 26, 0]} material={roof}><cylinderGeometry args={[0.08, 0.26, 8, 8]} /></mesh></group>
  </group>;
};
export default FirstNational;
