// Steel scaffold with planks, braces and a ladder. The working side is +z.
import React from 'react';
import { V3, col } from '../../kit/core';
import { RBox, Post, Bend } from '../../kit/shapes';
import { wood } from '../../kit/surfaces';

const Model: React.FC<{ p?: V3; bays?: number; floors?: number; net?: string }> = ({ p = [0, 0, 0], bays = 3, floors = 2, net = '' }) => {
  const tube = col('#A9B1B6', 0.35, 0.7, 1.5), joint = col('#6E777D', 0.5, 0.6), green = col('#3A9A5E', 0.5), plank = wood('#C79A5E', 0.8), B = 2.2, D = 0.9, F = 2, w = bays * B, H = floors * F + 1.05;
  const X = Array.from({ length: bays + 1 }, (_, i) => -w / 2 + i * B), Rod: React.FC<{ a: V3; b: V3; r?: number }> = ({ a, b, r = 0.024 }) => <Bend at={[a, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2], b]} r={r} m={tube} />;
  return <group position={p}>
    {X.map((x) => [D / 2, -D / 2].map((z) => <group key={x + '' + z}><Post p={[x, 0.03, z]} h={H} top={0.026} m={tube} sides={12} /><RBox p={[x, 0.015, z]} a={[0.16, 0.03, 0.16]} m={joint} r={0.006} /><RBox p={[x, 0.0, z]} a={[0.26, 0.02, 0.26]} m={plank} r={0.004} />{Array.from({ length: floors + 1 }, (_, f) => <RBox key={f} p={[x, f * F + (f ? 0 : 0.25), z]} a={[0.085, 0.09, 0.085]} m={joint} r={0.02} />)}</group>))}
    {Array.from({ length: floors + 1 }, (_, f) => { const y = f * F + (f ? 0 : 0.25); return <group key={f}>{[D / 2, -D / 2].map((z) => <Rod key={z} a={[-w / 2 - 0.12, y, z]} b={[w / 2 + 0.12, y, z]} />)}{X.map((x) => <Rod key={x} a={[x, y, -D / 2 - 0.08]} b={[x, y, D / 2 + 0.08]} />)}
      {f > 0 && <>{[0, 1, 2, 3].map((k) => X.slice(0, -1).map((x, i) => <RBox key={k + '' + i} p={[x + B / 2 + ((k + i) % 2 ? 0.05 : -0.04), y + 0.05 + (i % 2) * 0.004, -0.33 + k * 0.22]} a={[B + 0.1, 0.04, 0.205]} m={plank} r={0.006} />))}{[0.5, 1].map((u) => <Rod key={u} a={[-w / 2 - 0.1, y + u, D / 2]} b={[w / 2 + 0.1, y + u, D / 2]} r={0.022} />)}<RBox p={[0, y + 0.14, D / 2 - 0.03]} a={[w, 0.15, 0.022]} m={green} r={0.004} /></>}</group>; })}
    {Array.from({ length: floors }, (_, f) => X.slice(0, -1).map((x, i) => (i + f) % 2 === 0 && <Rod key={f + '' + i} a={[x, f * F + 0.2, -D / 2 - 0.03]} b={[x + B, f * F + F - 0.1, -D / 2 - 0.03]} r={0.02} />))}
    <Rod a={[-w / 2 - 0.04, 0.25, -D / 2]} b={[-w / 2 - 0.04, F, D / 2]} r={0.02} /><Rod a={[w / 2 + 0.04, 0.25, D / 2]} b={[w / 2 + 0.04, F, -D / 2]} r={0.02} />
    <group position={[-w / 2 + 0.62, 0, D / 2 + 0.42]} rotation-x={-0.2}>{[-0.2, 0.2].map((x) => <Post key={x} p={[x, 0.01, 0]} h={F + 0.95} top={0.022} m={wood('#B98A4E', 0.7, true)} sides={10} />)}{Array.from({ length: 10 }, (_, i) => <RBox key={i} p={[0, 0.28 + i * 0.27, 0]} a={[0.42, 0.028, 0.028]} m={plank} r={0.01} />)}</group>
    {net && <RBox p={[w / 2 - B / 2, F + 0.6, D / 2 + 0.05]} a={[B, 0.8, 0.015]} m={col(net, 0.8)} r={0.005} />}
  </group>;
};
export default Model;
