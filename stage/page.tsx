// Runs in a browser. Draws one asset at a time, takes its pictures, measures it, and turns it into a .glb file.
import React, { useLayoutEffect } from 'react';
import * as THREE from 'three';
import { createRoot, extend, flushSync } from '@react-three/fiber';
import { GLTFExporter } from 'three/examples/jsm/exporters/GLTFExporter.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { preload } from '../kit/photos';
import { MODELS } from 'virtual:models';

extend(THREE as never);
const SIZE = 720, canvas = document.createElement('canvas'); canvas.width = canvas.height = SIZE;
const gl = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true }); 
const reset = () => { gl.setPixelRatio(1); gl.setSize(SIZE, SIZE, false); gl.shadowMap.enabled = true; gl.shadowMap.type = THREE.PCFSoftShadowMap; gl.toneMapping = THREE.ACESFilmicToneMapping; gl.toneMappingExposure = 0.98; };   // the asset's own renderer changes these
const room = new THREE.PMREMGenerator(gl).fromScene(new RoomEnvironment(), 0.04).texture;
class Safe extends React.Component<{ fail: (e: Error) => void; children?: React.ReactNode }> { static getDerivedStateFromError() { return {}; } state = {}; componentDidCatch(e: Error) { this.props.fail(e); } render() { return this.props.children; } }
const Ready: React.FC<{ done: (g: THREE.Group) => void; children?: React.ReactNode }> = ({ done, children }) => { const r = React.useRef<THREE.Group>(null); useLayoutEffect(() => done(r.current!), []); return <group ref={r}>{children}</group>; };

const load = async (id: string, props: object, file?: string): Promise<THREE.Object3D> => {
  if (file) { const g = (await new GLTFLoader().loadAsync(file)).scene; g.traverse((o) => { o.castShadow = o.receiveShadow = true; }); return g; }
  const C = MODELS[id] as React.FC<Record<string, unknown>>; if (typeof C !== 'function') throw new Error('model.tsx needs one default export, a component');
  const holder = document.createElement('canvas'), root = createRoot(holder);
  await root.configure({ frameloop: 'never', size: { width: 8, height: 8, top: 0, left: 0 }, gl: () => gl as never });
  return new Promise((ok, no) => { flushSync(() => { root.render(<Safe fail={no}><Ready done={ok}><C {...props} t={1} cam={[0, 1, 6]} /></Ready></Safe>); }); });
};
// many copies drawn at once become ordinary geometry, so every 3D program can open the file
const plain = (src: THREE.Object3D) => {
  src.updateWorldMatrix(true, true); const out = new THREE.Group();
  src.traverse((o) => {
    const m = o as THREE.Mesh; if (!m.isMesh || !m.visible) return; const mats = (Array.isArray(m.material) ? m.material : [m.material]) as THREE.MeshStandardMaterial[]; if (mats.every((x) => x.blending === THREE.AdditiveBlending)) return;
    for (const x of mats) for (const t of [x.map, x.emissiveMap]) if (t && !x.transparent && !x.alphaTest) t.userData.mimeType = 'image/jpeg';
    let geo = m.geometry; const i = o as THREE.InstancedMesh, M = new THREE.Matrix4();
    if (i.isInstancedMesh) { const g0 = geo.index ? geo : geo.clone(), parts = Array.from({ length: i.count }, (_, k) => { i.getMatrixAt(k, M); return g0.clone().applyMatrix4(M); });
      if (mats.length > 1) { parts.length && g0.groups.forEach((gr) => { const cut = parts.map((p) => { const q = p.clone(); q.setIndex(Array.from(p.index!.array).slice(gr.start, gr.start + gr.count)); q.clearGroups(); return q; }); const one = new THREE.Mesh(mergeGeometries(cut)!, mats[gr.materialIndex ?? 0]); one.applyMatrix4(m.matrixWorld); out.add(one); }); return; }
      parts.forEach((p) => p.clearGroups()); geo = mergeGeometries(parts)!; }
    const c = new THREE.Mesh(geo, m.material); c.applyMatrix4(m.matrixWorld); out.add(c);
  }); return out;
};
const person = () => { const g = new THREE.Group(), m = new THREE.MeshStandardMaterial({ color: '#E2602F', roughness: 0.9 }); const add = (geo: THREE.BufferGeometry, y: number) => { const x = new THREE.Mesh(geo, m); x.position.y = y; x.castShadow = true; g.add(x); }; add(new THREE.CapsuleGeometry(0.2, 1.0, 6, 16), 0.7); add(new THREE.SphereGeometry(0.15, 20, 16), 1.55); return g; };
const b64 = async (b: Blob) => { const u = new Uint8Array(await b.arrayBuffer()); let s = ''; for (let i = 0; i < u.length; i += 32768) s += String.fromCharCode(...u.subarray(i, i + 32768)); return btoa(s); };

const shoot = async (id: string, props: object, file: string | undefined, glb: boolean) => {
  await preload('/kit/photos'); const obj = await load(id, props, file); reset(); obj.updateWorldMatrix(true, true);
  const box = new THREE.Box3(); let triangles = 0, meshes = 0; const materials = new Set<string>();
  obj.traverse((o) => { const m = o as THREE.Mesh; if (!m.isMesh) return; const mt = (Array.isArray(m.material) ? m.material[0] : m.material) as THREE.Material; meshes++; materials.add(mt.uuid); const n = (m.geometry.index?.count ?? m.geometry.attributes.position.count) / 3; triangles += n * ((o as THREE.InstancedMesh).isInstancedMesh ? (o as THREE.InstancedMesh).count : 1); if (mt.blending !== THREE.AdditiveBlending) box.expandByObject(o); });
  if (box.isEmpty()) throw new Error('nothing was drawn');
  const c = box.getCenter(new THREE.Vector3()), s = box.getSize(new THREE.Vector3()), R = s.length() / 2, sc = new THREE.Scene(); sc.environment = room; sc.environmentIntensity = 0.4; sc.background = new THREE.Color('#F3E6CF'); sc.add(obj);
  const sun = new THREE.DirectionalLight('#FFF3DC', 3); sun.position.copy(c).add(new THREE.Vector3(0.6, 1.1, 0.9).normalize().multiplyScalar(R * 6)); sun.target.position.copy(c); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.normalBias = R * 0.012; Object.assign(sun.shadow.camera, { left: -R * 1.6, right: R * 1.6, top: R * 1.6, bottom: -R * 1.6, near: R, far: R * 12 });
  const floor = new THREE.Mesh(new THREE.CircleGeometry(R * 14, 64), new THREE.MeshStandardMaterial({ color: '#E4CFA8', roughness: 1 })); floor.rotation.x = -Math.PI / 2; floor.position.y = Math.min(box.min.y, 0) - R * 0.002; floor.receiveShadow = true; sc.add(sun, sun.target, floor, new THREE.HemisphereLight('#DDE8FF', '#C8A878', 1.3));
  const cam = new THREE.PerspectiveCamera(28, 1, R / 60, R * 80), who = person(); who.position.set(box.max.x + 0.45 + Math.min(R * 0.1, 1), Math.max(0, floor.position.y), c.z); who.visible = false; sc.add(who);
  const view = (az: number, el: number, k = 1, w = false) => { who.visible = w; const at = c.clone(), rr = w ? Math.max(R, new THREE.Box3(box.min.clone(), box.max.clone().max(new THREE.Vector3(who.position.x + 0.3, 1.7, 0))).getSize(new THREE.Vector3()).length() / 2) : R; if (w) { at.x = (box.min.x + who.position.x + 0.3) / 2; at.y = Math.max(c.y, 0.8); } if (k < 1) at.y += s.y * 0.1; const d = (rr / Math.sin((14 * Math.PI) / 180)) * k; cam.position.set(at.x + Math.sin(az) * Math.cos(el) * d, at.y + Math.sin(el) * d, at.z + Math.cos(az) * Math.cos(el) * d); cam.lookAt(at); gl.render(sc, cam); return canvas.toDataURL('image/jpeg', 0.86).split(',')[1]; };
  const views = [view(0.65, 0.28, 1.06), view(0, 0.1, 1, true), view(3.7, 0.28, 1.06), view(0.45, 0.16, 0.45)];
  const strip = document.createElement('canvas'); strip.width = 1440; strip.height = 480; const g = strip.getContext('2d')!;
  await Promise.all(views.slice(1).map(async (v, i) => { const im = new Image(); im.src = 'data:image/jpeg;base64,' + v; await im.decode(); g.drawImage(im, i * 480, 0, 480, 480); }));
  let model: string | null = null; sc.remove(obj); if (glb && !file) model = await b64(new Blob([(await new GLTFExporter().parseAsync(plain(obj), { binary: true, maxTextureSize: 1024 })) as ArrayBuffer]));
  const r = (v: number) => Math.round(v * 1000) / 1000; return { preview: views[0], sheet: strip.toDataURL('image/jpeg', 0.84).split(',')[1], model, size: s.toArray().map(r), lowest: r(box.min.y), triangles: Math.round(triangles), meshes, materials: materials.size };
};
Object.assign(window, { shoot });
