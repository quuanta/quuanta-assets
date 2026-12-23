// Plastic water tank on a stand
import React, { useMemo } from 'react';
import { V3, col } from '../../kit/core';
import { RBox, Bend, Turned } from '../../kit/shapes';
import { wood } from '../../kit/surfaces';

const Model: React.FC<{ p?: V3; color?: string; stand?: boolean }> = ({ p = [0, 0, 0], color = '#3E7A52', stand = true }) => {
  const y0 = stand ? 0.9 : 0, line = useMemo(() => { const l: [number, number][] = [[0, 0], [0.68, 0], [0.7, 0.03]]; for (let i = 0; i < 9; i++) { const y = 0.06 + i * 0.155; l.push([0.72, y], [0.72, y + 0.085], [0.695, y + 0.105], [0.695, y + 0.135]); } return [...l, [0.71, 1.47], [0.66, 1.58], [0.42, 1.7], [0.27, 1.73], [0.27, 1.76], [0, 1.76]] as [number, number][]; }, []), w = wood('#7E5E40', 0.85, true);
  return <group position={p}>
    {stand && <>{[[-0.6, -0.6], [0.6, -0.6], [-0.6, 0.6], [0.6, 0.6]].map(([x, z], i) => <RBox key={i} p={[x, 0.41, z]} a={[0.1, 0.82, 0.1]} m={w} r={0.012} />)}{[-0.6, -0.3, 0, 0.3, 0.6].map((z) => <RBox key={z} p={[0, 0.86, z]} a={[1.5, 0.07, 0.24]} m={wood('#8C6A48', 0.85)} r={0.012} />)}{[-0.6, 0.6].map((z) => <RBox key={'x' + z} p={[0, 0.42, z]} a={[1.42, 0.07, 0.04]} m={w} r={0.01} rot={[0, 0, z > 0 ? 0.5 : -0.5]} />)}</>}
    <Turned p={[0, y0, 0]} line={line} m={col(color, 0.5)} sides={48} /><Turned p={[0, y0 + 1.74, 0]} line={[[0.24, 0], [0.24, 0.05], [0.2, 0.08], [0, 0.09]]} m={col('#1B1D1F', 0.6)} />
    <Bend at={[[0.5, y0 + 0.12, 0.5], [0.6, y0 + 0.12, 0.6], [0.63, y0 + 0.1, 0.63], [0.64, y0 + 0.03, 0.64]]} r={0.022} m={col('#C89A3A', 0.35, 0.7)} /><RBox p={[0.59, y0 + 0.165, 0.59]} a={[0.1, 0.018, 0.022]} m={col('#C8382E', 0.5)} r={0.006} rot={[0, 0.78, 0]} />
  </group>;
};
export default Model;
