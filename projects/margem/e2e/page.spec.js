const path = require("node:path");
const { pathToFileURL } = require("node:url");
const { AxeBuilder } = require("@axe-core/playwright");
const { expect, test } = require("@playwright/test");

// Opened from the disk, the way someone who downloads the project would open it.
const address = pathToFileURL(path.join(__dirname, "..", "index.html")).href;

test.beforeEach(async ({ page }) => {
  page.on("pageerror", (error) => {
    throw error;
  });
  await page.goto(`${address}?lang=en`);
});

const summary = (page) => page.locator("#summary");

test("the summary is made of highlighted sentences from the text", async ({ page }) => {
  await expect(page.locator("mark")).toHaveCount(2);
  const highlighted = await page.locator("mark").allInnerTexts();
  await expect(summary(page)).toHaveText(highlighted.join(" "));
  await page.getByLabel("SUMMARY").selectOption("4");
  await expect(page.locator("mark")).toHaveCount(4);
});

test("your own text can be summarised, explained and saved", async ({ page }) => {
  await page.getByRole("button", { name: "Edit text" }).click();
  await expect(page.getByRole("button", { name: "Copy" })).toBeDisabled();
  await page.locator("textarea").fill("Orange. Orange apple. Apple. <b>Turtle</b>.");
  await page.getByRole("button", { name: "Summarise" }).click();
  await page.getByLabel("SUMMARY").selectOption("1");
  await expect(summary(page)).toHaveText("Orange apple.");
  await expect(page.locator("#text")).toContainText("<b>Turtle</b>.");
  await page.getByText("Why these sentences?").click();
  await expect(page.locator("#explain p")).toHaveText(/#2 · 0\.\d+ · orange, apple/);

  const saved = page.waitForEvent("download");
  await page.getByRole("button", { name: "TXT" }).click();
  expect((await saved).suggestedFilename()).toBe("margem.txt");
});

test("an empty text is refused and can be corrected", async ({ page }) => {
  await page.getByRole("button", { name: "Edit text" }).click();
  await page.locator("textarea").fill("");
  await page.getByRole("button", { name: "Summarise" }).click();
  await expect(page.getByText("Use 1 to 250 sentences.")).toBeVisible();
  await page.getByRole("button", { name: "Sample" }).click();
  await expect(page.locator("mark")).toHaveCount(2);
});

test("Portuguese is the default language", async ({ page }) => {
  await page.goto(address);
  await expect(page.locator("html")).toHaveAttribute("lang", "pt-PT");
  await expect(page.getByText("Um resumo feito com as tuas próprias frases.")).toBeVisible();
});

test("has no accessibility problems that axe can find", async ({ page }) => {
  const { violations } = await new AxeBuilder({ page }).analyze();
  expect(violations.map(({ id, nodes }) => [id, nodes.map(({ html }) => html)])).toEqual([]);
});
