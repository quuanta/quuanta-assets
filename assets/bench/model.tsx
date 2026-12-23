// Park bench
import React from 'react';
import { V3, col } from '../../kit/core';
import { RBox, Bend } from '../../kit/shapes';
import { wood } from '../../kit/surfaces';

const Model: React.FC<{ p?: V3 }> = ({ p = [0, 0, 0] }) => {
  const w = wood('#A8693A', 0.6), iron = col('#23282B', 0.5, 0.5);
  return <group position={p}>
    {[0, 1, 2, 3].map((i) => <RBox key={i} p={[0, 0.45 - i * 0.004, 0.2 - i * 0.12]} a={[1.7, 0.035, 0.1]} m={w} r={0.012} />)}
    {[0, 1, 2].map((i) => <RBox key={'b' + i} p={[0, 0.6 + i * 0.13, -0.27 - i * 0.03]} a={[1.7, 0.1, 0.035]} m={w} r={0.012} rot={[-0.22, 0, 0]} />)}
    {[-0.68, 0.68].map((x) => <group key={x}><Bend at={[[x, 0.02, 0.27], [x, 0.24, 0.2], [x, 0.42, 0.24], [x, 0.41, -0.18], [x, 0.55, -0.29], [x, 0.93, -0.38]]} r={0.022} m={iron} /><Bend at={[[x, 0.02, -0.34], [x, 0.22, -0.22], [x, 0.41, -0.18]]} r={0.022} m={iron} /><Bend at={[[x, 0.62, -0.3], [x, 0.68, -0.05], [x, 0.63, 0.2], [x, 0.43, 0.23]]} r={0.018} m={iron} /></group>)}
  </group>;
};
export default Model;
