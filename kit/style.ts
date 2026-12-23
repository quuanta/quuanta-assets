// Puts your own drawn style on anything from the library, in your project. The shared assets themselves stay free of style.
import * as THREE from 'three';

export type Look = { look: 'soft' | 'outline' | 'flat'; line?: number; lineColor?: string };
const hull = (color: string, w: number) => { const m = new THREE.MeshBasicMaterial({ color, side: THREE.BackSide }); m.onBeforeCompile = (s) => { s.uniforms.w = { value: w }; s.vertexShader = 'uniform float w;\n' + s.vertexShader.replace('#include <project_vertex>', '#ifdef USE_INSTANCING\nvec4 q = modelViewMatrix * instanceMatrix * vec4(position, 1.0); vec3 k = normalize(normalMatrix * mat3(instanceMatrix) * normal);\n#else\nvec4 q = modelViewMatrix * vec4(position, 1.0); vec3 k = normalize(normalMatrix * normal);\n#endif\nq.xyz += k * w; vec4 mvPosition = q; gl_Position = projectionMatrix * q;'); }; m.customProgramCacheKey = () => 'hull'; return m; };
let ramp: THREE.DataTexture | undefined;
const steps = () => { if (!ramp) { ramp = new THREE.DataTexture(new Uint8Array([150, 215, 255]), 3, 1, THREE.RedFormat); ramp.minFilter = ramp.magFilter = THREE.NearestFilter; ramp.needsUpdate = true; } return ramp; };
const made = new Map<string, THREE.Material>();

/** Call once after the object is built. 'soft' leaves it alone, 'outline' adds a drawn line, 'flat' adds the line and flat paper-like paint. line is in metres. */
export const restyle = (root: THREE.Object3D, { look, line = 0.006, lineColor }: Look) => {
  if (look === 'soft') return root; const all: THREE.Mesh[] = []; root.traverse((o) => { const m = o as THREE.Mesh; if (m.isMesh && !m.userData.hull) all.push(m); });
  for (const m of all) {
    const old = m.material as THREE.MeshStandardMaterial; if (Array.isArray(old) || old.blending === THREE.AdditiveBlending) continue;
    if (look === 'flat' && old.isMeshStandardMaterial) { let n = made.get(old.uuid); if (!n) { n = new THREE.MeshToonMaterial({ color: old.color, map: old.map, gradientMap: steps(), transparent: old.transparent, opacity: old.opacity, alphaTest: old.alphaTest, alphaMap: old.alphaMap, side: old.side, emissive: old.emissive, emissiveMap: old.emissiveMap, emissiveIntensity: old.emissiveIntensity }); made.set(old.uuid, n); } m.material = n; }
    if (old.transparent || old.alphaTest || m.userData.noLine) continue;
    const w = m.userData.line ?? 1, ink = lineColor ?? '#' + (old.color ? old.color.clone().multiplyScalar(0.42) : new THREE.Color('#4A3A34')).getHexString(), key = `hull${line * w}${ink}`; let h = made.get(key); if (!h) made.set(key, (h = hull(ink, line * w)));
    const i = m as THREE.InstancedMesh, o: THREE.Mesh = i.isInstancedMesh ? new THREE.InstancedMesh(m.geometry, h, i.count) : new THREE.Mesh(m.geometry, h); if (i.isInstancedMesh) (o as THREE.InstancedMesh).instanceMatrix = i.instanceMatrix; o.userData.hull = true; o.frustumCulled = m.frustumCulled; m.add(o);
  }
  return root;
};
