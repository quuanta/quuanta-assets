# Improve or add an asset

You need Node 22 or newer and Google Chrome.

```bash
npm install
```

## Improve one

1. Fork this repository, clone your fork and make a branch.
2. `node tools/assets.mjs list` shows the weakest assets first.
3. `node tools/assets.mjs better taxi --by=<your GitHub name> --change="real wheel arches"`
4. Edit `assets/taxi/model.tsx`, or replace `model.glb`.
5. `node tools/assets.mjs preview taxi` draws the new pictures. Look at them next to a photo of the real thing.
6. `node tools/assets.mjs check taxi`
7. Commit and open a pull request. One asset per pull request.

## Add one

`node tools/assets.mjs new baobab "Old baobab tree" --by=<your GitHub name>`, then steps 4 to 7. Made it in Blender? Export a `.glb`, delete `model.tsx`, and save your file as `model.glb` in the same folder.

## Keep the file somewhere else

For big files, leave out `model.tsx` and `model.glb` and put this in `asset.json`:

```json
"link": { "url": "https://example.com/files/baobab.glb", "sha256": "" }
```

The link must download the `.glb` directly. Run `check`: it prints the fingerprint to paste into `sha256`. If the file behind the link ever changes, the check fails until someone reviews it.

## What makes a good asset

- You recognise it within one second on a phone.
- It is drawn from photos of the real thing. Put their links in `references`, and what makes it recognisable in `marks`.
- Real sizes, in metres. Check it against the 1.7 m figure in `sheet.jpg`.
- It stands on the ground: the lowest point is 0. Hanging or floating things set `"onGround": false`.
- Soft edges, seams, wear and grain. No plain boxes.
- Buildings have depth: frames stand out, glass sits back.
- Up to 400,000 triangles and 25 MB.
- You made it, or it is free to share.

## Rules for `model.tsx`

- One default export that takes `p` for its position, and works with no props except those in `asset.json`.
- Import only from `react`, `three` and `../../kit/`.
- No clocks or random numbers. Use `rnd()` from the kit, and the `t` prop (seconds) for movement.
- Start every texture and material key with the asset's name.

## Reviewing

Compare the old and new `preview.jpg` in the pull request ("Files changed" can slide between them). Merge only if the new one is clearly better. Read `model.tsx` before merging: it runs on other people's computers.
