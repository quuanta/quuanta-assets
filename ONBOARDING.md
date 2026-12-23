# Start here: your look and your characters

The assets and sets are shared. Your characters are yours: they are saved in `my-cast/`, which Git ignores.

**No code:** open the [character maker](https://quuanta.github.io/quuanta-assets/cast.html), change the choices, download the drawings.

**With an AI assistant (Claude, ChatGPT, Codex, Cursor):** say *"set up my characters"*. The assistant follows the steps below.

## For the assistant

1. Ask these together, in one message. Skip what you already know. Offer a default for each, so "you choose" is a fine answer.
   - What are the videos about, and who watches them?
   - Which look: **outline** (cut paper with a drawn line), **paper** (cut paper, no line) or **bold** (thick line, no shadow)?
   - Who is the host: you, or someone made up? If it is you, share a clear photo or describe your face, hair and usual clothes.
   - Which people turn up often? For example a boss, a customer, a trader.
2. `node tools/assets.mjs start --look=outline` makes `my-cast/` with a look, a host and five people.
3. From the photo, write down the five things a friend would recognise first: hairline, beard, glasses, face shape, favourite clothes. Put those in `my-cast/host.json`. Match the skin tone in daylight, not in shade.
4. Change the other five to fit the videos. Vary age, build, skin, hair and clothes. `person <name>` adds more.
5. `node tools/assets.mjs cast`, then open `my-cast/cast.jpg` and `my-cast/host.jpg` and look at them. Fix what is off before showing the person.
6. Show the person both pictures. Ask what is not like them. Repeat 3 to 5 until they are happy.
7. `node tools/assets.mjs cast --in=neighbourhood-street` stands the first three in a set. Pick the set that suits the videos and show that picture too. Add `--drawn=outline` or `--drawn=flat` to give the scene a drawn look as well. In your own project, `restyle()` in `kit/style.ts` does the same.

Never put anyone's photo, name or character in the shared library.

## Choices for a person

| Field | Choices |
| --- | --- |
| `height` | metres |
| `build` | 0 slim, 1 medium, 2 heavy |
| `skin` | a colour |
| `face` | `wide`, `long`, `jaw`, `nose`, `noseWide`, `lips`, `eyes`, `eyeGap`, `brows`, `ears` (1 is normal), `iris` (a colour), `lines`, `freckles` (true or false) |
| `hair` | `style`: bald, balding, short, fade, afro, curly, swept, long, bun, braids, locs, scarf. `color` |
| `beard` | none, stubble, short, full, moustache, goatee |
| `glasses` | none, round, square, sun |
| `hat` | none, cap, hardhat, beanie, sunhat |
| `earrings`, `lashes` | true or false |
| `top` | tee, shirt, hoodie, suit, jacket, dress, apron, vest. `topColor`, `second` (shirt, apron or laces), `badge` (a short word on the chest) |
| `bottom` | trousers, shorts, skirt. `bottomColor`, `shoes` |

`look.json` holds the style for everybody: `line` (thickness), `lineColor`, `paper` (shadow or not), `head` and `legs` (1 is normal).

## Use them

- **In a 3D scene (React and three.js):** `await loadCutouts(person, poses, look)`, then `<Cutout c={person} a={{ pose: 'talk', mouth: 'a' }} style={look} />` from `kit/cutout.tsx`.
- **Anywhere else:** `drawPerson(person, { pose, mouth }, look)` from `kit/paper.ts` returns SVG.
- **Talking:** change `mouth` every 2 or 3 frames to fit the sound: `m` for M B P, `f` for F V, `a`, `e`, `o`, `u`, `l`, and `rest` in pauses. Only the person who is speaking moves their mouth.
- **Moving:** snap from one pose to the next. Do not blend between them.
