// Real surface photos (kit/photos). Use one with photo('concrete_pavement') as the picture of a tm() material.
import * as THREE from 'three';
export const PHOTOS = ['concrete_pavement', 'corrugated_iron_02', 'painted_plaster_wall', 'asphalt_02', 'brick_pavement_02', 'rusty_corrugated_iron', 'red_laterite_soil_stones', 'Facade001', 'Facade006', 'Facade018A', 'Facade020A', 'Facade022A'];
const loaded = new Map<string, THREE.Texture>();
/** Call once and wait for it before drawing. where = the address of the kit/photos folder in your project, or a function that gives the address of one photo. */
export const preload = async (where: string | ((name: string) => string) = 'kit/photos') => { const load = new THREE.TextureLoader(); await Promise.all(PHOTOS.filter((k) => !loaded.has(k)).map(async (k) => { const t = await load.loadAsync(typeof where === 'string' ? `${where}/${k}.jpg` : where(k)); t.name = k; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; loaded.set(k, t); })); };
export const photo = (name: string) => { const t = loaded.get(name); if (!t) throw new Error(`Photo "${name}" is not loaded. Run preload() first, or add it to PHOTOS.`); return t; };
