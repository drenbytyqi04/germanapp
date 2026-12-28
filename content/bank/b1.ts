import type { LevelBank } from "./types.ts";

export const b1: LevelBank = {
  level: "B1",
  topics: [
    {
      key: "b1_relative",
      title: "Fjalitë lidhore (Relativsätze)",
      skill: "grammar",
      help: "Në shqip një fjalë e vetme, „që“, mjafton për gjithçka. Në gjermanisht duhet zgjedhur der, die, das, den ose dem. Gjinia vjen nga emri para presjes, rasa nga roli brenda fjalisë lidhore.",
      learn: {
        text: "Hapi 1: gjej gjininë e emrit para presjes. Hapi 2: pyet çfarë roli ka brenda fjalisë lidhore (kush → emërore, cilin → kallëzore, cilit → dhanore). Hapi 3: folja shkon në fund. Mos e ngatërro „das“ (që, për emra asnjanës) me „dass“ (që, pas mendoj, them, di).",
        tasks: [
          ["der Mann, ___ dort steht", "der"],
          ["der Mann, ___ ich kenne", "den"],
          ["die Frau, mit ___ ich arbeite", "der"],
          ["das Haus, ___ er gebaut hat", "das"],
        ],
      },
      practice: {
        text: "Bashkoji dy fjalitë me një fjali lidhore. Pastaj përshkruaj tre persona që njeh: Das ist die Freundin, die…",
        tasks: [
          ["Das ist der Arzt. Er hat mir geholfen.", "Das ist der Arzt, der mir geholfen hat."],
          ["Ich suche das Buch. Du hast es mir gegeben.", "Ich suche das Buch, das du mir gegeben hast."],
          ["Hier wohnt die Familie. Ich habe bei ihr gewohnt.", "Hier wohnt die Familie, bei der ich gewohnt habe."],
          ["Der Film war gut. Wir haben ihn gestern gesehen.", "Der Film, den wir gestern gesehen haben, war gut."],
        ],
      },
    },
    {
      key: "b1_konjunktiv",
      title: "Dëshira dhe kushte: Konjunktiv II",
      skill: "grammar",
      help: "„Do të kisha“ në gjermanisht është një fjalë e vetme: hätte. „Do të isha“ është wäre. Për foljet e tjera përdoret würde + paskajore: ich würde gehen. Mos thuaj „wenn ich würde haben“.",
      learn: {
        text: "Konjunktiv II përdoret për gjëra jo reale, këshilla dhe kërkesa të sjellshme. Mëso katër forma: hätte, wäre, könnte, würde + paskajore. Fjalia me „wenn“ e çon foljen në fund dhe pas presjes fjalia tjetër fillon me folje.",
        tasks: [
          ["Wenn ich reich ___, würde ich reisen. (sein)", "wäre"],
          ["Wenn wir ein Auto ___, würden wir ans Meer fahren. (haben)", "hätten"],
          ["___ Sie mir bitte helfen? (können)", "Könnten"],
          ["An deiner Stelle ___ ich warten. (werden)", "würde"],
        ],
      },
      practice: {
        text: "Ktheji fjalitë në kushte jo reale. Pastaj thuaj me zë katër fjali: Wenn ich in Deutschland wäre, …",
        tasks: [
          ["Ich habe keine Zeit. Ich komme nicht.", "Wenn ich Zeit hätte, würde ich kommen."],
          ["Er ist müde. Er lernt nicht.", "Wenn er nicht müde wäre, würde er lernen."],
          ["Kërkesë e sjellshme: Geben Sie mir das Formular!", "Könnten Sie mir bitte das Formular geben?"],
          ["Këshillë: Geh zum Arzt!", "An deiner Stelle würde ich zum Arzt gehen."],
        ],
      },
    },
    {
      key: "b1_word_order",
      title: "Lidhëza dhe ndërtime me zu",
      skill: "word_order",
      help: "Në shqip themi „harrova ta mbyll derën“, me folje të zgjedhuar. Në gjermanisht përdoret zu + paskajore në fund: Ich habe vergessen, die Tür zu schließen.",
      learn: {
        text: "Pas obwohl, während, nachdem dhe ob folja shkon në fund. Nëse kjo fjali vjen e para, fjalia tjetër fillon menjëherë me folje. Te foljet e ndashme „zu“ futet në mes: abzuschließen, anzurufen. Me „je…, desto…“: pas je folja në fund, pas desto + krahasore vjen folja.",
        tasks: [
          ["Obwohl er krank war, … (er / arbeitete)", "arbeitete er"],
          ["Ich versuche, dich morgen ___. (anrufen)", "anzurufen"],
          ["Ich weiß nicht, ob … (er / kommt / heute)", "ob er heute kommt"],
          ["Je länger ich warte, desto … (nervöser / ich / werde)", "desto nervöser werde ich"],
        ],
      },
      practice: {
        text: "Bashko ose plotëso. Pastaj shkruaj një mendim me tre argumente dhe përdor obwohl, weil dhe deshalb.",
        tasks: [
          ["Es war kalt. Wir haben draußen gegessen. (obwohl, në fillim)", "Obwohl es kalt war, haben wir draußen gegessen."],
          ["Ich habe keine Lust. Ich gehe aus. (zu)", "Ich habe keine Lust auszugehen."],
          ["Kommt der Bus? Ich frage. (ob)", "Ich frage, ob der Bus kommt."],
          ["Man übt viel. Man wird sicher. (je mehr, desto sicherer)", "Je mehr man übt, desto sicherer wird man."],
        ],
      },
    },
    {
      key: "b1_vocab",
      title: "Folje me parafjalë dhe fjalor pune",
      skill: "vocabulary",
      help: "Parafjala nuk përkthehet nga shqipja: „pres autobusin“ është ich warte auf den Bus, „interesohem për“ është sich interessieren für. Mësoje foljen gjithmonë bashkë me parafjalën dhe rasën.",
      learn: {
        text: "Mësoji si një njësi të vetme dhe shkruaj me secilën një fjali për veten.",
        tasks: [
          ["pres dikë ose diçka", "warten auf + Akkusativ"],
          ["interesohem për", "sich interessieren für + Akkusativ"],
          ["gëzohem për diçka që do të vijë", "sich freuen auf + Akkusativ"],
          ["marr pjesë në", "teilnehmen an + Dativ"],
          ["kontratë me afat", "ein befristeter Vertrag"],
          ["periudha e provës", "die Probezeit"],
        ],
      },
      practice: {
        text: "Plotëso parafjalën ose fjalën. Pastaj përgatit një prezantim një-minutësh për punën tënde ose punën që dëshiron.",
        tasks: [
          ["Ich denke oft ___ meine Familie.", "an"],
          ["Sie kümmert sich ___ die Kinder.", "um"],
          ["Wir nehmen ___ einem Kurs teil.", "an"],
          ["Er hat Angst ___ der Prüfung.", "vor"],
          ["Ich habe die Stelle ___: Ich gehe Ende Mai. (jap dorëheqje)", "gekündigt"],
        ],
      },
    },
    {
      key: "b1_comprehension",
      title: "Të gjesh argumente dhe detaje",
      skill: "reading",
      help: "Përgjigjja e saktë rrallë përdor të njëjtat fjalë si teksti. Kërko sinonime. Nëse një përgjigje përsërit fjalë për fjalë një pjesë të tekstit, kontrolloje dy herë.",
      learn: {
        text: "Teksti: „Immer mehr Menschen kaufen gebrauchte Kleidung. Das ist nicht nur günstig, sondern schont auch die Umwelt. Allerdings braucht man Geduld, bis man die passende Größe findet.“ „Allerdings“ (megjithatë) paralajmëron një kundërargument.",
        tasks: [
          ["Welche zwei Vorteile nennt der Text?", "Es ist billig und gut für die Umwelt."],
          ["Welchen Nachteil nennt der Text?", "Man muss lange suchen, bis die Größe passt."],
          ["Welches Wort zeigt den Nachteil an?", "Allerdings."],
        ],
      },
      practice: {
        text: "Teksti: „Unser Kurs richtet sich an Pflegekräfte, die bereits im Beruf arbeiten. Er findet abends statt, damit niemand Arbeitszeit verliert. Die Kosten übernimmt in der Regel der Arbeitgeber.“ Përgjigju me fjalët e tua.",
        tasks: [
          ["Für wen ist der Kurs?", "Für Menschen, die schon in der Pflege arbeiten."],
          ["Warum ist er am Abend?", "Weil die Teilnehmer tagsüber arbeiten."],
          ["Wer bezahlt den Kurs normalerweise?", "Der Arbeitgeber."],
        ],
      },
    },
  ],
  questions: [
    { key: "b1-g1", topic: "b1_relative", skill: "grammar", type: "choice", prompt: "Das ist der Kollege, ___ mir geholfen hat.", correct: "der", wrong: ["den", "dem"], explanation: "„Kollege“ është mashkullor dhe në fjalinë lidhore është kryefjala (kush më ndihmoi?), prandaj përdoret emërorja „der“." },
    { key: "b1-g2", topic: "b1_relative", skill: "grammar", type: "choice", prompt: "Die Firma, bei ___ ich arbeite, ist groß.", correct: "der", wrong: ["die", "dem"], explanation: "„Bei“ kërkon dhanoren dhe „die Firma“ është femërore. Përemri lidhor femëror në dhanore është „der“." },
    { key: "b1-g3", topic: "b1_konjunktiv", skill: "grammar", type: "cloze", prompt: "Wenn ich mehr Zeit ___, würde ich Sport machen. (haben)", accepted: ["hätte"], explanation: "Kushti nuk është real, prandaj duhet Konjunktiv II. „Do të kisha“ është „hätte“, me dy pika mbi a." },
    { key: "b1-g4", topic: "b1_konjunktiv", skill: "grammar", type: "choice", prompt: "An deiner Stelle ___ ich mit dem Chef sprechen.", correct: "würde", wrong: ["werde", "wurde"], explanation: "„An deiner Stelle“ (në vendin tënd) jep këshillë dhe kërkon „würde“. „Werde“ është e ardhme, „wurde“ e shkuar." },
    { key: "b1-g5", topic: "b1_relative", skill: "grammar", type: "choice", prompt: "Das Auto, ___ ich gekauft habe, ist gebraucht.", correct: "das", wrong: ["dass", "den"], explanation: "„Das Auto“ është asnjanës, prandaj përemri lidhor është „das“. „Dass“ me dy s është lidhëz dhe vjen pas foljeve si sagen dhe wissen." },
    { key: "b1-o1", topic: "b1_word_order", skill: "word_order", type: "order", accepted: ["Obwohl es regnete gingen wir spazieren", "Obwohl wir spazieren gingen regnete es"], explanation: "Pas „obwohl“ folja shkon në fund të fjalisë së varur. Pas presjes fjalia kryesore fillon menjëherë me folje." },
    { key: "b1-o2", topic: "b1_word_order", skill: "word_order", type: "order", accepted: ["Ich habe vergessen die Tür abzuschließen"], explanation: "Pas „vergessen“ përdoret paskajorja me zu, në fund. Te foljet e ndashme „zu“ futet në mes: abzuschließen." },
    { key: "b1-o3", topic: "b1_word_order", skill: "word_order", type: "order", accepted: ["Er fragt ob der Zug pünktlich ankommt"], explanation: "Pyetja e zhdrejtë me „ob“ (nëse) e çon foljen në fund. Te fjalia e varur folja e ndashme shkruhet bashkë: ankommt." },
    { key: "b1-o4", topic: "b1_word_order", skill: "word_order", type: "order", accepted: ["Je mehr man übt desto besser spricht man", "Je besser man spricht desto mehr übt man"], explanation: "Pas „je“ + krahasore folja shkon në fund. Pas „desto“ + krahasore vjen menjëherë folja dhe pastaj kryefjala." },
    { key: "b1-v1", topic: "b1_vocab", skill: "vocabulary", type: "choice", prompt: "Ich interessiere mich ___ diese Stelle.", correct: "für", wrong: ["auf", "an"], explanation: "Shprehja është „sich interessieren für“ + kallëzore. Mësoje foljen gjithmonë bashkë me parafjalën." },
    { key: "b1-v2", topic: "b1_vocab", skill: "vocabulary", type: "choice", prompt: "Wir warten seit einer Stunde ___ den Bus.", correct: "auf", wrong: ["für", "an"], explanation: "„Warten“ përdoret me „auf“ + kallëzore. Në shqip themi „pres autobusin“ pa parafjalë, prandaj lehtë harrohet." },
    { key: "b1-v3", topic: "b1_vocab", skill: "vocabulary", type: "choice", prompt: "Der Arbeitsvertrag ist auf zwei Jahre ___.", correct: "befristet", wrong: ["beschäftigt", "beantragt"], explanation: "„Befristet“ do të thotë me afat të caktuar. „Beschäftigt“ është i punësuar ose i zënë, „beantragt“ i kërkuar me aplikim." },
    { key: "b1-v4", topic: "b1_vocab", skill: "vocabulary", type: "choice", prompt: "Er war oft unpünktlich. Deshalb hat ihm die Firma ___.", correct: "gekündigt", wrong: ["gewechselt", "verzichtet"], explanation: "„Jemandem kündigen“ do të thotë ta largosh dikë nga puna. „Verzichten“ do të thotë të heqësh dorë nga diçka." },
    { key: "b1-v5", topic: "b1_vocab", skill: "vocabulary", type: "cloze", prompt: "Ich freue mich ___ den Urlaub im nächsten Sommer.", accepted: ["auf"], explanation: "Për diçka që do të vijë përdoret „sich freuen auf“. „Sich freuen über“ përdoret për diçka që tashmë e ke ose ka ndodhur." },
    { key: "b1-v6", topic: "b1_vocab", skill: "vocabulary", type: "choice", prompt: "Können Sie mir bitte Bescheid ___, wenn Sie fertig sind?", correct: "geben", wrong: ["machen", "stellen"], explanation: "„Bescheid geben“ do të thotë të njoftosh. Është shprehje e ngulitur dhe nuk përkthehet fjalë për fjalë." },
    { key: "b1-r1", topic: "b1_comprehension", skill: "reading", type: "reading", passage: "Viele Berufstätige arbeiten inzwischen zwei oder drei Tage pro Woche zu Hause. Sie sparen Fahrzeit und können sich oft besser konzentrieren. Manche vermissen jedoch den direkten Kontakt zu den Kollegen.", prompt: "Welchen Nachteil nennt der Text?", correct: "Man sieht die Kollegen seltener.", wrong: ["Man kann sich schlechter konzentrieren.", "Man braucht mehr Zeit für den Weg."], explanation: "„Jedoch“ (megjithatë) paralajmëron anën negative: disave u mungon kontakti i drejtpërdrejtë me kolegët." },
    { key: "b1-r2", topic: "b1_comprehension", skill: "reading", type: "reading", passage: "Sehr geehrte Damen und Herren,\nam 3. März habe ich bei Ihnen eine Lampe bestellt. Sie kam zwar pünktlich an, aber der Schalter funktioniert nicht. Ich bitte Sie, mir eine neue Lampe zu schicken.", prompt: "Was will die Person?", correct: "Einen Ersatz für die defekte Lampe", wrong: ["Ihr Geld zurück", "Eine schnellere Lieferung"], explanation: "Personi kërkon „eine neue Lampe“, pra zëvendësim (Ersatz). Dërgesa erdhi me kohë dhe paratë nuk përmenden." },
    { key: "b1-r3", topic: "b1_comprehension", skill: "reading", type: "reading", passage: "Wer im Treppenhaus Fahrräder oder Kinderwagen abstellt, blockiert den Fluchtweg. Bitte benutzen Sie dafür den Keller. Gegenstände, die nach dem 1. Juni noch im Treppenhaus stehen, werden entfernt.", prompt: "Was sollen die Bewohner tun?", correct: "Fahrräder in den Keller stellen", wrong: ["Den Keller bis zum 1. Juni leeren", "Kinderwagen im Treppenhaus abschließen"], explanation: "„Benutzen Sie dafür den Keller“ do të thotë se biçikletat dhe karrocat duhen lënë në bodrum. Sendet në shkallë do të largohen." },
    { key: "b1-r4", topic: "b1_comprehension", skill: "reading", type: "reading", passage: "Arben hat in Peja als Elektriker gearbeitet. Als er nach Stuttgart kam, musste er zuerst seinen Abschluss anerkennen lassen. Das dauerte fünf Monate. In dieser Zeit besuchte er einen Deutschkurs. Heute arbeitet er wieder in seinem Beruf.", prompt: "Was machte Arben, während er auf die Anerkennung wartete?", correct: "Er lernte Deutsch.", wrong: ["Er arbeitete als Elektriker.", "Er kehrte nach Peja zurück."], explanation: "„In dieser Zeit“ lidhet me pesë muajt e pritjes. Atëherë ai ndoqi një kurs gjermanishteje." },
    { key: "b1-r5", topic: "b1_comprehension", skill: "reading", type: "reading", passage: "Der Sprachaustausch findet jeden Mittwoch statt. Die Teilnahme ist kostenlos, eine Anmeldung ist jedoch notwendig, da es nur 15 Plätze gibt.", prompt: "Was muss man tun, um teilzunehmen?", correct: "Sich vorher anmelden", wrong: ["Eine Gebühr bezahlen", "Jemanden mitbringen"], explanation: "„Anmeldung ist notwendig“ do të thotë se regjistrimi është i detyrueshëm. Pjesëmarrja është falas (kostenlos)." },
    { key: "b1-l1", topic: "b1_comprehension", skill: "listening", type: "listening", script: "Guten Tag, Frau Berisha, hier ist die Firma Lang. Wir haben Ihre Bewerbung gelesen und möchten Sie gern kennenlernen. Können Sie am Donnerstag um zehn Uhr zu einem Gespräch kommen? Bringen Sie bitte Ihre Zeugnisse mit.", audio: "/testi/b1-l1-a671d095.mp3", prompt: "Was soll Frau Berisha mitbringen?", correct: "Ihre Zeugnisse", wrong: ["Ihre Bewerbung", "Ihren Vertrag"], explanation: "„Zeugnisse“ janë dëftesat ose diplomat. Aplikimin (Bewerbung) firma e ka lexuar tashmë." },
    { key: "b1-l2", topic: "b1_comprehension", skill: "listening", type: "listening", script: "Wegen eines Unfalls ist die Autobahn zwischen Ulm und Augsburg gesperrt. Autofahrer brauchen mindestens eine Stunde länger. Wir empfehlen, heute den Zug zu nehmen.", audio: "/testi/b1-l2-c0ae18dd.mp3", prompt: "Was wird empfohlen?", correct: "Mit dem Zug zu fahren", wrong: ["Eine Stunde später loszufahren", "In Ulm zu übernachten"], explanation: "„Wir empfehlen, … den Zug zu nehmen“ është rekomandimi. Një orë është zgjatja e udhëtimit, jo ora e nisjes." },
    { key: "b1-l3", topic: "b1_comprehension", skill: "listening", type: "listening", script: "– Nimmst du die Wohnung?\n– Sie gefällt mir sehr, und die Miete ist auch in Ordnung. Aber ich wäre jeden Tag zwei Stunden zur Arbeit unterwegs. Ich suche lieber weiter.", audio: "/testi/b1-l3-051bd1a9.mp3", prompt: "Warum nimmt die Person die Wohnung nicht?", correct: "Der Weg zur Arbeit ist zu lang.", wrong: ["Die Miete ist zu hoch.", "Die Wohnung gefällt ihr nicht."], explanation: "Pas „aber“ vjen arsyeja e vërtetë: dy orë rrugë çdo ditë. Qiraja dhe banesa i pëlqejnë." },
    { key: "b1-l4", topic: "b1_comprehension", skill: "listening", type: "listening", script: "Ich wollte eigentlich Lehrerin werden. Nach einem Praktikum im Krankenhaus habe ich aber gemerkt, dass mir die Pflege viel mehr Spaß macht. Deshalb beginne ich im Herbst eine Ausbildung.", audio: "/testi/b1-l4-9b35790b.mp3", prompt: "In welchem Bereich beginnt die Person eine Ausbildung?", correct: "In der Pflege", wrong: ["In der Schule", "Im Verkauf"], explanation: "„Eigentlich“ tregon planin e vjetër. Pas praktikës ajo zgjodhi infermierinë dhe kujdesin (Pflege)." },
  ],
};
