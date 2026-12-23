// The parts every body action is made of.
import type { Acting, Mouth, Pose } from './paper';

export type Fx = 'pow' | 'dust' | 'stars' | 'sweat' | 'tears' | 'puff' | 'lines' | 'hearts' | 'angry' | 'notes' | 'zzz' | 'sick' | 'idea' | 'touch' | 'flash' | 'boom' | 'clang' | 'smoke' | 'sparks' | 'water' | 'beam';
/** x is towards the other person, y is up (metres), rot in degrees leans the same way, tall squashes. */
export type Move = { x?: number; y?: number; rot?: number; tall?: number; front?: boolean; pose?: Pose; turn?: Acting['turn']; mouth?: Mouth; brow?: Acting['brow']; eyes?: Acting['eyes']; step?: 0 | 1; fx?: Fx };
export type Act = (q: number, way: 1 | -1, reach: number) => Move;

export const flip = (q: number, a = 8): 0 | 1 => (Math.floor(q * a) % 2) as 0 | 1, wag = (q: number, a = 8) => (flip(q, a) ? 1 : -1), side = (w: number): Acting['turn'] => (w > 0 ? 'right' : 'left'), to = (q: number, len: number) => Math.min(1, Math.max(0, q / len));
/** A blow: wind up, snap forward, hold the hit, step back. */
export const blow = (pose: Pose, near = 0.74): Act => (q, way, reach) => q < 0.13 ? { x: -0.08, rot: -14, pose: 'windup', turn: side(way), brow: 'angry', mouth: 'rest' } : q < 0.2 ? { x: Math.max(0, reach - near) * 0.6, rot: 10, pose, turn: side(way), brow: 'angry', mouth: 'shout', fx: 'lines' } : q < 0.55 ? { x: Math.max(0, reach - near), rot: 16, pose, turn: side(way), brow: 'angry', mouth: 'shout', front: true } : { x: Math.max(0, reach - near) * (1 - to(q - 0.55, 0.2)), turn: side(way), brow: 'angry' };
/** Down on the back: lifts off, lands, bounces once and stays there. */
export const drop = (far = 0.35): Act => (q, way) => q < 0.08 ? { x: 0.06, rot: 18, eyes: 'shut', mouth: 'shout', pose: 'cheer', fx: 'pow' } : q < 0.3 ? { x: (far - 0.8) * to(q, 0.3), y: 0.32, rot: 58, eyes: 'shut', mouth: 'shout', pose: 'cheer' } : q < 0.42 ? { x: far - 0.8, y: 0.34, rot: 90, eyes: 'shut', mouth: 'shout', pose: 'cheer', fx: 'puff' } : q < 0.5 ? { x: far - 0.76, y: 0.42, rot: 84, eyes: 'shut', mouth: 'o', pose: 'cheer', fx: 'puff' } : { x: far - 0.76, y: 0.32, rot: 90, eyes: 'x', mouth: 'o', pose: 'cheer', fx: 'stars' };

/** Goes through a list of poses, some a second. */
export const run = (q: number, a: number, ...p: Pose[]) => p[Math.floor(q * a) % p.length];
/** Two people doing a greeting step by step: each step has a pose, a height, and how long it takes. */
export const greet = (gap: number, ...steps: [Pose, number, number, Fx?][]): Act => (q, way, reach) => { const near = Math.max(0, reach / 2 - gap); let t = 0.14; if (q < t) return { x: near * to(q, t), turn: side(way) }; for (const [pose, y, len, fx] of steps) { if (q < (t += len)) return { x: near, y, pose, turn: side(way), fx: fx && way > 0 ? 'touch' : undefined, mouth: 'grin' }; } return { x: near * (1 - to(q - t, 0.2)), turn: side(way), mouth: 'grin' }; };
/** Swings what is in the hand: up, down, up, down. */
export const work = (a: number, up: Pose, down: Pose, lean = 16): Act => (q, way) => (flip(q, a) ? { pose: down, rot: lean, tall: 0.96, turn: side(way), mouth: 'm' } : { pose: up, rot: -6, turn: side(way), mouth: 'rest' });
