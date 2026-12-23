# Make a reel

One script in, one finished vertical video out: voices, moving mouths, scene, captions and sound, with soft backgrounds and real motion blur. It runs on your own computer, with your own characters and your own voice key.

**You need:** [Node](https://nodejs.org) 22.18 or newer, Google Chrome, and an AI assistant that can run commands on your computer, such as Claude Code or Codex.

**Say this to it:**

```
Get https://github.com/quuanta/quuanta-assets, read REELS.md and make me a reel about: <your topic>
```

## Connect a voice

`reel new` makes a file called `.env` in this folder. Open it yourself and paste one key after the `=`. Never paste a key into a chat. Git ignores the file.

| Service | Line in `.env` |
| --- | --- |
| [ElevenLabs](https://elevenlabs.io/app/settings/api-keys) | `ELEVENLABS_API_KEY=` |
| [OpenAI](https://platform.openai.com/api-keys) | `OPENAI_API_KEY=` |
| None | leave both empty: your computer's own voice speaks. Free, good for a first try |
| Any other service, or your own voice | save the sound file next to `reel.json` and write `"audio": "line1.mp3"` on that line |

The service charges your account for what it speaks. A line is only made again when its words or voice change.

## The video is the answer

When someone asks for a reel, they get a finished mp4 that `reel make` made here. Nothing else counts.

- **No substitutes.** Never use your own video or image generator, a slideshow or a stock clip instead, and never call something this library's work when it isn't.
- **No homework.** A zip, a script or "run this on your computer" is not a reel. Run it yourself, look at the pictures, then hand over the video file.
- **Blocked? Work through this list first.** Nothing here needs a local web server or a graphics chip.
  1. No Chrome: `npx playwright install chromium`, or set `CHROME` to any Chrome, Chromium or Edge you find.
  2. No ffmpeg: `npm install --no-save ffmpeg-static`.
  3. No graphics chip: it switches to `--light` by itself. The look stays the same and it is many times faster.
  4. Stopped by a time limit: run `reel make` again. Finished pictures are kept, so it carries on.
  5. No voice key: the computer's own voice speaks. On Linux, install `espeak-ng`.
- **Still stuck?** Say which command failed and paste its exact error, in two sentences. Don't dress it up as a success.
- **Do the whole topic.** "A tourist shares their trip" means one real country and the whole trip: arriving, the road, the food, the people, the thing that went wrong. Five stock scenes with new captions is not that.
- **Don't boast.** Show the video and say what is in it.

## For the assistant

1. First time: `npm ci`, then set up the characters with [ONBOARDING.md](ONBOARDING.md). If the person is in a hurry, `node tools/assets.mjs start` gives a ready cast.
2. `node tools/assets.mjs reel new <name>` makes `my-reels/<name>/reel.json` with a working example, and `.env`. Ask the person to put their key in `.env` themselves. Never ask for a key in chat, and never open, print or commit that file.
3. Write the script (below). Read it to the person before you spend their voice credits.
4. **Make it belong to this story** (next section): its people and their clothes, its places, its actions, its things.
5. `node tools/assets.mjs reel look <name>` draws one picture of each shot in a few seconds, free. Open `look.jpg`. Fix anything hidden, cut off or in the wrong place, and every line under `TOO STILL`, `PLAIN CLOTHES` and `NOT MADE FOR THIS STORY`. `reel strip <name> 3` shows twelve moments of shot 3, to judge how it moves.
6. `node tools/assets.mjs reel voices` lists voices. Choose one that suits each person.
7. `node tools/assets.mjs reel make <name>` makes `my-reels/<name>/<name>.mp4`, and `cover.jpg`. Look at two pictures for every second of it before you show it: if neighbours look the same, add action and make it again. Shots you did not change are not drawn again.
8. `node tools/assets.mjs reel give` lists what this reel adds to the library. Send it in (see "Give back").
9. Post the video only when the person says so.

If it says ffmpeg is missing: `npm install --no-save ffmpeg-static`.

## Make it belong to the story

Stock people in a stock street make every video look the same. For every reel:

**People.** Give each person in the script their own file in `my-reels/<name>/cast/`: `otieno.json`, not "worker". Age, build, face, hair, voice. Same format as `my-cast/`.

**Clothes.** The biggest rule after the script. Dress each person for their job, place, year, weather and what is happening to them, so a viewer knows who they are with the sound off. A builder has boots, a tool belt and dirt. A grandmother in a Kenyan village has a headscarf, beads and a printed wrap. Look at photos of real people in that place and year first. Every person needs at least three things that say who they are, and no two people dress alike. `reel jobs` dresses 86 trades in every industry, from pilot and nurse to miner, farmer and welder: write `"job": "nurse"` in the person's file, then change what makes them this person. `reel clothes` lists 30 tops, 15 cloth patterns, hats, shoes and things to wear. A garment that is missing is added to `kit/paper.ts`.

```json
{ "role": "market seller, Thika", "top": "apron", "topColor": "#F0C040", "pattern": "kitenge", "print": "#C8322A", "second": "#2E7A5A",
  "bottom": "wrap", "bottomColor": "#7A2E4A", "bottomPattern": "kanga", "wear": ["moneybelt"], "shoeStyle": "sandals", "hair": { "style": "scarf", "color": "#E2602F" } }
```

**Places.** Put a changed copy of a ready set in `my-reels/<name>/sets/`: other signs, colours, vehicles, trees and light, in the language and money of the place.

```json
{ "from": "open-market", "remove": ["palm-tree"], "change": [{ "use": "minibus", "n": 1, "props": { "sign": "THIKA - NAIROBI" } }], "items": [{ "use": "acacia-tree", "at": [-9, -21] }] }
```

Ready places include an airport, a hospital ward, a classroom, a factory, a farm, a building site, a harbour, streets, shops, homes and an office. The full list is in [ASSETS.md](ASSETS.md).

**Actions.** Cut-out people move like cut-outs: stiff bodies that tip, hop, waddle and snap from pose to pose, never gliding or bending smoothly. A hit is a wind-up, a snap, a held pose with a burst, then the body on the ground. Use whole-body acts, not only arm poses:

```json
"do": [{ "on": "robbed", "act": "punch", "to": "kamau" }, { "on": "cash", "act": "steal", "to": "kamau" }]
```

`to` is the other person. They answer by themselves: they reel back, fall, get lifted or shake hands, and what they held changes hands. The sound comes with it. `reel acts` lists more than 330: fights, weapons, falls, throws, travel, the work of every industry, feelings, greetings, dances and rituals. Pick the greeting, dance or ritual of that place. If the act you need is missing, invent it (below).

**Weapons, both sides.** One line plays the attacker and the victim. `shoot` draws, fires with a flash and a kick, and the other person is hit and falls. `holdup` puts their hands up, `swordfight` clashes both blades, `arrest` cuffs them. Give the attacker something to hold that fits: pistols, rifles, bows, blades, clubs, bombs. It stays cartoon: no blood.

```json
{ "on": "fired", "act": "shoot", "to": "guard", "miss": true }
{ "on": "charged", "act": "spearthrow", "to": "guard", "answer": "shieldup" }
```

**Throws.** Anything in the hand can fly: `toss` is caught, `pitch` and `hurl` hit, `lob` goes high, `skim` stays low, `makeitrain` throws many. Add `"times": 3, "every": 0.5` to repeat it, and `"answer"` to choose what the other person does: `catchit`, `duck`, `splat`, `blasted`.

**Invent your own.** No list has everything. A reel can bring its own moves and its own things to hold, in `reel.json` or as files in its `moves/` and `things/` folders:

```json
"moves": { "startbike": { "loop": true, "steps": [
  { "for": 0.2, "pose": "low", "y": 0.1, "rot": -6 },
  { "for": 0.15, "pose": "low", "tall": 0.9, "rot": 8, "mouth": "shout", "fx": "smoke" } ] } },
"things": { "kite": { "grip": "tool", "draw": "<path d='M0 -110L40 -70L0 -30L-40 -70Z' fill='#D8402E' stroke='#1A1210' stroke-width='5'/>" } }
```

A move is a row of held poses, each with `for` (seconds), and any of `x`, `y` (metres), `rot` (degrees), `tall`, `wide`, `pose`, `mouth`, `eyes`, `brow` and `fx` (`dust`, `lines`, `burst`, `flash`, `boom`, `smoke`, `sparks`, `water`...). A thing is drawn round the hand at 0,0, up is minus. `grip` is `tool`, `gun`, `long`, `flat`, `palm`, `big` or `hang`. Use them like any other: `"act": "startbike"`, `"hold": "kite"`. Good ones belong in the library too.

**Faces.** Set a `mood` whenever something changes for a person. Nobody smiles in a fight, a robbery or a loss unless the script says so. Fighters and people in pain clench their teeth by themselves, and a target looks shocked before a slow attack lands. After an attack the attacker turns angry, the victim hurt, and people who see it shocked, unless you write another mood.

**Hands.** Things are held, not stuck on. Small loose things lie in a cupped hand, tools and bottles are gripped with the fingers round them, big things need both hands and the body leans back. An act brings its own tool (`weld` a torch, `hoeing` a hoe, `shoot` a pistol) unless `hold` says otherwise. 128 things are ready. A new one needs a `grip` that fits.

## Give back

This library gets better because every reel adds to it. **Each reel makes at least one new 3D asset its story needs, and improves at least one it uses.** Look at photos of the real thing before you draw, and never use a plain box. `reel give` shows what you have. Then follow [CONTRIBUTING.md](CONTRIBUTING.md) to check it and, once the person agrees, send it in. Their characters, script and voices stay private: `my-cast/` and `my-reels/` are never sent.

## Write a script people finish

- **One surprising true thing**, told through people. Check the facts, and keep the source.
- **The first line is the surprise.** No greeting, no "did you know".
- **20 to 45 seconds**, 6 to 12 shots, one idea per shot. A new picture every 2 to 4 seconds.
- **What happened, why it matters, what to do with it.**
- **Short spoken sentences.** Read them out loud.
- **Nobody stands still.** Something happens at least every 2 seconds: someone walks in or runs off, changes pose or face on the exact word, or a thing pops up. Give everyone in the picture something to do, not only the one speaking. `reel look` lists the moments where nothing happens; fix all of them before you make voices.
- **Act the sentence out.** "A man gets robbed" is a thief running through with the cash, not a sad man standing there.
- **Show it.** If the words say orange, there is an orange in the picture.
- **People only move their mouths for their own words.** The narrator is never in the picture.
- With ElevenLabs you can direct the voice: `[whispering] They never told us.` The words in brackets are not spoken or shown.
- **One kind of English, all the way through.** Voice accent, spelling and captions match the viewers: `"english": "south african"` (or `british`, `american`, `nigerian`...) picks voices with that accent, and you spell to match: colour, centre, neighbour, kilometres. A foreign accent or mixed spelling is hard work for people with dyslexia.
- **Easy to read.** Short common words, a few at a time, in big plain letters. No italics.
- End on the line people will repeat, not on "follow for more".

## reel.json

```json
{
  "narratorSounds": "man",
  "accent": "#FFD23E",
  "music": "song.mp3",
  "shots": [
    {
      "set": "open-market",
      "size": "medium",
      "text": "ONE ORANGE?",
      "people": [{ "who": "trader", "pose": "hips", "do": [{ "on": "one", "pose": "point", "mood": "up" }] }, { "who": "student", "enter": "left", "turn": "right" }],
      "add": [{ "use": "produce-crate", "at": [-1, -0.5], "props": { "food": "orange" }, "on": "orange" }],
      "say": [{ "by": "narrator", "text": "This woman will sell you one orange." }, { "by": "student", "text": "I'll take it!" }]
    }
  ]
}
```

| For the whole reel | |
| --- | --- |
| `narrator` | a voice name or id. Without it, one is chosen from `narratorSounds`: `man` or `woman` |
| `english` | the accent of the voices: `south african`, `british`, `american`, `nigerian`... Used with ElevenLabs for everyone without a `voice` of their own |
| `accent` | colour of the word being spoken |
| `captions` | `false` turns them off |
| `pace` | speed of the voices: 1 is as recorded, 1.1 suits most reels |
| `music`, `musicVolume` | a sound file in the reel's folder; volume 0.12 unless you say otherwise |

| For a shot | |
| --- | --- |
| `set` | one of the scenes in [ASSETS.md](ASSETS.md) |
| `size` | `wide`, `medium` or `close` |
| `width`, `center` | exact framing in metres: how wide the picture is, and how far its middle sits to the side of the spot |
| `move` | camera: `push`, `pull`, `left`, `right` or `still` |
| `light` | `day`, `dusk` or `night` |
| `cards` | up to 4 short points that drop in at the top, one per spoken line, or `{ "text": "ASK", "on": "ask" }` |
| `blur` | how soft the background is: 1 is normal, 0 is off, 2 is very soft. Works for the whole reel too |
| `cut` | how this shot starts: `whip` (the camera swings in, with motion blur) or `hard`. Without it, the camera swings whenever the place changes |
| `text` | a few big words at the top |
| `say` | lines in order: `by` (a person in this shot, or `narrator`), `text`, and `audio` for your own recording |
| `hold` | shortest length in seconds, for a shot without words |
| `sound` | a sound effect file in the reel's folder |
| `add` | extra assets: `use`, `at` [sideways, towards the camera] or [sideways, up, towards the camera], `turn`, `size`, `props`. With `on` it pops up at that moment, with `off` it is gone at that moment. `"pop": false` makes it appear at once, to swap one version of a thing for another. `slide` [sideways, towards the camera] moves it that far, starting at `slideOn`, over `slideFor` seconds: a train that leaves, a car that drives past |
| `all` | the same `do` for everyone in the shot: `{ "on": "home", "act": "dance" }` |
| `spot`, `turn` | another place in the set [x, z], and degrees to turn the view |

`on`, `enterOn` and `leaveOn` take a word spoken in the shot, or seconds from its start. `"robbed+0.6"` is 0.6 seconds after the word.

| For a person | |
| --- | --- |
| `who` | a file name in `my-cast/`. Their file can say `"job"`. Give them a voice there with `"voice"`, or `"sounds": "man"` or `"woman"` |
| `pose` | arms only: `stand`, `talk`, `point`, `shrug`, `hips` and more (`reel acts`) |
| `hold` | a thing in the hand: `phone`, `cash`, `parcel`, `hammer`, `cup`, `stones` and more (`reel acts`) |
| `turn` | `front`, `left` or `right` |
| `mood` | the whole face: `calm`, `happy`, `proud`, `shocked`, `worried`, `scared`, `sad`, `hurt`, `angry`, `smug`, `disgusted`, `tired` |
| `do` | what they do and when: `[{ "on": "robbed", "pose": "shrug", "mouth": "sad" }]`. Can change `pose`, `mood`, `mouth`, `turn`, `look` and `hold`, and stays until the next one. `act` moves the whole body, `to` is who it is done to, `far` how many metres. `"act": "none"` stops it. `answer` is what the other person does, `miss` makes it miss, `throws` sends off what is held, `times` and `every` repeat it |
| `enter`, `leave` | walks in from, or off to, the `left` or `right`. `enterOn` and `leaveOn` say when |
| `mouth` | `smile`, `sad`, `grin`, `shout`, `rest`, `o`, `grit` (clenched teeth) when not speaking |
| `look` | where the eyes point: [sideways, down], from -1 to 1 |
| `up` | metres off the ground, for standing on a pavement (0.15) or a stage |
| `at` | [sideways, towards the camera], in metres |
