// What hangs and stands along a bathroom wall: basin with mirror, toilet, towel rail, shelf with bottles, bath mat.
import React from 'react';
import { col, V3 } from '../../kit/core';
import { Bend, Post, RBox, Turned } from '../../kit/shapes';
import { cloth, wood } from '../../kit/surfaces';

const Model: React.FC<{ p?: V3; towel?: string; mat?: string }> = ({ p = [0, 0, 0], towel = '#D9574A', mat = '#F0B84A' }) => {
  const c = col('#F7F8F6', 0.22), brass = col('#C9CDD2', 0.25, 0.6, 1.3), glass = col('#BFD8E2', 0.08, 0.5, 1.8), frame = wood('#9A6A3E');
  return <group position={p}>
    <Turned p={[-0.95, 0, 0.24]} line={[[0, 0], [0.15, 0], [0.13, 0.05], [0.07, 0.16], [0.07, 0.6], [0.2, 0.74], [0.31, 0.84], [0.32, 0.88], [0.27, 0.88], [0.18, 0.78], [0, 0.76]]} m={c} /><Bend at={[[-0.95, 0.87, 0.02], [-0.95, 1.02, 0.03], [-0.95, 1.05, 0.12], [-0.95, 0.99, 0.18]]} r={0.018} m={brass} />{[-1.05, -0.85].map((x) => <Post key={x} p={[x, 0.88, 0.05]} h={0.06} top={0.022} m={brass} />)}
    <RBox p={[-0.95, 1.6, 0.03]} a={[0.72, 0.86, 0.05]} m={frame} r={0.02} /><RBox p={[-0.95, 1.6, 0.06]} a={[0.62, 0.76, 0.01]} m={glass} r={0.004} />
    <RBox p={[-0.95, 1.12, 0.09]} a={[0.7, 0.03, 0.16]} m={frame} r={0.01} />{[['#3E8A6A', 0.15, -1.18], ['#E8A03A', 0.11, -1.06], ['#F2EDE2', 0.17, -0.78], ['#7A5AA8', 0.12, -0.68]].map(([k, h, x]) => <group key={String(x)}><Post p={[x as number, 1.135, 0.09]} h={h as number} top={0.032} m={col(k as string, 0.4)} /><Post p={[x as number, 1.135 + (h as number), 0.09]} h={0.03} top={0.015} m={brass} /></group>)}
    <RBox p={[0.2, 0.78, 0.13]} a={[0.46, 0.4, 0.2]} m={c} r={0.04} /><RBox p={[0.2, 0.99, 0.13]} a={[0.5, 0.05, 0.23]} m={c} r={0.02} /><Turned p={[0.2, 0, 0.42]} s={[1, 1, 1.25]} line={[[0, 0], [0.15, 0], [0.14, 0.1], [0.11, 0.2], [0.2, 0.36], [0.23, 0.42], [0, 0.42]]} m={c} /><Turned p={[0.2, 0.42, 0.42]} s={[1, 1, 1.25]} line={[[0, 0], [0.24, 0], [0.24, 0.03], [0, 0.045]]} m={frame} /><RBox p={[0.4, 0.92, 0.24]} a={[0.07, 0.03, 0.03]} m={brass} r={0.01} />
    <Bend at={[[0.86, 1.4, 0.08], [1.5, 1.4, 0.08]]} r={0.014} m={brass} /><RBox p={[1.18, 1.08, 0.1]} a={[0.5, 0.68, 0.05]} m={cloth(towel, '#F6EEDC', 10)} r={0.022} /><RBox p={[0.62, 0.72, 0.09]} a={[0.13, 0.13, 0.1]} m={col('#FDFCF8', 0.95)} r={0.05} />
    <RBox p={[0.2, 0.012, 1.05]} a={[0.9, 0.024, 0.56]} m={cloth(mat, '#FFF6E0', 14)} r={0.011} />
  </group>;
};
export default Model;
