// Real sound effects, made by ElevenLabs from a description and kept in my-sounds, so each is paid for once.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const NAMES = {
  punch: ['Cartoon punch landing on a body, meaty short thump with a cloth snap, close and dry', 0.6], slap: ['Sharp open hand slap, one hit, close and dry', 0.5], thud: ['A person falls on dusty ground, heavy body thud with a little grit', 0.9], whoosh: ['Soft quick air swish of a camera move, gentle, low, no impact', 0.6], pop: ['Small soft paper pop, one light pluck, friendly', 0.5], step: ['One footstep on gritty ground', 0.5], bang: ['Single gunshot outdoors with a short echo', 1.2], boom: ['Deep explosion in the distance with falling dirt', 2], click: ['One small mechanical click', 0.5], clang: ['Metal hits metal once, short ring', 0.9], sizzle: ['Meat sizzling on a hot grill', 1.5], buzz: ['Electric tool buzzing briefly', 1], spray: ['Short spray can hiss', 0.8], beep: ['Old mobile phone gets a text message, two short beeps', 0.9],
};
export const AIRS = { wind: 'Open dry African landscape, soft wind over grass, a few birds far away, calm field recording', street: 'Busy African city street, people talking and laughing in the distance, minibus engines, a few hoots, footsteps, field recording', room: 'Quiet busy office, soft murmur of people, chairs, keyboards, air conditioner hum', night: 'African town at night, crickets, a dog barking far away, distant traffic, field recording', sea: 'Harbour, gentle waves on a quay, seagulls, a far ship horn' };
/** what is a known name or a description in words. Gives the path of a ready wav, or null when it could not be made. */
export const realSound = async (what, secs, loop, { ff, sh, key, dir, say }) => {
  const [text, long] = NAMES[what] ?? [what, secs || 1.5], body = { text: text + (loop ? '. No music, no clear speech' : '. No music, no voice over'), duration_seconds: Math.min(30, Math.max(0.5, long)), prompt_influence: loop ? 0.35 : 0.55, ...(loop ? { loop: true, model_id: 'eleven_text_to_sound_v2' } : {}) }, f = path.join(dir, crypto.createHash('sha256').update(JSON.stringify(body)).digest('hex').slice(0, 16) + '.wav'); if (fs.existsSync(f)) return f; if (!key) return null;
  try { console.log(`sound: ${text.slice(0, 70)}`); const r = await say('https://api.elevenlabs.io/v1/sound-generation?output_format=mp3_44100_128', { 'xi-api-key': key }, body); fs.mkdirSync(dir, { recursive: true }); const raw = f.replace('.wav', '.mp3'); fs.writeFileSync(raw, Buffer.from(await r.arrayBuffer()));
    // effects start at once and are all equally loud; places keep their loop
    sh(ff, ['-y', '-v', 'error', '-i', raw, '-af', loop ? 'loudnorm=I=-24:TP=-3:LRA=11,aresample=48000' : `silenceremove=start_periods=1:start_threshold=-42dB,loudnorm=I=-14:TP=-1:LRA=11,aresample=48000,afade=t=out:st=${Math.max(0.1, long - 0.12)}:d=0.12`, '-ac', '2', f]); fs.rmSync(raw, { force: true }); return f; } catch (e) { console.log(`  not made (${String(e.message ?? e).slice(0, 120)}). Using the built-in sound`); return null; }
};
