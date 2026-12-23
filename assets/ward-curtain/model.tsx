// Hospital curtain on a ceiling rail
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { V3, col, lerp } from '../../kit/core';
import { Post, RBox, Shape } from '../../kit/shapes';
import { cloth } from '../../kit/surfaces';

const Model: React.FC<{ p?: V3; w?: number; h?: number; color?: string; open?: number; t?: number; sway?: boolean }> = ({ p = [0, 0, 0], w = 2, h = 2.6, color = '#E6DCC4', open = 0, t = 0, sway = false }) => {
  const b = sway ? Math.round(t * 15) / 15 : 0, span = w * (1 - open * 0.75), g = useMemo(() => { const n = Math.round(w * 90), q = new THREE.PlaneGeometry(span, h - 0.45, n, 10), a = q.attributes.position, folds = w * 7; for (let i = 0; i < a.count; i++) { const u = (a.getX(i) + span / 2) / span, v = 0.5 - a.getY(i) / (h - 0.45); a.setZ(i, Math.sin(u * folds * 6.283 + Math.sin(u * 9) * 0.8) * lerp(0.028, 0.055, v) + Math.sin(u * 5 + b * 1.4) * 0.05 * v * (sway ? 1 : 0.4)); } q.computeVertexNormals(); return q; }, [w, h, span, b, sway]);
  const steel = col('#C9CED1', 0.3, 0.7, 1.5);
  return <group position={p}><Shape g={g} m={cloth(color)} p={[-(w - span) / 2, (h - 0.45) / 2 + 0.22, 0]} /><RBox p={[0, h - 0.03, 0]} a={[w + 0.1, 0.035, 0.03]} m={steel} r={0.01} />
    {Array.from({ length: Math.round(w * 7) + 1 }, (_, i) => <Post key={i} p={[-w / 2 + (i / Math.round(w * 7)) * span, h - 0.25, 0]} h={0.21} top={0.0035} m={steel} sides={6} />)}</group>;
};
export default Model;
