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
