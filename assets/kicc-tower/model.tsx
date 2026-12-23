// Kenyatta International Convention Centre, Nairobi (1973): a round ringed tower with a wide flat crown, and the cone hall beside it.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { V3, ct, tm, col } from '../../kit/core';
import { RBox, Post, Turned, Many } from '../../kit/shapes';
import { concrete } from '../../kit/surfaces';

const K = 'kicc-tower_', R = 13.5, FLOOR = 3.1, FLOORS = 27, BASE = 9;
const Model: React.FC<{ p?: V3; color?: string; hall?: boolean }> = ({ p = [0, 0, 0], color = '#D8A07C', hall = true }) => {
  const clay = concrete(color, [8, 1]), pale = concrete('#CDBBA4', [6, 1]), glass = tm(K + 'glass', ct(K + 'glass', 1024, 64, (g) => { g.fillStyle = '#27343C'; g.fillRect(0, 0, 1024, 64); for (let i = 0; i < 64; i++) { g.fillStyle = i % 5 === 2 ? '#48606C' : '#33464F'; g.fillRect(i * 16 + 2, 4, 12, 56); } }), { rough: 0.25, metal: 0.3, env: 1.6 });
  const top = BASE + FLOORS * FLOOR, ring = useMemo(() => new THREE.LatheGeometry([[R - 0.9, 0], [R + 0.35, 0.1], [R + 0.5, 0.35], [R + 0.35, 1.25], [R - 0.9, 1.35]].map(([x, y]) => new THREE.Vector2(x, y)), 56), []), fin = useMemo(() => new THREE.BoxGeometry(0.5, FLOOR * FLOORS, 0.7), []);
  return <group position={p}>
    <mesh position={[0, BASE + (FLOORS * FLOOR) / 2, 0]} material={glass} castShadow><cylinderGeometry args={[R - 0.6, R - 0.6, FLOORS * FLOOR, 56]} /></mesh>
    <Many n={FLOORS} g={ring} m={clay} put={(i, o) => o.position.set(0, BASE + i * FLOOR, 0)} />
    <Many n={16} g={fin} m={clay} put={(i, o) => { const a = (i / 16) * Math.PI * 2; o.position.set(Math.cos(a) * (R - 0.1), BASE + (FLOORS * FLOOR) / 2, Math.sin(a) * (R - 0.1)); o.rotation.y = -a; }} />
    {/* the crown opens like a mushroom */}
    <Turned line={[[R - 0.8, 0], [R + 0.2, 0.4], [R + 3.4, 3.8], [R + 4.2, 4.4], [R + 4.2, 6.2], [R + 3.6, 6.5], [0, 6.5]]} m={clay} p={[0, top, 0]} sides={56} /><Turned line={[[R + 1.6, 0], [R + 1.6, 2.4]]} m={glass} p={[0, top + 6.5, 0]} sides={56} /><Turned line={[[0, 0], [R + 2.6, 0], [R + 2.6, 1.1], [R + 1.8, 1.4], [0, 1.4]]} m={clay} p={[0, top + 8.9, 0]} sides={56} /><Post p={[0, top + 10.2, 0]} h={9} top={0.12} foot={0.3} m={col('#D8D4CA', 0.5, 0.3)} />
    {/* the podium */}
    <RBox p={[4, 1.2, 0]} a={[62, 2.4, 40]} m={pale} r={0.1} /><RBox p={[4, 4.6, 0]} a={[54, 3.6, 34]} m={glass} r={0.1} />{[2.7, 6.7].map((y) => <RBox key={y} p={[4, y, 0]} a={[59, 0.8, 38]} m={pale} r={0.12} />)}<Turned line={[[R - 1.5, 0], [R - 1.5, 3]]} m={clay} p={[0, 7, 0]} sides={48} />
    {Array.from({ length: 13 }, (_, i) => <RBox key={i} p={[-22 + i * 4.4, 4.6, 18]} a={[0.7, 4, 0.9]} m={clay} r={0.06} />)}
    {hall && <group position={[25, 7.1, 6]}><Turned line={[[6.2, 0], [12.5, 3.2], [13.2, 4.2], [12.4, 4.9], [1.2, 14.5], [0, 14.8]]} m={concrete('#A87A62', [6, 1])} sides={12} /></group>}
  </group>;
};
export default Model;
