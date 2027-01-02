const test = require('node:test');
const assert = require('node:assert');
const { LESSONS, wordGroups, lessonToSentences } = require('../lessons.js');
const plain = text => text.toLocaleLowerCase('de');

test('every sentence is complete in both languages', () => {
    for (const lesson of LESSONS) {
        assert.ok(lesson.level && lesson.title.de && lesson.title.en);
        for (const sentence of lesson.sentences) {
            assert.equal(sentence.length, 5);
            assert.ok(sentence.every(Boolean), sentence[0]);
        }
    }
});

test('the stress line has the same words as the sentence', () => {
    for (const { sentences } of LESSONS) for (const [german, stress] of sentences) {
        assert.equal(plain(stress.replaceAll(' | ', ' ').replaceAll('_', ' ')), plain(german));
        assert.match(stress, /[A-ZÄÖÜ]{2}/);
    }
});

test('each lesson ends with the whole text', () => {
    for (const lesson of LESSONS) {
        const steps = lessonToSentences(lesson);
        assert.equal(steps.length, lesson.sentences.length + 1);
        assert.equal(steps.at(-1).parts.join(' '), steps.at(-1).german);
    }
});

test('word groups follow the stress line', () => {
    assert.equal(wordGroups('Abends lerne ich Deutsch.', 'Abends | LERne_ich_DEUTSCH.'), 'Abends | lerne + ich + Deutsch');
});
