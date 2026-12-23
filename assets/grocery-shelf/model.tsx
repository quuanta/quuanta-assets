// A 1930s self-service grocery shelf: painted timber, packed rows of tins and cartons, a price rail. Faces +z. two = goods on both sides.
// Photos: commons SB-butik_1941.jpg, Piggly_Wiggly_1918.jpg; the folding-cart shop photo on 99% Invisible.
import React, { useMemo } from 'react';
import { V3 } from '../../kit/core';
import { tm } from '../../kit/core';
import { ct } from '../../kit/core';
import { RBox } from '../../kit/shapes';
import { packShelf } from '../../kit/goods';
const K = 'grocery-shelf1_';
const railT = () => ct(K + 'rail', 1024, 64, (g, r) => { g.fillStyle = '#F4EDDA'; g.fillRect(0, 0, 1024, 64); for (let x = 20; x < 1024; x += 128) { g.fillStyle = '#FFFFFF'; g.fillRect(x, 8, 66, 48); g.strokeStyle = '#C8322A'; g.lineWidth = 4; g.strokeRect(x, 8, 66, 48); g.fillStyle = '#1E1A1A'; g.font = '900 38px "InterLocal", Arial'; g.textAlign = 'center'; g.fillText(['9¢', '12¢', '7¢', '15¢', '5¢', '10¢'][Math.floor(r() * 6)], x + 33, 46); } });
const GroceryShelf: React.FC<{ p?: V3; r?: number; w?: number; rows?: number; gap?: number; k?: number; two?: boolean; c?: string }> = ({ p = [0, 0, 0], r = 0, w = 3, rows = 5, gap = 0.36, k = 1, two = false, c = '#E8E2CE' }) => {
  const wood = tm(K + 'wood' + c, null, { color: c, rough: 0.65 }), kick = tm(K + 'kick', null, { color: '#5A3A28', rough: 0.8 }), D = 0.36, y0 = 0.2, H = y0 + rows * gap, rail = tm(K + 'rail' + w, railT(), { rough: 0.7, noBump: true, rep: [w / 1.6, 1] });
  const A = useMemo(() => packShelf(w - 0.08, rows, gap, D, y0 + 0.015, k), [w, rows, gap, k]), B = useMemo(() => packShelf(w - 0.08, rows, gap, D, y0 + 0.015, k + 40), [w, rows, gap, k]);
  const side = (o: typeof A, q: number) => <group key={q} rotation={[0, q > 0 ? 0 : Math.PI, 0]}><group position={[0, 0, two ? D / 2 + 0.02 : 0]}><primitive object={o} />{Array.from({ length: rows }, (_, i) => <group key={i}><RBox p={[0, y0 + i * gap, 0]} a={[w, 0.03, D]} m={wood} r={0.006} /><mesh position={[0, y0 + i * gap - 0.018, D / 2 + 0.008]} material={rail}><planeGeometry args={[w, 0.062]} /></mesh></group>)}<RBox p={[0, y0 / 2 - 0.01, 0]} a={[w - 0.04, y0 - 0.03, D - 0.06]} m={kick} r={0.01} /></group></group>;
  const T = two ? D * 2 + 0.08 : D + 0.04;
  return <group position={p} rotation={[0, r, 0]}>{side(A, 1)}{two && side(B, -1)}<RBox p={[0, H / 2 + 0.03, two ? 0 : -D / 2 - 0.01]} a={[w, H + 0.06, 0.03]} m={wood} r={0.008} />{[-1, 1].map((q) => <RBox key={q} p={[q * (w / 2), H / 2 + 0.04, 0]} a={[0.05, H + 0.08, T]} m={wood} r={0.012} />)}<RBox p={[0, H + 0.06, 0]} a={[w + 0.1, 0.05, T + 0.04]} m={wood} r={0.015} /></group>;
};
export default GroceryShelf;
