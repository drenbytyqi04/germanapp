import { expect, test, type Page } from "@playwright/test";
import { sq } from "../../messages/sq";

async function expectNoSideScroll(page: Page) {
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(overflow).toBe(0);
}

test("homepage is Albanian, fits a phone and sends security headers", async ({ page }) => {
  const response = await page.goto("/");

  await expect(page.locator("html")).toHaveAttribute("lang", "sq");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(sq.home.title);
  await expectNoSideScroll(page);

  const headers = response!.headers();
  expect(headers["x-robots-tag"]).toBe("noindex, nofollow");
  expect(headers["content-security-policy"]).toContain("frame-ancestors 'none'");
  expect(headers["x-powered-by"]).toBeUndefined();
});

test("unknown page explains itself and leads home", async ({ page }) => {
  const response = await page.goto("/nuk-ekziston");
  expect(response!.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(sq.notFound.title);
  await expectNoSideScroll(page);

  const link = page.getByRole("link", { name: sq.notFound.backHome });
  expect((await link.boundingBox())!.height).toBeGreaterThanOrEqual(44);
  await link.click();
  await expect(page).toHaveURL("/");
});
