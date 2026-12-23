---
name: make-reel
description: Makes a finished vertical video (Reel, TikTok, Short) from a topic, with paper cut-out characters that talk, ready 3D scenes, captions and sound, using the person's own voice service. Use it when someone asks for a reel, short, cartoon video or animated explainer.
---

# Make a reel

**The answer is a finished mp4 made by `reel make`.** Never use your own video or image generator instead, never pass one off as this, and never end with a zip or "run this yourself". Nothing needs a local web server or a graphics chip. If a step fails, work through "The video is the answer" in `REELS.md`; if it still fails, give the exact command and error. Do the person's whole topic, and don't boast.

1. If there is no `quuanta-assets` folder yet: `git clone https://github.com/quuanta/quuanta-assets`, then `npm ci` in it. Otherwise `git pull`.
2. Read `REELS.md` there and follow "For the assistant".
3. The person puts their voice key in `.env` themselves. Never ask for a key in chat, and never open or print that file. Without a key, the computer's own voice speaks.
4. Make everything belong to this story, never stock:
   - **Clothes first.** Every person gets an outfit for their job, place, year and moment, from photos of real people there: at least three things that say who they are. `reel jobs` dresses 86 trades in every industry, `reel clothes` lists the parts.
   - Own people in the reel's `cast/` folder, own changed places in its `sets/` folder. Fix every line under `PLAIN CLOTHES` and `NOT MADE FOR THIS STORY`.
   - Whole-body acts that show the sentence: fights, weapons, falls, thefts, throws, travel, work in every industry, greetings, dances, rituals. `reel acts` lists more than 330. When two people are in it, write `"to"` so both sides play: the shooter and the one who is hit. Stiff, snapping, South Park-like cut-out motion.
   - Faces change with what happens. Nobody smiles in a fight or a loss unless the script says so. Look at both sides of every attack with `reel strip`: clenched teeth, the target reacting before the hit, blades meeting between people and never through a body, sparks on the shield or blade.
   - Nothing fits? Invent it: a reel brings its own `moves` and `things` (REELS.md, "Invent your own"). Never swap the story for an act that is on the list.
   - Check every sentence against `FACES AND HANDS` from `reel look`: the right face for these words, on the listener too, and the right thing in the hand. Fix everything under `CHECK THESE`.
   - Picture the exact words. Take the nouns and the verb of each sentence and point at them in the picture: "his camels are loaded with gold" shows gold on the camels, not a chest next to a man; "on every stall" shows it on a stall; "the sultan" is a person of his own, not his messenger. If the thing does not exist yet, change an asset or draw one. A nearby object that only fits the topic is a mistake.
   - Shoot it like a film, or it is slop. Make a shot list first (words → the picture that proves them → camera), read "Shoot it like a film" in REELS.md, and check: a new shot about every two seconds, four places or more, never two alike in a row, never people lined up in the middle of a square, cameras low, high, close and over shoulders, and an object that shows the turning point. Look at the whole contact sheet: if ten pictures look the same, redo them.
   - The story decides the length. There is no limit and no target: don't stop at 40 seconds because the example does.
   - **The first sentence starts with a name and grabs**, in fourteen words or fewer: "Johanna buried her beer in a riverbed." Fix `WEAK START`.
   - **Detail first.** What would a real person notice? Nobody baths in a suit. People in cars, beds and baths use `"in"`. Fix `WRONG PLACE` and `BARE PLACES`.
   - Tell it as one flowing story: named person in trouble, how it works, a quiet dark turn, the fix, the take, back to the person. Leave `pace` out. See "Tell it like a story" in REELS.md.
   - Stage it with drama: dusk and night, over a shoulder, inside cars and beds, blur and sudden close-ups. Never people standing in a bright, empty place.
   - Cut away: while the voice goes on, show the thing it talks about with `view` and `photos`, a third to half of the shots. Never a minute of somebody talking.
   - Pace: quick and dramatic, shots of about 2 seconds, long breaths trimmed. Cast a voice that is lively by itself; do not speed one up.
   - Each place sounds like itself (`ambience`), always there, always under the voice, calm and without hiss. A small warm bass from the music carries the film. Effects and footsteps stay soft.
   - Look for a free CC0 model of an animal or machine before drawing one.
   - Fill the place: background people come by themselves (`crowd`), and add stalls, cars and goods. An empty scene is only for someone who is alone in the story.
   - Match the time: in a story from long ago everything on screen belongs to that year. Use a place tagged `long ago` or `"old": true` so the crowd wears robes and turbans, and look for modern slips: phones, binoculars, medals, suitcases, a sack with a $ on it. Draw the missing thing yourself under `"things"`.
   - Animals and carts walk: give them `"walk"` in the place. Never leave a caravan or a herd standing like statues.
   - Thin, colour-matched edges, never black outlines. Real people's faces are compared with photos before voicing.
   - Nothing 3D may pop out of the picture like a toy. The air does that work: `weather` (mist, dust, smog, rain, storm, snow), `fog` and `glow`. Check each picture for buildings, trees and animals that look pasted on, and raise `fog` for that shot.
   - Places are worn, dusty and windy, with something soft near the lens. Never showroom clean. See "Make it feel real" in REELS.md.
   - Cause and effect: cars on sand raise dust, slammed desks make things jump. Driving shots go on a real road (`dirt-road`, `city-street`).
   - The take or lesson at the end is a `board` shot: presenter close, microphone in hand, three cards lighting up as they are said. Never a plain talking shot.
   - Sound: soft music and the place under a clear voice, few effects, quiet swooshes. Ask for the story's own sounds in words with `fx`, one per shot at most, only for what people see. They come from the person's ElevenLabs key. Swear words go `*like this*` and get a bleep.
   - Each speaker sounds like who they are: `"from": "kenyan"` in their file.
   - Big words at the top only for a place, a year or a number.
   - Hands really hold things, and heavy things make the body lean.
   - One kind of English in voice, spelling and captions, the one the viewers speak (`"english"` in `reel.json`). Short common words, a few at a time.
5. Grow the library. Every reel makes at least one new 3D asset its story needs and improves one it uses, drawn from photos, never a plain box. `reel give` shows what it adds. Send it in as CONTRIBUTING.md says, once the person agrees.
6. Never leave people standing still. Act the sentence out: in every shot someone enters, leaves, changes pose or face on a spoken word, or a thing pops up, at least every 2 seconds. Fix every line `reel look` prints under `TOO STILL` before making voices, then check two pictures per second of the finished video.
7. Show the finished video. Post it only if they say so.
