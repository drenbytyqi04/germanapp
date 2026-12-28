import type { LevelBank } from "./types.ts";

export const b2: LevelBank = {
  level: "B2",
  topics: [
    {
      key: "b2_passive",
      title: "Pësorja dhe format zëvendësuese",
      skill: "grammar",
      help: "Pësorja shqipe ka shpesh një fjalë: „dorëzohet“. Gjermanishtja përdor werden + pjesore (wird eingereicht), ose sich lassen + paskajore dhe sein + zu. Mos i përziej: „lässt sich lösen“, jo „lässt sich gelöst“.",
      learn: {
        text: "Tri mënyra për të thënë „mund ose duhet bërë“: Das kann gelöst werden. Das lässt sich lösen. Das ist zu lösen. Me foljet modale: modalja në vendin e dytë, pjesorja + werden në fund.",
        tasks: [
          ["Man muss das Formular ausfüllen. (Passiv)", "Das Formular muss ausgefüllt werden."],
          ["Man kann das erklären. (sich lassen)", "Das lässt sich erklären."],
          ["Man muss die Regeln beachten. (sein + zu)", "Die Regeln sind zu beachten."],
          ["Man hat das Haus verkauft. (Passiv Perfekt)", "Das Haus ist verkauft worden."],
        ],
      },
      practice: {
        text: "Riformuloji pa „man“. Pastaj përshkruaj në pësore si aplikohet për një dokument, me gjashtë hapa.",
        tasks: [
          ["Man kann den Fehler leicht finden. (sich lassen)", "Der Fehler lässt sich leicht finden."],
          ["Man muss die Rechnung sofort bezahlen. (sein + zu)", "Die Rechnung ist sofort zu bezahlen."],
          ["Man durfte die Tür nicht öffnen. (Passiv)", "Die Tür durfte nicht geöffnet werden."],
          ["Man wird die Straße sperren. (Passiv)", "Die Straße wird gesperrt werden."],
        ],
      },
    },
    {
      key: "b2_reported",
      title: "Ligjërata e zhdrejtë dhe kushti në të shkuarën",
      skill: "grammar",
      help: "„Po të më kishe thirrur, do të të kisha ndihmuar“ përdor në gjermanisht hätte në të dyja pjesët: Wenn du mich angerufen hättest, hätte ich dir geholfen. Mos përdor „würde“ këtu.",
      learn: {
        text: "Konjunktiv I shënon fjalët e dikujt tjetër: er sagt, er sei krank, er habe keine Zeit. Për të shkuarën: er habe gewusst, er sei gekommen. Për kushte të parealizuara në të shkuarën: hätte ose wäre + pjesore.",
        tasks: [
          ["Er sagt: „Ich bin müde.“ → Er sagt, er ___ müde.", "sei"],
          ["Sie sagt: „Ich habe Zeit.“ → Sie sagt, sie ___ Zeit.", "habe"],
          ["Wenn ich das gewusst ___, wäre ich gekommen.", "hätte"],
          ["Er sagte, er ___ gestern angekommen.", "sei"],
        ],
      },
      practice: {
        text: "Ktheji fjalitë. Pastaj përmblidh me tre fjali në ligjëratë të zhdrejtë një lajm që lexove sot.",
        tasks: [
          ["„Ich habe nichts gesehen“, sagte der Zeuge. (indirekt)", "Der Zeuge sagte, er habe nichts gesehen."],
          ["„Wir sind zufrieden“, erklärt die Firma. (indirekt)", "Die Firma erklärt, sie sei zufrieden."],
          ["Ich lernte nicht. Ich bestand nicht. (wenn)", "Wenn ich gelernt hätte, hätte ich bestanden."],
          ["Er kam zu spät. Er verpasste den Zug. (wenn)", "Wenn er nicht zu spät gekommen wäre, hätte er den Zug nicht verpasst."],
        ],
      },
    },
    {
      key: "b2_word_order",
      title: "Lidhëza dyshe dhe fjali komplekse",
      skill: "word_order",
      help: "„As… as…“ në gjermanisht është weder… noch… dhe nuk kërkon mohim tjetër. Në shqip themi „as shefi as kolegët nuk e dinin“, por gjermanisht pa „nicht“: Weder der Chef noch die Kollegen wussten es.",
      learn: {
        text: "Lidhëzat dyshe: weder… noch, sowohl… als auch, entweder… oder, nicht nur… sondern auch. Me „ohne… zu“ paskajorja shkon në fund. „Hätte… sollen“ shpreh pendesë: Ich hätte früher anfangen sollen.",
        tasks: [
          ["___ Regen ___ Kälte stören mich. (as… as…)", "Weder Regen noch Kälte"],
          ["Er ging, ohne sich ___. (verabschieden)", "zu verabschieden"],
          ["Ich hätte dich ___. (anrufen, sollen)", "anrufen sollen"],
          ["Sie spricht ___ Deutsch ___ Englisch. (edhe… edhe…)", "sowohl Deutsch als auch Englisch"],
        ],
      },
      practice: {
        text: "Bashkoji fjalitë. Pastaj shkruaj një paragraf me mendimin tënd dhe përdor tri lidhëza dyshe.",
        tasks: [
          ["Er hat nicht angerufen. Er hat nicht geschrieben. (weder… noch)", "Er hat weder angerufen noch geschrieben."],
          ["Sie unterschrieb. Sie las den Text nicht. (ohne… zu)", "Sie unterschrieb, ohne den Text zu lesen."],
          ["Ich habe nicht gefragt. Das war ein Fehler. (hätte… sollen)", "Ich hätte fragen sollen."],
          ["Erst aß er. Dann ging er. (nachdem)", "Nachdem er gegessen hatte, ging er."],
        ],
      },
    },
    {
      key: "b2_vocab",
      title: "Shprehje emër + folje",
      skill: "vocabulary",
      help: "Shqip „marr një vendim“, gjermanisht eine Entscheidung treffen, jo „nehmen“. Këto shprehje nuk përkthehen fjalë për fjalë, prandaj mësoji si një njësi.",
      learn: {
        text: "Mësoji si njësi dhe thuaj me secilën një fjali për jetën ose punën tënde.",
        tasks: [
          ["marr një vendim", "eine Entscheidung treffen"],
          ["mbaj qëndrim për diçka", "Stellung nehmen zu + Dativ"],
          ["nuk vjen në konsideratë", "nicht in Frage kommen"],
          ["ul shpenzimet", "die Kosten senken"],
          ["ulen shpenzimet (vetvetiu)", "die Kosten sinken"],
          ["këmbëngul në mendimin tim", "an meiner Meinung festhalten"],
        ],
      },
      practice: {
        text: "Plotëso shprehjen. Pastaj mbaj qëndrim me gojë, dy minuta, për pyetjen: Homeoffice, ja oder nein?",
        tasks: [
          ["Darf ich Ihnen eine Frage ___?", "stellen"],
          ["Wir müssen Rücksicht auf die Nachbarn ___.", "nehmen"],
          ["Die Regierung hat neue Maßnahmen ___.", "ergriffen"],
          ["Das spielt keine ___. (nuk ka rëndësi)", "Rolle"],
          ["Die Preise sind im Mai ___. (u ulën)", "gesunken"],
        ],
      },
    },
    {
      key: "b2_comprehension",
      title: "Të kuptosh qëndrimin dhe nuancat",
      skill: "reading",
      help: "Në B2 pyetja shpesh kërkon qëndrimin e autorit, jo faktet. Kërko fjalë si „zwar… aber“, „kaum“, „weniger… als vielmehr“ dhe „angeblich“: ato e kthejnë kuptimin.",
      learn: {
        text: "Teksti: „Zwar klingt der Vorschlag vernünftig, doch bleibt offen, wer ihn finanzieren soll. Solange diese Frage nicht geklärt ist, dürfte er kaum eine Mehrheit finden.“",
        tasks: [
          ["Hält der Autor den Vorschlag für schlecht?", "Nein, er klingt vernünftig, aber die Finanzierung ist unklar."],
          ["Was bedeutet „kaum eine Mehrheit“?", "Wahrscheinlich keine Mehrheit."],
          ["Welche Bedingung nennt der Text?", "Die Finanzierung muss geklärt werden."],
        ],
      },
      practice: {
        text: "Teksti: „Dass Haustiere gesund machen, wird gern behauptet. Belegt ist lediglich, dass Hundebesitzer sich mehr bewegen. Ob sie deshalb länger leben, steht auf einem anderen Blatt.“ Përgjigju me fjalët e tua.",
        tasks: [
          ["Was ist laut Text sicher?", "Dass Menschen mit Hund sich mehr bewegen."],
          ["Was bedeutet „steht auf einem anderen Blatt“?", "Das ist eine andere Frage und nicht bewiesen."],
          ["Welche Haltung hat der Autor?", "Er ist skeptisch."],
        ],
      },
    },
  ],
  questions: [
    { key: "b2-g1", topic: "b2_passive", skill: "grammar", type: "choice", prompt: "Der Antrag muss bis Freitag ___ werden.", correct: "eingereicht", wrong: ["einreichen", "einzureichen"], explanation: "Pësorja me folje modale: modalja + pjesorja + werden. Prandaj duhet pjesorja „eingereicht“." },
    { key: "b2-g2", topic: "b2_passive", skill: "grammar", type: "choice", prompt: "Das Problem lässt sich leicht ___.", correct: "lösen", wrong: ["gelöst", "zu lösen"], explanation: "„Sich lassen“ merr paskajoren pa „zu“ dhe do të thotë „mund të zgjidhet“." },
    { key: "b2-g3", topic: "b2_passive", skill: "grammar", type: "cloze", prompt: "Die Unterlagen sind bis morgen ___ unterschreiben. (= müssen unterschrieben werden)", accepted: ["zu"], explanation: "„Sein + zu + paskajore“ shpreh detyrim në kuptim pësor: dokumentet duhet të nënshkruhen." },
    { key: "b2-g4", topic: "b2_reported", skill: "grammar", type: "choice", prompt: "Der Sprecher sagte, er ___ davon nichts gewusst.", correct: "habe", wrong: ["sei", "werde"], explanation: "Ligjërata e zhdrejtë përdor Konjunktiv I. „Wissen“ formon Perfekt me haben, prandaj: er habe gewusst." },
    { key: "b2-g5", topic: "b2_reported", skill: "grammar", type: "choice", prompt: "Wenn du mich früher angerufen hättest, ___ ich dir geholfen.", correct: "hätte", wrong: ["würde", "wäre"], explanation: "Kushti i parealizuar në të shkuarën kërkon hätte ose wäre + pjesore. „Helfen“ shkon me haben, prandaj „hätte… geholfen“." },
    { key: "b2-o1", topic: "b2_word_order", skill: "word_order", type: "order", accepted: ["Weder der Chef noch die Kollegen waren informiert", "Weder die Kollegen noch der Chef waren informiert"], explanation: "„Weder… noch…“ do të thotë as… as… dhe nuk kërkon „nicht“. Folja vjen pas të dy kryefjalëve." },
    { key: "b2-o2", topic: "b2_word_order", skill: "word_order", type: "order", accepted: ["Nachdem er gekündigt hatte suchte er eine neue Stelle"], explanation: "Pas „nachdem“ përdoret Plusquamperfekt me foljen në fund (gekündigt hatte). Fjalia kryesore fillon pastaj me folje." },
    { key: "b2-o3", topic: "b2_word_order", skill: "word_order", type: "order", accepted: ["Er hat die Prüfung bestanden ohne viel gelernt zu haben", "Er hat viel gelernt ohne die Prüfung bestanden zu haben"], explanation: "„Ohne… zu“ e çon paskajoren në fund. Për një veprim të kryer më parë përdoret pjesorja + zu haben." },
    { key: "b2-o4", topic: "b2_word_order", skill: "word_order", type: "order", accepted: ["Den Vertrag hätte ich vorher genauer lesen sollen"], explanation: "Kundrina „Den Vertrag“ zë vendin e parë dhe „hätte“ të dytin. Në fund vijnë dy paskajore: lesen sollen." },
    { key: "b2-v1", topic: "b2_vocab", skill: "vocabulary", type: "choice", prompt: "Wir müssen bald eine Entscheidung ___.", correct: "treffen", wrong: ["machen", "nehmen"], explanation: "Gjermanisht thuhet „eine Entscheidung treffen“. „Nehmen“ është përkthim i drejtpërdrejtë i „marr një vendim“ dhe nuk përdoret." },
    { key: "b2-v2", topic: "b2_vocab", skill: "vocabulary", type: "choice", prompt: "Ich möchte zu diesem Thema Stellung ___.", correct: "nehmen", wrong: ["geben", "halten"], explanation: "„Stellung nehmen zu“ do të thotë të mbash qëndrim për diçka. Është shprehje e ngulitur." },
    { key: "b2-v3", topic: "b2_vocab", skill: "vocabulary", type: "choice", prompt: "Die Maßnahme hat die Kosten erheblich ___.", correct: "gesenkt", wrong: ["gesunken", "gefallen"], explanation: "„Senken“ do të thotë ta ulësh diçka dhe merr kundrinë. „Sinken“ do të thotë të ulet vetvetiu: die Kosten sind gesunken." },
    { key: "b2-v4", topic: "b2_vocab", skill: "vocabulary", type: "choice", prompt: "Trotz der Kritik hält sie ___ ihrer Meinung fest.", correct: "an", wrong: ["auf", "bei"], explanation: "„An etwas festhalten“ + dhanore do të thotë të mos heqësh dorë nga diçka." },
    { key: "b2-v5", topic: "b2_vocab", skill: "vocabulary", type: "choice", prompt: "Seine Argumente waren so überzeugend, dass niemand ___.", correct: "widersprach", wrong: ["zustimmte", "gelang"], explanation: "Argumentet ishin bindëse, prandaj askush nuk kundërshtoi (widersprechen). „Zustimmen“ do të thotë të pajtohesh, pra e kundërta." },
    { key: "b2-v6", topic: "b2_vocab", skill: "vocabulary", type: "cloze", prompt: "Das kommt nicht in ___, das ist viel zu gefährlich!", accepted: ["Frage"], explanation: "„Nicht in Frage kommen“ do të thotë se diçka nuk vjen në konsideratë fare." },
    { key: "b2-r1", topic: "b2_comprehension", skill: "reading", type: "reading", passage: "Dass kürzere Arbeitszeiten automatisch zu mehr Produktivität führen, lässt sich nicht pauschal behaupten. Zwar sind viele Beschäftigte ausgeruhter, doch hängt der Effekt stark von der Branche ab.", prompt: "Welche Meinung vertritt der Text?", correct: "Die Wirkung ist je nach Branche unterschiedlich.", wrong: ["Kürzere Arbeitszeiten erhöhen immer die Produktivität.", "Kürzere Arbeitszeiten haben keinerlei Vorteile."], explanation: "„Nicht pauschal“ do të thotë jo për të gjitha rastet njësoj. Pas „doch“ vjen ideja kryesore: varet nga dega." },
    { key: "b2-r2", topic: "b2_comprehension", skill: "reading", type: "reading", passage: "Der Verein ist auf Spenden angewiesen, da die Stadt ihre Förderung zum Jahresende einstellt. Sollte sich bis dahin kein anderer Geldgeber finden, müsste das Jugendzentrum schließen.", prompt: "Unter welcher Bedingung bleibt das Zentrum geöffnet?", correct: "Wenn jemand anderes Geld gibt", wrong: ["Wenn die Stadt die Förderung einstellt", "Wenn weniger Jugendliche kommen"], explanation: "„Sollte sich… finden“ është kusht pa „wenn“. Qendra shpëton nëse gjendet një financues tjetër (Geldgeber)." },
    { key: "b2-r3", topic: "b2_comprehension", skill: "reading", type: "reading", passage: "Die Kündigungsfrist beträgt drei Monate zum Quartalsende. Die Kündigung bedarf der Schriftform; eine E-Mail genügt nicht.", prompt: "Wie muss man kündigen?", correct: "Mit einem unterschriebenen Brief", wrong: ["Per E-Mail", "Telefonisch"], explanation: "„Bedarf der Schriftform“ do të thotë se kërkohet forma e shkruar, dhe teksti e përjashton e-mailin." },
    { key: "b2-r4", topic: "b2_comprehension", skill: "reading", type: "reading", passage: "Kaum war die neue Buslinie eröffnet, häuften sich die Beschwerden. Weniger die Preise als vielmehr die unzuverlässigen Fahrzeiten sorgten für Ärger.", prompt: "Worüber beschwerten sich die Fahrgäste vor allem?", correct: "Über die Unpünktlichkeit", wrong: ["Über die Preise", "Über die Fahrer"], explanation: "„Weniger… als vielmehr…“ e vë theksin te pjesa e dytë: oraret e pasigurta, jo çmimet." },
    { key: "b2-r5", topic: "b2_comprehension", skill: "reading", type: "reading", passage: "Wer eine Sprache spät lernt, behält oft einen Akzent. Das ist jedoch kein Zeichen mangelnder Kompetenz: Für die Verständigung ist ein klarer Satzbau weit wichtiger als eine perfekte Aussprache.", prompt: "Was hilft laut Text am meisten bei der Verständigung?", correct: "Ein verständlicher Satzbau", wrong: ["Eine akzentfreie Aussprache", "Ein früher Lernbeginn"], explanation: "„Weit wichtiger als“ krahason të dyja: ndërtimi i qartë i fjalisë është shumë më i rëndësishëm se shqiptimi i përsosur." },
    { key: "b2-l1", topic: "b2_comprehension", skill: "listening", type: "listening", script: "Ich war anfangs skeptisch, was das Großraumbüro angeht. Inzwischen möchte ich den Austausch nicht mehr missen, auch wenn ich für schwierige Aufgaben manchmal Kopfhörer brauche.", audio: "/testi/b2-l1-532d0b75.mp3", prompt: "Wie denkt die Person heute über das Großraumbüro?", correct: "Überwiegend positiv", wrong: ["Überwiegend negativ", "Sie ist noch unentschieden."], explanation: "„Nicht mehr missen wollen“ do të thotë se nuk do të hiqte dorë më. Skepticizmi ishte vetëm në fillim." },
    { key: "b2-l2", topic: "b2_comprehension", skill: "listening", type: "listening", script: "Der Vortrag von Professor Klein entfällt leider. Stattdessen spricht um elf Uhr Doktor Sommer in Raum zwei über erneuerbare Energien.", audio: "/testi/b2-l2-310ff1d6.mp3", prompt: "Was ändert sich?", correct: "Eine andere Person hält einen Vortrag.", wrong: ["Professor Klein spricht später.", "Alle Vorträge fallen aus."], explanation: "„Entfällt“ do të thotë se nuk mbahet. „Stattdessen“ (në vend të tij) paraqet folësen ose folësin tjetër." },
    { key: "b2-l3", topic: "b2_comprehension", skill: "listening", type: "listening", script: "– Haben Sie den Mietvertrag unterschrieben?\n– Noch nicht. Ich hätte es fast getan, aber dann ist mir aufgefallen, dass die Nebenkosten nicht enthalten sind.", audio: "/testi/b2-l3-9da65a01.mp3", prompt: "Warum wurde der Vertrag nicht unterschrieben?", correct: "Es kommen noch weitere Kosten dazu.", wrong: ["Die Wohnung ist schon vermietet.", "Der Vermieter will nicht mehr."], explanation: "„Nebenkosten“ janë shpenzimet shtesë si uji dhe ngrohja. Ato nuk janë të përfshira në qira." },
    { key: "b2-l4", topic: "b2_comprehension", skill: "listening", type: "listening", script: "Viele glauben, man müsse für die Umwelt auf alles verzichten. Mir geht es eher darum, Dinge länger zu benutzen und zu reparieren, statt ständig Neues zu kaufen.", audio: "/testi/b2-l4-ce30fcc7.mp3", prompt: "Was schlägt die Person vor?", correct: "Sachen länger zu verwenden", wrong: ["Auf alles zu verzichten", "Öfter neue Produkte zu kaufen"], explanation: "„Mir geht es eher darum“ paraqet mendimin e vetë personit. Fjalia e parë është mendimi i të tjerëve." },
  ],
};
