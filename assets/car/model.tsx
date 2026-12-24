// Private car, made from taxi v2 (no roof sign or number, any colour, Walvis Bay plate): a rounded three-box sedan with real wheel arches, seats you can see into and a roof that lifts off.
// Front is +x, the driver sits on the right (+z). The belt line is at y 1.0: seat characters so their chins clear it.
import React, { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { V3, tm, ct, gm, glowTex } from '../../kit/core';
import { RBox } from '../../kit/shapes';

export const SEATS: V3[] = [[0.42, 0, -0.42], [-0.62, 0, -0.52], [-0.62, 0, 0], [-0.62, 0, 0.52]];   // the four passengers: front, then the back row
export const DRIVER_SEAT: V3 = [0.42, 0, 0.42];
const WX = 1.32, WR = 0.33;
const paintT = (c: string) => ct('car1_paint' + c, 2048, 512, (g, r) => {
  const X = (x: number) => ((x + 2.2) / 4.4) * 2048, Y = (y: number) => 512 - (y / 1.1) * 512;
  g.fillStyle = c; g.fillRect(0, 0, 2048, 512);
  const hi = g.createLinearGradient(0, 0, 0, 512); hi.addColorStop(0, 'rgba(255,255,255,0.22)'); hi.addColorStop(0.3, 'rgba(255,255,255,0)'); hi.addColorStop(1, 'rgba(0,0,0,0.12)'); g.fillStyle = hi; g.fillRect(0, 0, 2048, 512);
  const du = g.createLinearGradient(0, Y(0.62), 0, 512); du.addColorStop(0, 'rgba(206,164,112,0)'); du.addColorStop(1, 'rgba(206,164,112,0.75)'); g.fillStyle = du; g.fillRect(0, Y(0.62), 2048, 512);   // road dust climbing the sills
  for (let i = 0; i < 1600; i++) { const y = 0.6 * r() ** 2; g.fillStyle = `rgba(190,146,96,${0.15 + r() * 0.35})`; g.beginPath(); g.arc(r() * 2048, Y(y + 0.25), 1 + r() * 4, 0, 7); g.fill(); }
  g.strokeStyle = 'rgba(20,14,18,0.7)'; g.lineWidth = 6; g.lineJoin = 'round';
  for (const d of [[0.92, 0.98, 0.86, 0.36, -0.2], [-0.2, 0.98, -0.2, 0.36, -1.0]]) { g.beginPath(); g.moveTo(X(d[0]), Y(d[1])); g.lineTo(X(d[2]), Y(d[3])); g.lineTo(X(d[4]), Y(d[3])); g.lineTo(X(d[4]), Y(d[1])); g.stroke(); }   // door seams
  g.fillStyle = '#26242A'; g.fillRect(X(-1.95), Y(0.6), X(1.95) - X(-1.95), 15);                                       // rubber side strip
  g.fillStyle = 'rgba(255,255,255,0.28)'; g.fillRect(X(-2.0), Y(0.93), X(2.0) - X(-2.0), 6);                          // the crease under the windows
  for (let i = 0; i < 9; i++) { g.strokeStyle = 'rgba(255,255,255,0.35)'; g.lineWidth = 2; const x = r() * 2048, y = 140 + r() * 260; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 30 + r() * 70, y + (r() - 0.5) * 20); g.stroke(); }
});
const numT = (n: string) => ct('car1_num' + n, 512, 256, (g) => { g.clearRect(0, 0, 512, 256); g.fillStyle = '#FFFFFF'; g.strokeStyle = '#1A161C'; g.lineWidth = 16; g.lineJoin = 'round'; g.textAlign = 'center'; g.font = '900 190px "InterLocal", "Helvetica Neue", Arial, sans-serif'; g.strokeText(n, 256, 196); g.fillText(n, 256, 196); });
const plateT = (n: string, town: string, kind: string) => ct('car1_plate' + n + town + kind, 1024, 216, (g) => { const [bg, ink] = ({ blue: ['#1F5FB4', '#FFFFFF'], green: ['#1E8C5E', '#F4F6F0'] } as Record<string, string[]>)[kind] ?? ['#EDB210', '#17130F']; g.fillStyle = bg; g.fillRect(0, 0, 1024, 216); g.strokeStyle = ink; g.lineWidth = 8; g.beginPath(); g.roundRect(14, 14, 996, 188, 18); g.stroke(); g.fillStyle = ink; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '700 208px "DIN Condensed", "DIN Alternate", "Arial Narrow", Arial, sans-serif'; g.fillText(kind === 'green' ? `POL ${n}` : `N ${n} ${town}`, 512, 124, 940); });
const polT = () => ct('car1_polT', 1376, 240, (g) => { g.clearRect(0, 0, 1376, 240); g.fillStyle = '#D8202A'; g.fillRect(0, 26, 1376, 56); g.fillStyle = '#1E3A78'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '900 104px "Arial Black", Arial, sans-serif'; g.fillText('POLICE', 688, 170, 700); });
const signT = () => ct('car1_sign', 512, 192, (g) => { g.fillStyle = '#FFE14A'; g.fillRect(0, 0, 512, 192); g.fillStyle = '#1A161C'; g.textAlign = 'center'; g.font = '900 150px "InterLocal", "Helvetica Neue", Arial, sans-serif'; g.fillText('TAXI', 256, 148); });
const clothT = () => ct('car1_cloth', 256, 256, (g, r) => { g.fillStyle = '#5E6A86'; g.fillRect(0, 0, 256, 256); for (let i = 0; i < 900; i++) { g.fillStyle = r() < 0.5 ? 'rgba(255,255,255,0.12)' : 'rgba(20,20,50,0.16)'; g.fillRect(r() * 256, r() * 256, 3, 3); } g.strokeStyle = 'rgba(20,20,50,0.35)'; g.lineWidth = 4; for (let x = 32; x < 256; x += 64) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 256); g.stroke(); } });
const bodyGeo = () => {
  const s = new THREE.Shape(); s.moveTo(-2.04, 0.3);
  s.lineTo(-WX - 0.43, 0.3); s.absarc(-WX, 0.32, 0.43, Math.PI, 0, true); s.lineTo(WX - 0.43, 0.3); s.absarc(WX, 0.32, 0.43, Math.PI, 0, true); s.lineTo(2.0, 0.3);
  s.quadraticCurveTo(2.1, 0.32, 2.1, 0.46); s.quadraticCurveTo(2.12, 0.74, 1.94, 0.8); s.quadraticCurveTo(1.5, 0.93, 0.94, 0.95); s.lineTo(-1.24, 0.95);
  s.quadraticCurveTo(-1.8, 0.96, -1.98, 0.9); s.quadraticCurveTo(-2.1, 0.86, -2.1, 0.6); s.quadraticCurveTo(-2.12, 0.34, -2.04, 0.3);
  const g = new THREE.ExtrudeGeometry(s, { depth: 1.72, bevelEnabled: true, bevelSize: 0.06, bevelThickness: 0.1, bevelSegments: 5, curveSegments: 20 }); g.translate(0, 0, -0.86);
  const p = g.attributes.position, uv = g.attributes.uv; for (let i = 0; i < p.count; i++) uv.setXY(i, (p.getX(i) + 2.2) / 4.4, p.getY(i) / 1.1); return g;
};
const cabinGeo = () => { const s = new THREE.Shape(); s.moveTo(-1.26, 0); s.lineTo(0.94, 0); s.lineTo(0.44, 0.7); s.lineTo(-0.84, 0.7); s.closePath(); const g = new THREE.ExtrudeGeometry(s, { depth: 1.54, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.05, bevelSegments: 3 }); g.translate(0, 1.0, -0.77); return g; };
const Wheel: React.FC<{ p: V3; spin: number }> = ({ p, spin }) => {
  const k = p[2] > 0 ? 1 : -1, tyre = tm('car1_tyre', null, { color: '#2A282E', rough: 0.95 }), cap = tm('car1_cap', null, { color: '#C4C8D0', rough: 0.35, metal: 0.5, env: 1.6 }), dark = tm('car1_dark', null, { color: '#26242A', rough: 0.8 });
  return <group position={p}><mesh material={tyre} castShadow><torusGeometry args={[WR - 0.09, 0.09, 14, 36]} /></mesh><mesh material={tyre} rotation={[Math.PI / 2, 0, 0]} castShadow><cylinderGeometry args={[WR - 0.05, WR - 0.05, 0.17, 32]} /></mesh>
    <group position={[0, 0, k * 0.088]} rotation={[0, 0, -spin]}><mesh material={cap} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.2, 0.2, 0.02, 30]} /></mesh>{Array.from({ length: 6 }, (_, i) => <mesh key={i} material={dark} position={[Math.cos(i * 1.047) * 0.125, Math.sin(i * 1.047) * 0.125, k * 0.008]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.036, 0.036, 0.012, 14]} /></mesh>)}<mesh material={cap} position={[0, 0, k * 0.01]} scale={[1, 1, 0.45]}><sphereGeometry args={[0.055, 16, 12]} /></mesh></group></group>;
};
const Bar: React.FC<{ a: V3; b: V3; w: number; m: THREE.Material }> = ({ a, b, w, m }) => { const d = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]); const q = useMemo(() => new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]).normalize()), [a.join(), b.join()]); return <group position={[(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]} quaternion={q}><RBox p={[0, 0, 0]} a={[w, d + 0.04, 0.07]} m={m} r={0.025} /></group>; };

const Taxi: React.FC<{ p?: V3; r?: number; c?: string; num?: string; open?: boolean; lift?: number; spin?: number; lights?: boolean; brake?: boolean; lit?: number[]; dip?: number; town?: string; plate?: 'yellow' | 'blue' | 'green'; police?: boolean }> = ({ p = [0, 0, 0], r = 0, c = '#E4573A', num = '2117', open = true, lift = 0, spin = 0, lights = false, brake = false, lit = [], dip = 0, town = 'WB', plate = 'yellow', police = false }) => {
  // police: white with a red stripe and blue lamps that flash in turn, like the cars of the Namibian Police
  const lamps = useRef<THREE.Group>(null), step = (t: number) => lamps.current?.children.forEach((o, i) => { o.visible = Math.floor(t * 5) % 2 === i; }); if (police) { c = '#F2F2EE'; plate = 'green'; }
  const bg = useMemo(bodyGeo, []), cg = useMemo(cabinGeo, []);
  const paint = tm('car1_body' + c, paintT(c), { rough: 0.34, metal: 0.12, env: 1.5, noBump: true }), plain = tm('car1_plain' + c, null, { color: c, rough: 0.34, metal: 0.12, env: 1.5 }), rub = tm('car1_rub', null, { color: '#34323A', rough: 0.85 }), cloth = tm('car1_seat', clothT(), { rough: 0.95 });
  const gold = tm('car1_lit', null, { color: '#FFD24A', emissive: '#FFB82A', emi: 0.55, rough: 0.7 }), glass = tm('car1_glass', null, { color: '#3A5468', rough: 0.08, metal: 0.4, env: 1.8 });
  const seat = (i: number) => (lit.includes(i) ? gold : cloth);
  const Seat = ({ x, z, w, i }: { x: number; z: number; w: number; i: number }) => <group position={[x, 0, z]}><RBox p={[0.02, 1.03, 0]} a={[0.46, 0.14, w]} m={seat(i)} r={0.06} /><group position={[-0.26, 1.2, 0]} rotation={[0, 0, 0.16]}><RBox p={[0, 0, 0]} a={[0.13, 0.42, w]} m={seat(i)} r={0.06} /><RBox p={[0, 0.27, 0]} a={[0.1, 0.13, w * 0.55]} m={seat(i)} r={0.045} /></group></group>;
  return (
    <group position={p} rotation={[0, r, 0]} userData={police ? { step } : {}}>
      {[[WX, 0.8], [WX, -0.8], [-WX, 0.8], [-WX, -0.8]].map(([x, z], i) => <Wheel key={i} p={[x, WR, z]} spin={spin} />)}
      <group rotation={[0, 0, dip]}>
        <mesh geometry={bg} material={[paint, plain]} castShadow receiveShadow />
        {[-WX, WX].map((x) => <mesh key={x} position={[x, 0.33, 0]} rotation={[Math.PI / 2, 0, 0]} material={rub}><cylinderGeometry args={[0.42, 0.42, 1.5, 30]} /></mesh>)}
        {/* bumpers, grille, lamps, plates */}
        <RBox p={[2.1, 0.44, 0]} a={[0.16, 0.2, 1.86]} m={rub} r={0.07} /><RBox p={[-2.1, 0.44, 0]} a={[0.16, 0.2, 1.86]} m={rub} r={0.07} />
        <RBox p={[2.13, 0.67, 0]} a={[0.06, 0.13, 0.84]} m={rub} r={0.02} />{[-1, 0, 1].map((k) => <RBox key={k} p={[2.165, 0.67 + k * 0.037, 0]} a={[0.012, 0.012, 0.78]} m={tm('car1_chr', null, { color: '#C8CCD4', rough: 0.25, metal: 0.8, env: 2 })} r={0.005} />)}
        {[-1, 1].map((k) => <group key={k}>
          <RBox p={[2.1, 0.68, k * 0.62]} a={[0.13, 0.18, 0.36]} m={tm('car1_head' + lights, null, { color: '#FFFBE8', emissive: '#FFF0C0', emi: lights ? 1.4 : 0.35, rough: 0.15 })} r={0.05} /><RBox p={[2.06, 0.68, k * 0.85]} a={[0.13, 0.17, 0.12]} m={tm('car1_ind', null, { color: '#FF9A2A', emissive: '#FF8A1A', emi: 0.3, rough: 0.25 })} r={0.045} />
          <RBox p={[-2.1, 0.72, k * 0.68]} a={[0.1, 0.22, 0.38]} m={tm('car1_tail' + brake, null, { color: '#E8241E', emissive: '#FF2A1A', emi: brake ? 1.6 : 0.25, rough: 0.25 })} r={0.045} />
          <RBox p={[0.72, 1.09, k * 1.03]} a={[0.1, 0.13, 0.17]} m={plain} r={0.045} /><RBox p={[0.72, 1.03, k * 0.95]} a={[0.05, 0.04, 0.12]} m={rub} r={0.015} />
          {[0.02, -0.82].map((x) => <RBox key={x} p={[x, 0.83, k * 0.965]} a={[0.19, 0.045, 0.035]} m={rub} r={0.015} />)}
        </group>)}
        {[[2.19, 0], [-2.19, Math.PI]].map(([x, y]) => <mesh key={x} position={[x, 0.45, 0]} rotation={[0, Math.PI / 2 + y, 0]} material={tm('car1_pl' + num + town + plate, plateT(num, town, plate), { rough: 0.5, noBump: true })}><planeGeometry args={[0.56, 0.127]} /></mesh>)}
        {police ? <>{[-1, 1].map((k) => <mesh key={k} position={[-0.02, 0.72, k * 0.969]} rotation={[0, k > 0 ? 0 : Math.PI, 0]} material={tm('car1_pol', polT(), { alpha: 0.4, rough: 0.5, noBump: true })}><planeGeometry args={[1.72, 0.3]} /></mesh>)}
          <RBox p={[-0.2, 1.86, 0]} a={[0.26, 0.09, 1.1]} m={rub} r={0.03} />{[-1, 1].map((k) => <RBox key={k} p={[-0.2, 1.93, k * 0.33]} a={[0.22, 0.12, 0.4]} m={tm('car1_bl', null, { color: '#1E4AC8', emissive: '#1E4AFF', emi: 0.5, rough: 0.2 })} r={0.04} />)}
          <group ref={lamps}>{[-1, 1].map((k) => <group key={k}><RBox p={[-0.2, 1.935, k * 0.33]} a={[0.235, 0.13, 0.415]} m={tm('car1_blon', null, { color: '#8AB4FF', emissive: '#4A8AFF', emi: 2.4, rough: 0.2 })} r={0.04} />{[-1, 1].map((q) => <mesh key={q} position={[-0.2 + q * 0.16, 1.95, k * 0.33]} rotation={[0, (q * Math.PI) / 2, 0]} material={gm('car1_blg', glowTex(), '#5A96FF', 0.8)}><planeGeometry args={[1.1, 1.1]} /></mesh>)}<mesh position={[-0.2, 1.95, k * 0.56]} rotation={[0, k > 0 ? 0 : Math.PI, 0]} material={gm('car1_blg', glowTex(), '#5A96FF', 0.8)}><planeGeometry args={[1.1, 1.1]} /></mesh></group>)}</group></> : null}
        {/* the cabin: seats, dashboard, wheel, then pillars and roof on their own group so the roof can come off */}
        {open ? <><RBox p={[-0.15, 1.0, 0]} a={[2.1, 0.05, 1.66]} m={tm('car1_floor', null, { color: '#3E3C48', rough: 0.95 })} r={0.02} />
          <Seat x={0.36} z={-0.42} w={0.6} i={0} /><Seat x={0.36} z={0.42} w={0.6} i={9} /><Seat x={-0.72} z={-0.54} w={0.5} i={1} /><Seat x={-0.72} z={0} w={0.5} i={2} /><Seat x={-0.72} z={0.54} w={0.5} i={3} />
          <RBox p={[0.84, 1.05, 0]} a={[0.2, 0.14, 1.62]} m={rub} r={0.05} /><mesh position={[0.7, 1.16, 0.42]} rotation={[0, Math.PI / 2, 0]} material={rub} castShadow><torusGeometry args={[0.15, 0.02, 10, 28]} /></mesh></> : <mesh geometry={cg} material={glass} castShadow />}
        <group position={[0, lift, 0]} rotation={[lift * 0.09, 0, lift * 0.12]}>
          {[-1, 1].map((k) => <group key={k}><Bar a={[0.92, 1.0, k * 0.85]} b={[0.44, 1.71, k * 0.76]} w={0.07} m={plain} /><Bar a={[-0.2, 1.0, k * 0.87]} b={[-0.2, 1.71, k * 0.77]} w={0.08} m={plain} /><Bar a={[-1.24, 1.0, k * 0.85]} b={[-0.84, 1.71, k * 0.76]} w={0.15} m={plain} /></group>)}
          <RBox p={[-0.2, 1.745, 0]} a={[1.46, 0.09, 1.66]} m={plain} r={0.045} /><RBox p={[-0.2, 1.695, 0]} a={[1.36, 0.03, 1.54]} m={tm('car1_liner', null, { color: '#D8CCB8', rough: 0.95 })} r={0.012} /><RBox p={[-0.2, 1.79, 0]} a={[1.2, 0.05, 1.4]} m={plain} r={0.025} />
        </group>
      </group>
    </group>
  );
};
export default Taxi;
