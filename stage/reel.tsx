// Runs in a browser. Draws the pictures of a reel, one by one: the set, the paper people, their mouths and the captions.
import React, { useLayoutEffect } from 'react';
import * as THREE from 'three';
import { createRoot, extend, flushSync } from '@react-three/fiber';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { FullScreenQuad } from 'three/examples/jsm/postprocessing/Pass.js';
import { MODELS } from 'virtual:models';
import { preload } from '../kit/photos';
import { rnd } from '../kit/core';
import { SetFile, SetView } from '../kit/sets';
import { restyle } from '../kit/style';
import { Acting, FOOT, H as PH, Mouth, Person, Pose, Style, TALL, W as PW } from '../kit/paper';
import { cutoutTexture, dropCutouts, loadCutouts } from '../kit/cutout';

type Line = { by: string; a: number; b: number; chars: [string, number, number][]; words: { w: string; a: number; b: number }[] };
type Folk = { who: string; at: [number, number]; pose?: Pose; turn?: Acting['turn']; mood?: Acting['brow']; mouth?: Mouth; look?: [number, number]; enter?: 'left' | 'right' };
type Shot = { set: SetFile; spot: [number, number]; face: number; people: Folk[]; size: 'wide' | 'medium' | 'close'; move: 'push' | 'pull' | 'left' | 'right' | 'still'; blur: number; whipIn: number; whipOut: number; text: string; first: number; frames: number; lines: Line[] };
type Job = { shots: Shot[]; people: Record<string, Person>; look: Style & { scene?: 'soft' | 'outline' | 'flat' }; defaults: Record<string, object>; fps: number; w: number; h: number; captions: boolean; accent: string };

extend(THREE as never);
const canvas = document.createElement('canvas'), gl = new THREE.WebGLRenderer({ canvas, antialias: false, preserveDrawingBuffer: true }), room = new THREE.PMREMGenerator(gl).fromScene(new RoomEnvironment(), 0.04).texture;
let job: Job, live: { i: number; sc: THREE.Scene; dolls: THREE.Mesh[] } | null = null;
class Safe extends React.Component<{ fail: (e: Error) => void; children?: React.ReactNode }> { static getDerivedStateFromError() { return {}; } state = {}; componentDidCatch(e: Error) { this.props.fail(e); } render() { return this.props.children; } }
const Ready: React.FC<{ done: (g: THREE.Group) => void; children?: React.ReactNode }> = ({ done, children }) => { const r = React.useRef<THREE.Group>(null); useLayoutEffect(() => done(r.current!), []); return <group ref={r}>{children}</group>; };
const build = async (set: SetFile) => { const root = createRoot(document.createElement('canvas')); await root.configure({ frameloop: 'never', size: { width: 8, height: 8, top: 0, left: 0 }, gl: () => gl as never }); return new Promise<THREE.Group>((ok, no) => { flushSync(() => { root.render(<Safe fail={no}><Ready done={ok}><SetView set={set} defaults={job.defaults} models={MODELS as never} t={1} /></Ready></Safe>); }); }); };

const SOUND: Record<string, Mouth> = { m: 'm', b: 'm', p: 'm', f: 'f', v: 'f', a: 'a', i: 'a', h: 'a', o: 'o', u: 'u', w: 'u', q: 'u', l: 'l' };
const world = (s: Shot, x: number, z: number) => new THREE.Vector3(s.spot[0] + Math.cos(s.face) * x + Math.sin(s.face) * z, 0, s.spot[1] - Math.sin(s.face) * x + Math.cos(s.face) * z);
/** What someone is doing at time t. Drawings change 15 times a second and snap: nothing glides. */
const acting = (s: Shot, p: Folk, k: number, t: number): Acting => {
  const now = Math.floor(t * 15) / 15, line = s.lines.find((l) => l.by === p.who && now >= l.a - 0.04 && now < l.b), blink = (now + rnd(k + 3) * 3) % 3.4 < 0.13; let mouth: Mouth = p.mouth ?? (p.mood === 'worried' ? 'sad' : p.mood === 'angry' ? 'rest' : 'smile'), pose = p.pose ?? 'stand';
  if (line) { const c = line.chars.find(([, a, b]) => now + 0.03 >= a && now + 0.03 < b)?.[0].toLowerCase() ?? ' '; mouth = /[^\p{L}\p{N}]/u.test(c) ? 'rest' : SOUND[c] ?? 'e'; if (/!/.test(line.chars.at(-1)?.[0] ?? '') && (mouth === 'a' || mouth === 'o')) mouth = 'shout'; const said = line.words.filter((w) => w.a <= now).length, beat = Math.floor(said / 4) % 3; pose = [p.pose && p.pose !== 'stand' ? p.pose : 'talk', 'talk', 'shrug'][beat] as Pose; if (beat === 1 && p.turn && p.turn !== 'front') pose = 'point'; }
  if (p.enter && t < 0.7) pose = 'walk'; return { mouth, pose, turn: p.turn ?? 'front', brow: p.mood ?? 'calm', ...(blink && !line ? { blink: true } : {}), ...(p.look ? { look: p.look } : {}), ...(pose === 'walk' ? { step: (Math.floor(t * 7.5) % 2) as 0 | 1 } : {}) };
};
const frameOf = (s: Shot) => { const xs = s.people.map((p) => p.at[0]), span = xs.length ? Math.max(...xs) - Math.min(...xs) : 0, mid = xs.length ? (Math.max(...xs) + Math.min(...xs)) / 2 : 0, need = (s.people.length ? span + (s.people.length > 1 ? 1.2 : 1.36) : 2.6) * { wide: 1.32, medium: 1, close: 0.66 }[s.size]; return { dist: need / (2 * Math.tan((21 * Math.PI) / 180) * (job.w / job.h)), mid }; };
const place = (s: Shot, t: number, cam: THREE.PerspectiveCamera) => { const { dist, mid } = frameOf(s), u = Math.min(1, t / Math.max(2, s.frames / job.fps)), k = s.move === 'push' ? 1.05 - 0.11 * u : s.move === 'pull' ? 0.94 + 0.12 * u : 1, side = (s.move === 'left' ? 1 : s.move === 'right' ? -1 : 0) * dist * 0.1 * (0.5 - u), tall = Math.max(0, ...s.people.map((p) => job.people[p.who].height ?? 1.75)) || 1.7, aim = s.size === 'close' ? tall * 0.66 : s.size === 'wide' ? tall * 0.62 : tall * 0.5; cam.position.copy(world(s, mid + side, dist * k)).setY(aim + (s.size === 'wide' ? 0.55 : 0.18)); cam.lookAt(world(s, mid + side * 0.3, 0).setY(aim)); 
  // a fast swing of the camera from one place to the next
  const D = s.frames / job.fps, a = Math.max(0, 1 - t / 0.24) ** 3 * s.whipIn, b = Math.max(0, 1 - (D - t) / 0.16) ** 3 * s.whipOut; if (a || b) cam.rotateOnWorldAxis(UP, (a - b) * 0.55);
  cam.updateMatrixWorld(); return dist * k; };
const UP = new THREE.Vector3(0, 1, 0);

// The film look. Each picture is the average of many, taken from slightly different points on the lens (soft background) and
// slightly different moments (motion blur). People stand where the lens is sharp.
const V = 'varying vec2 v; void main(){ v = uv; gl_Position = vec4(position.xy, 0., 1.); }';
const lens = () => {
  const shot = new THREE.FramebufferTexture(job.w, job.h), sum = new THREE.WebGLRenderTarget(job.w, job.h, { type: THREE.HalfFloatType, depthBuffer: false });
  const add = new FullScreenQuad(new THREE.ShaderMaterial({ uniforms: { p: { value: shot }, k: { value: 1 } }, vertexShader: V, fragmentShader: 'varying vec2 v; uniform sampler2D p; uniform float k; void main(){ gl_FragColor = vec4(pow(texture2D(p, v).rgb, vec3(2.2)) * k, 1.); }', blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, depthTest: false, depthWrite: false }));
  const show = new FullScreenQuad(new THREE.ShaderMaterial({ uniforms: { p: { value: sum.texture } }, vertexShader: V, fragmentShader: 'varying vec2 v; uniform sampler2D p; void main(){ gl_FragColor = vec4(pow(texture2D(p, v).rgb, vec3(1. / 2.2)), 1.); }', depthTest: false, depthWrite: false }));
  return (s: Shot, sc: THREE.Scene, cam: THREE.PerspectiveCamera, t: number, at: (t: number) => void) => {
    gl.setRenderTarget(sum); gl.setClearColor(0, 0); gl.clear(); gl.setRenderTarget(null); const wide = { wide: 9, medium: 15, close: 22 }[s.size] * (job.h / 1920) * s.blur, D = s.frames / job.fps, N = (s.whipIn && t < 0.26) || (s.whipOut && t > D - 0.2) ? 60 : 24; (add.material as THREE.ShaderMaterial).uniforms.k.value = 1 / N;
    for (let n = 0; n < N; n++) {
      const u = t + (((n + 0.5) / N - 0.5) * 0.7) / job.fps, r = Math.sqrt((((n * 7) % N) + 0.5) / N), a = ((n * 7) % N) * 2.39996; at(Math.max(0, u)); const d = place(s, Math.max(0, u), cam); cam.updateProjectionMatrix();
      const P = cam.projectionMatrix.elements, open = (wide * 2 * d) / (P[5] * job.h), x = Math.cos(a) * r * open, y = Math.sin(a) * r * open; cam.translateX(x); cam.translateY(y); P[8] = (-P[0] * x) / d + ((n * 0.7549) % 1 - 0.5) * 2 / job.w; P[9] = (-P[5] * y) / d + ((n * 0.5698) % 1 - 0.5) * 2 / job.h; cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert(); cam.updateMatrixWorld();
      gl.render(sc, cam); gl.copyFramebufferToTexture(shot); gl.autoClear = false; gl.setRenderTarget(sum); add.render(gl); gl.setRenderTarget(null); gl.autoClear = true;
    }
    show.render(gl); (window as unknown as { calls: number }).calls = gl.info.render.calls;
  };
};
let film: ReturnType<typeof lens>;

/** Joins all still parts that share a material into one, so a dense scene draws many times faster. */
const join = (root: THREE.Object3D) => {
  root.updateWorldMatrix(true, true); const groups = new Map<string, THREE.Mesh[]>();
  const walk = (o: THREE.Object3D) => { if (!o.visible) return; const m = o as THREE.Mesh; if (m.isMesh && !(m as THREE.InstancedMesh).isInstancedMesh && !(m as THREE.SkinnedMesh).isSkinnedMesh && !Array.isArray(m.material) && !m.material.transparent && !m.renderOrder && !Object.keys(m.geometry.morphAttributes).length && m.matrixWorld.determinant() > 0) { const k = [m.material.uuid, m.castShadow, m.receiveShadow, !!m.geometry.index, m.geometry.drawRange.count, ...Object.entries(m.geometry.attributes).map(([n, a]) => n + a.itemSize + a.array.constructor.name + a.normalized).sort()].join('|'); if (m.geometry.drawRange.count === Infinity) groups.set(k, [...(groups.get(k) ?? []), m]); } o.children.forEach(walk); }; walk(root);
  for (const L of groups.values()) { if (L.length < 2) continue; const parts = L.map((m) => m.geometry.clone().applyMatrix4(m.matrixWorld)), one = mergeGeometries(parts); parts.forEach((p) => p.dispose()); if (!one) continue; const m = new THREE.Mesh(one, L[0].material); m.castShadow = L[0].castShadow; m.receiveShadow = L[0].receiveShadow; m.userData.keep = true; root.parent!.add(m); L.forEach((x) => x.layers.disableAll()); }
};
const open = async (i: number) => {
  if (live?.i === i) return live; const s = job.shots[i], set = s.set, obj = await build(set), sc = new THREE.Scene(); if (live) live.sc.traverse((o) => { const m = o as THREE.Mesh; if (m.isMesh) m.geometry.dispose(); });
  gl.setPixelRatio(1); gl.setSize(job.w, job.h, false); gl.shadowMap.enabled = true; gl.shadowMap.type = THREE.PCFSoftShadowMap; gl.shadowMap.autoUpdate = false; gl.toneMapping = THREE.ACESFilmicToneMapping; gl.toneMappingExposure = 0.98; if (job.look.scene && job.look.scene !== 'soft') restyle(obj, { look: job.look.scene, line: 0.012 });
  sc.add(obj); sc.environment = room; sc.environmentIntensity = set.inside ? 0.55 : 0.4; const sky = document.createElement('canvas'); sky.width = 4; sky.height = 256; const q = sky.getContext('2d')!, gr = q.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, set.sky[0]); gr.addColorStop(0.62, set.sky[1]); q.fillStyle = gr; q.fillRect(0, 0, 4, 256); const tx = new THREE.CanvasTexture(sky); tx.colorSpace = THREE.SRGBColorSpace; sc.background = tx; if (set.haze) sc.fog = new THREE.Fog(set.haze.color, set.haze.near, set.haze.far);
  const mid = world(s, 0, -4), reach = set.inside ? 9 : 26, sun = new THREE.DirectionalLight(set.sun.color ?? '#FFF1D8', set.sun.power ?? 3); sun.position.set(...set.sun.from).normalize().multiplyScalar(reach * 3).add(mid); sun.target.position.copy(mid); sun.castShadow = true; sun.shadow.mapSize.set(4096, 4096); sun.shadow.normalBias = reach * 0.0012; Object.assign(sun.shadow.camera, { left: -reach, right: reach, top: reach, bottom: -reach, near: 1, far: reach * 6 }); sc.add(sun, sun.target, new THREE.HemisphereLight(set.sky[0], '#C8A878', set.sun.soft ?? 1.4));
  // nothing small may stand inside a person, or between them and the camera
  const { dist, mid: cx } = frameOf(s), eye = world(s, cx, dist); obj.updateWorldMatrix(true, true); obj.traverse((o) => { if (!o.userData.item || o.userData.keep) return; const b = new THREE.Box3().setFromObject(o), m = b.getCenter(new THREE.Vector3()).setY(0), z = b.getSize(new THREE.Vector3()), r = Math.max(z.x, z.z); if (r > 3 && b.min.y > 1.2) return; for (const p of s.people) { const w = world(s, ...p.at), near = new THREE.Line3(w, eye).closestPointToPoint(m, true, new THREE.Vector3()).distanceTo(m); if (r < 3 && near < 0.55 + r / 2) o.visible = false; } if (r < 6 && m.distanceTo(eye) < 0.8 + r / 2) o.visible = false; });
  join(obj); const dolls = s.people.map((p) => { const c = job.people[p.who], u = (c.height ?? 1.75) / TALL, m = new THREE.Mesh(new THREE.PlaneGeometry(PW * u, PH * u).translate(0, (FOOT - PH / 2) * u, 0), new THREE.MeshBasicMaterial({ alphaTest: 0.5, side: THREE.DoubleSide, toneMapped: false, fog: false })); m.castShadow = true; m.rotation.y = s.face; sc.add(m); return m; });
  return (live = { i, sc, dolls });
};
const out = new OffscreenCanvas(8, 8), g = out.getContext('2d')!, FONT = '"Arial Black", "Helvetica Neue", Arial, "Liberation Sans", sans-serif';
const write = (text: string, x: number, y: number, size: number, color: string) => { g.font = `900 ${size}px ${FONT}`; g.lineJoin = 'round'; g.lineWidth = size * 0.24; g.strokeStyle = '#120C0A'; g.strokeText(text, x, y); g.fillStyle = color; g.fillText(text, x, y); };
const fold = (text: string, size: number, wide: number) => { g.font = `900 ${size}px ${FONT}`; const L: string[] = []; for (const w of text.split(/\s+/)) { const j = L.length ? L[L.length - 1] + ' ' + w : w; if (L.length && g.measureText(j).width <= wide) L[L.length - 1] = j; else L.push(w); } return L; };
const captions = (s: Shot, t: number) => {
  g.textBaseline = 'middle'; g.textAlign = 'center';
  if (s.text) { const pop = Math.min(1, t / 0.12), z = Math.round(job.w * 0.092), L = fold(s.text, z, job.w * 0.86); g.save(); g.translate(job.w / 2, job.h * 0.17); g.scale(0.8 + 0.2 * pop, 0.8 + 0.2 * pop); L.forEach((l, i) => write(l, 0, i * z * 1.12, z, '#FFFFFF')); g.restore(); }
  const line = job.captions && s.lines.find((l, i) => t >= l.a - 0.05 && t < (s.lines[i + 1]?.a ?? l.b + 0.2)); if (!line) return;
  // a few words at a time, cut where the sentence breathes; the spoken word lights up
  const G: Line['words'][] = [[]]; for (const w of line.words) { const c = G[G.length - 1]; c.push(w); if (c.length >= 4 || c.map((x) => x.w).join(' ').length > 17 || /[.,!?;:]$/.test(w.w)) G.push([]); } G.forEach((x, i) => { const y = G[i - 1]; if (x.length === 1 && y?.length && !/[.!?]$/.test(y[y.length - 1].w) && [...y, ...x].map((w) => w.w).join(' ').length < 27) { y.push(...x); x.length = 0; } }); const c = [...G].reverse().find((x) => x.length && x[0].a <= t + 0.03) ?? G[0]; let z = Math.round(job.w * 0.076); g.font = `900 ${z}px ${FONT}`; const gap = z * 0.32, wide = (x: Line['words']) => x.reduce((q, w) => q + g.measureText(w.w).width, 0) + gap * (x.length - 1); if (wide(c) > job.w * 0.86) { z = Math.floor((z * job.w * 0.86) / wide(c)); g.font = `900 ${z}px ${FONT}`; }
  let x = (job.w - wide(c)) / 2; g.textAlign = 'left'; c.forEach((w, i) => { const on = t >= w.a && (i === c.length - 1 || t < c[i + 1].a); write(w.w, x, job.h * 0.765, z, on ? job.accent : '#FFFFFF'); x += g.measureText(w.w).width + gap; });
};
const reelFrames = async (i: number, frames: number[]) => {
  if (!job) { job = await (await fetch('/job.json')).json(); await preload('/kit/photos'); out.width = job.w; out.height = job.h; }
  
  const { sc, dolls } = await open(i); film ??= lens(); const s = job.shots[i], cam = new THREE.PerspectiveCamera(42, job.w / job.h, 0.05, 600), all = s.people.map((p, k) => frames.map((f) => acting(s, p, k, (f - s.first) / job.fps)));
  await Promise.all(s.people.map((p, k) => loadCutouts(job.people[p.who], [...new Map(all[k].map((a) => [JSON.stringify(a), a])).values()], job.look, 1.6))); let was = '';
  for (const [n, f] of frames.entries()) { const t = (f - s.first) / job.fps; s.people.forEach((p, k) => { const a = all[k][n], m = dolls[k], mat = m.material as THREE.MeshBasicMaterial, tex = cutoutTexture(job.people[p.who], a, job.look); if (mat.map !== tex) { mat.map = tex; mat.needsUpdate = true; } const hop = a.pose !== all[k][Math.max(0, n - 3)].pose && !p.enter ? 0.028 : 0; m.userData.hop = hop; });
    const at = (u: number) => s.people.forEach((p, k) => { const go = p.enter ? Math.max(0, 1 - u / 0.7) : 0; dolls[k].position.copy(world(s, p.at[0] + (p.enter === 'left' ? -1 : 1) * go * 2.4, p.at[1])).setY(go > 0 ? Math.abs(Math.sin(u * 23.5)) * 0.05 : dolls[k].userData.hop); }); at(t);
    const now = s.people.map((_, k) => all[k][n].pose + dolls[k].position.x.toFixed(2) + dolls[k].position.y).join(); if (now !== was) { gl.shadowMap.needsUpdate = true; was = now; } film(s, sc, cam, t, at); g.drawImage(canvas, 0, 0); captions(s, t); const r = await fetch('/frame/' + f, { method: 'POST', body: await out.convertToBlob({ type: 'image/jpeg', quality: 0.93 }) }); if (!r.ok) throw new Error('a picture could not be saved'); }
  dropCutouts();
};
Object.assign(window, { reelFrames });
