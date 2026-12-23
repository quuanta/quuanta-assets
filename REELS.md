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

## For the assistant

1. First time: `npm ci`, then set up the characters with [ONBOARDING.md](ONBOARDING.md). If the person is in a hurry, `node tools/assets.mjs start` gives a ready cast.
2. `node tools/assets.mjs reel new <name>` makes `my-reels/<name>/reel.json` with a working example, and `.env`. Ask the person to put their key in `.env` themselves. Never ask for a key in chat, and never open, print or commit that file.
3. Write the script (below). Read it to the person before you spend their voice credits.
4. `node tools/assets.mjs reel look <name>` draws one picture of each shot in a few seconds, free. Open `look.jpg`. Fix anything hidden, cut off or in the wrong place.
5. `node tools/assets.mjs reel voices` lists voices. Choose one that suits each person.
6. `node tools/assets.mjs reel make <name>` makes `my-reels/<name>/<name>.mp4`, and `cover.jpg`. Look at pictures from the whole video before you show it.
7. Post it only when the person says so.

If it says ffmpeg is missing: `npm install --no-save ffmpeg-static`.

## Write a script people finish

- **One surprising true thing**, told through people. Check the facts, and keep the source.
- **The first line is the surprise.** No greeting, no "did you know".
- **20 to 45 seconds**, 6 to 12 shots, one idea per shot. A new picture every 2 to 4 seconds.
- **What happened, why it matters, what to do with it.**
- **Short spoken sentences.** Read them out loud.
- **Show it.** If the words say orange, there is an orange in the picture.
- **People only move their mouths for their own words.** The narrator is never in the picture.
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
      "people": [{ "who": "trader", "pose": "hips" }, { "who": "student", "enter": "left", "turn": "right" }],
      "add": [{ "use": "produce-crate", "at": [-1, -0.5], "props": { "food": "orange" } }],
      "say": [{ "by": "narrator", "text": "This woman will sell you one orange." }, { "by": "student", "text": "I'll take it!" }]
    }
  ]
}
```

| For the whole reel | |
| --- | --- |
| `narrator` | a voice name or id. Without it, one is chosen from `narratorSounds`: `man` or `woman` |
| `accent` | colour of the word being spoken |
| `captions` | `false` turns them off |
| `music`, `musicVolume` | a sound file in the reel's folder; volume 0.12 unless you say otherwise |

| For a shot | |
| --- | --- |
| `set` | one of the scenes in [ASSETS.md](ASSETS.md) |
| `size` | `wide`, `medium` or `close` |
| `move` | camera: `push`, `pull`, `left`, `right` or `still` |
| `blur` | how soft the background is: 1 is normal, 0 is off, 2 is very soft. Works for the whole reel too |
| `cut` | how this shot starts: `whip` (the camera swings in, with motion blur) or `hard`. Without it, the camera swings whenever the place changes |
| `text` | a few big words at the top |
| `say` | lines in order: `by` (a person in this shot, or `narrator`), `text`, and `audio` for your own recording |
| `hold` | shortest length in seconds, for a shot without words |
| `sound` | a sound effect file in the reel's folder |
| `add` | extra assets: `use`, `at` [sideways, towards the camera] or [sideways, up, towards the camera], `turn`, `size`, `props` |
| `spot`, `turn` | another place in the set [x, z], and degrees to turn the view |

| For a person | |
| --- | --- |
| `who` | a file name in `my-cast/`. Give them a voice there with `"voice"`, or `"sounds": "man"` or `"woman"` |
| `pose` | `stand`, `talk`, `point`, `shrug`, `hips` and the others in `kit/paper.ts` |
| `turn` | `front`, `left` or `right` |
| `mood` | `calm`, `up`, `worried` or `angry` |
| `enter` | walks in from the `left` or `right` |
| `at` | [sideways, towards the camera], in metres |
