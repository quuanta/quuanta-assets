// Supermarket till
import React from 'react';
import { V3, tm, ct, col } from '../../kit/core';
import { RBox, Post, Bend, Turned, Sheet } from '../../kit/shapes';
import { cloth } from '../../kit/surfaces';
import { Tin, Carton, Loaf, Bottle, Greens } from '../../kit/goods';

const K = 'checkout-counter_';
const Model: React.FC<{ p?: V3; number?: string }> = ({ p = [0, 0, 0], number = '3' }) => {
  const body = col('#E6E8E8', 0.45), red = col('#C8322A', 0.4), steel = col('#C4C9CC', 0.28, 0.8, 1.6), black = col('#1C1E20', 0.65);
  return <group position={p}>
    <RBox p={[0, 0.41, 0]} a={[2.6, 0.78, 0.62]} m={body} r={0.03} /><RBox p={[0, 0.05, 0]} a={[2.54, 0.1, 0.57]} m={black} r={0.01} /><RBox p={[0, 0.62, 0.312]} a={[2.56, 0.14, 0.014]} m={red} r={0.005} /><RBox p={[0, 0.82, 0]} a={[2.64, 0.05, 0.68]} m={steel} r={0.015} />
    <RBox p={[-0.55, 0.85, 0]} a={[1.42, 0.02, 0.48]} m={black} r={0.006} />{Array.from({ length: 13 }, (_, i) => <RBox key={i} p={[-1.2 + i * 0.108, 0.861, 0]} a={[0.006, 0.004, 0.47]} m={col('#34373A', 0.7)} r={0.001} />)}{[-0.27, 0.27].map((z) => <RBox key={z} p={[-0.55, 0.87, z]} a={[1.46, 0.05, 0.04]} m={steel} r={0.01} />)}
    <RBox p={[0.36, 0.853, 0]} a={[0.28, 0.016, 0.32]} m={col('#10181C', 0.05, 0.4, 2)} r={0.005} /><Sheet p={[0.36, 0.863, 0]} w={0.16} h={0.03} r={[-Math.PI / 2, 0, 0]} m={tm(K + 'scan', null, { color: '#FF2A1E', emissive: '#FF2A1E', emi: 2 })} />
    <Post p={[0.42, 0.84, -0.27]} h={0.36} top={0.022} m={black} /><RBox p={[0.42, 1.3, -0.25]} a={[0.42, 0.3, 0.035]} m={black} r={0.014} rot={[-0.1, 0.25, 0]} /><group position={[0.42, 1.3, -0.25]} rotation={[-0.1, 0.25, 0]}><Sheet p={[0, 0, 0.0185]} w={0.38} h={0.26} m={tm(K + 'screen', ct(K + 'screen', 512, 352, (g) => { g.fillStyle = '#F2F6F6'; g.fillRect(0, 0, 512, 352); g.fillStyle = '#1E5A7A'; g.fillRect(0, 0, 512, 52); g.font = '700 26px "Helvetica Neue", Arial'; [['Bread', '18.99'], ['Milk 2L', '36.50'], ['Rice 2kg', '44.99'], ['Eggs', '52.00']].forEach(([a, b], i) => { g.fillStyle = '#22303A'; g.textAlign = 'left'; g.fillText(a, 24, 96 + i * 40); g.textAlign = 'right'; g.fillText(b, 488, 96 + i * 40); }); g.fillStyle = '#C8322A'; g.fillRect(0, 262, 512, 90); g.fillStyle = '#FFFFFF'; g.font = '900 52px "Helvetica Neue", Arial'; g.fillText('N$ 152.48', 488, 326); }), { rough: 0.3, noBump: true, emissive: '#FFFFFF', emi: 0.4, emiMap: true })} /></group>
    <RBox p={[0.72, 0.9, -0.2]} a={[0.12, 0.09, 0.2]} m={black} r={0.02} rot={[0.4, 0, 0]} />
    <Post p={[-1.15, 0.84, -0.28]} h={1.35} top={0.02} m={steel} /><RBox p={[-1.15, 2.2, -0.28]} a={[0.34, 0.34, 0.1]} m={tm(K + number, ct(K + number, 256, 256, (g) => { g.fillStyle = '#C8322A'; g.fillRect(0, 0, 256, 256); g.fillStyle = '#FFFFFF'; g.font = '900 200px "Helvetica Neue", Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(number, 128, 138); }), { rough: 0.4, noBump: true, emissive: '#FFFFFF', emi: 0.45, emiMap: true })} r={0.02} />
    <Carton p={[-1.0, 0.98, 0.05]} k={0} /><Tin p={[-0.78, 0.93, 0.08]} k={0} /><Tin p={[-0.66, 0.93, -0.06]} k={2} /><Bottle p={[-0.45, 0.95, 0.05]} /><Loaf p={[-0.15, 0.9, 0]} r={[0, 0.4, 0]} />
    <RBox p={[0.98, 1.0, 0.02]} a={[0.27, 0.31, 0.15]} m={cloth('#C9A26A')} r={0.012} /><RBox p={[0.98, 1.0, 0.098]} a={[0.14, 0.12, 0.004]} m={cloth('#3E8A5A')} r={0.001} /><Greens p={[0.93, 1.13, 0.02]} /><Loaf p={[1.04, 1.17, 0.02]} r={[0, 0, 1.2]} s={0.7} /><Bend at={[[0.9, 1.15, 0.1], [0.92, 1.27, 0.1], [1.04, 1.27, 0.1], [1.06, 1.15, 0.1]]} r={0.009} m={cloth('#D2BE94')} />
  </group>;
};
export default Model;
