// Practice texts. Each sentence: [German, stress, English, tip (DE), tip (EN)].
// Stress line: CAPITALS = stressed syllable, _ = say as one group, | = short pause.
const LESSONS = [
    {
        level: 'A1', title: { de: 'Sich im Kurs vorstellen', en: 'Introducing yourself in class' },
        sentences: [
            ['Hallo, ich heiße Mariam und komme aus Marokko.', 'HalLO, | ich_HEIße_MARiam | und_KOMme_aus_MaROKko.', 'Hello, my name is Mariam and I come from Morocco.', 'Das „ch“ in „ich“ ist weich. Es klingt fast wie ein geflüstertes „j“.', 'The "ch" in "ich" is soft, close to a whispered "y" as in "yes".'],
            ['Ich wohne seit einem Jahr in Berlin.', 'Ich_WOHne | seit_einem_JAHR | in_BerLIN.', 'I have lived in Berlin for a year.', 'Das „w“ in „wohne“ klingt wie in „Vase“. Das „h“ hört man nicht, es macht das „o“ lang.', 'The "w" in "wohne" sounds like an English "v". The "h" is silent and makes the "o" long.'],
            ['Von Montag bis Freitag arbeite ich in einem Café.', 'Von_MONtag_bis_FREItag | ARbeite_ich | in_einem_CaFÉ.', 'From Monday to Friday I work in a café.', 'Das „g“ am Ende von „Montag“ und „Freitag“ klingt wie „k“.', 'The final "g" in "Montag" and "Freitag" sounds like a "k".'],
            ['Abends lerne ich Deutsch.', 'Abends | LERne_ich_DEUTSCH.', 'In the evening I learn German.', 'Das „ds“ am Ende von „Abends“ klingt wie „ts“.', 'The "ds" at the end of "Abends" sounds like "ts".'],
            ['Am Wochenende koche ich gern mit meinen Freunden.', 'Am_WOchenende | KOche_ich_GERN | mit_meinen_FREUNden.', 'At the weekend I like cooking with my friends.', 'Nach „o“ ist das „ch“ rau und kommt von weiter hinten: „Wochenende“, „koche“.', 'After "o" the "ch" is rough and comes from further back: "Wochenende", "koche".'],
            ['Und was machst du gern?', 'Und_was_MACHST_DU_gern?', 'And what do you like doing?', 'Betone „du“, denn du gibst die Frage zurück.', 'Stress "du", because you are returning the question.'],
        ],
    },
    {
        level: 'A2', title: { de: 'Nachricht an die Arztpraxis', en: 'Voicemail for the doctor’s office' },
        sentences: [
            ['Guten Tag, hier ist Elif Kaya.', 'Guten_TAG, | hier_ist_ELif_KAya.', 'Hello, this is Elif Kaya.', 'Sprich deinen Namen auf einer Mailbox langsamer als den Rest.', 'On a voicemail, say your name more slowly than the rest.'],
            ['Ich habe am Donnerstag um zehn Uhr einen Termin bei Ihnen.', 'Ich_habe_am_DONnerstag | um_ZEHN_Uhr | einen_TerMIN_bei_Ihnen.', 'I have an appointment with you on Thursday at ten o’clock.', '„Termin“ wird auf der zweiten Silbe betont: Ter-MIN.', '"Termin" is stressed on the second syllable: Ter-MIN.'],
            ['Leider muss ich an dem Tag arbeiten und kann nicht kommen.', 'LEIder | muss_ich_an_dem_Tag_ARbeiten | und_kann_NICHT_kommen.', 'Unfortunately I have to work that day and cannot come.', 'Betone „nicht“, das ist die wichtige Information.', 'Stress "nicht", it carries the key information.'],
            ['Haben Sie vielleicht nächste Woche am Nachmittag etwas frei?', 'Haben_Sie_vielLEICHT | NÄCHste_Woche_am_NACHmittag | etwas_FREI?', 'Do you perhaps have anything free next week in the afternoon?', 'Am Ende einer Frage ohne Fragewort geht die Stimme nach oben.', 'In a question without a question word, your voice rises at the end.'],
            ['Sie erreichen mich am besten nach sechzehn Uhr.', 'Sie_erREIchen_mich | am_BESten | nach_SECHzehn_Uhr.', 'The best time to reach me is after four p.m.', 'In „sechzehn“ klingt „ch“ weich wie in „ich“. In „sechs“ klingt „chs“ dagegen wie „ks“.', 'In "sechzehn" the "ch" is soft as in "ich". In "sechs", however, "chs" sounds like "ks".'],
            ['Vielen Dank und auf Wiederhören.', 'Vielen_DANK | und_auf_WIEderhören.', 'Thank you very much and goodbye.', 'Am Telefon sagt man „Auf Wiederhören“ statt „Auf Wiedersehen“.', 'On the phone people say "Auf Wiederhören" instead of "Auf Wiedersehen".'],
        ],
    },
    {
        level: 'A2', title: { de: 'Ein Paket beim Nachbarn abholen', en: 'Picking up a parcel from a neighbour' },
        sentences: [
            ['Hallo, ich wohne im dritten Stock, direkt über Ihnen.', 'HalLO, | ich_wohne_im_DRITten_Stock, | diREKT_ÜBER_Ihnen.', 'Hello, I live on the third floor, right above you.', '„St“ am Wortanfang klingt wie „scht“: „Stock“.', 'At the start of a word, "st" sounds like "sht": "Stock".'],
            ['Der Paketbote hat gestern ein Paket für mich bei Ihnen abgegeben.', 'Der_PaKETbote | hat_GEStern_ein_PaKET_für_mich | bei_IHnen_ABgegeben.', 'The courier left a parcel for me with you yesterday.', 'Bei trennbaren Verben liegt die Betonung vorn: AB-gegeben.', 'Separable verbs are stressed on the prefix: AB-gegeben.'],
            ['Auf der Karte steht Ihr Name.', 'Auf_der_KARte | steht_IHR_Name.', 'Your name is on the card.', 'Das „e“ am Ende von „Karte“ und „Name“ ist kurz und schwach.', 'The final "e" in "Karte" and "Name" is short and weak.'],
            ['Ich war heute Morgen schon einmal da, aber Sie waren nicht zu Hause.', 'Ich_war_heute_MORgen | schon_einmal_DA, | aber_Sie_waren_nicht_zu_HAUse.', 'I came by this morning, but you were not at home.', 'Mach vor „aber“ eine kleine Pause.', 'Make a short pause before "aber".'],
            ['Kann ich es jetzt kurz mitnehmen?', 'Kann_ich_es_jetzt_kurz_MITnehmen?', 'Can I quickly take it with me now?', '„z“ klingt immer wie „ts“: „kurz“, „jetzt“.', 'The letter "z" always sounds like "ts": "kurz", "jetzt".'],
            ['Vielen Dank, dass Sie es angenommen haben!', 'Vielen_DANK, | dass_Sie_es_ANgenommen_haben!', 'Thank you very much for accepting it!', 'Nach „dass“ steht das Verb am Ende. Sprich den Satz bis dorthin in einem Zug.', 'After "dass" the verb goes to the end. Say the clause in one go.'],
        ],
    },
    {
        level: 'B1', title: { de: 'Bei der Wohnungsbesichtigung', en: 'Viewing a flat' },
        sentences: [
            ['Guten Tag, wir haben gestern wegen der Wohnung telefoniert.', 'Guten_TAG, | wir_haben_GEStern | wegen_der_WOHnung_telefoNIERT.', 'Hello, we spoke on the phone yesterday about the flat.', 'Verben auf „-ieren“ werden hinten betont: telefo-NIERT.', 'Verbs ending in "-ieren" are stressed near the end: telefo-NIERT.'],
            ['Die Küche gefällt mir gut, und das Wohnzimmer ist schön hell.', 'Die_KÜche_gefällt_mir_GUT, | und_das_WOHNzimmer_ist_schön_HELL.', 'I like the kitchen, and the living room is nice and bright.', 'Für „ü“ sprichst du ein „i“ und machst dabei die Lippen rund.', 'For "ü", say "ee" and round your lips.'],
            ['Ist die Heizung in den Nebenkosten schon enthalten?', 'Ist_die_HEIzung | in_den_NEbenkosten_schon_entHALten?', 'Is the heating already included in the additional costs?', 'Bei zusammengesetzten Wörtern trägt meist der erste Teil die Betonung: NE-benkosten.', 'In compound words the first part usually carries the stress: NE-benkosten.'],
            ['Ab wann könnte man denn einziehen?', 'Ab_WANN | könnte_man_denn_EINziehen?', 'When would it be possible to move in?', '„Denn“ macht die Frage freundlicher. Es bleibt unbetont.', '"Denn" makes the question friendlier. It stays unstressed.'],
            ['Ich arbeite Vollzeit und kann Ihnen die letzten drei Gehaltsabrechnungen schicken.', 'Ich_arbeite_VOLLzeit | und_kann_Ihnen_die_letzten_DREI | GeHALTSabrechnungen_schicken.', 'I work full time and can send you my last three payslips.', 'Teile das lange Wort zum Üben: Gehalts, Abrechnungen. Dann sprich es zusammen.', 'Split the long word to practise it: Gehalts, Abrechnungen. Then say it as one.'],
            ['Bis wann entscheiden Sie sich ungefähr?', 'Bis_WANN | entSCHEIden_Sie_sich_UNgefähr?', 'By when will you roughly decide?', 'Bei Fragen mit Fragewort geht die Stimme am Ende meist nach unten.', 'In questions with a question word, your voice usually falls at the end.'],
        ],
    },
    {
        level: 'B1', title: { de: 'Kurzes Update im Team', en: 'A short team update' },
        sentences: [
            ['Guten Morgen zusammen, ich fange kurz an.', 'Guten_MORgen_zuSAMmen, | ich_fange_kurz_AN.', 'Good morning everyone, I’ll start.', 'Das „ng“ in „fange“ ist ein Laut wie in „singen“. Man hört kein „g“.', 'The "ng" in "fange" is one sound as in "singer". You do not hear a "g".'],
            ['Gestern habe ich die Rückmeldungen unserer Kunden ausgewertet.', 'GEStern | habe_ich_die_RÜCKmeldungen_unserer_KUNden | AUSgewertet.', 'Yesterday I analysed our customers’ feedback.', 'Das Partizip am Ende ist wichtig. Werde dort nicht leiser.', 'The participle at the end matters. Do not let your voice fade there.'],
            ['Dabei ist mir aufgefallen, dass viele das Formular nicht finden.', 'Dabei_ist_mir_AUFgefallen, | dass_VIEle_das_FormuLAR_nicht_FINden.', 'I noticed that many of them cannot find the form.', '„Formular“ wird auf der letzten Silbe betont: Formu-LAR.', '"Formular" is stressed on the last syllable: Formu-LAR.'],
            ['Ich würde den Link deshalb weiter oben platzieren.', 'Ich_würde_den_LINK_deshalb | weiter_Oben_platZIEren.', 'I would therefore place the link further up.', 'Mit „ich würde“ klingt ein Vorschlag höflich und nicht wie eine Anweisung.', '"Ich würde" makes a suggestion sound polite, not like an instruction.'],
            ['Dafür brauche ich heute noch Unterstützung aus der Entwicklung.', 'Dafür_brauche_ich_HEUte_noch | UnterSTÜTzung_aus_der_EntWICKlung.', 'For that I still need support from development today.', 'In „Unterstützung“ klingt „st“ wie „scht“, weil dort „stützen“ beginnt.', 'In "Unterstützung" the "st" sounds like "sht", because "stützen" starts there.'],
            ['Hat jemand nach der Mittagspause eine halbe Stunde Zeit?', 'Hat_JEmand | nach_der_MITtagspause | eine_halbe_STUNde_Zeit?', 'Does anyone have half an hour after lunch?', 'Das „d“ am Ende von „jemand“ klingt wie „t“.', 'The final "d" in "jemand" sounds like a "t".'],
        ],
    },
    {
        level: 'B2', title: { de: 'Eine Rechnung reklamieren', en: 'Disputing an invoice' },
        sentences: [
            ['Guten Tag, ich rufe wegen einer Rechnung an, die ich gestern bekommen habe.', 'Guten_TAG, | ich_rufe_wegen_einer_RECHnung_an, | die_ich_GEStern_bekommen_habe.', 'Hello, I’m calling about an invoice I received yesterday.', 'Der Relativsatz ist eine Nebeninformation. Sprich ihn etwas schneller und tiefer.', 'The relative clause is extra information. Say it a little faster and lower.'],
            ['Darauf steht ein Betrag, den ich nicht nachvollziehen kann.', 'Darauf_steht_ein_BeTRAG, | den_ich_nicht_NACHvollziehen_kann.', 'It shows an amount that I cannot make sense of.', '„Nachvollziehen“ beginnt mit der Betonung: NACH-vollziehen.', '"Nachvollziehen" is stressed at the start: NACH-vollziehen.'],
            ['Ich habe den Vertrag bereits im September gekündigt und eine Bestätigung erhalten.', 'Ich_habe_den_VerTRAG | bereits_im_SepTEMber_geKÜNdigt | und_eine_BeSTÄtigung_erhalten.', 'I already cancelled the contract in September and received a confirmation.', 'Die Vorsilben „be“, „ge“, „er“ und „ver“ sind nie betont.', 'The prefixes "be", "ge", "er" and "ver" are never stressed.'],
            ['Könnten Sie bitte prüfen, warum trotzdem abgebucht wurde?', 'Könnten_Sie_bitte_PRÜfen, | warum_TROTZdem_ABgebucht_wurde?', 'Could you please check why the money was debited anyway?', 'Bleib in der Stimme ruhig. Der Nachdruck liegt nur auf „trotzdem“.', 'Keep your voice calm. Only "trotzdem" gets emphasis.'],
            ['Am liebsten wäre mir eine kurze schriftliche Antwort per E-Mail.', 'Am_LIEBsten_wäre_mir | eine_kurze_SCHRIFTliche_Antwort | per_E-Mail.', 'I would prefer a short written reply by email.', 'In „schriftliche“ stoßen viele Konsonanten zusammen. Sprich: schrift, liche.', 'Many consonants meet in "schriftliche". Practise it as schrift, liche.'],
            ['Falls Sie noch Unterlagen brauchen, schicke ich sie Ihnen gern zu.', 'Falls_Sie_noch_UNterlagen_brauchen, | schicke_ich_sie_Ihnen_GERN_zu.', 'If you need any more documents, I’ll gladly send them to you.', 'Halte die Stimme am Komma oben. So hört man, dass der Satz weitergeht.', 'Keep your voice up at the comma to show that the sentence continues.'],
        ],
    },
    {
        level: 'B2', title: { de: 'Im Vorstellungsgespräch', en: 'In a job interview' },
        sentences: [
            ['In meiner letzten Stelle habe ich ein kleines Team im Kundenservice geleitet.', 'In_meiner_letzten_STELle | habe_ich_ein_kleines_TEAM | im_KUNdenservice_geLEItet.', 'In my last job I led a small customer service team.', 'Sprich den ersten Satz bewusst langsam. Das gibt dir Ruhe.', 'Say the first sentence slowly on purpose. It gives you calm.'],
            ['Am meisten Spaß hat mir gemacht, wiederkehrende Probleme wirklich zu lösen.', 'Am_MEISten_SPAß_hat_mir_gemacht, | WIEderkehrende_ProBLEme | WIRKlich_zu_LÖsen.', 'What I enjoyed most was really solving recurring problems.', '„Sp“ am Wortanfang klingt wie „schp“: „Spaß“.', 'At the start of a word, "sp" sounds like "shp": "Spaß".'],
            ['Wir haben zum Beispiel die häufigsten Fragen gesammelt und die Anleitung neu geschrieben.', 'Wir_haben_zum_BEIspiel | die_HÄUfigsten_FRAgen_gesammelt | und_die_ANleitung_NEU_geschrieben.', 'For example, we collected the most common questions and rewrote the guide.', '„äu“ klingt genau wie „eu“: „häufigsten“, „neu“.', '"äu" sounds exactly like "eu": "häufigsten", "neu".'],
            ['Danach kamen deutlich weniger Anrufe zu diesem Thema.', 'Danach_kamen_DEUTlich_WEniger_ANrufe | zu_diesem_THEma.', 'After that we had far fewer calls on this topic.', 'Das ist dein Ergebnis. Betone „weniger“ und mach danach eine Pause.', 'This is your result. Stress "weniger" and pause afterwards.'],
            ['An dieser Stelle reizt mich, dass Service und Produktentwicklung so eng zusammenarbeiten.', 'An_dieser_Stelle_REIZT_mich, | dass_SERvice_und_ProDUKTentwicklung | so_ENG_zuSAMmenarbeiten.', 'What appeals to me about this position is that service and product development work so closely together.', '„Reizt mich“ heißt hier „finde ich spannend“. „z“ klingt wie „ts“.', '"Reizt mich" means "appeals to me" here. The "z" sounds like "ts".'],
            ['Mich würde interessieren, woran das Team gerade arbeitet.', 'Mich_würde_interesSIEren, | woRAN_das_Team_gerade_ARbeitet.', 'I would be interested to know what the team is currently working on.', 'Das ist eine indirekte Frage. Die Stimme geht am Ende nach unten.', 'This is an indirect question. Your voice goes down at the end.'],
        ],
    },
    {
        level: 'C1', title: { de: 'Kolumne: Der erfundene Heimweg', en: 'Column: The invented way home' },
        sentences: [
            ['Seit ich von zu Hause aus arbeite, fehlt mir ausgerechnet der Weg zur Arbeit.', 'Seit_ich_von_zu_HAUse_aus_arbeite, | fehlt_mir_AUSgerechnet | der_WEG_zur_Arbeit.', 'Since I started working from home, what I miss is, of all things, the commute.', '„Ausgerechnet“ trägt die Ironie des Satzes. Gib dem Wort etwas mehr Zeit.', '"Ausgerechnet" carries the irony. Give the word a little more time.'],
            ['Früher habe ich mich über volle Bahnen geärgert, heute merke ich, was sie mir gegeben haben.', 'FRÜher_habe_ich_mich_über_volle_BAHnen_geärgert, | HEUte_merke_ich, | was_sie_mir_geGEben_haben.', 'I used to be annoyed by crowded trains, today I realise what they gave me.', 'Stelle „früher“ und „heute“ mit der Betonung gegenüber.', 'Use stress to contrast "früher" and "heute".'],
            ['Zwanzig Minuten lang wollte niemand etwas von mir.', 'ZWANzig_MiNUten_lang | wollte_NIEmand_etwas_von_mir.', 'For twenty minutes nobody wanted anything from me.', 'Ein kurzer Satz nach einem langen wirkt stark. Sprich ihn ruhig.', 'A short sentence after a long one has impact. Say it calmly.'],
            ['Inzwischen klappe ich abends den Laptop zu und gehe einmal um den Block.', 'InZWIschen | klappe_ich_abends_den_LAPtop_zu | und_gehe_einmal_um_den_BLOCK.', 'These days I close my laptop in the evening and walk once around the block.', 'Das kurze „o“ in „Block“ ist offen, das „ck“ macht es kurz.', 'The "o" in "Block" is short and open, the "ck" keeps it short.'],
            ['Das klingt banal, macht aber einen erstaunlich großen Unterschied.', 'Das_klingt_baNAL, | macht_aber_einen_erSTAUNlich_GROßen_UNterschied.', 'It sounds trivial, but it makes a surprisingly big difference.', 'Nach „banal“ bleibt die Stimme kurz oben, denn der Gegensatz folgt noch.', 'Your voice stays up briefly after "banal", because the contrast is still to come.'],
            ['Wer keinen Heimweg mehr hat, muss sich offenbar einen erfinden.', 'Wer_keinen_HEIMweg_mehr_hat, | muss_sich_OFfenbar_einen_erFINden.', 'Anyone who no longer has a way home apparently has to invent one.', 'Das ist die Pointe. Werde vor „erfinden“ etwas langsamer.', 'This is the punch line. Slow down a little before "erfinden".'],
        ],
    },
];

// "ich_HEIße" belongs together, so the groups of the stress line give the word connections.
function wordGroups(german, stress) {
    const words = german.split(' ');
    let next = 0;
    return stress.split(' ').filter(part => part !== '|').map(part => {
        const count = part.split('_').length;
        next += count;
        return words.slice(next - count, next).join(' + ').replace(/[.,!?]/g, '');
    }).join(' | ');
}

function lessonToSentences(lesson) {
    const steps = lesson.sentences.map(([german, stress, english, , tip]) => ({
        german, english, phonetic: stress, connections: wordGroups(german, stress), tips: tip,
    }));
    return [...steps, {
        german: steps.map(s => s.german).join(' '),
        english: steps.map(s => s.english).join(' '),
        phonetic: '', connections: '', tips: '',
        parts: steps.map(s => s.german),
    }];
}

if (typeof module !== 'undefined') module.exports = { LESSONS, wordGroups, lessonToSentences };
