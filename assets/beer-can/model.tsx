import React from 'react';
import { V3 } from '../../kit/core';
import { tm } from '../../kit/core';
import { ct } from '../../kit/core';

type CanKind = 'green' | 'red' | 'plain';
const F = '"InterLocal", "Helvetica Neue", Arial, sans-serif';
const canTex = (k: CanKind, hue = 0) => ct('can_' + k + hue, 1024, 512, (g) => {
  const W = 1024, H = 512;
  if (k === 'red') {
    g.fillStyle = '#C8141E'; g.fillRect(0, 0, W, H);
    g.fillStyle = '#F2E6D0'; g.fillRect(0, 150, W, 8); g.fillRect(0, 360, W, 8);
    g.fillStyle = '#FFFFFF'; g.font = `900 84px ${F}`; g.textAlign = 'center'; g.fillText('SUNSET', 256, 290);
    g.fillStyle = '#E0B44A'; g.font = `800 44px ${F}`; g.fillText('LAGER', 256, 400);
    // back: the ingredient panel
    g.fillStyle = '#F2E6D0'; g.fillRect(560, 120, 400, 290); g.fillStyle = '#3A1014'; g.font = `800 34px ${F}`; g.textAlign = 'left';
    g.fillText('INGREDIENTS', 590, 175); g.font = `600 30px ${F}`; ['Water', 'Malted barley', 'Maize extract', 'Hops'].forEach((l, i) => g.fillText(l, 590, 225 + i * 44));
  } else if (k === 'plain') {
    const c = ['#8A9098', '#9A8A78', '#7A8A9A', '#A09A88'][hue % 4];
    g.fillStyle = c; g.fillRect(0, 0, W, H); g.fillStyle = 'rgba(255,255,255,0.85)'; g.font = `900 110px ${F}`; g.textAlign = 'center';
    g.fillText('LAGER', 256, 300); g.fillText('LAGER', 768, 300);
  } else {
    g.fillStyle = '#F6F4EE'; g.fillRect(0, 0, W, H);
    g.fillStyle = '#0E5A3A'; g.fillRect(0, 0, W, 90); g.fillRect(0, H - 90, W, 90);
    g.fillStyle = '#C89A2E'; g.fillRect(0, 90, W, 10); g.fillRect(0, H - 100, W, 10);
    g.fillStyle = '#0E5A3A'; g.font = `italic 900 76px Georgia, serif`; g.textAlign = 'center'; g.fillText('Oasis', 256, 280);
    g.fillStyle = '#C89A2E'; g.font = `800 40px ${F}`; g.fillText('LAGER', 256, 340);
    g.fillStyle = '#0E5A3A'; g.font = `800 30px ${F}`; g.fillText('MALTED BARLEY · HOPS · WATER', 768, 260);
  }
});
const Can: React.FC<{ p: V3; kind: CanKind; hue?: number; spin?: number; s?: number }> = ({ p, kind, hue = 0, spin = 0, s = 1 }) => (
  <group position={p} rotation={[0, spin, 0]} scale={s}>
    <mesh material={tm('canBody_' + kind + hue, canTex(kind, hue), { rough: 0.28, metal: 0.55, env: 1.6 })} position={[0, 0.061, 0]} castShadow receiveShadow><cylinderGeometry args={[0.033, 0.033, 0.112, 48, 1, true]} /></mesh>
    <mesh material={tm('canLid', null, { color: '#C8CCD2', rough: 0.25, metal: 0.95, env: 2 })} position={[0, 0.119, 0]} castShadow><cylinderGeometry args={[0.028, 0.033, 0.008, 48]} /></mesh>
    <mesh material={tm('canLid', null, { color: '#C8CCD2', rough: 0.25, metal: 0.95, env: 2 })} position={[0, 0.003, 0]}><cylinderGeometry args={[0.033, 0.029, 0.006, 48]} /></mesh>
  </group>
);

export default Can;
