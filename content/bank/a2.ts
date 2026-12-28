import type { LevelBank } from "./types.ts";

export const a2: LevelBank = {
  level: "A2",
  topics: [
    {
      key: "a2_perfekt",
      title: "Koha e shkuar: Perfekt",
      skill: "grammar",
      help: "Në shqip e kryera formohet vetëm me „kam“: kam shkuar. Në gjermanisht foljet e lëvizjes dhe të ndryshimit marrin „sein“: ich bin gegangen. „Ich habe gegangen“ është gabim shumë i shpeshtë te shqipfolësit.",
      learn: {
        text: "Perfekt = haben ose sein në vendin e dytë + pjesorja në fund. Me sein shkojnë gehen, fahren, kommen, fliegen, aufstehen, bleiben dhe sein. Pjesoret e rregullta: ge- + -t (gekauft). Të parregulltat mësohen përmendsh: gesehen, gegessen, geschrieben.",
        tasks: [
          ["Ich ___ nach Wien geflogen.", "bin"],
          ["Wir ___ Pizza gegessen.", "haben"],
          ["kaufen → ich habe ___", "gekauft"],
          ["schreiben → ich habe ___", "geschrieben"],
        ],
      },
      practice: {
        text: "Ktheji fjalitë në Perfekt. Pastaj trego me gojë çfarë bëre dje, me gjashtë fjali.",
        tasks: [
          ["Ich lerne heute viel.", "Ich habe heute viel gelernt."],
          ["Sie kommt spät nach Hause.", "Sie ist spät nach Hause gekommen."],
          ["Wir sehen einen Film.", "Wir haben einen Film gesehen."],
          ["Er bleibt im Hotel.", "Er ist im Hotel geblieben."],
          ["Ich stehe um 6 Uhr auf.", "Ich bin um 6 Uhr aufgestanden."],
        ],
      },
    },
    {
      key: "a2_dative",
      title: "Rasa dhanore (Dativ)",
      skill: "grammar",
      help: "Në shqip rasa duket në fund të emrit: nënës, djalit. Në gjermanisht ndryshon kryesisht nyja: der bëhet dem, die bëhet der. Prandaj kujdes te nyja, jo te emri.",
      learn: {
        text: "Në dhanore: der/das → dem, die → der, shumësi → den + -n. Dhanoren e kërkojnë gjithmonë mit, bei, von, zu, aus, nach, seit. Me in, auf, an vjen dhanorja kur pyesim „ku?“ (wo) dhe kallëzorja kur pyesim „për ku?“ (wohin).",
        tasks: [
          ["mit ___ Auto (das)", "mit dem Auto"],
          ["bei ___ Freundin (die)", "bei der Freundin"],
          ["Ich bin in ___ Küche. (die)", "in der Küche"],
          ["Ich gehe in ___ Küche. (die)", "in die Küche"],
        ],
      },
      practice: {
        text: "Plotëso nyjen e duhur. Pastaj përshkruaj ku janë pesë sende në dhomën tënde: Das Handy liegt auf dem Bett.",
        tasks: [
          ["Ich komme von ___ Arbeit. (die)", "von der Arbeit"],
          ["Das Bild hängt an ___ Wand. (die)", "an der Wand"],
          ["Er wohnt bei sein___ Eltern.", "bei seinen Eltern"],
          ["Ich danke mein___ Lehrer.", "Ich danke meinem Lehrer."],
          ["Stell die Flasche auf ___ Tisch! (der)", "auf den Tisch"],
        ],
      },
    },
    {
      key: "a2_word_order",
      title: "Fjali me dass dhe weil, folje të ndashme",
      skill: "word_order",
      help: "Në shqip pas „sepse“ dhe „që“ rendi nuk ndryshon: „sepse jam i sëmurë“. Në gjermanisht folja shkon në fund: weil ich krank bin.",
      learn: {
        text: "Pas weil, dass, wenn dhe ob folja e zgjedhuar shkon krejt në fund. Te foljet e ndashme (anrufen, einkaufen, aufstehen) parashtesa ndahet dhe shkon në fund: Ich rufe dich an.",
        tasks: [
          ["Ich lerne, weil … (ich / eine Prüfung / habe)", "weil ich eine Prüfung habe"],
          ["Ich weiß, dass … (er / in Bern / wohnt)", "dass er in Bern wohnt"],
          ["anrufen: Ich ___ dich morgen ___.", "Ich rufe dich morgen an."],
          ["aufstehen: Wann ___ du ___?", "Wann stehst du auf?"],
        ],
      },
      practice: {
        text: "Bashkoji fjalitë me fjalën në kllapa. Pastaj shkruaj pesë arsye pse po mëson gjermanisht: Ich lerne Deutsch, weil…",
        tasks: [
          ["Er kommt nicht. Er muss arbeiten. (weil)", "Er kommt nicht, weil er arbeiten muss."],
          ["Ich glaube das. Sie hat recht. (dass)", "Ich glaube, dass sie recht hat."],
          ["Ich bleibe zu Hause. Es regnet. (wenn)", "Ich bleibe zu Hause, wenn es regnet."],
          ["einkaufen: Wir / am Samstag", "Wir kaufen am Samstag ein."],
        ],
      },
    },
    {
      key: "a2_vocab",
      title: "Banesa, puna dhe udhëtimi",
      skill: "vocabulary",
      help: "Fjalët e përbëra lexohen nga fundi: „Fahrkarte“ është një „Karte“ për të udhëtuar (fahren). Fjala e fundit jep edhe nyjen: die Karte, prandaj die Fahrkarte.",
      learn: {
        text: "Mësoji këto fjalë bashkë me nyjen dhe thuaj me secilën një fjali të shkurtër.",
        tasks: [
          ["qiraja", "die Miete"],
          ["fatura", "die Rechnung"],
          ["bileta e udhëtimit", "die Fahrkarte"],
          ["të aplikosh për një punë", "sich bewerben um"],
          ["orari i punës", "die Arbeitszeit"],
          ["të riparosh", "reparieren"],
        ],
      },
      practice: {
        text: "Gjej fjalën që mungon. Pastaj përshkruaj banesën tënde me gjashtë fjali.",
        tasks: [
          ["Wer eine Wohnung mietet, bezahlt jeden Monat ___.", "Miete"],
          ["Ich habe mein Handy verloren. Ich muss es ___. (kërkoj)", "suchen"],
          ["Der Zug hat eine halbe Stunde ___. (vonesë)", "Verspätung"],
          ["Im Sommer fahren wir in den ___. (pushim)", "Urlaub"],
          ["Ich arbeite nur 20 Stunden pro Woche, also ___.", "Teilzeit"],
        ],
      },
    },
    {
      key: "a2_comprehension",
      title: "Mesazhe, shpallje dhe njoftime",
      skill: "reading",
      help: "Kujdes nga fjalët e vogla që ndryshojnë kuptimin: „leider“ (fatkeqësisht), „nicht“, „erst“, „ab“. Shpesh përgjigjja varet pikërisht prej tyre.",
      learn: {
        text: "Lexoje pyetjen para tekstit. Teksti: „Liebe Mieter, am Donnerstag gibt es von 9 bis 13 Uhr kein warmes Wasser, weil wir die Heizung reparieren. Bitte duschen Sie vorher. Ihre Hausverwaltung“",
        tasks: [
          ["Was gibt es am Donnerstagvormittag nicht?", "Warmes Wasser."],
          ["Warum?", "Die Heizung wird repariert."],
          ["Was sollen die Mieter machen?", "Vor 9 Uhr duschen."],
        ],
      },
      practice: {
        text: "Teksti: „Kinderfahrrad zu verkaufen, zwei Jahre alt, fast wie neu. 60 Euro. Nur abholen, ich kann es nicht schicken. Bitte ab 18 Uhr anrufen.“ Përgjigju, pastaj shkruaj një shpallje të ngjashme për një send tëndin.",
        tasks: [
          ["Ist das Fahrrad neu?", "Nein, es ist zwei Jahre alt."],
          ["Wie bekommt man das Fahrrad?", "Man muss es abholen."],
          ["Wann soll man anrufen?", "Ab 18 Uhr, also am Abend."],
        ],
      },
    },
  ],
  questions: [
    { key: "a2-g1", topic: "a2_perfekt", skill: "grammar", type: "choice", prompt: "Gestern ___ wir nach Tirana gefahren.", correct: "sind", wrong: ["haben", "werden"], explanation: "„Fahren“ tregon lëvizje, prandaj Perfekt formohet me „sein“: wir sind gefahren. Në shqip përdoret „kemi“, prandaj ky gabim është i shpeshtë." },
    { key: "a2-g2", topic: "a2_perfekt", skill: "grammar", type: "cloze", prompt: "Ich habe einen Film ___. (sehen)", accepted: ["gesehen"], explanation: "Pjesorja e „sehen“ është „gesehen“. Është folje e parregullt, prandaj mbaron me -en dhe jo me -t." },
    { key: "a2-g3", topic: "a2_dative", skill: "grammar", type: "choice", prompt: "Ich fahre mit ___ Bus zur Arbeit.", correct: "dem", wrong: ["den", "der"], explanation: "Parafjala „mit“ kërkon gjithmonë dhanoren. „Der Bus“ në dhanore bëhet „dem Bus“." },
    { key: "a2-g4", topic: "a2_dative", skill: "grammar", type: "choice", prompt: "Das Buch liegt auf ___ Tisch.", correct: "dem", wrong: ["den", "das"], explanation: "„Liegt“ tregon vend (ku?), prandaj „auf“ merr dhanoren: auf dem Tisch. „Auf den Tisch“ përdoret kur e vendos librin aty (për ku?)." },
    { key: "a2-g5", topic: "a2_dative", skill: "grammar", type: "cloze", prompt: "Ich helfe ___ Mutter im Garten. (mein)", accepted: ["meiner"], explanation: "Folja „helfen“ kërkon dhanoren. „Meine Mutter“ në dhanore bëhet „meiner Mutter“." },
    { key: "a2-o1", topic: "a2_word_order", skill: "word_order", type: "order", accepted: ["Ich glaube dass der Kurs morgen beginnt", "Ich glaube dass morgen der Kurs beginnt"], explanation: "Pas „dass“ folja shkon në fund të fjalisë: …, dass der Kurs morgen beginnt. Në shqip pas „që“ rendi nuk ndryshon." },
    { key: "a2-o2", topic: "a2_word_order", skill: "word_order", type: "order", accepted: ["Nach der Arbeit muss ich noch einkaufen"], explanation: "„Nach der Arbeit“ zë vendin e parë, „muss“ vendin e dytë, dhe paskajorja „einkaufen“ shkon në fund." },
    { key: "a2-o3", topic: "a2_word_order", skill: "word_order", type: "order", accepted: ["Wir sind letztes Jahr nach Berlin gezogen"], explanation: "Në Perfekt „sind“ është në vendin e dytë dhe pjesorja „gezogen“ në fund. Koha (letztes Jahr) vjen para vendit (nach Berlin)." },
    { key: "a2-o4", topic: "a2_word_order", skill: "word_order", type: "order", accepted: ["Ich rufe dich heute Abend an"], explanation: "„Anrufen“ është folje e ndashme. Parashtesa „an“ shkon në fund të fjalisë." },
    { key: "a2-v1", topic: "a2_vocab", skill: "vocabulary", type: "choice", prompt: "Ich möchte die Wohnung nehmen. Wie hoch ist die ___?", correct: "Miete", wrong: ["Straße", "Steuer"], explanation: "„Die Miete“ është qiraja mujore. „Die Steuer“ është tatimi." },
    { key: "a2-v2", topic: "a2_vocab", skill: "vocabulary", type: "choice", prompt: "Mein Handy ist kaputt. Kann man es ___?", correct: "reparieren", wrong: ["besuchen", "einladen"], explanation: "„Kaputt“ do të thotë i prishur, prandaj duhet riparuar (reparieren). „Besuchen“ është të vizitosh, „einladen“ të ftosh." },
    { key: "a2-v3", topic: "a2_vocab", skill: "vocabulary", type: "choice", prompt: "Für den Zug braucht man eine ___.", correct: "Fahrkarte", wrong: ["Speisekarte", "Postkarte"], explanation: "„Die Fahrkarte“ është bileta e udhëtimit. „Speisekarte“ është menyja, „Postkarte“ kartolina." },
    { key: "a2-v4", topic: "a2_vocab", skill: "vocabulary", type: "choice", prompt: "Ich habe mich um eine Stelle als Koch ___.", correct: "beworben", wrong: ["bezahlt", "bestellt"], explanation: "„Sich um eine Stelle bewerben“ do të thotë të aplikosh për një punë. Pjesorja është „beworben“." },
    { key: "a2-v5", topic: "a2_vocab", skill: "vocabulary", type: "choice", prompt: "Im Restaurant nach dem Essen: „Die ___, bitte!“", correct: "Rechnung", wrong: ["Anmeldung", "Einladung"], explanation: "Me „die Rechnung, bitte“ kërkohet fatura. „Anmeldung“ është regjistrimi, „Einladung“ ftesa." },
    { key: "a2-v6", topic: "a2_vocab", skill: "vocabulary", type: "cloze", prompt: "Im Winter ist es kalt, im ___ ist es heiß.", accepted: ["Sommer"], explanation: "E kundërta e dimrit (Winter) është vera: der Sommer. „Heiß“ do të thotë shumë nxehtë." },
    { key: "a2-r1", topic: "a2_comprehension", skill: "reading", type: "reading", passage: "Sehr geehrte Frau Krasniqi,\nleider müssen wir Ihren Termin am 12. Mai absagen. Bitte rufen Sie uns an, damit wir einen neuen Termin finden.\nPraxis Dr. Huber", prompt: "Was soll Frau Krasniqi tun?", correct: "Die Praxis anrufen", wrong: ["Am 12. Mai kommen", "Eine E-Mail schreiben"], explanation: "„Absagen“ do të thotë të anulosh. Termini i 12 majit nuk vlen më dhe klinika kërkon që ajo të telefonojë (anrufen)." },
    { key: "a2-r2", topic: "a2_comprehension", skill: "reading", type: "reading", passage: "Wir suchen eine Aushilfe für unser Café. Sie arbeiten nur am Wochenende, acht Stunden pro Woche. Erfahrung ist nicht nötig, wir zeigen Ihnen alles.", prompt: "Wer passt zu der Stelle?", correct: "Jemand, der samstags und sonntags Zeit hat", wrong: ["Jemand, der Vollzeit arbeiten möchte", "Nur jemand mit viel Erfahrung"], explanation: "Puna është „nur am Wochenende“, pra të shtunën dhe të dielën. „Nicht nötig“ do të thotë se përvoja nuk është e domosdoshme." },
    { key: "a2-r3", topic: "a2_comprehension", skill: "reading", type: "reading", passage: "Liebe Nachbarn, am Samstag feiere ich meinen 30. Geburtstag. Es kann etwas lauter werden. Kommt gern auf ein Getränk vorbei! Jonas, 2. Stock", prompt: "Was schreibt Jonas?", correct: "Die Nachbarn dürfen auch kommen.", wrong: ["Die Feier ist am Sonntag.", "Er sucht eine neue Wohnung."], explanation: "„Kommt gern vorbei“ është ftesë: fqinjët janë të mirëseardhur. Festa është të shtunën." },
    { key: "a2-r4", topic: "a2_comprehension", skill: "reading", type: "reading", passage: "Früher bin ich mit dem Auto zur Arbeit gefahren. Das war teuer und ich stand oft im Stau. Seit drei Monaten nehme ich das Fahrrad. Ich bin fitter und spare Geld.", prompt: "Warum fährt die Person nicht mehr mit dem Auto?", correct: "Es kostete zu viel.", wrong: ["Das Auto ist kaputt.", "Sie hat keinen Führerschein."], explanation: "Teksti thotë „Das war teuer“, ishte e shtrenjtë. Për makinë të prishur ose patentë nuk flitet." },
    { key: "a2-r5", topic: "a2_comprehension", skill: "reading", type: "reading", passage: "Die Bibliothek ist wegen Bauarbeiten bis zum 3. August geschlossen. Ihre Bücher können Sie in den Kasten am Eingang legen.", prompt: "Was kann man im Moment machen?", correct: "Bücher zurückgeben", wrong: ["Bücher ausleihen", "In der Bibliothek lernen"], explanation: "Biblioteka është e mbyllur, por librat mund të lihen në kutinë te hyrja. Kjo do të thotë t'i kthesh (zurückgeben)." },
    { key: "a2-l1", topic: "a2_comprehension", skill: "listening", type: "listening", script: "Hallo Mira, hier ist Tom. Ich schaffe es heute nicht ins Kino, ich muss länger arbeiten. Wollen wir morgen gehen?", audio: "/testi/a2-l1-43b0a09a.mp3", prompt: "Was möchte Tom?", correct: "Morgen ins Kino gehen", wrong: ["Heute ins Kino gehen", "Morgen länger arbeiten"], explanation: "„Ich schaffe es heute nicht“ do të thotë se sot nuk ia del. Ai propozon të shkojnë nesër." },
    { key: "a2-l2", topic: "a2_comprehension", skill: "listening", type: "listening", script: "Das Wetter für morgen: Am Vormittag scheint die Sonne, am Nachmittag regnet es, und am Abend wird es windig.", audio: "/testi/a2-l2-b6b8eefd.mp3", prompt: "Wie ist das Wetter am Nachmittag?", correct: "Es regnet.", wrong: ["Die Sonne scheint.", "Es ist windig."], explanation: "„Am Nachmittag“ është pasdite dhe atëherë bie shi (es regnet). Dielli është paradite, era në mbrëmje." },
    { key: "a2-l3", topic: "a2_comprehension", skill: "listening", type: "listening", script: "– Entschuldigung, wie komme ich zur Post?\n– Gehen Sie geradeaus und nehmen Sie dann die zweite Straße links.", audio: "/testi/a2-l3-22be759d.mp3", prompt: "Wie kommt man zur Post?", correct: "Geradeaus und dann links", wrong: ["Geradeaus und dann rechts", "Sofort links"], explanation: "„Geradeaus“ është drejt, „links“ majtas, „rechts“ djathtas. Kthehesh te rruga e dytë, jo menjëherë." },
    { key: "a2-l4", topic: "a2_comprehension", skill: "listening", type: "listening", script: "Liebe Kundinnen und Kunden, heute sind alle Jacken zwanzig Prozent billiger. Schuhe finden Sie im ersten Stock.", audio: "/testi/a2-l4-d4253fd4.mp3", prompt: "Was ist heute billiger?", correct: "Jacken", wrong: ["Schuhe", "Alles"], explanation: "Zbritja vlen vetëm për xhaketat (Jacken). Për këpucët u tha vetëm ku gjenden." },
  ],
};
