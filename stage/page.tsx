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
import { SetFile, SetView } from '../kit/sets';
import { Acting, Person, Style } from '../kit/paper';
import { Cutout, loadCutouts } from '../kit/cutout';
import { Look, restyle } from '../kit/style';

extend(THREE as never);
const SIZE = 720, canvas = document.createElement('canvas'); canvas.width = canvas.height = SIZE;
const gl = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true }); 
const reset = () => { gl.setPixelRatio(1); gl.setSize(SIZE, SIZE, false); gl.shadowMap.enabled = true; gl.shadowMap.type = THREE.PCFSoftShadowMap; gl.toneMapping = THREE.ACESFilmicToneMapping; gl.toneMappingExposure = 0.98; };   // the asset's own renderer changes these
const room = new THREE.PMREMGenerator(gl).fromScene(new RoomEnvironment(), 0.04).texture;
class Safe extends React.Component<{ fail: (e: Error) => void; children?: React.ReactNode }> { static getDerivedStateFromError() { return {}; } state = {}; componentDidCatch(e: Error) { this.props.fail(e); } render() { return this.props.children; } }
const Ready: React.FC<{ done: (g: THREE.Group) => void; children?: React.ReactNode }> = ({ done, children }) => { const r = React.useRef<THREE.Group>(null); useLayoutEffect(() => done(r.current!), []); return <group ref={r}>{children}</group>; };

const load = async (id: string, props: object, file?: string): Promise<THREE.Object3D> => {
  if (file) { const g = (await new GLTFLoader().loadAsync(file)).scene; g.traverse((o) => { o.castShadow = o.receiveShadow = true; }); return g; }
  const C = (id === 'cutout' ? (q: Record<string, unknown>) => <Cutout {...(q as unknown as { c: Person; a: Acting; style: Style })} /> : id.startsWith('set/') ? (q: Record<string, unknown>) => <SetView set={q.set as SetFile} defaults={q.defaults as never} models={MODELS as never} /> : MODELS[id]) as React.FC<Record<string, unknown>>; if (typeof C !== 'function') throw new Error('model.tsx needs one default export, a component');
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
// not Image.decode(): that can wait forever in a tab that is not in front
const bitmap = (d: string) => createImageBitmap(new Blob([Uint8Array.from(atob(d), (c) => c.charCodeAt(0))], { type: 'image/jpeg' }));
const b64 = async (b: Blob) => { const u = new Uint8Array(await b.arrayBuffer()); let s = ''; for (let i = 0; i < u.length; i += 32768) s += String.fromCharCode(...u.subarray(i, i + 32768)); return btoa(s); };

// exact size, corner by corner: a loose box around a turned part would say it sinks into the ground
const grow = (box: THREE.Box3, m: THREE.Mesh) => { const a = m.geometry.attributes.position, v = new THREE.Vector3(), i = m as THREE.InstancedMesh, M = new THREE.Matrix4(), n = i.isInstancedMesh ? i.count : 1; for (let k = 0; k < n; k++) { if (i.isInstancedMesh) { i.getMatrixAt(k, M); M.premultiply(m.matrixWorld); } else M.copy(m.matrixWorld); for (let q = 0; q < a.count; q++) box.expandByPoint(v.fromBufferAttribute(a, q).applyMatrix4(M)); } };

const shoot = async (id: string, props: object, file: string | undefined, glb: boolean, saved?: string) => {
  await preload((k) => (window as any).PHOTO_FILES[k]); const obj = await load(id, props, file); reset(); obj.updateWorldMatrix(true, true);
  const box = new THREE.Box3(); let triangles = 0, meshes = 0; const materials = new Set<string>();
  obj.traverse((o) => { const m = o as THREE.Mesh; if (!m.isMesh) return; const mt = (Array.isArray(m.material) ? m.material[0] : m.material) as THREE.Material; meshes++; materials.add(mt.uuid); const n = (m.geometry.index?.count ?? m.geometry.attributes.position.count) / 3; triangles += n * ((o as THREE.InstancedMesh).isInstancedMesh ? (o as THREE.InstancedMesh).count : 1); if (mt.blending !== THREE.AdditiveBlending) grow(box, m); });
  if (box.isEmpty()) throw new Error('nothing was drawn');
  const c = box.getCenter(new THREE.Vector3()), s = box.getSize(new THREE.Vector3()), R = s.length() / 2, sc = new THREE.Scene(); sc.environment = room; sc.environmentIntensity = 0.4; sc.background = new THREE.Color('#F3E6CF'); sc.add(obj);
  const sun = new THREE.DirectionalLight('#FFF3DC', 3); sun.position.copy(c).add(new THREE.Vector3(0.6, 1.1, 0.9).normalize().multiplyScalar(R * 6)); sun.target.position.copy(c); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.normalBias = R * 0.012; Object.assign(sun.shadow.camera, { left: -R * 1.6, right: R * 1.6, top: R * 1.6, bottom: -R * 1.6, near: R, far: R * 12 });
  const floor = new THREE.Mesh(new THREE.CircleGeometry(R * 14, 64), new THREE.MeshStandardMaterial({ color: '#D9BE92', roughness: 1 })); floor.rotation.x = -Math.PI / 2; floor.position.y = Math.min(box.min.y, 0) - R * 0.002; floor.receiveShadow = true; sc.add(sun, sun.target, floor, new THREE.HemisphereLight('#DDE8FF', '#C8A878', 1.3));
  const cam = new THREE.PerspectiveCamera(28, 1, R / 60, R * 80), who = person(); who.position.set(box.max.x + 0.45 + Math.min(R * 0.1, 1), Math.max(0, floor.position.y), c.z); who.visible = false; sc.add(who);
  const view = (az: number, el: number, k = 1, w = false) => { who.visible = w; const at = c.clone(), rr = w ? Math.max(R, new THREE.Box3(box.min.clone(), box.max.clone().max(new THREE.Vector3(who.position.x + 0.3, 1.7, 0))).getSize(new THREE.Vector3()).length() / 2) : R; if (w) { at.x = (box.min.x + who.position.x + 0.3) / 2; at.y = Math.max(c.y, 0.8); } if (k < 1) at.y += s.y * 0.1; const d = (rr / Math.sin((14 * Math.PI) / 180)) * k; cam.position.set(at.x + Math.sin(az) * Math.cos(el) * d, at.y + Math.sin(el) * d, at.z + Math.cos(az) * Math.cos(el) * d); cam.lookAt(at); gl.render(sc, cam); return canvas.toDataURL('image/jpeg', 0.86).split(',')[1]; };
  const views = [view(0.65, 0.28, 1.06), view(0, 0.1, 1, true), view(3.7, 0.28, 1.06), view(0.45, 0.16, 0.45)];
  const strip = document.createElement('canvas'); strip.width = 1440; strip.height = 480; const g = strip.getContext('2d')!;
  await Promise.all(views.slice(1).map(async (v, i) => { const im = await bitmap(v); g.drawImage(im, i * 480, 0, 480, 480); }));
  let drift: number | null = null; if (saved) { const px = async (d: string) => { const im = await bitmap(d); const s = Object.assign(document.createElement('canvas'), { width: 90, height: 90 }), q = s.getContext('2d')!; q.drawImage(im, 0, 0, 90, 90); return q.getImageData(0, 0, 90, 90).data; }; const [x, y] = await Promise.all([px(saved), px(views[0])]); let far = 0; for (let i = 0; i < x.length; i += 4) if (Math.abs(x[i] - y[i]) + Math.abs(x[i + 1] - y[i + 1]) + Math.abs(x[i + 2] - y[i + 2]) > 60) far++; drift = far / 8100; }
  let model: string | null = null; sc.remove(obj); if (glb && !file) model = await b64(new Blob([(await new GLTFExporter().parseAsync(plain(obj), { binary: true, maxTextureSize: 1024 })) as ArrayBuffer]));
  const r = (v: number) => Math.round(v * 1000) / 1000; return { preview: views[0], sheet: strip.toDataURL('image/jpeg', 0.84).split(',')[1], model, drift, size: s.toArray().map(r), lowest: r(box.min.y), triangles: Math.round(triangles), meshes, materials: materials.size };
};

// a whole set: its own camera, sky and sun, then a view from above and one from the side
const shootSet = async (set: SetFile, carries: string[], foot: Record<string, number>, defaults: object, glb: boolean, cast?: { people: Person[]; style: Style; drawn?: Look['look'] }) => {
  await preload((k) => (window as any).PHOTO_FILES[k]); const obj = await load('set/' + set.name, { set, defaults }); reset(); obj.updateWorldMatrix(true, true); let triangles = 0; const boxes: [string, THREE.Box3, boolean][] = [], all = new THREE.Box3();
  obj.traverse((o) => { const m = o as THREE.InstancedMesh; if (m.isMesh) triangles += ((m.geometry.index?.count ?? m.geometry.attributes.position.count) / 3) * (m.isInstancedMesh ? m.count : 1); if (o.userData.item) { const b = new THREE.Box3().setFromObject(o); all.union(b); const f = foot[o.userData.item], c = b.getCenter(new THREE.Vector3()); if (f) { b.min.x = c.x + (b.min.x - c.x) * f; b.max.x = c.x + (b.max.x - c.x) * f; b.min.z = c.z + (b.min.z - c.z) * f; b.max.z = c.z + (b.max.z - c.z) * f; } boxes.push([o.userData.item, b, o.userData.touch]); } });
  const clash: string[] = [], vol = (b: THREE.Box3) => { const s = b.getSize(new THREE.Vector3()); return s.x * s.y * s.z; }; const solid = boxes.filter(([n, , t]) => !t && !carries.includes(n)); solid.forEach(([n, a], i) => solid.slice(i + 1).forEach(([k, b]) => { const x = a.clone().intersect(b); if (!x.isEmpty() && vol(x) > 0.12 * Math.min(vol(a), vol(b))) { const c = x.getCenter(new THREE.Vector3()); clash.push(`${n} and ${k} are inside each other near x ${c.x.toFixed(1)}, z ${c.z.toFixed(1)}`); } }));
  const sc = new THREE.Scene(), at = new THREE.Vector3(...set.camera.at), from = new THREE.Vector3(...set.camera.from), reach = Math.min(70, Math.max(5, from.distanceTo(at) * 1.5)); sc.add(obj); if (cast?.drawn) restyle(obj, { look: cast.drawn, line: 0.012 });
  if (cast) { const d = at.clone().sub(from).setY(0).normalize(), side = new THREE.Vector3(-d.z, 0, d.x), far = set.inside ? 3.1 : 6, acts: Acting[] = [{ pose: 'talk', mouth: 'a' }, { pose: 'stand', turn: 'left', mouth: 'smile' }, { pose: 'shrug', turn: 'left', mouth: 'o', brow: 'up' }]; for (const [i, c] of cast.people.slice(0, 3).entries()) { await loadCutouts(c, [acts[i]], cast.style); const o = await load('cutout', { c, a: acts[i], style: cast.style }); o.position.copy(from).setY(0).addScaledVector(d, far + (i === 1 ? 0.4 : 0)).addScaledVector(side, (i - 1) * (set.inside ? 0.95 : 1.35)); o.rotation.y = Math.atan2(-d.x, -d.z); sc.add(o); obj.traverse((q) => { if (!q.userData.item) return; const b = new THREE.Box3().setFromObject(q), m = b.getCenter(new THREE.Vector3()), s = b.getSize(new THREE.Vector3()); if (Math.max(s.x, s.z) < 2.5 && Math.hypot(m.x - o.position.x, m.z - o.position.z) < 1.3) q.visible = false; }); } reset(); }
  sc.environment = room; sc.environmentIntensity = set.inside ? 0.55 : 0.4;
  const sky = document.createElement('canvas'); sky.width = 4; sky.height = 256; const q = sky.getContext('2d')!, gr = q.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, set.sky[0]); gr.addColorStop(0.62, set.sky[1]); q.fillStyle = gr; q.fillRect(0, 0, 4, 256); const tx = new THREE.CanvasTexture(sky); tx.colorSpace = THREE.SRGBColorSpace; sc.background = tx; if (set.haze) sc.fog = new THREE.Fog(set.haze.color, set.haze.near, set.haze.far);
  const sun = new THREE.DirectionalLight(set.sun.color ?? '#FFF1D8', set.sun.power ?? 3), mid = at.clone().lerp(from, 0.35); mid.y = 0; sun.position.set(...set.sun.from).normalize().multiplyScalar(reach * 3).add(mid); sun.target.position.copy(mid); sun.castShadow = true; sun.shadow.mapSize.set(4096, 4096); sun.shadow.normalBias = reach * 0.0012; Object.assign(sun.shadow.camera, { left: -reach, right: reach, top: reach, bottom: -reach, near: 1, far: reach * 6 }); sc.add(sun, sun.target, new THREE.HemisphereLight(set.sky[0], '#C8A878', set.sun.soft ?? 1.4));
  gl.setSize(1280, 720, false); const cam = new THREE.PerspectiveCamera(set.camera.fov ?? 40, 16 / 9, 0.05, 600), snap = (p: THREE.Vector3, l: THREE.Vector3) => { cam.position.copy(p); cam.lookAt(l); gl.render(sc, cam); return canvas.toDataURL('image/jpeg', 0.86).split(',')[1]; };
  const d = from.clone().sub(at), up = at.clone().add(new THREE.Vector3(d.x * 0.7, d.length() * (set.inside ? 1.1 : 0.9), d.z * 1.1)), side = at.clone().add(new THREE.Vector3(d.x * 0.35 - d.z * 0.55, d.y * 0.9, d.z * 0.7 + d.x * 0.3)), views = [snap(from, at), snap(up, at), snap(side, at)];
  const strip = document.createElement('canvas'); strip.width = 1600; strip.height = 450; const g = strip.getContext('2d')!; await Promise.all(views.slice(1).map(async (v, i) => g.drawImage(await bitmap(v), i * 800, 0, 800, 450)));
  let model: string | null = null; sc.remove(obj); if (glb) model = await b64(new Blob([(await new GLTFExporter().parseAsync(plain(obj), { binary: true, maxTextureSize: 512 })) as ArrayBuffer]));
  return { preview: views[0], sheet: strip.toDataURL('image/jpeg', 0.84).split(',')[1], model, items: boxes.length, kinds: new Set(boxes.map((b) => b[0])).size, triangles: Math.round(triangles), clash: clash.slice(0, 12) };
};
Object.assign(window, { shoot, shootSet });
