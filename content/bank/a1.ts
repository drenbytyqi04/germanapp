import type { LevelBank } from "./types.ts";

export const a1: LevelBank = {
  level: "A1",
  topics: [
    {
      key: "a1_articles",
      title: "Nyjat: der, die, das",
      skill: "grammar",
      help: "Në shqip nyja është në fund të fjalës: burri, gruaja. Në gjermanisht vjen përpara: der Mann, die Frau. Gjermanishtja ka edhe gjininë asnjanëse „das“. Gjinia shpesh nuk përputhet me shqipen, prandaj mësoje çdo emër bashkë me nyjen.",
      learn: {
        text: "Çdo emër ka një nyje: der (mashkullore), die (femërore) ose das (asnjanëse). Pas „ich habe“ dhe „ich kaufe“ vjen kallëzorja. Aty ndryshon vetëm mashkullorja: der bëhet den dhe ein bëhet einen. Thuaji përgjigjet me zë, gjithmonë bashkë me nyjen.",
        tasks: [
          ["___ Mann (burri)", "der Mann"],
          ["___ Kind (fëmija)", "das Kind"],
          ["Ich habe ein___ Schwester.", "eine Schwester"],
          ["Ich kaufe ein___ Tisch.", "einen Tisch"],
        ],
      },
      practice: {
        text: "Plotëso fjalitë. Pastaj shkruaj pesë sende që sheh rreth vetes, secilin me nyjen e vet, dhe kontrolloji në fjalor.",
        tasks: [
          ["___ Buch ist neu.", "Das Buch ist neu."],
          ["___ Lampe ist teuer.", "Die Lampe ist teuer."],
          ["Hast du ein___ Hund?", "Hast du einen Hund?"],
          ["Ich brauche ein___ Auto.", "Ich brauche ein Auto."],
          ["Wir haben ein___ Lehrerin aus Köln.", "Wir haben eine Lehrerin aus Köln."],
        ],
      },
    },
    {
      key: "a1_verbs",
      title: "Folja në të tashmen",
      skill: "grammar",
      help: "Në shqip mund të thuash „punoj“ pa „unë“. Në gjermanisht përemri duhet gjithmonë: ich arbeite. Mbaresa e foljes nuk mjafton vetëm.",
      learn: {
        text: "Mbaresat e rregullta janë: ich -e, du -st, er/sie/es -t, wir -en, ihr -t, sie/Sie -en. Foljet sein dhe haben mësohen përmendsh: ich bin, du bist, er ist; ich habe, du hast, er hat.",
        tasks: [
          ["ich ___ (wohnen)", "ich wohne"],
          ["du ___ (lernen)", "du lernst"],
          ["er ___ (haben)", "er hat"],
          ["wir ___ (sein)", "wir sind"],
        ],
      },
      practice: {
        text: "Plotëso foljen. Pastaj thuaj me zë pesë fjali për veten tënde: emri, vendi, puna, gjuhët dhe familja.",
        tasks: [
          ["Anna ___ in Bern. (wohnen)", "Anna wohnt in Bern."],
          ["___ du Deutsch? (sprechen)", "Sprichst du Deutsch?"],
          ["Ihr ___ sehr nett. (sein)", "Ihr seid sehr nett."],
          ["Wir ___ zwei Kinder. (haben)", "Wir haben zwei Kinder."],
          ["Meine Eltern ___ aus Gjakova. (kommen)", "Meine Eltern kommen aus Gjakova."],
        ],
      },
    },
    {
      key: "a1_word_order",
      title: "Folja në vendin e dytë",
      skill: "word_order",
      help: "Në shqip thuhet lirshëm „Sot unë shkoj në punë“. Në gjermanisht folja qëndron gjithmonë në vendin e dytë, prandaj pas „Heute“ vjen menjëherë folja: Heute gehe ich zur Arbeit.",
      learn: {
        text: "Në fjalinë dëftore folja e zgjedhuar është elementi i dytë. Nëse fillon me kohën ose vendin, kryefjala kalon pas foljes. Kur ka dy folje (möchte, kann, muss), e dyta shkon në fund, në paskajore.",
        tasks: [
          ["ich / heute / arbeite (fillo me Heute)", "Heute arbeite ich."],
          ["wir / am Sonntag / kochen (fillo me Am Sonntag)", "Am Sonntag kochen wir."],
          ["ich / Deutsch / kann / sprechen", "Ich kann Deutsch sprechen."],
          ["du / wo / arbeitest", "Wo arbeitest du?"],
        ],
      },
      practice: {
        text: "Riktheji fjalitë duke filluar me fjalën në kllapa. Pastaj trego ditën tënde me pesë fjali që fillojnë me kohën: Um sieben Uhr…, Dann…, Am Abend…",
        tasks: [
          ["Ich trinke morgens Kaffee. (Morgens)", "Morgens trinke ich Kaffee."],
          ["Er spielt am Samstag Fußball. (Am Samstag)", "Am Samstag spielt er Fußball."],
          ["Wir fahren jetzt nach Hause. (Jetzt)", "Jetzt fahren wir nach Hause."],
          ["Ich muss heute lernen. (Heute)", "Heute muss ich lernen."],
        ],
      },
    },
    {
      key: "a1_vocab",
      title: "Fjalët e përditshme",
      skill: "vocabulary",
      help: "Disa fjalë gjermane duken të njohura, por kanë kuptim tjetër. „Wer“ do të thotë „kush“, ndërsa „wo“ do të thotë „ku“. Shkruaji fjalët e reja në fjali të shkurtra, jo si listë.",
      learn: {
        text: "Mëso këto fjalë bashkë me nyjen. Mbuloje përgjigjen, thuaje me zë dhe kontrolloje. Fjalët që i ngatërron, përsëriti në mbrëmje.",
        tasks: [
          ["mjeku", "der Arzt"],
          ["stacioni i trenit", "der Bahnhof"],
          ["buka", "das Brot"],
          ["halla ose tezja", "die Tante"],
          ["e mërkura", "der Mittwoch"],
          ["i lirë (çmimi)", "billig"],
        ],
      },
      practice: {
        text: "Gjej fjalën që mungon. Pastaj shkruaj një listë blerjesh me tetë fjalë në gjermanisht.",
        tasks: [
          ["Ich habe Hunger. Ich möchte etwas ___.", "essen"],
          ["Das Gegenteil von „alt“ (për sende) ist „___“.", "neu"],
          ["Die Mutter von meinem Vater ist meine ___.", "Oma / Großmutter"],
          ["Der Tag nach Freitag ist ___.", "Samstag"],
          ["Im Bad kann man ___. (bëj dush)", "duschen"],
        ],
      },
    },
    {
      key: "a1_comprehension",
      title: "Të kuptosh tekste të shkurtra",
      skill: "reading",
      help: "Nuk ke nevojë ta përkthesh çdo fjalë në shqip. Lexo më parë pyetjen, pastaj kërko në tekst vetëm atë informacion: një orë, një vend ose një emër.",
      learn: {
        text: "Lexoje pyetjen para tekstit. Teksti: „Hallo Drita! Der Kurs beginnt morgen nicht um 17 Uhr, sondern um 18 Uhr. Der Raum ist gleich: Raum 4. Bis morgen! Sabine“",
        tasks: [
          ["Wann beginnt der Kurs morgen?", "Um 18 Uhr."],
          ["Wo ist der Kurs?", "In Raum 4."],
          ["Wer schreibt die Nachricht?", "Sabine."],
        ],
      },
      practice: {
        text: "Teksti: „Café am Park. Frühstück von 8 bis 11 Uhr. Heute: Suppe und Brot für 5 Euro. Montags haben wir geschlossen.“ Përgjigju, pastaj lexoje tekstin me zë dy herë.",
        tasks: [
          ["Kann man um 12 Uhr frühstücken?", "Nein, nur von 8 bis 11 Uhr."],
          ["Was kostet die Suppe mit Brot?", "5 Euro."],
          ["An welchem Tag ist das Café zu?", "Am Montag."],
        ],
      },
    },
  ],
  questions: [
    { key: "a1-g1", topic: "a1_articles", skill: "grammar", type: "choice", prompt: "___ Frau heißt Anna.", correct: "Die", wrong: ["Der", "Das"], explanation: "„Frau“ është e gjinisë femërore, prandaj merr nyjen „die“. Në gjermanisht nyja vjen para emrit." },
    { key: "a1-g2", topic: "a1_articles", skill: "grammar", type: "choice", prompt: "Ich habe ___ Bruder.", correct: "einen", wrong: ["ein", "eine"], explanation: "„Bruder“ është mashkullor. Pas „haben“ vjen kallëzorja, dhe te mashkullorja „ein“ bëhet „einen“." },
    { key: "a1-g3", topic: "a1_verbs", skill: "grammar", type: "choice", prompt: "Wir ___ aus Kosovo.", correct: "kommen", wrong: ["kommt", "komme"], explanation: "Me „wir“ folja merr mbaresën -en: wir kommen. „Kommt“ përdoret me er/sie/es dhe ihr, „komme“ me ich." },
    { key: "a1-g4", topic: "a1_verbs", skill: "grammar", type: "cloze", prompt: "Ich ___ 25 Jahre alt. (sein)", accepted: ["bin"], explanation: "Folja „sein“ është e parregullt: ich bin, du bist, er ist. Mosha në gjermanisht thuhet me „sein“, jo me „haben“." },
    { key: "a1-g5", topic: "a1_verbs", skill: "grammar", type: "cloze", prompt: "Mein Bruder ___ gern Fußball. (spielen)", accepted: ["spielt"], explanation: "„Mein Bruder“ është njësoj si „er“, prandaj folja merr mbaresën -t: er spielt." },
    { key: "a1-o1", topic: "a1_word_order", skill: "word_order", type: "order", accepted: ["Heute gehe ich ins Kino"], explanation: "Fjalia fillon me kohën (Heute), prandaj folja vjen menjëherë pas saj, në vendin e dytë, dhe „ich“ kalon pas foljes." },
    { key: "a1-o2", topic: "a1_word_order", skill: "word_order", type: "order", accepted: ["Wo wohnst du jetzt"], explanation: "Në pyetjet me fjalë pyetëse vjen e para fjala pyetëse, pastaj folja, pastaj kryefjala: Wo wohnst du…?" },
    { key: "a1-o3", topic: "a1_word_order", skill: "word_order", type: "order", accepted: ["Am Montag habe ich keine Zeit"], explanation: "„Am Montag“ zë vendin e parë si një i tërë. Folja „habe“ është në vendin e dytë dhe kryefjala vjen pas saj." },
    { key: "a1-o4", topic: "a1_word_order", skill: "word_order", type: "order", accepted: ["Ich möchte einen Kaffee trinken"], explanation: "Me „möchte“ folja e dytë (trinken) shkon në fund të fjalisë, në paskajore." },
    { key: "a1-v1", topic: "a1_vocab", skill: "vocabulary", type: "choice", prompt: "Ich bin krank. Ich gehe zum ___.", correct: "Arzt", wrong: ["Bäcker", "Bahnhof"], explanation: "„Krank“ do të thotë i sëmurë, prandaj shkon te mjeku (der Arzt). „Bäcker“ është furrtari, „Bahnhof“ stacioni i trenit." },
    { key: "a1-v2", topic: "a1_vocab", skill: "vocabulary", type: "choice", prompt: "Das Gegenteil von „groß“ ist „___“.", correct: "klein", wrong: ["alt", "kalt"], explanation: "„Groß“ do të thotë i madh dhe e kundërta është „klein“, i vogël. „Alt“ është i vjetër, „kalt“ i ftohtë." },
    { key: "a1-v3", topic: "a1_vocab", skill: "vocabulary", type: "choice", prompt: "Im Supermarkt: „Wie viel ___ das?“", correct: "kostet", wrong: ["kauft", "macht man"], explanation: "Për çmimin pyetet „Wie viel kostet das?“. „Kaufen“ do të thotë të blesh." },
    { key: "a1-v4", topic: "a1_vocab", skill: "vocabulary", type: "choice", prompt: "Der Bruder von meiner Mutter ist mein ___.", correct: "Onkel", wrong: ["Opa", "Cousin"], explanation: "Vëllai i nënës është „der Onkel“. Gjermanishtja përdor të njëjtën fjalë për dajën dhe për xhaxhain." },
    { key: "a1-v5", topic: "a1_vocab", skill: "vocabulary", type: "choice", prompt: "Montag, Dienstag, ___", correct: "Mittwoch", wrong: ["Donnerstag", "Freitag"], explanation: "Pas së martës (Dienstag) vjen e mërkura (Mittwoch). Fjala do të thotë „mesi i javës“." },
    { key: "a1-v6", topic: "a1_vocab", skill: "vocabulary", type: "cloze", prompt: "Es ist 20 Uhr. Man sagt: „Guten ___!“", accepted: ["Abend"], explanation: "Në orën 20 përshëndetemi me „Guten Abend“ (mirëmbrëma). „Gute Nacht“ thuhet vetëm para gjumit." },
    { key: "a1-r1", topic: "a1_comprehension", skill: "reading", type: "reading", passage: "Hallo Arta, ich komme heute später. Mein Bus hat 20 Minuten Verspätung. Bis gleich! Lena", prompt: "Warum kommt Lena später?", correct: "Der Bus ist nicht pünktlich.", wrong: ["Sie ist krank.", "Sie muss arbeiten."], explanation: "„Verspätung“ do të thotë vonesë. Autobusi vonohet 20 minuta, pra nuk është i përpiktë (pünktlich)." },
    { key: "a1-r2", topic: "a1_comprehension", skill: "reading", type: "reading", passage: "Bäckerei Müller\nMontag bis Freitag: 6 bis 18 Uhr\nSamstag: 7 bis 12 Uhr\nSonntag geschlossen", prompt: "Wann kann man am Samstag Brot kaufen?", correct: "Um 10 Uhr", wrong: ["Um 15 Uhr", "Um 6 Uhr"], explanation: "Të shtunën furra është e hapur nga ora 7 deri në 12. Vetëm ora 10 është brenda këtij orari." },
    { key: "a1-r3", topic: "a1_comprehension", skill: "reading", type: "reading", passage: "Wohnung frei: 2 Zimmer, Küche, Bad, Balkon. 650 Euro im Monat. Keine Haustiere.", prompt: "Was ist richtig?", correct: "Die Wohnung hat einen Balkon.", wrong: ["Ein Hund ist kein Problem.", "Die Wohnung hat drei Zimmer."], explanation: "Në shpallje shkruan „Balkon“. „Keine Haustiere“ do të thotë pa kafshë shtëpiake, dhe dhomat janë dy." },
    { key: "a1-r4", topic: "a1_comprehension", skill: "reading", type: "reading", passage: "Ich heiße Blerim. Ich komme aus Prizren und wohne jetzt in Wien. Ich arbeite in einem Hotel. Am Abend lerne ich Deutsch.", prompt: "Wo arbeitet Blerim?", correct: "In einem Hotel", wrong: ["In einer Schule", "In Prizren"], explanation: "Teksti thotë „Ich arbeite in einem Hotel“. Prizreni është vendi nga vjen, jo ku punon." },
    { key: "a1-r5", topic: "a1_comprehension", skill: "reading", type: "reading", passage: "Liebe Eltern, am Freitag ist keine Schule. Der Unterricht beginnt wieder am Montag um 8 Uhr.", prompt: "Wann haben die Kinder frei?", correct: "Am Freitag", wrong: ["Am Montag", "Jeden Morgen um 8 Uhr"], explanation: "„Keine Schule“ do të thotë se nuk ka mësim. Kjo është të premten; të hënën mësimi fillon përsëri." },
    { key: "a1-l1", topic: "a1_comprehension", skill: "listening", type: "listening", script: "Achtung auf Gleis 3: Der Zug nach München fährt heute um 14 Uhr 15 ab.", audio: "/testi/a1-l1-9a27e6e1.mp3", prompt: "Wann fährt der Zug?", correct: "Um 14:15 Uhr", wrong: ["Um 14:50 Uhr", "Um 15:14 Uhr"], explanation: "U tha „vierzehn Uhr fünfzehn“. „Fünfzehn“ është 15, ndërsa „fünfzig“ është 50." },
    { key: "a1-l2", topic: "a1_comprehension", skill: "listening", type: "listening", script: "Guten Tag, hier ist die Praxis Doktor Weber. Ihr Termin ist am Dienstag um neun Uhr.", audio: "/testi/a1-l2-2440389d.mp3", prompt: "Wann ist der Termin?", correct: "Am Dienstag", wrong: ["Am Donnerstag", "Am Sonntag"], explanation: "„Dienstag“ është e marta. Lehtë ngatërrohet me „Donnerstag“, e enjtja, prandaj dëgjo zanoren e parë." },
    { key: "a1-l3", topic: "a1_comprehension", skill: "listening", type: "listening", script: "– Was möchten Sie trinken?\n– Einen Tee, bitte. Und ein Stück Kuchen.", audio: "/testi/a1-l3-e7f5bee9.mp3", prompt: "Was trinkt die Person?", correct: "Tee", wrong: ["Kaffee", "Wasser"], explanation: "Personi porosit „einen Tee“. „Ein Stück Kuchen“ është një copë kek, pra ushqim." },
    { key: "a1-l4", topic: "a1_comprehension", skill: "listening", type: "listening", script: "Meine Nummer ist null sieben sechs, vierunddreißig, einundzwanzig.", audio: "/testi/a1-l4-a71d3641.mp3", prompt: "Wie ist die Nummer?", correct: "076 34 21", wrong: ["076 43 12", "067 34 21"], explanation: "Në gjermanisht njëshet thuhen para dhjetësheve: „vierunddreißig“ është katër-e-tridhjetë, pra 34." },
  ],
};
