# Quuanta Assets

Free 3D props, vehicles and buildings for videos, games and apps. Anyone can use them, improve them and add more. Every improvement goes back to everyone.

**[Open the gallery](https://quuanta.github.io/quuanta-assets/)** to see every asset, turn it around and download it.

## Use an asset

- **3D file:** download the `.glb` from the gallery. It opens in Blender, Unity, Unreal, Godot, Canva and most 3D programs.
- **Code (React and three.js):** `node tools/assets.mjs get taxi --to=../my-project/src`
- **In an app or a script:** read [`catalog.json`](https://quuanta.github.io/quuanta-assets/catalog.json). It lists every asset with the address of its 3D file, picture and size.

## Make one better, or add one

**Without code:** press "Make it better" or "Add an asset" in the gallery. Paste a link to your file or a photo of the real thing.

**With an AI assistant:** open this folder in Claude Code, Codex, Cursor or similar and say *"improve the taxi"* or *"add a baobab tree"*. It reads [AGENTS.md](AGENTS.md) and knows what to do.

**By hand:** see [CONTRIBUTING.md](CONTRIBUTING.md).

## How the loop works

1. Someone changes an asset and opens a pull request.
2. The pull request shows the picture before and after.
3. GitHub checks that it draws, stands on the ground and is not too heavy.
4. People vote with 👍 and a reviewer merges it if it beats the old one.
5. The gallery and all downloads update by themselves. Old versions stay in the history.

## Where things are

| Folder | What is in it |
| --- | --- |
| `assets/<name>/` | one asset: `asset.json` (facts), `model.tsx` or `model.glb`, and its pictures |
| `kit/` | shared helpers: materials, rounded shapes, groceries, surface photos |
| `tools/assets.mjs` | the one tool: find, get, new, better, preview, check |
| `stage/` | the studio that takes the pictures, and the gallery page |

Big files can live anywhere on the web. The asset's folder then holds only a link and a fingerprint of the file. See [CONTRIBUTING.md](CONTRIBUTING.md#keep-the-file-somewhere-else).
