# Deutsch Imitator

Practise German pronunciation by shadowing: listen to a sentence, repeat it and compare your recording. The interface is available in English and German.

**Live demo:** https://deutschimitatorwunder.netlify.app

## Why

Reading a sentence aloud does not show how it should sound. Shadowing puts the model and your own voice next to each other.

## Features

- Three preset sentences from A1 to B1 with stress marks, linked words and a pronunciation tip
- Playback at 0.8x, 1.0x or 1.2x
- Recording in the browser. Audio stays on the device.
- Export of your recording as a WAV file

## Limits

- "Generate with AI", "Add Custom Text" and the comparison mixes with a Gemini voice need a Gemini API key. The public demo has none, so it uses the voice of the browser and these functions are not available there.
- There are no automated tests in this repository yet.

## Run it locally

```bash
python3 -m http.server 8000
```

Open http://127.0.0.1:8000 and allow the microphone. Everything is in `index.html`: HTML, JavaScript, Web Audio API and libraries from a CDN.
