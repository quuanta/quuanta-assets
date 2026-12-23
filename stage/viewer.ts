// The turning 3D view on the gallery page.
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
export const show = async (box: HTMLElement, url: string) => {
  const g = (await new GLTFLoader().loadAsync(url)).scene, gl = new THREE.WebGLRenderer({ antialias: true }), sc = new THREE.Scene(), b = new THREE.Box3().setFromObject(g), c = b.getCenter(new THREE.Vector3()), R = b.getSize(new THREE.Vector3()).length() / 2;
  gl.toneMapping = THREE.ACESFilmicToneMapping; gl.setPixelRatio(Math.min(devicePixelRatio, 2)); sc.background = new THREE.Color('#F3E6CF'); sc.environment = new THREE.PMREMGenerator(gl).fromScene(new RoomEnvironment(), 0.04).texture; sc.environmentIntensity = 0.5;
  const sun = new THREE.DirectionalLight('#FFF3DC', 2.6); sun.position.set(R, R * 2, R * 1.5).add(c); sun.target.position.copy(c); sc.add(g, sun, sun.target, new THREE.HemisphereLight('#DDE8FF', '#C8A878', 1.2));
  const cam = new THREE.PerspectiveCamera(30, 1, R / 60, R * 60); cam.position.copy(c).add(new THREE.Vector3(0.6, 0.35, 0.8).normalize().multiplyScalar(R * 4)); const o = new OrbitControls(cam, gl.domElement); o.target.copy(c); o.autoRotate = !matchMedia('(prefers-reduced-motion: reduce)').matches; o.autoRotateSpeed = 1.6; o.addEventListener('start', () => (o.autoRotate = false));
  const fit = () => { const w = box.clientWidth, h = box.clientHeight; gl.setSize(w, h); cam.aspect = w / h; cam.updateProjectionMatrix(); }; box.replaceChildren(gl.domElement); fit(); const ro = new ResizeObserver(fit); ro.observe(box); gl.setAnimationLoop(() => { o.update(); gl.render(sc, cam); });
  return () => { ro.disconnect(); gl.setAnimationLoop(null); o.dispose(); g.traverse((x) => (x as THREE.Mesh).geometry?.dispose()); gl.dispose(); gl.forceContextLoss(); };
};
