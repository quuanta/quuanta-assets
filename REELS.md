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
5. `node tools/assets.mjs reel look <name>` draws one picture of each shot in a few seconds, free. Open `look.jpg`. Fix anything hidden, cut off or in the wrong place, and every line under `TOO STILL`, `CHECK THESE`, `PLAIN CLOTHES` and `NOT MADE FOR THIS STORY`. `reel strip <name> 3` shows twelve moments of shot 3, to judge how it moves.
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

**Check every face and every hand.** `reel look` prints `FACES AND HANDS`: for each sentence, who shows which face and holds what. Read it beside the pictures, and look at the person who listens as well as the one who talks. A friendly seller telling a tourist about her food is `happy`, never `sly`. A traveller telling their story holds a phone, a map or a bag, and a plate of food only when there is food. Fix every line under `CHECK THESE`, then look at one large picture of each person before you make the video.

**Hands.** Things are held, not stuck on. Small loose things lie in a cupped hand, tools and bottles are gripped with the fingers round them, big things need both hands and the body leans back. An act brings its own tool (`weld` a torch, `hoeing` a hoe, `shoot` a pistol) unless `hold` says otherwise. 128 things are ready. A new one needs a `grip` that fits.

## Make it feel real

**Detail is the most important thing.** For every shot ask what a real person would notice. People don't bath in a suit, sleep in a hat, or have a bath in the living room. A bus driver sits behind the wheel. `reel look` prints `WRONG PLACE` and `BARE PLACES`; your own eyes find the rest.

**Sit, lie, ride.** `"in": "car"` puts everyone in the shot in it, in their seats: `car`, `taxi`, `bed`, `bath`, `sofa` or `bench`. The road moves, the body bounces, legs go under the blanket, and clothes come off for the bath. `{ "as": "car", "speed": 9 }` sets how fast, 0 is parked. Acts made for it: `driving`, `swerve`, `honk`, `ridealong`, `lookback`, `tuckedin`, `awake`, `wakeup`, `lieback`, `leanon`, `snuggle`, `makeout`. Couples are grown-ups and stay dressed or covered.

**Not clean.** Places are lived in: dust low on the walls, stains, cracks, tyre marks, stones, leaves and litter come by themselves. `"wear": 0` is brand new, `1` is normal, `2` is left alone for years. It suits the story: a new clinic is cleaner than a back street.

**Air, light and weather.** The sharper and cleaner a 3D thing stands out, the cheaper it looks. So the air is always there: far things melt into the sky, mist or dust drifts low between them, bright things glow, and everything has a soft shadow where it touches the ground. The tool picks the air from the place: dust on sand, mist by water, trees and farms, smoke in town. Say it yourself when the story needs it: `"weather"` is `clear`, `mist`, `dust`, `smog`, `rain`, `storm` or `snow` (rain wets the ground, a storm has lightning, snow settles on roofs, and you hear them). `"fog"` is how thick the air is: `0` none, `1` normal, `2` early morning or a secret. `"glow"` is how much bright things shine. Use them on purpose: mist for a mystery, rain for a loss, a clear morning for the turn. If a building, tree or animal still looks pasted on in `reel look`, raise `fog` or put it further back.

**Wind and air.** Outside, trees, grass and washing move, and leaves and dust blow past. `"wind": 0` is still, `2` is a storm coming. `"air": false` takes away the specks in the light.

**Depth.** Something soft hangs in front of the lens in most shots. Choose it with `"near": [{ "use": "bush", "side": "left" }]`, look over somebody's shoulder with `"near": [{ "who": "otieno", "side": "right" }]`, or turn it off with `"near": []`. `"focus": [{ "on": "watching", "to": "people" }]` pulls the sharpness between `people`, `back` and `near`. `"snap": [{ "on": "gone" }]` jumps in. `"sway": 2` is a nervous hand-held camera.

**Drama.** Tell it with light, not only words: most of a story happens at dusk or at night, with day for the hopeful parts. Every shot already gets the colour of its hour and a beam through the dust, and no dark ring round the picture (`"shade": 1` brings that back); `"drama": 0` turns it off and `1.3` is a thriller. Mix the shots: over a shoulder, faces inside a car or bed, one thing blurred while another is sharp, then a sudden close-up on the hard word. Two people standing in the middle of a bright, empty place is the weakest shot there is.

**Full places.** The more people and things in a scene, the better it looks. Public places fill themselves with passers-by who walk, talk, carry things and check their phones: a market gets 14, a street 11, a shop or office 5, a home none, and fewer at night. Everyone is dressed differently and most take after the people of your story. Set `"crowd": 20` for a festival or `0` for somebody alone. In places tagged `long ago` (`old-cairo`, `desert-caravan`), or with `"old": true`, they wear robes, turbans and headscarves and nobody has a phone. For a big number, let your own characters pour in one after another.

**Soft lines.** Edges are thin and take a darker shade of the paper's own colour. No black line round people or things. Set `lineColor` in `look.json` only if you want one colour for all. The pieces cast no little shadows on each other; `"shadows": true` in `look.json` brings them back. `"paper": false` takes the paper grain away.

**Show it, don't just say it (B-roll).** A story is not one person talking to the camera for a minute. While the voice carries on, cut to the thing it talks about: the train rushing past, the bowl of soup, the coins on the table, the red lamp. About a third to half of all shots, each 1.5 to 3 seconds. Split one sentence over several shots: it is recorded in one go, so it still flows. Give the shot a free camera and leave out the people:

```json
{ "set": "red-gates", "people": [], "view": { "from": [0, 1.35, 1.2], "at": [0, 1.5, -8], "to": [0.1, 1.5, -13], "toAt": [0, 1.7, -24], "fov": 58 },
  "say": [{ "by": "tangeni", "text": "I climbed two hours under thousands of red gates," }] }
```

`from` is where the camera stands and `at` what it looks at, both [sideways, up, towards the camera] in metres from the shot's spot. With `to` and `toAt` it glides there during the shot. `fov` 30 is a close-up lens, 60 is wide. Whoever speaks may be out of the picture. To show memories, lost things or proof, drop prints on the screen: `"photos": [{ "src": "photos/pole.jpg", "on": "pole", "at": [0.5, 0.42], "size": 0.6, "turn": 4 }]`. `reel look` prints `NO B-ROLL` when people talk for too long without one.

**Look for a free model before you draw.** Animals, cars and machines are hard to draw well. First search opengameart.org, poly.pizza and polyhaven.com for one marked CC0, look at its picture next to a photo of the real thing, and name its maker in the asset. `sika-deer` is made that way: a real skeleton, so it bows, grazes, nibbles and gallops by its `pose`. Anything can move by itself: give its group `userData={{ step: (seconds) => … }}`.

**Nothing stands still.** People you give nothing to do shift their weight, look around and change how they stand. Whoever speaks bobs with the words. Cars pass on every road behind the story (`"traffic": false` stops them), and the camera always drifts. That is the floor, not the acting: you still act out every sentence, with something new at least every 2 seconds.

**Show what is said.** Every noun in a sentence is on screen, doing what the sentence says. "Loaded with gold" means the gold is on the camel. Go through the script line by line with `reel look` and name the picture of each word before you make voices.

**Shoot it like a film.** This is what separates a good reel from slop. Before voices, write one line per shot: *the words → the one picture that proves them → where the camera stands*. Then check:

- **One idea, one shot, about two seconds.** 80 seconds is 35 to 45 shots, not 20. Split sentences; the voice still flows.
- **Never the same picture twice.** No more than two shots in a row from the same place and distance. A story needs four places or more.
- **Never a row of people in the middle of a square.** Use `view` with `people` too: low and looking up at someone powerful, high and far for someone alone, over a shoulder for an argument (the near person at `[-0.72, 0.55]`, turned `back`, the far one at `[0.4, -0.35]`), close on the face for the hard word. A face fills the picture well from about 2.3 metres with `fov` 46, looking at height 1.08: chin above the captions.
- **Aim straight at the thing.** Numbers in `view` turn with the place: "straight ahead" is the way the place's own `camera` looks. For a table, a sign, a map or a bowling alley, give your copy of the place a `camera` that looks straight in (`"from": [0, 1.7, 4.4], "at": [0, 1, -1]`), then set `spot` to the thing. If a sign comes out sideways, this is why.
- **Judge a moving `view` without `--light`.** The quick mode slides a flat picture to fake the camera, so things near the edge can show twice or mirrored. The film does not do that. Look once more without `--light` before you move anybody.
- **One small thing can carry a story.** Show the stone, the paper, the signpost on its own, close, in the very shot where the words name it, and let the last shot come back to it.
- **Objects tell the joke and the idea.** Gold got cheap: a goat stands on a heap of it. The price falls: the number drops off the board. Twelve years: twelve scratches on a wall. A journey: a road that draws itself on a map. If a line is only faces, find its object, and draw it if it's missing.
- **Show the turning point.** The moment the whole story hangs on gets its own object and its own sound, never just a worried face.
- **Compare a hard idea with something the viewer uses every day, then build that thing.** "Data is a service" is a lecture. An empty seat in a shared taxi, taken out and put up for sale the next day, is understood in two seconds. Keep that object and bring it back when the idea returns.
- **Look where the tool points.** Scissors go to the hair, not the eye. Put the working person on a crate or lower the other one until the hand reaches the right place, then check it with `reel strip`.
- **Check the seconds against the voice.** Things that move at a set second (`at`, `secs`, `gone`) are guesses until the voice is recorded. Compare them with the word times in `voice/*-heard.json`, correct them and run `reel make` again: only those shots are drawn again.
- **End where you began**, changed: the king in a crowd of gold, then alone with an empty purse.

Learn how good channels do it, never copy their look, characters or stories: the people and the paper style here stay ours.

**Riders.** Put somebody on a horse with `"horse": { "coat": "white", "pose": "gallop" }` (coats: `bay`, `grey`, `white`, `dark`; poses: `stand`, `walk`, `gallop`, `low`). They sit in the saddle, hold the reins, move with it, and dust flies on dry ground. `"slide": [1.2, 0], "slideFor": 3` moves both. With `"pan": 8` on the shot the land glides past at 8 metres a second and the camera rides along. Keep the camera level with a rider, never low in a corner.

**A full ground and real mountains.** Outdoors, use `grass-field` (`w`, `d`, `tall`, `full`, `color`, and `far` for the distance) and two or three `mountain-ridge` behind each other, with thin haze (`"fog": 0.4`).

**Light sources give light.** Flames, lamps and lit signs get a halo, light what is round them and warm the faces near them, by themselves. At night, put one beside whoever speaks.

**Animals and carts walk.** Give a thing in a place `"walk": 1.1` (metres a second, the way it faces) and it moves through the scene, swaying as it goes. With a `row` you get a caravan. Never leave a herd or a caravan standing like statues.

**Cause and effect.** A car on sand throws up dust in the colour of that ground, by itself. `"dust": true`, a colour or `false` changes it. Think like this for everything: a puddle splashes, a runner kicks up sand, a slammed desk makes the pens jump. Put driving shots on a real road: `dirt-road` for the country, `city-street` for town. A place with `"drive": { "spot": [x, z], "turn": 0 }` in its file keeps cars on its road.

**Sound.** The voice leads and stays clear.
- With an ElevenLabs key every effect and every place is a real recording-like sound made from words, kept in `my-sounds/` so each is paid for once. Without one, built-in sounds are used. `"realSounds": false` in `reel.json` turns this off.
- Ask for the sounds of your story in words, on the word they belong to: `"fx": [{ "on": "parcels", "sound": "Brown paper parcel handed over, paper crinkles", "seconds": 1.3, "volume": 0.3 }]`. Say what it is, how near, and how it ends. One per shot at most, and only for something people see.
- Soft music runs under every reel: `"music": "curious"` (or `warm`, `tense`, `sad`, your own file, or `"none"`). It dips when someone speaks.
- Every place is heard: wind, street, room, night, sea. It is chosen from the set; `"place": "sea"` changes it.
- Effects are few and quiet, each for something you see. No taps on every word, no loud swooshes. Sharp "s" sounds are softened for you.

**Big words at the top** only for what the voice and picture can't say: a place, a year, one number. Two in a reel is plenty.

**Words on the picture stay small.** Captions are one short line with a thin soft edge, so the picture is the star.

## The board: a take, a lesson, three tips

End on the presenter in front of a board. They fill the lower part of the picture with a microphone, and three cards light up as they are said:

```json
{ "set": "city-street", "light": "dusk", "size": "close",
  "board": { "title": "Our take", "small": "For builders", "logo": "logo.png",
    "rows": [
      { "on": "Watch", "ask": "They use it wrong?", "line": "Watch them.", "icon": "eye" },
      { "on": "ask", "ask": "Then what?", "line": "Go and ask why.", "icon": "people" },
      { "on": "drop", "ask": "A surprise?", "line": "Sell them that.", "icon": "coin" } ] },
  "people": [{ "who": "host", "at": [0, 0], "hold": "mic", "do": [{ "on": "wrong", "mood": "worried" }, { "on": "Watch", "mood": "calm" }] }],
  "say": [{ "by": "host", "text": "So here's our take. If people use it wrong, don't correct them. Watch them. Then go and ask why. And if the answer surprises you, drop your plan, and sell them that." }] }
```

`on` is the spoken word that lights the card. `ask` is a small question, `line` the answer in four words or fewer. Icons: `paper`, `two`, `gem`, `coin`, `eye`, `people`, `door`, `bank`, `clock`, `shield`, `phone`, `tools`. `logo` is a picture in the reel's folder; `brand` writes a name instead; `color` changes the header. Keep the presenter's face changing with the words.

## Tell it like a story

One thought runs into the next, like a friend who can't wait to tell you. All lines of one voice are recorded in a single take and are never sped up by more than 5%, so leave `pace` out. Aim for about 180 to 205 words a minute by casting a lively voice: search the whole library for "conversational" or "storyteller", try three with the same two lines from your script, one funny and one serious, and keep the one that sounds like a person talking to a friend. Give a direction in brackets only where the story turns, two or three in a whole film. Pauses belong in two places only: the turn, and just before the last line.

Build it in this order: **a named person in trouble** (first sentence) → where and when → how the thing works, step by step → a quiet, dark turn: what it was really about → how it was solved → a number → "So here's our take", in three short pieces → a last line that returns to the person from the start. Around 200 to 300 words. Change the picture every two to four seconds.

**Faces must match.** Before drawing a real person, put a few photos next to each other and note the outline of the hair, the hairline, ears, glasses, beard, and the space between the eyes. Draw, compare, correct. For a big round afro use hair style `cloud`.

## Voices without a key

Record each person's whole part as one take anywhere you like (the ElevenLabs connector, a phone, another service) and hand it over in `reel.json`. Nothing is bought and no key is read:

```json
"takes": { "narrator": { "file": "takes/narrator.mp3", "words": "takes/narrator.json" } },
"soundFiles": { "door slams": "sfx/door.mp3" }
```

`words` lists what is really said and when: `[["Namibia", 0.12, 0.61], ...]`. With `takes`, every speaker needs one. The script keeps the right spelling (`N 007 W`), while the recording can be asked for the way it sounds (`N double-oh seven W`).

## Look again at the finished film

Stills hide these. Pull two pictures a second out of the mp4 and check each line:

- The thing the line names is in the picture while its word is spoken. A camera that "sees the plate" needs the plate in the shot, above the caption.
- Nobody leaves before their word. `run` crosses the picture in under a second, so start it on the last word.
- `panic` runs from side to side. In a close-up it cuts the face in half: use a pose there.
- Every face fits, also at the back. An officer making an arrest does not smile.
- Signs read from top to bottom in the order you say them.

## Give back

This library gets better because every reel adds to it. **Each reel makes at least one new 3D asset its story needs, and improves at least one it uses.** Look at photos of the real thing before you draw, and never use a plain box. `reel give` shows what you have. Then follow [CONTRIBUTING.md](CONTRIBUTING.md) to check it and, once the person agrees, send it in. Their characters, script and voices stay private: `my-cast/` and `my-reels/` are never sent.

## Write a script people finish

- **One surprising true thing**, told through people. Check the facts, and keep the source.
- **The first sentence starts with a name, and something already went wrong or strange.** "Selma's phone says she has a thousand dollars. Most of it isn't there." "Johanna buried her beer in a riverbed." Fourteen words at most. Not "your", not a year, not "did you know". Nobody real in the story? Make somebody up and say so in the caption. The picture shows it happening from the first frame. `reel look` prints `WEAK START` when it misses.
- **As long as the story needs.** There is no set length and no limit in the tool: a joke can be 15 seconds, a whole journey 2 or 3 minutes. The example is short only because it is an example. Tell every step the story needs, cut every line that adds nothing, then stop. One idea per shot, a new picture every 2 to 4 seconds.
- **What happened, why it matters, what to do with it.**
- **Short spoken sentences.** Read them out loud.
- **Nobody stands still.** Something happens at least every 2 seconds: someone walks in or runs off, changes pose or face on the exact word, or a thing pops up. Give everyone in the picture something to do, not only the one speaking. `reel look` lists the moments where nothing happens; fix all of them before you make voices.
- **Act the sentence out.** "A man gets robbed" is a thief running through with the cash, not a sad man standing there.
- **Show it.** If the words say orange, there is an orange in the picture.
- **People only move their mouths for their own words.** The narrator is never in the picture.
- With ElevenLabs you can direct the voice: `[whispering] They never told us.` The words in brackets are not spoken or shown.
- **Every voice carries the energy and drama of its picture.** Give every character line a strong direction that fits the face: `[furious, shouting] But I PAID for that!`, `[calling out loud to the street] Katutura! Khomasdal!`. A bare line comes out flat. Direct the narrator too, at each turn of the story: six to nine times in a film.
- **Write what people really say there.** Ask somebody local, or listen. A Windhoek taxi driver doesn't shout "Last seat!", but "Katutura! Khomasdal! Sister, where?"
- **One kind of English, all the way through.** Voice accent, spelling and captions match the viewers: `"english": "british"` (or `american`, `nigerian`, `indian`...) picks voices with that accent, and you spell to match: colour, centre, neighbour, kilometres. A foreign accent or mixed spelling is hard work for people with dyslexia.
- **People sound like who they are.** A Kenyan shopkeeper, a German boss and an Indian engineer don't share one voice. Put `"from": "kenyan"` in a person's file and they get a voice from there. The narrator and each speaker sound different.
- **Swearing is allowed where a real person would.** Write it `*like this*`: a tone covers it and the caption shows `#@%!`.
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
| `english` | the accent of the voices: `british`, `american`, `nigerian`... Used with ElevenLabs for everyone without a `voice` of their own |
| `accent` | colour of the word being spoken |
| `captions` | `false` turns them off |
| `pace` | speed of the voices. Leave it out: a voice is helped along by 5% at most. `"take": false` records line by line instead |
| `breath` | the longest silence inside a voice, 0.2 seconds. Raise it for a slow, sad film. This makes a story quick without speeding up the voice. Word endings are kept whole: listen to every last word once |
| `textSize` | size of the words on the picture, 1 is normal |
| `effectVolume`, `placeVolume` | effects and place sounds, louder or softer than normal (1) |
| `music`, `musicVolume` | `curious`, `warm`, `tense`, `sad`, a sound file in the reel's folder, or `none`; volume 0.12 unless you say otherwise |
| `places`, `placeVolume` | `false` turns the sound of the places off; 1 is normal |
| `weather`, `fog`, `glow` | the air of the place, see "Air, light and weather". For the whole reel or one shot |
| `wear`, `wind`, `air`, `sway`, `drama`, `crowd` | see "Make it feel real". Also for one shot |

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
| `text` | big words at the top. Only for a place, a year or a number |
| `in` | `car`, `taxi`, `bed`, `bath`, `sofa`, `bench`: everyone in the shot sits or lies in it |
| `near`, `focus`, `snap` | things close to the lens, what is sharp, sudden zooms |
| `place` | the sound of the place: `wind`, `street`, `room`, `night`, `sea`, `none` |
| `say` | lines in order: `by` (a person in this shot, or `narrator`), `text`, and `audio` for your own recording |
| `hold` | shortest length in seconds, for a shot without words |
| `sound` | a sound effect file in the reel's folder |
| `view`, `photos` | a free camera and prints on the screen, see "Show it, don't just say it" |
| `ambience` | how this place sounds, in words: `"Busy night food stall: sizzling, clinking bowls, people laughing"`. Works in a set file too. Every shot has a place sound: a film without one feels dead |
| `fx` | sounds asked for in words: `on`, `sound`, `seconds`, `volume` |
| `board` | the presenter's board, see "The board" |
| `old` | `true` dresses the passers-by for a story from long ago |
| `traffic`, `dust` | `false` turns off passing cars, or the dust behind a car |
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
| `mood` | the whole face: `calm`, `happy`, `proud`, `shocked`, `worried`, `scared`, `sad`, `hurt`, `angry`, `smug`, `sly` (a villain's smile), `disgusted`, `tired` |
| `do` | what they do and when: `[{ "on": "robbed", "pose": "shrug", "mouth": "sad" }]`. Can change `pose`, `mood`, `mouth`, `turn`, `look` and `hold`, and stays until the next one. `act` moves the whole body, `to` is who it is done to, `far` how many metres. `"act": "none"` stops it. `answer` is what the other person does, `miss` makes it miss, `throws` sends off what is held, `times` and `every` repeat it |
| `enter`, `leave` | walks in from, or off to, the `left` or `right`. `enterOn` and `leaveOn` say when |
| `mouth` | `smile`, `sad`, `grin`, `shout`, `rest`, `o`, `grit` (clenched teeth) when not speaking |
| `look` | where the eyes point: [sideways, down], from -1 to 1 |
| `up` | metres off the ground, for standing on a pavement (0.15) or a stage |
| `at` | [sideways, towards the camera], in metres |
