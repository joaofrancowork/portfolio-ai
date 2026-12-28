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

const matches = (page) => page.locator("#matches button");

test("the neighbours depend on what you compare", async ({ page }) => {
  await expect(matches(page)).toHaveCount(4);
  await page.getByRole("button", { name: "Tone" }).click();
  const byTone = await matches(page).allInnerTexts();
  await page.getByRole("button", { name: "Rhythm" }).click();
  await expect(page.getByRole("button", { name: "Rhythm" })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  expect(await matches(page).allInnerTexts()).not.toEqual(byTone);
});

test("a sound plays when it is chosen, and stops", async ({ page }) => {
  await page.locator("#pads button").nth(2).click();
  await expect(page.locator("#name")).toHaveText("Graça");
  await page.getByRole("button", { name: "STOP" }).click();
  await expect(page.getByRole("button", { name: "PLAY" })).toBeVisible();
});

test("an exported sound, imported again, is closest to itself", async ({ page }) => {
  const saved = page.waitForEvent("download");
  await page.getByRole("button", { name: "WAV" }).click();
  const wav = await saved;
  expect(wav.suggestedFilename()).toBe("Baixa.wav");
  const buffer = Buffer.concat(await (await wav.createReadStream()).toArray());
  await page.locator("#audio").setInputFiles([
    { name: "again.wav", mimeType: "audio/wav", buffer },
    { name: "broken.wav", mimeType: "audio/wav", buffer: Buffer.from("not a sound") },
  ]);
  await expect(page.getByRole("status")).toContainText("Added 1 · Skipped 1");
  await expect(page.locator("#name")).toHaveText("again.wav");
  await expect(matches(page).first()).toHaveText(/Baixa\s*100%/);
});

test("Portuguese is the default language", async ({ page }) => {
  await page.goto(address);
  await expect(page.locator("html")).toHaveAttribute("lang", "pt-PT");
  await expect(
    page.getByText("Escolhe um som para encontrar os quatro mais parecidos."),
  ).toBeVisible();
});

test("has no accessibility problems that axe can find", async ({ page }) => {
  const { violations } = await new AxeBuilder({ page }).analyze();
  expect(violations.map(({ id, nodes }) => [id, nodes.map(({ html }) => html)])).toEqual([]);
});
