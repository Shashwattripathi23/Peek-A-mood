# Paintings

Put each painting here next to the JSON from prompt B in `prompts.md`, using the same file name:

```
demo-joy.png          demo-joy.json
demo-sadness.png      demo-sadness.json
demo-anger.png        demo-anger.json
demo-fear.png         demo-fear.json
demo-love.png         demo-love.json
demo-hope.png         demo-hope.json
demo-friendship.png   demo-friendship.json
level-2.png           level-2.json
level-3.png           level-3.json
level-4.png           level-4.json
```

- The `sceneId` inside the JSON decides what the pair is used for. The file name only has to match between the image and its JSON (`sadness.png` + `sadness.json` is fine). If the JSON has no `sceneId`, the file name is used.
- A `sceneId` of `demo-<feeling>` is the level 1 demo for that feeling. A feeling can't be chosen until its demo exists.
- Every other pair becomes a blind level, shown in random order after the demo.
- `hero.png` (or `.jpg`/`.webp`) is the painting behind the peephole on the landing page. It needs no JSON and is never played. Without it, a random demo painting is used, which can show a player that demo's hidden objects.
- `.png`, `.jpg`, `.jpeg` and `.webp` all work. The JSON may be wrapped in a ```` ```json ```` fence.
- Any file that can't be used is listed in red on the start screen, with the reason.
- Restart `npm run dev` after adding new files.
