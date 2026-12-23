// Steel filing cabinet
import React from 'react';
import { V3, tm, col } from '../../kit/core';
import { RBox, Bend } from '../../kit/shapes';

const K = 'filing-cabinet_';
const Model: React.FC<{ p?: V3; color?: string; pulled?: number }> = ({ p = [0, 0, 0], color = '#8C979C', pulled = 1 }) => {
  const m = tm(K + color, null, { color, rough: 0.42, metal: 0.35 }), steel = col('#D4D8DA', 0.25, 0.85, 1.8);
  return <group position={p}>
    <RBox p={[0, 0.03, 0]} a={[0.44, 0.06, 0.56]} m={col('#26292B', 0.7)} r={0.006} />{[-0.224, 0.224].map((x) => <RBox key={x} p={[x, 0.69, 0]} a={[0.016, 1.3, 0.6]} m={m} r={0.005} />)}<RBox p={[0, 1.335, 0]} a={[0.464, 0.018, 0.6]} m={m} r={0.006} /><RBox p={[0, 0.69, -0.292]} a={[0.45, 1.3, 0.014]} m={m} r={0.004} /><RBox p={[0, 0.69, 0]} a={[0.43, 1.28, 0.5]} m={col('#1A1C1E', 0.9)} r={0.004} />
    {[0, 1, 2, 3].map((i) => { const y = 0.215 + i * 0.318, z = i === pulled ? 0.2 : 0; return <group key={i} position={[0, y, z]}><RBox p={[0, 0, 0.292]} a={[0.424, 0.3, 0.02]} m={m} r={0.007} /><Bend at={[[-0.07, 0.02, 0.302], [-0.06, 0.02, 0.33], [0.06, 0.02, 0.33], [0.07, 0.02, 0.302]]} r={0.0065} tension={0.1} m={steel} /><RBox p={[0, 0.09, 0.3035]} a={[0.1, 0.045, 0.006]} m={steel} r={0.002} /><RBox p={[0, 0.09, 0.307]} a={[0.084, 0.03, 0.002]} m={col('#FBF6E4', 0.9)} r={0.001} />{z > 0 && <>{[-0.2, 0.2].map((x) => <RBox key={x} p={[x, -0.02, 0.1]} a={[0.01, 0.22, 0.38]} m={m} r={0.003} />)}{Array.from({ length: 9 }, (_, k) => <RBox key={k} p={[0, 0.0, 0.26 - k * 0.022]} a={[0.36, 0.24 + (k % 3) * 0.012, 0.009]} m={col(['#E2B45A', '#D29A48', '#E8D8A8'][k % 3], 0.9)} r={0.002} />)}</>}</group>; })}
  </group>;
};
export default Model;
