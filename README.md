# Quuanta Assets

A shared library of high quality 3D props, vehicles, buildings and whole scenes, made and improved by many people and their AI assistants. Free for everyone.

Each time someone uses an asset, their assistant tries to make it a little better and sends it back. Everyone gets the better version.

**[See every scene and asset](ASSETS.md)**

**New here?** [Make your own characters](ONBOARDING.md) first, then stand them in one of the ten ready scenes.

## Make a reel

Put your voice key in one file, say what the reel is about, and get a finished vertical video: your characters talking in a real scene, with captions and sound. ElevenLabs, OpenAI or your computer's own free voice. **[How to make a reel](REELS.md)**

In Claude Code or Codex, say:

```
Get https://github.com/quuanta/quuanta-assets, read REELS.md and make me a reel about: <your topic>
```

## Use an asset

- **3D file:** `https://quuanta.github.io/quuanta-assets/assets/<name>/model.glb`, for example [the taxi](https://quuanta.github.io/quuanta-assets/assets/taxi/model.glb). It opens in Blender, Unity, Unreal, Godot, Canva and most 3D programs.
- **Code (React and three.js):** `node tools/assets.mjs get taxi --to=../my-project/src`
- **A whole scene:** `node tools/assets.mjs get village --to=../my-project/src` copies the scene and everything in it.
- **In an app or a script:** read [`catalog.json`](https://quuanta.github.io/quuanta-assets/catalog.json). It lists every asset with the address of its 3D file, picture and size.

## Make one better, or add one

**Without code:** [open an issue](https://github.com/quuanta/quuanta-assets/issues/new/choose). Paste a link to your file or a photo of the real thing.

**With Claude, in any project:** add the library once. From then on Claude looks here first when you need a 3D asset, and sends improvements back.

```
/plugin marketplace add quuanta/quuanta-assets
/plugin install shared-assets@quuanta-assets
```

**With ChatGPT:** see [CHATGPT.md](CHATGPT.md). It has a text to paste into any chat.

**With another AI assistant:** open this folder in Codex, Cursor or similar and say *"improve the taxi"* or *"add a baobab tree"*. It reads [AGENTS.md](AGENTS.md) and knows what to do.

**By hand:** see [CONTRIBUTING.md](CONTRIBUTING.md).

## How the loop works

1. Someone changes an asset and opens a pull request.
2. The pull request shows the picture before and after.
3. GitHub checks that it draws, stands on the ground and is not too heavy.
4. Someone else gives it six marks. It needs 80 of 100, and it must beat the old one.
5. All downloads update by themselves. Old versions stay in the history.

## Your style stays yours

Assets here have real shapes, sizes and materials, and no drawn style. Add your look in your own project: outlines, flat cartoon colours, your lighting. Characters are personal too: everyone makes their own, and they stay on your computer.

## Where things are

| Folder | What is in it |
| --- | --- |
| `assets/<name>/` | one asset: `asset.json` (facts), `model.tsx` or `model.glb`, and its pictures |
| `sets/<name>/` | one whole scene: `set.json` lists which asset stands where |
| `kit/` | shared helpers: materials, rounded shapes, plants, groceries, surface photos, and the character maker |
| `my-cast/` | your own characters. Only on your computer |
| `my-reels/` | your own videos. Only on your computer |
| `tools/assets.mjs` | the one tool: find, get, new, better, preview, check, reel |
| `plugin/` | what teaches Claude to use and improve the library |
| `stage/` | the studio that takes the pictures |

Big files can live anywhere on the web. The asset's folder then holds only a link and a fingerprint of the file. See [CONTRIBUTING.md](CONTRIBUTING.md#keep-the-file-somewhere-else).
