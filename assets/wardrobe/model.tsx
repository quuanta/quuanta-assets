// Two-door wardrobe
import React from 'react';
import { V3, col } from '../../kit/core';
import { RBox, Post, Turned } from '../../kit/shapes';
import { wood, cloth } from '../../kit/surfaces';

const Model: React.FC<{ p?: V3; color?: string; mirror?: boolean }> = ({ p = [0, 0, 0], color = '#8A5A36', mirror = true }) => {
  const w = wood(color, 0.5, true), d = wood('#6E4426', 0.55, true), h = wood(color, 0.5), brass = col('#C89A48', 0.28, 0.8, 1.7);
  return <group position={p}>
    <RBox p={[0, 1.0, 0]} a={[1.2, 1.82, 0.56]} m={w} r={0.01} /><RBox p={[0, 0.06, 0.005]} a={[1.24, 0.12, 0.58]} m={h} r={0.015} /><RBox p={[0, 1.93, 0.01]} a={[1.28, 0.05, 0.62]} m={h} r={0.015} /><RBox p={[0, 1.975, 0.01]} a={[1.33, 0.04, 0.66]} m={h} r={0.018} />
    {[-0.295, 0.295].map((x, i) => <group key={x} position={[x, 0, 0.287]}><RBox p={[0, 1.01, 0]} a={[0.565, 1.74, 0.022]} m={w} r={0.006} />{mirror && i ? <><RBox p={[0, 1.08, 0.012]} a={[0.42, 1.42, 0.014]} m={d} r={0.006} /><RBox p={[0, 1.08, 0.017]} a={[0.38, 1.38, 0.008]} m={col('#C8D8E0', 0.03, 1, 1.4)} r={0.003} /></> : [[1.37, 0.84], [0.5, 0.56]].map(([y, H]) => <group key={y}><RBox p={[0, y, 0.01]} a={[0.42, H, 0.012]} m={d} r={0.005} /><RBox p={[0, y, 0.016]} a={[0.33, H - 0.09, 0.016]} m={w} r={0.012} /></group>)}<Post p={[i ? -0.235 : 0.235, 0.95, 0.03]} h={0.14} top={0.008} m={brass} /></group>)}
    {[-0.55, 0.55].flatMap((x) => [-0.22, 0.22].map((z) => <Turned key={x + '_' + z} p={[x, 0, z]} line={[[0, 0], [0.025, 0], [0.04, 0.03], [0.03, 0.05], [0, 0.05]]} m={h} sides={18} />))}<RBox p={[0.2, 2.11, 0]} a={[0.62, 0.23, 0.4]} m={cloth('#7A8A5E')} r={0.03} /><RBox p={[0.2, 2.14, 0.2]} a={[0.1, 0.03, 0.02]} m={brass} r={0.006} />
  </group>;
};
export default Model;
