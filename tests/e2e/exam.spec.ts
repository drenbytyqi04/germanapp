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

async function start(page: Page) {
  await page.goto("/provimi");
  await page.getByLabel(task.title).check();
  await button(page, t.start).click();
  await expect(page.getByText(task.opening)).toBeVisible();
  await expect(page.getByText(task.situation)).toBeInViewport({ ratio: 1 });
}

test("a visitor speaks four times and sees the evaluation", async ({ page }) => {
  await start(page);
  for (let number = 1; number <= 4; number++) {
    await expect(page.getByText(t.progress(number, 4))).toBeVisible();
    await button(page, t.speak).click();
    const status = page.getByText(/Po të dëgjoj/);
    await expect(status).toBeVisible();
    // The question must stay readable above the controls while the visitor answers.
    const question = await page.getByRole("listitem").filter({ hasText: t.examiner }).last().boundingBox();
    expect(question!.y).toBeGreaterThanOrEqual(0);
    expect(question!.y + question!.height).toBeLessThan((await status.boundingBox())!.y);
    await button(page, t.stop).click();
    await expect(page.getByText(t.heard)).toBeVisible();
    await expectNoSideScroll(page);
    if (number === 1) {
      await button(page, t.repeat).click();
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
  await start(page);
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

test("the audio address refuses anything but a recording", async ({ request }) => {
  const post = (nr: string, type: string, data: string) =>
    request.post(`/api/provimi/ze?nr=${nr}`, { headers: { "Content-Type": type }, data });
  expect((await post("1", "text/plain", "x")).status()).toBe(415);
  expect((await post("9", "audio/webm", "x")).status()).toBe(400);
  expect((await post("1", "audio/webm", "")).status()).toBe(400);
  expect((await post("1", "audio/mp4", "x".repeat(4_000_001))).status()).toBe(413);
  expect((await post("1", "audio/mp4", "x")).status()).toBe(200);
});
