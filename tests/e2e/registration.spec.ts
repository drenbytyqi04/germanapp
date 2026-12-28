import { expect, test, type Page } from "@playwright/test";
import { sq } from "../../messages/sq";
import { expectNoSideScroll } from "./helpers";

const t = sq.registration;

async function savedLeads(page: Page, name: string) {
  const leads: Record<string, unknown>[] = await (await page.request.get("http://localhost:3101/leads")).json();
  return leads.filter((lead) => lead.name === name);
}

const send = (page: Page) => page.getByRole("button", { name: t.send }).click();

test("a visitor corrects a mistake and registers without typing everything again", async ({ page }) => {
  await page.setExtraHTTPHeaders({ "x-forwarded-for": "192.0.2.1" });
  await page.goto("/regjistrohu");
  await expect(page.getByRole("checkbox")).not.toBeChecked();
  await page.getByLabel(t.name, { exact: true }).fill("Provë Një");
  await page.getByLabel(t.phone).fill("044 000 000");
  await page.getByLabel(t.level).selectOption("B1");
  await page.getByLabel(t.goal).selectOption("work");
  await send(page);

  await expect(page.getByText(t.errors.phone)).toBeVisible();
  await expect(page.getByText(t.errors.consent)).toBeVisible();
  await expect(page.getByLabel(t.phone)).toBeFocused();
  await expect(page.getByLabel(t.level)).toHaveValue("B1");
  await expectNoSideScroll(page);
  expect(await savedLeads(page, "Provë Një")).toHaveLength(0);

  await page.getByLabel(t.phone).fill("+383 44 000 000");
  await page.getByRole("checkbox").check();
  await send(page);
  await expect(page.getByRole("heading", { name: t.thanks })).toBeFocused();
  expect(await savedLeads(page, "Provë Një")).toMatchObject([
    {
      name: "Provë Një",
      phone_e164: "+38344000000",
      goal: "work",
      level: "B1",
      preferred_time: "any",
      from_test: false,
      consent_text: t.consent,
    },
  ]);
});

test("the test result registers with the level already known", async ({ page }) => {
  await page.setExtraHTTPHeaders({ "x-forwarded-for": "192.0.2.2" });
  await page.goto("/testi");
  await page.getByLabel(sq.test.selfLevels.nothing).check();
  await page.getByLabel(sq.test.goals.family).check();
  await page.getByRole("button", { name: sq.test.start }).click();
  for (let number = 1; number <= 6; number++) {
    await expect(page.getByText(sq.question.progress(number, 30))).toBeVisible();
    await page.getByRole("button", { name: sq.question.unknown }).click();
  }
  await page.getByLabel(t.name, { exact: true }).fill("Provë Dy");
  await page.getByLabel(t.phone).fill("0049 151 0000000");
  await page.getByRole("checkbox").check();
  await send(page);
  await expect(page.getByRole("heading", { name: t.thanks })).toBeVisible();
  expect(await savedLeads(page, "Provë Dy")).toMatchObject([
    { phone_e164: "+491510000000", level: "A1", goal: "family", from_test: true },
  ]);
});

test("the sixth registration in an hour is refused", async ({ page }) => {
  await page.setExtraHTTPHeaders({ "x-forwarded-for": "192.0.2.3" });
  for (let count = 1; count <= 6; count++) {
    await page.goto("/regjistrohu");
    await page.getByLabel(t.name, { exact: true }).fill("Provë Tre");
    await page.getByLabel(t.phone).fill("+38344000000");
    await page.getByLabel(t.level).selectOption("unsure");
    await page.getByLabel(t.goal).selectOption("general");
    await page.getByRole("checkbox").check();
    await send(page);
    if (count <= 5) await expect(page.getByRole("heading", { name: t.thanks })).toBeVisible();
  }
  await expect(page.getByText(t.errors.limited)).toBeVisible();
  expect(await savedLeads(page, "Provë Tre")).toHaveLength(5);
});
