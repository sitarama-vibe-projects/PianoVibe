# PianoVibe

A step-by-step piano course for beginners. It runs in the browser and can be installed on a phone or tablet like an app.

## Files

- `index.html` – the app
- `samples/` – the piano sounds (Salamander Grand Piano by Alexander Holm, CC BY 3.0)
- `voice.json` – the recorded voice for all instructions (made with the Kokoro text-to-speech model, voice "Heart", Apache 2.0)
- `icons/` and `manifest.webmanifest` – the app icon and install details
- `sw.js` – lets the app work offline after the first visit

## Updating the app

1. Upload the new files to this repository, replacing the old ones.
2. Open `sw.js` and change `pianovibe-v1` to the next number (`pianovibe-v2`, and so on). This tells installed copies to download the update.
3. On each device, close and reopen the app twice to pick up the new version.

Each learner's progress is saved on the device, not in this repository. Use **Piano → Back up progress** in the app to keep a copy.
