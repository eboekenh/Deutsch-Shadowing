const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const root = path.join(__dirname, '..');
global.window = {};
require('../audio/list.js');
const GermanVoice = require('../german-voice.js');
const spoken = new Set(Object.keys(window.GERMAN_AUDIO));

test('every listed recording exists and has sound in it', () => {
    for (const file of Object.values(window.GERMAN_AUDIO)) {
        assert.ok(fs.statSync(path.join(root, 'audio', file)).size > 2000, file);
    }
});

test('only German voices are used', () => {
    const english = { lang: 'en-US' };
    const austrian = { lang: 'de-AT' };
    const german = { lang: 'de-DE' };
    assert.equal(GermanVoice.findGerman([english]), null);
    assert.equal(GermanVoice.findGerman([english, austrian]), austrian);
    assert.equal(GermanVoice.findGerman([austrian, german]), german);
});

test('every text, letter and word has a recording', () => {
    const { LESSONS } = require('../lessons.js');
    const { ALPHABET, soundWords } = require('../sounds.js');
    const texts = [...LESSONS.flatMap(lesson => lesson.sentences.map(s => s[0])), ...ALPHABET.map(a => a[0]), ...soundWords()];
    assert.deepEqual(texts.filter(text => !spoken.has(text)), []);
});
