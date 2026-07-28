# Safety post kit

Social carousel built from `content/files/safety.json` (researched July 5, 2026).
Published kit: https://claude.ai/code/artifact/0cea7bdf-4e6c-417a-8f03-3aa4bef34569

## Regenerate

Slides are plain HTML rendered at 1080×1080 (square, house template) and screenshotted with headless Chromium.
Requires the Archivo family (400/600/700 + Archivo Black) installed locally.

```sh
node gen.mjs                                   # writes slide-1.html … slide-6.html
for i in 1 2 3 4 5 6; do
  headless_shell --disable-gpu --no-sandbox --hide-scrollbars \
    --window-size=1080,1080 --screenshot=slide-$i.png "file://$PWD/slide-$i.html"
done
node build-kit.mjs                             # writes safety-post-kit.html (slides embedded as base64)
```

Note: use the Playwright *headless shell* build (or any true-headless Chromium).
The regular Chromium binary's `--window-size` does not map 1:1 to the viewport
and clips ~85px off the bottom of each slide.

## Copy

- TikTok title: "Crime in London is down 18.5%. Violent crime is up 19%. Both are true"
- Captions (Facebook / first comment / TikTok / Instagram) live in `build-kit.mjs`.
- House rules carried from earlier kits: the link never goes in a caption —
  Facebook first comment or bio only. Nonpartisan: evidence both ways, always.
