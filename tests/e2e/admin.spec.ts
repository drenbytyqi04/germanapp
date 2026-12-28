import { expect, test, type Page } from "@playwright/test";
import { sq } from "../../messages/sq";
import { expectNoSideScroll } from "./helpers";

const t = sq.admin;
const leadsUrl = "http://localhost:3101/leads";

async function signIn(page: Page, email: string, password = "correct") {
  await page.goto("/admin/hyr");
  await page.getByLabel(t.login.email).fill(email);
  await page.getByLabel(t.login.password).fill(password);
  await page.getByRole("button", { name: t.login.send }).click();
}

test("strangers are sent to the login page", async ({ page }) => {
  await page.goto("/admin/kerkesat");
  await expect(page).toHaveURL("/admin/hyr");
  await expect(page.getByRole("heading", { name: t.login.title })).toBeVisible();
  await expectNoSideScroll(page);
});

test("a wrong password and an account without rights are refused", async ({ page }) => {
  await page.setExtraHTTPHeaders({ "x-forwarded-for": "192.0.2.11" });
  await signIn(page, "admin@example.test", "wrong");
  await expect(page.getByText(t.login.failed)).toBeVisible();
  await signIn(page, "student@example.test");
  await expect(page.getByText(t.login.noAccess)).toBeVisible();
  await page.goto("/admin/kerkesat");
  await expect(page).toHaveURL("/admin/hyr");
});

test("a registration reaches the panel, where an admin follows it up and deletes it", async ({ page }) => {
  await page.setExtraHTTPHeaders({ "x-forwarded-for": "192.0.2.12" });
  const form = sq.registration;
  await page.goto("/regjistrohu");
  await page.getByLabel(form.name, { exact: true }).fill("Provë Panel");
  await page.getByLabel(form.phone).fill("+38344000000");
  await page.getByLabel(form.level).selectOption("A2");
  await page.getByLabel(form.goal).selectOption("work");
  await page.getByRole("checkbox").check();
  await page.getByRole("button", { name: form.send }).click();
  await expect(page.getByRole("heading", { name: form.thanks })).toBeVisible();

  await signIn(page, "admin@example.test");
  await expect(page).toHaveURL("/admin/kerkesat");
  const card = page.getByRole("article").filter({ hasText: "Provë Panel" });
  await expect(card.getByRole("link")).toHaveAttribute("href", /wa\.me\/38344000000/);
  await expectNoSideScroll(page);

  await card.getByLabel(t.leads.status).selectOption("contacted");
  await card.getByLabel(t.leads.notes).fill("Thirre të hënën");
  await card.getByRole("button", { name: t.leads.save }).click();
  await expect(card.getByText(t.leads.saved)).toBeVisible();
  await expect(card.getByLabel(t.leads.status)).toHaveValue("contacted");
  const saved = await (await page.request.get(leadsUrl)).json();
  expect(saved).toContainEqual(expect.objectContaining({ name: "Provë Panel", status: "contacted", notes: "Thirre të hënën" }));

  await page.getByRole("link", { name: t.leads.statuses.enrolled }).click();
  await expect(card).toHaveCount(0);
  await page.getByRole("link", { name: t.leads.statuses.contacted }).click();
  await card.getByText(t.leads.delete).click();
  await card.getByRole("checkbox").check();
  await card.getByRole("button", { name: t.leads.deleteButton }).click();
  await expect(card).toHaveCount(0);

  await page.getByRole("button", { name: t.signOut }).click();
  await expect(page).toHaveURL("/admin/hyr");
  await page.goto("/admin/kerkesat");
  await expect(page).toHaveURL("/admin/hyr");
});

test("a teacher approves and comments on questions, but cannot open the registrations", async ({ page }) => {
  await page.setExtraHTTPHeaders({ "x-forwarded-for": "192.0.2.13" });
  await signIn(page, "teacher@example.test");
  await expect(page).toHaveURL("/admin/pyetjet");
  await page.goto("/admin/kerkesat");
  await expect(page).toHaveURL("/admin/pyetjet");
  await expectNoSideScroll(page);

  const review = t.review;
  const first = page.getByRole("article").first();
  const firstKey = (await first.getAttribute("aria-labelledby"))!;
  const card = (key: string) => page.locator(`article[aria-labelledby="${key}"]`);
  await first.getByRole("button", { name: review.approve }).click();
  await expect(card(firstKey)).toHaveCount(0);
  await expect(page.getByText(/^1 nga \d+ tekste/)).toBeVisible();

  const secondKey = (await page.getByRole("article").first().getAttribute("aria-labelledby"))!;
  await card(secondKey).locator("summary").click();
  await card(secondKey).getByRole("button", { name: review.saveComment }).click();
  await expect(card(secondKey).getByText(review.noComment)).toBeVisible();
  await card(secondKey).getByLabel(review.comment).fill("Shpjegimi duhet më i shkurtër");
  await card(secondKey).getByRole("button", { name: review.saveComment }).click();
  await expect(card(secondKey)).toHaveCount(0);

  await page.getByRole("link", { name: new RegExp(review.states.change) }).click();
  await expect(card(secondKey).getByLabel(review.comment)).toHaveValue("Shpjegimi duhet më i shkurtër");
  await page.getByRole("link", { name: `${review.states.approved} (1)` }).click();
  await expect(card(firstKey)).toBeVisible();
});

test("an admin sees what the AI cost and a warning near the daily budget; a teacher does not", async ({ page }) => {
  await page.request.post("http://localhost:3101/rest/v1/rpc/start_ai_call", {
    headers: { apikey: "test-secret" },
    data: { p_feature: "exam_speech", p_max_cost_micros: 0, p_daily_budget_micros: 0 },
  });
  await page.setExtraHTTPHeaders({ "x-forwarded-for": "192.0.2.14" });
  await signIn(page, "admin@example.test");
  await page.getByRole("link", { name: t.usage.title }).click();
  await expect(page.getByText(/85% e buxhetit/)).toBeVisible();
  await expect(page.getByText(t.usage.nearLimit)).toBeVisible();
  await expect(page.getByText(t.usage.features.exam_speech)).toBeVisible();
  await expectNoSideScroll(page);

  await page.getByRole("button", { name: t.signOut }).click();
  await expect(page).toHaveURL("/admin/hyr");
  await signIn(page, "teacher@example.test");
  await expect(page).toHaveURL("/admin/pyetjet");
  await page.goto("/admin/perdorimi");
  await expect(page).toHaveURL("/admin/pyetjet");
});
