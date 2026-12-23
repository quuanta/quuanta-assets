// Trestle table
import React from 'react';
import { V3 } from '../../kit/core';
import { RBox } from '../../kit/shapes';
import { wood } from '../../kit/surfaces';

const Model: React.FC<{ p?: V3; length?: number; color?: string }> = ({ p = [0, 0, 0], length = 1.6, color = '#B98A58' }) => {
  const w = wood(color, 0.7), d = wood('#7E5A3A', 0.8), X = length / 2 - 0.2;
  return <group position={p}>
    {[-0.24, 0, 0.24].map((z) => <RBox key={z} p={[0, 0.735, z]} a={[length, 0.035, 0.232]} m={w} r={0.01} />)}
    {[-X, X].map((x) => <group key={x}><RBox p={[x, 0.7, 0]} a={[0.06, 0.04, 0.66]} m={d} r={0.008} />{[0.62, -0.62].map((r, i) => <RBox key={r} p={[x + (i ? 0.025 : -0.025), 0.352, 0]} a={[0.04, 0.84, 0.055]} m={d} r={0.008} rot={[r, 0, 0]} />)}</group>)}<RBox p={[0, 0.352, 0]} a={[2 * X, 0.045, 0.045]} m={d} r={0.01} />
  </group>;
};
export default Model;
