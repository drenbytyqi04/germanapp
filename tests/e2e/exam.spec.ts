import { expect, test, type Page } from "@playwright/test";
import { demoTasks } from "../../content/exam/b1";
import { sq } from "../../messages/sq";
import { expectNoSideScroll } from "./helpers";

// Headless Chromium has no microphone of its own and no permission prompt.
test.use({
  launchOptions: { args: ["--use-fake-device-for-media-stream", "--use-fake-ui-for-media-stream"] },
});

const t = sq.exam;
const task = demoTasks[0]!;
const button = (page: Page, name: string) => page.getByRole("button", { name, exact: true });

async function start(page: Page, visitor: string, withSound = false) {
  // Without recordings the examiner is silent, so the other tests do not wait for the voice.
  if (!withSound) await page.route("**/provimi/*.mp3", (route) => route.abort());
  await page.setExtraHTTPHeaders({ "x-forwarded-for": visitor });
  await page.goto("/provimi");
  await page.getByLabel(task.title).check();
  await button(page, t.start).click();
  await expect(page.getByText(task.opening)).toBeVisible();
  await expect(page.getByText(task.situation)).toBeInViewport({ ratio: 1 });
}

/** Shorter recordings count as a slip of the finger. */
const speakFor = async (page: Page) => {
  await expect(button(page, t.stop)).toBeVisible();
  await page.waitForTimeout(600);
};

test("a visitor speaks four times and sees the evaluation", async ({ page }) => {
  await start(page, "192.0.2.21");
  for (let number = 1; number <= 4; number++) {
    await expect(page.getByText(t.progress(number, 4))).toBeVisible();
    await button(page, t.speak).click();
    const status = page.getByText(/Po të dëgjoj/);
    await expect(status).toBeVisible();
    // The question must stay readable above the controls while the visitor answers.
    const question = await page.getByRole("listitem").filter({ hasText: t.examiner }).last().boundingBox();
    expect(question!.y).toBeGreaterThanOrEqual(0);
    expect(question!.y + question!.height).toBeLessThan((await status.boundingBox())!.y);
    await speakFor(page);
    await button(page, t.stop).click();
    await expect(page.getByText(t.heard)).toBeVisible();
    await expectNoSideScroll(page);
    if (number === 1) {
      await button(page, t.repeat).click();
      await speakFor(page);
      await button(page, t.stop).click();
      await expect(page.getByText(t.heard)).toBeVisible();
      await expect(button(page, t.repeat)).toHaveCount(0);
    }
    await button(page, t.send).click();
  }
  await button(page, t.seeResult).click();
  await expect(page.getByRole("heading", { name: t.report.percent(60) })).toBeVisible();
  await expect(page.getByText(t.report.disclaimer)).toBeVisible();
  await expect(page.getByRole("article")).toHaveCount(4);
  await expectNoSideScroll(page);
});

test("without a microphone the visitor can type, and too few words get no score", async ({ page }) => {
  await page.addInitScript(() => {
    navigator.mediaDevices.getUserMedia = () => Promise.reject(new DOMException("Refused", "NotAllowedError"));
  });
  await start(page, "192.0.2.22");
  await button(page, t.speak).click();
  await expect(page.getByText(t.errors.microphone)).toBeVisible();
  for (let number = 1; number <= 4; number++) {
    await expect(page.getByText(t.progress(number, 4))).toBeVisible();
    await page.getByLabel(t.yourAnswer).fill("Am Samstag passt es gut.");
    await button(page, t.send).click();
  }
  await button(page, t.seeResult).click();
  await expect(page.getByRole("heading", { name: t.report.too_short })).toBeVisible();
});

test("the audio address refuses strangers and anything but a recording", async ({ page }) => {
  const sent = page.waitForRequest((request) => request.url().includes("/api/provimi/ze"));
  await start(page, "192.0.2.23");
  await button(page, t.speak).click();
  await speakFor(page);
  await button(page, t.stop).click();
  const ticket = (await (await sent).allHeaders())["x-exam-ticket"]!;

  const post = async (nr: string, type: string, data: string, given = ticket) =>
    (
      await page.request.post(`/api/provimi/ze?nr=${nr}`, {
        headers: { "Content-Type": type, "X-Exam-Ticket": given },
        data,
      })
    ).status();
  expect(await post("1", "audio/webm", "x", "")).toBe(401);
  expect(await post("1", "audio/webm", "x", ticket.replace(/^./, (c) => (c === "0" ? "1" : "0")))).toBe(401);
  expect(await post("1", "text/plain", "x")).toBe(415);
  expect(await post("9", "audio/webm", "x")).toBe(400);
  expect(await post("1", "audio/webm", "")).toBe(400);
  expect(await post("1", "audio/mp4", "x".repeat(4_000_001))).toBe(413);
  // The page used one of the twelve recordings of this exam.
  for (let count = 2; count <= 12; count++) expect(await post("1", "audio/mp4", "x")).toBe(200);
  expect(await post("1", "audio/mp4", "x")).toBe(429);
});

test("a tap without speaking sends nothing, and leaving the page ends the recording", async ({ page }) => {
  await start(page, "192.0.2.24");
  await page.evaluate(() => {
    // Presses "stop" the moment it appears.
    new MutationObserver((_, observer) => {
      const stop = [...document.querySelectorAll("button")].find((b) => b.textContent === "Përfundova");
      if (stop) {
        observer.disconnect();
        stop.click();
      }
    }).observe(document.body, { childList: true, subtree: true });
  });
  await button(page, t.speak).click();
  await expect(page.getByText(t.errors.tooShort)).toBeVisible();

  await button(page, t.speak).click();
  await speakFor(page);
  await page.evaluate(() => {
    Object.defineProperty(document, "hidden", { value: true });
    document.dispatchEvent(new Event("visibilitychange"));
  });
  await expect(page.getByText(t.heard)).toBeVisible();
});

test("the examiner is heard in a recorded voice, and again on request", async ({ page }) => {
  const recording = page.waitForResponse((response) => response.url().endsWith(`/provimi/${task.key}.mp3`));
  await start(page, "192.0.2.26", true);
  expect((await recording).ok()).toBe(true);
  await expect(page.getByText(t.status.speaking)).toBeVisible();
  // The line lasts over four seconds, so an early end means that it did not play.
  await page.waitForTimeout(2500);
  await expect(page.getByText(t.status.speaking)).toBeVisible();
  await button(page, t.listenAgain).click();
  await expect(page.getByText(t.status.speaking)).toBeVisible();
  await expect(button(page, t.speak)).toBeVisible({ timeout: 8000 });
});

test("the sixth exam in a day is refused", async ({ page }) => {
  for (let count = 1; count <= 5; count++) await start(page, "192.0.2.25");
  await page.goto("/provimi");
  await page.getByLabel(task.title).check();
  await button(page, t.start).click();
  await expect(page.getByText(t.errors.dailyLimit(5))).toBeVisible();
  await expectNoSideScroll(page);
});
