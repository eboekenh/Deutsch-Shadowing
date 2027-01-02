// Letters and sounds. Texts for learners exist in German and English.
// Pair: [word A, word B, meaning A, meaning B].
const SOUND_GROUPS = [
    { id: 'vowels', title: { de: 'Lange und kurze Vokale', en: 'Long and short vowels' },
      intro: { de: 'Lang: vor „h“, bei doppeltem Vokal, bei „ie“ und meist vor einem einzelnen Konsonanten. Kurz: meist vor zwei oder mehr Konsonanten.',
               en: 'Long: before "h", with a double vowel, with "ie" and usually before a single consonant. Short: usually before two or more consonants.' },
      labels: { de: ['lang', 'kurz'], en: ['long', 'short'] },
      sounds: [
        { sign: 'A a', tip: { de: 'Der Mund ist weit offen. Beim langen A bleibt er länger so.', en: 'The mouth is wide open. For the long A, hold it longer.' }, pairs: [['Staat', 'Stadt', 'state', 'city'], ['Schal', 'Schall', 'scarf', 'sound']] },
        { sign: 'E e', tip: { de: 'Langes E: Lippen breit, fast wie ein Lächeln. Kurzes E: Mund offener.', en: 'Long E: lips spread, almost a smile. Short E: mouth more open.' }, pairs: [['Beet', 'Bett', 'flower bed', 'bed'], ['stehlen', 'stellen', 'to steal', 'to put']] },
        { sign: 'I i', tip: { de: 'Langes I: Lippen sehr breit. Kurzes I: lockerer.', en: 'Long I: lips very wide. Short I: more relaxed.' }, pairs: [['Miete', 'Mitte', 'rent', 'middle'], ['ihnen', 'innen', 'them', 'inside']] },
        { sign: 'O o', tip: { de: 'Langes O: Lippen klein und rund. Kurzes O: Mund offener.', en: 'Long O: lips small and round. Short O: mouth more open.' }, pairs: [['Ofen', 'offen', 'oven', 'open'], ['wohne', 'Wonne', 'live', 'delight']] },
        { sign: 'U u', tip: { de: 'Langes U: Lippen weit nach vorn. Kurzes U: lockerer.', en: 'Long U: push your lips forward. Short U: more relaxed.' }, pairs: [['Buße', 'Busse', 'penance', 'buses'], ['Ruhm', 'Rum', 'fame', 'rum']] },
        { sign: 'Ä ä', tip: { de: 'Langes Ä: wie ein offenes, langes E. Kurzes Ä klingt genau wie kurzes E.', en: 'Long Ä: an open, long E. Short Ä sounds exactly like short E.' }, pairs: [['käme', 'Kämme', 'would come', 'combs'], ['Stähle', 'Ställe', 'steels', 'stables']] },
        { sign: 'Ö ö', tip: { de: 'Sag ein langes E und mach die Lippen rund.', en: 'Say a long German E and round your lips.' }, pairs: [['Höhle', 'Hölle', 'cave', 'hell']] },
        { sign: 'Ü ü', tip: { de: 'Sag ein langes I und mach die Lippen rund.', en: 'Say a long German I and round your lips.' }, pairs: [['Hüte', 'Hütte', 'hats', 'hut'], ['fühle', 'Fülle', 'feel', 'abundance']] },
      ] },
    { id: 'umlauts', title: { de: 'Mit und ohne Umlaut', en: 'With and without umlaut' },
      intro: { de: 'Ein Umlaut ändert die Bedeutung. Die Zunge geht nach vorn, die Lippen bleiben bei Ö und Ü rund.', en: 'An umlaut changes the meaning. The tongue moves forward, and for Ö and Ü the lips stay round.' },
      sounds: [
        { sign: 'a / ä', tip: { de: 'Beim Ä geht die Zunge nach vorn.', en: 'For Ä the tongue moves forward.' }, pairs: [['zahlen', 'zählen', 'to pay', 'to count'], ['Bar', 'Bär', 'bar', 'bear']] },
        { sign: 'o / ö', tip: { de: 'Die Lippen bleiben gleich, nur die Zunge bewegt sich.', en: 'The lips stay the same, only the tongue moves.' }, pairs: [['schon', 'schön', 'already', 'beautiful'], ['Ofen', 'Öfen', 'oven', 'ovens']] },
        { sign: 'u / ü', tip: { de: 'Die Lippen bleiben gleich, nur die Zunge bewegt sich.', en: 'The lips stay the same, only the tongue moves.' }, pairs: [['Mutter', 'Mütter', 'mother', 'mothers'], ['Bruder', 'Brüder', 'brother', 'brothers']] },
      ] },
    { id: 'combos', title: { de: 'Zwei Vokale zusammen', en: 'Two vowels together' },
      intro: { de: '„ie“ ist ein langes I. „ei“ und „ai“ klingen wie „ai“, „eu“ und „äu“ wie „oi“.', en: '"ie" is a long "ee". "ei" and "ai" sound like "eye", "eu" and "äu" like "oy".' },
      sounds: [
        { sign: 'ie / ei', tip: { de: 'Merkhilfe: Sprich den zweiten Buchstaben so, wie er im Englischen heißt.', en: 'Memory aid: say the English name of the second letter.' }, pairs: [['Wien', 'Wein', 'Vienna', 'wine'], ['Lied', 'Leid', 'song', 'sorrow']] },
        { sign: 'au / eu', tip: { de: '„au“ beginnt mit A, „eu“ und „äu“ beginnen mit O.', en: '"au" starts with A, "eu" and "äu" start with O.' }, pairs: [['Laute', 'Leute', 'sounds', 'people'], ['Maus', 'Mäuse', 'mouse', 'mice']] },
        { sign: 'ei / eu', tip: { de: 'Bei „eu“ sind die Lippen am Anfang rund.', en: 'For "eu" the lips start rounded.' }, pairs: [['Eile', 'Eule', 'hurry', 'owl'], ['leiten', 'läuten', 'to lead', 'to ring']] },
      ] },
    { id: 'consonants', title: { de: 'Konsonanten', en: 'Consonants' },
      intro: { de: 'Viele Buchstaben klingen anders als im Englischen oder Türkischen. Achte auf W, V, Z, S und CH.', en: 'Many letters sound different from English or Turkish. Watch W, V, Z, S and CH.' },
      sounds: [
        { sign: 'ch / sch', tip: { de: 'Weiches CH: Lippen breit. SCH: Lippen nach vorn.', en: 'Soft CH: lips wide. SCH: lips forward.' }, pairs: [['Kirche', 'Kirsche', 'church', 'cherry'], ['Löcher', 'Löscher', 'holes', 'extinguisher']] },
        { sign: 'ch (ach / ich)', tip: { de: 'Nach A, O, U und AU ist CH rau. Sonst ist es weich.', en: 'After A, O, U and AU the CH is rough. Otherwise it is soft.' }, pairs: [['Buch', 'Bücher', 'book', 'books'], ['Nacht', 'Nächte', 'night', 'nights']] },
        { sign: 's / ß', tip: { de: 'Ein S vor einem Vokal summt. SS und ß sind scharf und summen nicht.', en: 'S before a vowel buzzes. SS and ß are sharp, without buzzing.' }, pairs: [['reisen', 'reißen', 'to travel', 'to tear'], ['weise', 'weiße', 'wise', 'white']] },
        { sign: 's / z', tip: { de: 'Z klingt immer wie TS.', en: 'Z always sounds like TS.' }, pairs: [['Seile', 'Zeile', 'ropes', 'line'], ['Saal', 'Zahl', 'hall', 'number']] },
        { sign: 'v / w', tip: { de: 'V klingt in deutschen Wörtern meist wie F. W klingt wie das V in „Vase“, einem Fremdwort.', en: 'In German words V mostly sounds like F. W sounds like an English V, and so does the V in the loanword "Vase".' }, pairs: [['vier', 'wir', 'four', 'we'], ['Vase', 'Vater', 'vase', 'father']] },
        { sign: 'h', tip: { de: 'Am Wortanfang hört man das H als Hauch. Nach einem Vokal ist es stumm.', en: 'At the start of a word H is a breath. After a vowel it is silent.' }, pairs: [['Haus', 'aus', 'house', 'out'], ['Hund', 'und', 'dog', 'and']] },
        { sign: '-e / -er', tip: { de: '-ER am Ende klingt fast wie ein kurzes A.', en: 'Final -ER sounds almost like a short A.' }, pairs: [['jede', 'jeder', 'every (f.)', 'every (m.)'], ['Lehre', 'Lehrer', 'teaching', 'teacher']] },
        { sign: 'r / l', tip: { de: 'Das R entsteht hinten im Hals, das L mit der Zungenspitze.', en: 'R is made at the back of the throat, L with the tip of the tongue.' }, pairs: [['Rand', 'Land', 'edge', 'country'], ['Reise', 'leise', 'journey', 'quiet']] },
        { sign: 'sp / st', tip: { de: 'Am Wortanfang klingen SP und ST wie SCHP und SCHT.', en: 'At the start of a word SP and ST sound like SHP and SHT.' }, words: [['Spiel', 'game'], ['Sprache', 'language'], ['Stein', 'stone'], ['Straße', 'street']] },
        { sign: '-b, -d, -g', tip: { de: 'Am Wortende klingen B, D, G wie P, T, K.', en: 'At the end of a word B, D, G sound like P, T, K.' }, words: [['gelb', 'yellow'], ['Kind', 'child'], ['Tag', 'day'], ['Zug', 'train']] },
        { sign: '-ig', tip: { de: 'In der Standardaussprache klingt -IG wie „ich“. Im Süden hört man oft „ik“.', en: 'In standard pronunciation -IG sounds like "ich". In the south you often hear "ik".' }, words: [['zwanzig', 'twenty'], ['wichtig', 'important'], ['König', 'king']] },
        { sign: 'ng', tip: { de: 'NG ist ein Laut. Man hört kein G.', en: 'NG is one sound. You do not hear a G.' }, words: [['singen', 'to sing'], ['Finger', 'finger'], ['lang', 'long']] },
        { sign: 'pf, qu, j', tip: { de: 'PF: P und F schnell zusammen. QU klingt wie KW. J klingt wie in „ja“.', en: 'PF: P and F quickly together. QU sounds like KV. J sounds like an English Y.' }, words: [['Apfel', 'apple'], ['Pferd', 'horse'], ['Quelle', 'source'], ['Jahr', 'year']] },
      ] },
];

// [letter, name of the letter, example word]
const ALPHABET = [
    ['A', 'a', 'Apfel'], ['B', 'be', 'Buch'], ['C', 'ce', 'Computer'], ['D', 'de', 'Dach'], ['E', 'e', 'Esel'], ['F', 'ef', 'Fisch'],
    ['G', 'ge', 'Garten'], ['H', 'ha', 'Haus'], ['I', 'i', 'Insel'], ['J', 'jot', 'Jacke'], ['K', 'ka', 'Kind'], ['L', 'el', 'Lampe'],
    ['M', 'em', 'Maus'], ['N', 'en', 'Nase'], ['O', 'o', 'Obst'], ['P', 'pe', 'Pause'], ['Q', 'ku', 'Quelle'], ['R', 'er', 'Regen'],
    ['S', 'es', 'Sonne'], ['T', 'te', 'Tisch'], ['U', 'u', 'Uhr'], ['V', 'vau', 'Vogel'], ['W', 'we', 'Wasser'], ['X', 'ix', 'Taxi'],
    ['Y', 'ypsilon', 'Yoga'], ['Z', 'zet', 'Zug'], ['Ä', 'ä', 'Äpfel'], ['Ö', 'ö', 'Öl'], ['Ü', 'ü', 'Übung'], ['ß', 'eszett', 'Straße'],
];

function soundWords() {
    const words = ALPHABET.map(entry => entry[2]);
    for (const group of SOUND_GROUPS) for (const sound of group.sounds) {
        (sound.pairs || []).forEach(pair => words.push(pair[0], pair[1]));
        (sound.words || []).forEach(word => words.push(word[0]));
    }
    return [...new Set(words)];
}

// Steps for the practice screen: one pair or word per step.
function soundToSteps(group, sound, lang) {
    const labels = group.labels ? group.labels[lang] : null;
    const pairs = (sound.pairs || []).map(([a, b, meaningA, meaningB]) => ({
        german: `${a} / ${b}`, english: `${meaningA} / ${meaningB}`, parts: [a, b],
        phonetic: labels ? `${a} = ${labels[0]}\n${b} = ${labels[1]}` : '', connections: '', tips: sound.tip.en,
    }));
    const words = (sound.words || []).map(([word, meaning]) => ({
        german: word, english: meaning, parts: [word], phonetic: '', connections: '', tips: sound.tip.en,
    }));
    return [...pairs, ...words];
}

if (typeof module !== 'undefined') module.exports = { SOUND_GROUPS, ALPHABET, soundWords, soundToSteps };
