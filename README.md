# Quiet Reader

A quiet Markdown reader that plays your text one sentence at a time. Each paragraph is a scene with its own colour; the side panel keeps a map of the book and shows a card only when a sentence earns one (people, money, years, a "but" turn, a term, a list, a question). Rules + compromise NLP, no AI.

**Open:** https://dhvl1992.github.io/reader/

## Install on Android
1. Open the link above in Chrome.
2. Tap **Install app on this device** in the Library (or Chrome ⋮ → **Install app**).
3. It opens full screen and works offline.

## Use
- Tap right / swipe left / Space / Enter / → → next sentence. Tap left / swipe right / ← → back.
- Bottom road = every scene; tap to jump. Map: chapters and sections (on phones, tap the top line).
- `A−` / `A+` or `+` / `-` for size, `Esc` for library.

## Markdown rules
`# Title` = book title · `## …` = chapter · `### …` or a `**bold line**` = section · `---` = new scene · `> …` = quote · `**word**` = highlighted · lists and tables = checklist card. Plain text: "Chapter 2: …" / "Bite 3: …" lines are picked up.

Books and reading position are saved on the device (browser storage), not on any server.

## Update the app
1. Edit files.
2. In `sw.js`, change `VERSION` (e.g. `qr-v1` → `qr-v2`).
3. Commit and push. Phones get the new version on next open.

## Files
| File | Purpose |
|---|---|
| `index.html` | The whole app (HTML + CSS + JS) |
| `sw.js` | Offline cache |
| `manifest.webmanifest` | App name, icon, full-screen mode |
| `icons/` | App icons |
| `vendor/fonts/` | Literata reading font, hosted here (copied by `.github/workflows/vendor-fonts.yml`; no Google Fonts) |
| `vendor/compromise.js` | People finder ([compromise](https://github.com/spencermountain/compromise) NLP, MIT), copied by `.github/workflows/vendor-nlp.yml`. Optional — rules still work without it |
