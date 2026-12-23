// Factory bridge crane with a hook, on two rails held by posts
import React from 'react';
import { V3, ct, tm, col } from '../../kit/core';
import { RBox, Post, Bend, Turned } from '../../kit/shapes';

const K = 'overheadcrane_';
const Model: React.FC<{ p?: V3; w?: number; h?: number; long?: number; color?: string; at?: number; hook?: number; text?: string; posts?: boolean }> = ({ p = [0, 0, 0], w = 12, h = 6, long = 8, color = '#C8281E', at = 0.2, hook = 2.6, text = '10 t', posts = true }) => {
  const red = tm(K + color, null, { color, rough: 0.45, env: 1.1 }), steel = col('#8E979C', 0.5, 0.5), dark = col('#26292C', 0.7), wire = col('#4A5054', 0.4, 0.8), x = at * w * 0.5;
  const plate = tm(K + text + color, ct(K + text + color, 512, 128, (g) => { g.fillStyle = color; g.fillRect(0, 0, 512, 128); g.fillStyle = '#FFFFFF'; g.font = '900 96px "Helvetica Neue", Arial, sans-serif'; g.textAlign = 'center'; g.fillText(text, 256, 98, 480); }), { rough: 0.45, noBump: true });
  return <group position={p}>
    {[-1, 1].map((s) => <group key={s}><RBox p={[s * w / 2, h - 0.75, 0]} a={[0.26, 0.42, long]} m={steel} r={0.02} /><RBox p={[s * w / 2, h - 0.5, 0]} a={[0.07, 0.07, long]} m={dark} r={0.01} />{posts && [-1, 1].map((q) => <group key={q}><RBox p={[s * w / 2, (h - 0.95) / 2, q * (long / 2 - 0.3)]} a={[0.3, h - 0.95, 0.09]} m={steel} r={0.012} /><RBox p={[s * w / 2, (h - 0.95) / 2, q * (long / 2 - 0.3)]} a={[0.05, h - 0.95, 0.34]} m={steel} r={0.012} /><RBox p={[s * w / 2, 0.02, q * (long / 2 - 0.3)]} a={[0.5, 0.04, 0.5]} m={dark} r={0.008} /></group>)}
      <RBox p={[s * w / 2, h - 0.3, 0]} a={[0.36, 0.34, 2.4]} m={red} r={0.04} />{[-0.9, 0.9].map((z) => <mesh key={z} position={[s * w / 2, h - 0.42, z]} rotation-z={Math.PI / 2} material={dark} castShadow><cylinderGeometry args={[0.16, 0.16, 0.2, 24]} /></mesh>)}</group>)}
    {[-0.62, 0.62].map((z) => <group key={z}><RBox p={[0, h - 0.08, z]} a={[w, 0.52, 0.2]} m={red} r={0.02} />{[h + 0.19, h - 0.35].map((y) => <RBox key={y} p={[0, y, z]} a={[w, 0.035, 0.32]} m={red} r={0.008} />)}{Array.from({ length: Math.round(w / 1.1) }, (_, i) => <RBox key={i} p={[-w / 2 + (i + 0.5) * 1.1, h - 0.08, z]} a={[0.025, 0.5, 0.29]} m={red} r={0.005} />)}</group>)}
    <mesh position={[0, h - 0.08, 0.768]} material={plate}><planeGeometry args={[1.7, 0.42]} /></mesh>
    <group position={[x, 0, 0]}><RBox p={[0, h + 0.36, 0]} a={[1.2, 0.26, 1.5]} m={dark} r={0.04} /><group position={[0, h + 0.62, 0]} rotation-x={Math.PI / 2}><Turned line={[[0.05, -0.52], [0.24, -0.5], [0.24, -0.44], [0.19, -0.42], [0.19, 0.42], [0.24, 0.44], [0.24, 0.5], [0.05, 0.52]]} m={steel} /></group><RBox p={[0.45, h + 0.6, 0.3]} a={[0.3, 0.3, 0.5]} m={col('#2E6A9A', 0.5)} r={0.06} />
      {[-0.09, 0.09].map((z) => <Post key={z} p={[0, hook + 0.3, z]} h={h - hook + 0.2} top={0.012} m={wire} sides={8} />)}<RBox p={[0, hook + 0.28, 0]} a={[0.16, 0.36, 0.3]} m={col('#F2C21E', 0.45)} r={0.05} /><Bend at={[[0, hook + 0.12, 0], [0, hook, 0], [0.11, hook - 0.12, 0], [0.04, hook - 0.27, 0], [-0.11, hook - 0.24, 0], [-0.16, hook - 0.12, 0]]} r={0.035} m={dark} />
      <Bend at={[[0.5, h + 0.3, 0.5], [0.62, h - 1.8, 0.6], [0.6, 1.5, 0.62]]} r={0.012} m={dark} /><RBox p={[0.6, 1.36, 0.62]} a={[0.09, 0.3, 0.07]} m={col('#F2C21E', 0.45)} r={0.02} />{[0.09, 0.03, -0.03, -0.09].map((y, i) => <RBox key={y} p={[0.6, 1.36 + y, 0.66]} a={[0.032, 0.032, 0.014]} m={col(['#D8261E', '#F4F4F0', '#F4F4F0', '#24282B'][i], 0.5)} r={0.008} />)}</group>
  </group>;
};
export default Model;
