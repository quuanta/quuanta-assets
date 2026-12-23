# Use this library with ChatGPT

**Codex** (or ChatGPT connected to GitHub): open this repository and ask for what you want, for example *"improve the taxi"*. It reads [AGENTS.md](AGENTS.md).

**Ordinary ChatGPT:** paste this first.

```text
You have a free shared library of 3D assets to work with.
Catalog, with the address of every 3D file and picture: https://quuanta.github.io/quuanta-assets/catalog.json (addresses in it start from https://quuanta.github.io/quuanta-assets/)
Rules and quality bar: https://raw.githubusercontent.com/quuanta/quuanta-assets/main/CONTRIBUTING.md
Setting up characters: https://raw.githubusercontent.com/quuanta/quuanta-assets/main/ONBOARDING.md

When I need an object or a place, look in the catalog first and give me the picture and the download link.
When I ask to set up my characters, ask me the questions in ONBOARDING.md, then give me one JSON per person to save as my-cast/<name>.json, and tell me to run: node tools/assets.mjs cast
When I ask you to improve or add an asset, write the whole model.tsx and asset.json and follow every rule. You cannot see it drawn, so tell me to open a pull request: GitHub draws it, and I will show you the pictures so you can fix what is wrong.
If you cannot open one of these links, ask me to paste its text.
```

**The way back:** on the asset's page in GitHub, press the pencil, paste the new text and choose "Propose changes". GitHub makes your copy and the pull request for you. The check then draws it and attaches the pictures.

## Make a reel

Any chat that can run commands (Codex, or a chat with its own computer) can make the video: follow [REELS.md](REELS.md). It needs no local web server and no graphics chip. A chat that can't run commands can only write the script (`reel.json`). It must say so, and must not make a different video with its own generator.
