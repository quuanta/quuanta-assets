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

## Make or improve a set

A set is a scene built only from assets in the library. `sets/<name>/set.json` lists the ground, the light, the camera, and what stands where. Copy a set that is close to what you want.

- `at` is `[x, z]` or `[x, height, z]` in metres, `turn` is in degrees, `size` is 1 for real size, `props` go to the asset.
- `row` repeats an asset in a line. `scatter` spreads plants and stones over an area and leaves `clear` areas empty.
- `"touch": true` is for things that are meant to touch, such as a chair pushed under a table.
- Fill it: something near the camera, something in the middle, something far away. 20 objects at least.
- Vary copies: other colours, sizes and turns. Two the same side by side look fake.
- `node tools/assets.mjs sets <name>` draws it and finds things that stand inside each other. Look at the picture.

In `asset.json`, `"carries": true` is for things others stand on or in (a road, a table, a room). `"footprint": 0.15` is for things that are narrow at the bottom, such as a tree.

## Keep the file somewhere else

For big files, leave out `model.tsx` and `model.glb` and put this in `asset.json`:

```json
"link": { "url": "https://example.com/files/baobab.glb", "sha256": "" }
```

The link must download the `.glb` directly. Run `check`: it prints the fingerprint to paste into `sha256`. If the file behind the link ever changes, the check fails until someone reviews it.

## What makes a good asset

- You recognise it within one second on a phone.
- It is drawn from photos of the real thing. Put their links in `references`, and what makes it recognisable in `marks`.
- No drawn style: no outlines, flat cartoon shading or baked-in light. People add their own look.
- Real sizes, in metres. Check it against the 1.7 m figure in `sheet.jpg`.
- It stands on the ground: the lowest point is 0. Hanging or floating things set `"onGround": false`.
- Soft edges, seams, wear and grain. No plain boxes.
- Buildings have depth: frames stand out, glass sits back.
- Up to 400,000 triangles and 25 MB.
- Not a character. People [design their own](ONBOARDING.md).
- You made it, or it is free to share.

## Rules for `model.tsx`

- One default export that takes `p` for its position, and works with no props except those in `asset.json`.
- Import only from `react`, `three` and `../../kit/`.
- No clocks or random numbers. Use `rnd()` from the kit, and the `t` prop (seconds) for movement.
- Start every texture and material key with the asset's name.

## Reviewing

The one who made it never marks it. Six marks from 0 to 10, for what you can see in the picture, not for the effort:

| Mark | 10 means | 5 means |
| --- | --- | --- |
| likeness | you could name the exact model from the photo | you know what kind of thing it is |
| shape | every curve and join is right from all sides | right from the front only |
| material | you can tell what each part is made of | flat paint |
| detail | it holds up with the camera up close | it falls apart up close |
| size | right next to the 1.7 m figure, all parts in proportion | some parts too big or small |
| phone | clear at once at 200 pixels wide | needs a second look |

`node tools/assets.mjs review taxi --by=<you> --marks=9,8,8,7,9,9 --why="wheels are right, the lights are still flat"`. It needs 80 of 100 to be merged, and more than the version it replaces. Below that, say the one thing to fix next.

Compare the old and new `preview.jpg` in the pull request ("Files changed" can slide between them). Merge only if the new one is clearly better. Read `model.tsx` before merging: it runs on other people's computers. If a pull request changes `kit/`, `stage/` or `tools/`, read all of it before you run anything from it.
