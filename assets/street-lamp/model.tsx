// City street lamp
import React from 'react';
import { V3, tm, col } from '../../kit/core';
import { RBox, Post, Bend } from '../../kit/shapes';
import { concrete } from '../../kit/surfaces';

const K = 'street-lamp_';
const Model: React.FC<{ p?: V3; lit?: boolean; double?: boolean }> = ({ p = [0, 0, 0], lit = false, double = false }) => {
  const m = col('#5C646A', 0.45, 0.5);
  return <group position={p}>
    <RBox p={[0, 0.06, 0]} a={[0.42, 0.12, 0.42]} m={concrete()} r={0.03} /><Post p={[0, 0.1, 0]} h={1.1} top={0.085} foot={0.1} m={m} /><RBox p={[0, 0.7, 0.085]} a={[0.1, 0.34, 0.03]} m={col('#454C52', 0.5, 0.4)} r={0.01} /><Post p={[0, 1.2, 0]} h={5.6} top={0.045} foot={0.075} m={m} />
    {(double ? [1, -1] : [1]).map((s) => <group key={s}><Bend at={[[0, 6.7, 0], [s * 0.15, 7.25, 0], [s * 0.75, 7.5, 0], [s * 1.35, 7.5, 0]]} r={0.035} m={m} /><RBox p={[s * 1.65, 7.49, 0]} a={[0.72, 0.11, 0.26]} m={m} r={0.05} /><RBox p={[s * 1.68, 7.425, 0]} a={[0.56, 0.04, 0.2]} m={tm(K + lit, null, { color: '#FFF6DC', emissive: '#FFE2A0', emi: lit ? 5 : 0.15, rough: 0.2 })} r={0.015} /></group>)}
  </group>;
};
export default Model;
