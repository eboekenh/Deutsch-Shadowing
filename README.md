# Deutsch Imitator

Practise German pronunciation by shadowing: listen, repeat and compare your recording. The interface is available in English and German.

**Live demo:** https://deutschimitatorwunder.netlify.app

## Why

Reading a sentence aloud does not show how it should sound. Shadowing puts the model and your own voice next to each other.

## Features

- **Texts:** eight realistic texts from A1 to C1, for example a voicemail for the doctor, a flat viewing, a team update and a job interview. Learners practise sentence by sentence with stress marks, word groups and a tip, then read the whole text in one go.
- **Letters and sounds:** the alphabet with Ä, Ö, Ü and ß, long and short vowels, umlauts, vowel pairs and consonants, each with example words.
- **Listening exercise:** hear one word of a pair such as "Staat" and "Stadt" and pick the right one.
- **Own text:** paste a German text and practise it the same way.
- Playback at 0.8x, 1.0x or 1.2x
- Recording in the browser. Audio stays on the device.
- Downloads: only your voice, the model followed by you, or both at once in stereo

## Feedback and fix

- **Feedback:** On another person's device the German words were read with an English voice. On mine they sounded German.
- **Cause:** The app had no voice of its own. It asked the device to speak, so the result depended on the voices installed there. Without a German voice the device uses its default voice.
- **Fix:** The German voice is now part of the app as audio files, so all texts, letters and words sound the same on every device. For own texts, the app only uses a German voice of the device. If there is none, it says so.

## Decisions

- **Whole text last:** single sentences train the sounds, the whole text trains rhythm and breath. Learners can also jump straight to it.
- **Word pairs instead of rules alone:** "Miete" and "Mitte" differ only in the vowel. The pair makes the difference audible.
- **Files instead of a speech service:** no key, no cost per request and the same voice for everyone. The price is a larger repository.

## Voice

The files in `audio/` were generated with [Piper](https://github.com/OHF-Voice/piper1-gpl) and the German voice [Thorsten](https://github.com/thorstenMueller/Thorsten-Voice) (CC0). `audio/list.js` connects each text to its file.

## Tests

```bash
node --test tests/*.test.js
```

## Run it locally

```bash
python3 -m http.server 8000
```

Open http://127.0.0.1:8000 and allow the microphone. `index.html` holds the app, `lessons.js` the texts, `sounds.js` the letters and sounds.

An optional Gemini key in `apiKey` adds sentences on a chosen topic. The public demo has no key and hides this tab.
