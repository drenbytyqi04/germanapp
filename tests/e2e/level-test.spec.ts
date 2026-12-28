import { expect, test, type Page } from "@playwright/test";
import { bank } from "../../content/bank";
import { sq } from "../../messages/sq";
import { expectNoSideScroll } from "./helpers";

async function start(page: Page, level: string) {
  await page.goto("/testi");
  await page.getByLabel(level).check();
  await page.getByLabel(sq.test.goals.exam).check();
  await page.getByRole("button", { name: sq.test.start }).click();
  await expect(page).toHaveURL("/testi/pyetjet");
}

const progress = (page: Page, number: number) => page.getByText(sq.question.progress(number, 30));

/** Answers whatever is on screen with the first option, a made-up word or the words as given. */
async function answerSomething(page: Page) {
  const radios = page.getByRole("radio");
  const text = page.getByLabel(sq.question.yourWord);
  const words = page.getByRole("group", { name: sq.question.words }).getByRole("button");
  if (await radios.count()) await radios.first().check();
  else if (await text.count()) await text.fill("xyz");
  else for (const word of await words.all()) await word.click();
  await page.getByRole("button", { name: sq.question.next }).click();
}

test("a visitor finishes the test and sees every mistake explained", async ({ page }) => {
  await start(page, sq.test.selfLevels.simple_talks);

  let number = 1;
  while (page.url().endsWith("/pyetjet")) {
    await expect(progress(page, number)).toBeVisible();
    await expectNoSideScroll(page);
    await answerSomething(page);
    number += 1;
    await expect(progress(page, number).or(page.getByText(sq.result.title, { exact: true }))).toBeVisible();
  }

  await expect(page).toHaveURL("/testi/rezultati");
  const mistakes = page.getByRole("article");
  const count = await mistakes.count();
  expect(count).toBeGreaterThan(0);
  await expect(page.getByRole("heading", { name: sq.result.mistakes(count) })).toBeVisible();
  for (const mistake of await mistakes.all()) await expect(mistake).toContainText(`${sq.result.why}:`);
  for (let day = 1; day <= 7; day++) await expect(page.getByText(sq.result.day(day), { exact: true })).toBeVisible();
  await expectNoSideScroll(page);

  // The result is still there after a reload.
  await page.reload();
  await expect(mistakes).toHaveCount(count);
});

test("not knowing anything leads to A1 after six questions", async ({ page }) => {
  await start(page, sq.test.selfLevels.nothing);
  for (let number = 1; number <= 6; number++) {
    await expect(progress(page, number)).toBeVisible();
    await page.getByRole("button", { name: sq.question.unknown }).click();
  }
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(sq.result.course("A1"));
  await expect(page.getByRole("article")).toHaveCount(6);
});

test("a test can be left and continued", async ({ page }) => {
  await start(page, sq.test.selfLevels.good);
  await page.getByRole("button", { name: sq.question.unknown }).click();
  await expect(progress(page, 2)).toBeVisible();
  await page.getByRole("link", { name: sq.question.leave }).click();
  await page.getByRole("link", { name: sq.test.resume }).click();
  await expect(progress(page, 2)).toBeVisible();
});

test("an empty word order answer is refused with an explanation", async ({ page }) => {
  await start(page, sq.test.selfLevels.nothing);
  for (let number = 1; number <= 3; number++) {
    await expect(progress(page, number)).toBeVisible();
    await page.getByRole("button", { name: sq.question.unknown }).click();
  }
  await expect(page.getByRole("group", { name: sq.question.words })).toBeVisible();
  await page.getByRole("button", { name: sq.question.next }).click();
  await expect(page.getByText(sq.question.needed)).toBeVisible();
  await expect(progress(page, 4)).toBeVisible();
});

test("a listening question plays its recording, and the result shows the text", async ({ page }) => {
  await start(page, sq.test.selfLevels.simple_talks);
  // Listening is the last question in every block of six.
  for (let number = 1; number < 6; number++) {
    await expect(progress(page, number)).toBeVisible();
    await answerSomething(page);
  }
  await expect(page.getByText(sq.question.listening)).toBeVisible();
  const audio = page.getByLabel(sq.question.play);
  const file = await audio.getAttribute("src");
  await audio.evaluate((element: HTMLAudioElement) => element.play());
  await expect.poll(() => audio.evaluate((element: HTMLAudioElement) => element.currentTime)).toBeGreaterThan(0.5);
  await expectNoSideScroll(page);

  // "I don't know" is always a mistake, so the question comes back in the result.
  for (let number = 6; page.url().endsWith("/pyetjet"); number++) {
    await expect(progress(page, number)).toBeVisible();
    await page.getByRole("button", { name: sq.question.unknown }).click();
    await expect(progress(page, number + 1).or(page.getByText(sq.result.title, { exact: true }))).toBeVisible();
  }
  await expect(page).toHaveURL("/testi/rezultati");
  const script = bank.flatMap((b) => b.questions).find((q) => q.type === "listening" && q.audio === file);
  if (script?.type !== "listening") throw new Error(`No text for ${file}`);
  const mistake = page.getByRole("article").filter({ hasText: script.script.split("\n")[0] });
  await expect(mistake.getByLabel(sq.question.play)).toHaveAttribute("src", file!);
});

test("no explanation or script reaches the browser during the test", async ({ page }) => {
  const bodies: Promise<string>[] = [];
  page.on("response", (response) => {
    if (/text|javascript|json/.test(response.headers()["content-type"] ?? "")) bodies.push(response.text().catch(() => ""));
  });
  await start(page, sq.test.selfLevels.fluent);
  await expect(progress(page, 1)).toBeVisible();
  await page.reload();
  await page.waitForLoadState("networkidle");

  const everything = (await Promise.all(bodies)).join("\n");
  expect(everything).toContain(sq.question.unknown);
  for (const { questions } of bank) {
    for (const question of questions) {
      expect(everything, question.key).not.toContain(question.explanation);
      if (question.type === "listening") expect(everything, question.key).not.toContain(question.script);
    }
  }
});

test("result and questions need a started test", async ({ page }) => {
  for (const path of ["/testi/rezultati", "/testi/pyetjet"]) {
    await page.goto(path);
    await expect(page).toHaveURL("/testi");
  }
});
