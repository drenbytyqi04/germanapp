import { expect, test } from "@playwright/test";
import { sq } from "../../messages/sq";
import { expectNoSideScroll } from "./helpers";

for (const path of ["/", "/kurset", "/kurset/a1", "/cmimet", "/rreth-nesh", "/kontakt", "/privatesia", "/testi", "/provimi"]) {
  test(`${path} is Albanian and fits a phone`, async ({ page }) => {
    const response = await page.goto(path);
    expect(response!.status()).toBe(200);
    await expect(page.locator("html")).toHaveAttribute("lang", "sq");
    await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
    await expectNoSideScroll(page);
  });
}

test("security headers are sent", async ({ request }) => {
  const headers = (await request.get("/")).headers();
  expect(headers["x-robots-tag"]).toBe("noindex, nofollow");
  expect(headers["content-security-policy"]).toContain("frame-ancestors 'none'");
  expect(headers["x-powered-by"]).toBeUndefined();
});

test("unknown page explains itself and leads home", async ({ page }) => {
  const response = await page.goto("/nuk-ekziston");
  expect(response!.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(sq.notFound.title);
  const link = page.getByRole("link", { name: sq.notFound.backHome });
  expect((await link.boundingBox())!.height).toBeGreaterThanOrEqual(44);
  await link.click();
  await expect(page).toHaveURL("/");
});

test("the homepage corrects a wrong word and explains it", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: sq.home.tryIt.wrong, exact: true }).click();
  await expect(page.getByText(sq.home.tryIt.reason)).toBeVisible();
  await expect(page.locator("del")).toHaveText(sq.home.tryIt.wrong);
});

test("the phone menu opens and closes after choosing a page", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: sq.nav.open }).click();
  await page.getByRole("navigation").getByRole("link", { name: sq.nav.courses }).click();
  await expect(page).toHaveURL("/kurset");
  await expect(page.getByRole("button", { name: sq.nav.open })).toHaveAttribute("aria-expanded", "false");
});

test("the contact page opens WhatsApp and the school's profiles", async ({ page }) => {
  await page.goto("/kontakt");
  const link = (name: string | RegExp) => page.getByRole("main").getByRole("link", { name });
  await expect(link(/^\+383/)).toHaveAttribute("href", "https://wa.me/38349216060");
  await expect(link("Instagram")).toHaveAttribute("href", "https://www.instagram.com/germanwithpoema/");
  await expect(link("TikTok")).toHaveAttribute("href", "https://www.tiktok.com/@germanwithpoema");
});
