# RutaB2 — Spanish from A0 to DELE B2

A static study web app for learning Castilian (Spain) Spanish from complete beginner to the DELE B2 exam.

**Live site:** https://huihuixdd.github.io/learnspanish/ (after GitHub Pages is turned on)

## What's inside
- **Lesson 1 · Saludos y presentaciones** — vocabulary (gender, plural, IPA, audio), phrases, grammar with full verb conjugations, listening with slow playback, speaking & shadowing (recordings stay on your device), exercises with missed items re-queued, culture & media.
- **Review** — forgetting-curve spaced repetition, with Anki export.
- **DELE B2 practice** — reading/cloze, timed writing with rubric and model answers, 2-pass listening, speaking prep.

## How it works outside Claude
- **Progress** is saved in your browser (localStorage). Use *Download backup* / *Load backup* on the Today page to move it between devices.
- **Audio** uses your browser's built-in Spanish voices (es-ES preferred). Chrome, Safari and Edge all include one.
- **Tutor chat, writing feedback and examiner questions** open Claude (claude.ai) in a new tab with the prompt filled in and copied to your clipboard.

## Run locally
No build step. Open `index.html` in a browser, or serve the folder:

```sh
python3 -m http.server 8000
```

## Files
- `index.html` — layout and styles
- `data.js` — course content
- `app.js` — app logic
