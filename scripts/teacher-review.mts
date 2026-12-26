/**
 * Writes the whole question bank as a PDF the teacher can read on a phone or print.
 * Run it again after corrections: npm run review -- <output.pdf>
 */
import { chromium } from "@playwright/test";
import { bank } from "../content/bank/index.ts";
import type { ExerciseSource, QuestionSource } from "../content/bank/types.ts";

const output = process.argv[2] ?? "pyetjet-per-mesuesen.pdf";

const SKILLS = {
  grammar: "Gramatikë",
  word_order: "Rendi i fjalëve",
  vocabulary: "Fjalor",
  reading: "Lexim",
  listening: "Dëgjim",
};

const esc = (text: string) =>
  text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll("\n", "<br>");

const check = `<p class="check"><span>☐ Në rregull</span><span>☐ Duhet ndryshuar:</span></p>`;

function question(q: QuestionSource) {
  let body = "";
  if (q.type === "listening") body += `<p class="text"><b>Teksti për regjistrim:</b><br>${esc(q.script)}</p>`;
  if (q.type === "reading") body += `<p class="text">${esc(q.passage)}</p>`;
  if (q.type !== "order") body += `<p class="prompt">${esc(q.prompt)}</p>`;
  if (q.type === "cloze" || q.type === "order") {
    body += `<p><b>✓ ${q.accepted.map(esc).join("<br>✓ ")}</b></p>`;
  } else {
    body += `<p><b>✓ ${esc(q.correct)}</b><br>${q.wrong.map((w) => `✗ ${esc(w)}`).join("<br>")}</p>`;
  }
  return `<article><h4>${q.key} <small>${SKILLS[q.skill]}</small></h4>${body}
    <p><b>Pse:</b> ${esc(q.explanation)}</p>${check}</article>`;
}

function exercise(title: string, { text, tasks }: ExerciseSource) {
  const rows = tasks.map(([prompt, answer]) => `<li>${esc(prompt)}<br><b>✓ ${esc(answer)}</b></li>`).join("");
  return `<h5>${title}</h5><p>${esc(text)}</p><ol>${rows}</ol>`;
}

const levels = bank
  .map(({ level, topics, questions }) => {
    const listening = questions.filter((q) => q.type === "listening").length;
    return `<section><h2>Niveli ${level}</h2>
      <h3>Pyetjet (${questions.length}, prej tyre ${listening} me dëgjim)</h3>${questions.map(question).join("")}
      <h3>Ndihma dhe ushtrimet e planit</h3>${topics
        .map(
          (t) => `<article class="topic"><h4>${t.key} <small>${esc(t.title)}</small></h4>
            <p><b>Pse gabojnë shqipfolësit:</b> ${esc(t.help)}</p>
            ${exercise("Mëso", t.learn)}${exercise("Ushtro", t.practice)}${check}</article>`,
        )
        .join("")}</section>`;
  })
  .join("");

const html = `<!doctype html><html lang="sq"><meta charset="utf-8"><title>Pyetjet e testit për kontroll</title><style>
  body { font: 10pt/1.4 Arial, "Liberation Sans", "DejaVu Sans", sans-serif; color: #161412; margin: 0 }
  h1 { font-size: 22pt; margin: 0 0 8pt } h2 { font-size: 20pt; margin: 0 0 6pt }
  h3 { font-size: 14pt; margin: 14pt 0 6pt; break-after: avoid }
  h4 { font-size: 12pt; margin: 0 0 4pt; break-after: avoid } h5 { font-size: 11pt; margin: 8pt 0 2pt; break-after: avoid }
  small { font-weight: normal; color: #5a524b } p { margin: 0 0 5pt } ol { margin: 0 0 6pt; padding-left: 16pt } li { margin-bottom: 3pt; break-inside: avoid }
  section { break-before: page }
  article { border-top: 1px solid #161412; padding: 6pt 0 7pt; break-inside: avoid } .topic { break-inside: auto }
  .text { background: #f9f0e9; padding: 6pt 8pt } .prompt { font-size: 11pt; font-weight: bold }
  .check { border-bottom: 1px solid #5a524b; padding: 2pt 0 11pt; color: #5a524b } .check span { margin-right: 18pt }
</style>
<h1>Pyetjet e testit për kontroll</h1>
<p>Germanwithpoema. Të gjitha tekstet janë skica dhe nuk dalin në faqen publike pa miratimin tuaj.</p>
<h3>Çfarë të kontrolloni</h3>
<ol>
  <li>A është gjermanishtja e saktë dhe e natyrshme, dhe a i përshtatet nivelit?</li>
  <li>A është vetëm një përgjigje e saktë? Te rendi i fjalëve dhe fjala që mungon, a duhet pranuar edhe ndonjë tjetër?</li>
  <li>A është shpjegimi në shqip i saktë dhe i qartë për nxënësin?</li>
  <li>A janë ushtrimet e dobishme për rreth 15 minuta në ditë?</li>
</ol>
<h3>Si t'i dërgoni ndryshimet</h3>
<p>Shkruani kodin e pyetjes dhe ndryshimin, për shembull: „a1-g3: shpjegimi duhet të jetë…“. Kur ta keni parë gjithë nivelin, shkruani „A1 në rregull“. Pa këtë, niveli mbetet i pakontrolluar.</p>
<h3>Regjistrimet</h3>
<p>Pyetjet me dëgjim hyjnë në test pasi t'i regjistroni tekstet. Lexoni ngadalë dhe qartë, në vend të qetë, dhe ruani një skedar për çdo pyetje me kodin si emër, p.sh. „a1-l1“. Te bisedat me vizë (–) flasin dy zëra.</p>
${levels}</html>`;

const browser = await chromium.launch();
const page = await browser.newPage();
await page.setContent(html);
await page.pdf({
  path: output,
  format: "A5",
  margin: { top: "10mm", bottom: "13mm", left: "12mm", right: "12mm" },
  displayHeaderFooter: true,
  headerTemplate: "<span></span>",
  footerTemplate: `<div style="width:100%;text-align:center;font-size:8pt"><span class="pageNumber"></span> / <span class="totalPages"></span></div>`,
});
await browser.close();
console.log(`Saved ${output}`);
