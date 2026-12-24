// A skittle alley of about 1910, like the one still standing in the Kolmanskop casino: a long polished lane, nine wooden pins, a ball that rolls in and knocks them over.
import React, { useRef } from 'react';
import * as THREE from 'three';
import { V3, tm, ct, rnd } from '../../kit/core';
import { RBox, Turned, Post } from '../../kit/shapes';
import { wood } from '../../kit/surfaces';

const K = 'skittle-alley_', PINS: [number, number][] = [[0, 0.52], [-0.18, 0.26], [0.18, 0.26], [-0.36, 0], [0, 0], [0.36, 0], [-0.18, -0.26], [0.18, -0.26], [0, -0.52]];
/** The ball rolls away from you. at: the second when it reaches the pins; leave it out and they stand. */
const Model: React.FC<{ p?: V3; long?: number; at?: number; roll?: number }> = ({ p = [0, 0, 0], long = 7, at = -1, roll = 1 }) => {
  const ball = useRef<THREE.Group>(null), pins = useRef<THREE.Group>(null), end = -long / 2 + 1.1, w = 1.5;
  const lane = tm(K + 'lane', ct(K + 'lane', 512, 2048, (g, r) => { for (let i = 0; i < 10; i++) { const c = new THREE.Color('#C98B4E').offsetHSL((r() - 0.5) * 0.02, 0, (r() - 0.5) * 0.09); g.fillStyle = '#' + c.getHexString(); g.fillRect(i * 51.2, 0, 50, 2048); for (let k = 0; k < 40; k++) { g.fillStyle = `rgba(80,38,12,${r() * 0.12})`; g.fillRect(i * 51.2 + r() * 46, r() * 2048, 1.5, 60 + r() * 420); } g.fillStyle = 'rgba(50,24,8,.6)'; g.fillRect(i * 51.2 + 49, 0, 2.4, 2048); } }), { rough: 0.22, env: 1.9, bump: 0.3 });
  const maple = tm(K + 'pin', null, { color: '#F0DDB4', rough: 0.3, env: 1.4 }), red = tm(K + 'band', null, { color: '#B8322A', rough: 0.4 }), dark = wood('#5A3218', 0.4), ivory = wood('#4A2614', 0.25);
  const step = (t: number) => { const b = ball.current, q = t - at; if (b) { const z = at < 0 ? long / 2 - 0.5 : q < 0 ? end + 0.6 - (q / roll) * (long - 2.2) : Math.max(end - 0.95, end + 0.6 - q * 3.4); b.position.set(0.05 * Math.sin(z), 0.19, z); b.rotation.x = z / 0.14; }
    pins.current?.children.forEach((o, i) => { const [x, z] = PINS[i], u = at < 0 ? 0 : Math.max(0, Math.min(1, (q - 0.03 - (0.52 - z) * 0.2) / 0.34)), way = Math.sign(x || rnd(i) - 0.5) * (0.4 + rnd(i + 3) * 0.7), f = u * u; o.rotation.set(-f * 1.5, 0, -f * way); o.position.set(x + way * u * 0.28, 0.05 + Math.sin(u * Math.PI) * 0.16 + f * 0.055, end + z - u * (0.18 + rnd(i + 8) * 0.3)); }); };
  return <group position={p} userData={{ step }}>
    <RBox p={[0, 0.025, 0]} a={[w, 0.05, long]} m={lane} r={0.008} />{[-1, 1].map((s) => <group key={s}><RBox p={[s * (w / 2 + 0.13), 0.03, 0]} a={[0.2, 0.03, long]} m={dark} r={0.01} /><RBox p={[s * (w / 2 + 0.26), 0.12, 0]} a={[0.07, 0.24, long]} m={ivory} r={0.02} /></group>)}
    <RBox p={[0, 0.45, -long / 2 + 0.04]} a={[w + 0.6, 0.9, 0.08]} m={ivory} r={0.02} />{[-0.55, 0, 0.55].map((x) => <RBox key={x} p={[x, 0.45, -long / 2 + 0.1]} a={[0.46, 0.66, 0.05]} m={tm(K + 'pad', null, { color: '#7A2A22', rough: 0.75 })} r={0.03} />)}{[-1, 1].map((s) => <group key={s} position={[s * (w / 2 + 0.26), 0, -long / 2 + 0.06]}><Post p={[0, 0, 0]} h={1.02} top={0.05} m={ivory} /><mesh position={[0, 1.06, 0]} material={dark} castShadow><sphereGeometry args={[0.075, 20, 14]} /></mesh></group>)}
    <group ref={pins}>{PINS.map(([x, z], i) => <group key={i} position={[x, 0.05, end + z]}><Turned line={[[0, 0], [0.042, 0], [0.062, 0.1], [0.066, 0.17], [0.045, 0.27], [0.026, 0.34], [0.034, 0.4], [0.03, 0.44], [0, 0.46]]} m={i === 4 ? red : maple} />{i !== 4 && [0.3, 0.33].map((y) => <mesh key={y} position={[0, y, 0]} rotation-x={Math.PI / 2} material={red}><torusGeometry args={[0.032, 0.007, 8, 24]} /></mesh>)}{i === 4 && <mesh position={[0, 0.47, 0]} material={tm(K + 'crown', null, { color: '#E8B640', rough: 0.25, metal: 0.7, env: 2.4 })}><sphereGeometry args={[0.032, 16, 12]} /></mesh>}</group>)}</group>
    <group ref={ball} position={[0, 0.19, long / 2 - 0.5]}><mesh material={ivory} castShadow><sphereGeometry args={[0.14, 36, 24]} /></mesh>{[[0.02, 0.05], [-0.04, 0.03]].map(([x, y]) => <mesh key={x} position={[x, y + 0.03, 0.122]} material={tm(K + 'hole', null, { color: '#120A06' })}><sphereGeometry args={[0.016, 12, 8]} /></mesh>)}</group>
  </group>;
};
export default Model;
