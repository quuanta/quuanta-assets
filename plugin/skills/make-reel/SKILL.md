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
   - Hands really hold things, and heavy things make the body lean.
   - One kind of English in voice, spelling and captions, the one the viewers speak (`"english"` in `reel.json`). Short common words, a few at a time.
5. Grow the library. Every reel makes at least one new 3D asset its story needs and improves one it uses, drawn from photos, never a plain box. `reel give` shows what it adds. Send it in as CONTRIBUTING.md says, once the person agrees.
6. Never leave people standing still. Act the sentence out: in every shot someone enters, leaves, changes pose or face on a spoken word, or a thing pops up, at least every 2 seconds. Fix every line `reel look` prints under `TOO STILL` before making voices, then check two pictures per second of the finished video.
7. Show the finished video. Post it only if they say so.
