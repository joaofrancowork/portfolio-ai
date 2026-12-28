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

const swatches = (page) => page.locator("#swatches button");

test("a landscape becomes a palette that adds up to the whole picture", async ({ page }) => {
  await expect(swatches(page)).toHaveCount(5);
  const shares = await swatches(page).locator("small").allInnerTexts();
  const total = shares.reduce((sum, share) => sum + Number.parseFloat(share), 0);
  expect(total).toBeCloseTo(100, 0);
});

test("the slider and the next landscape change the colours", async ({ page }) => {
  await page.locator("#range").fill("3");
  await expect(swatches(page)).toHaveCount(3);
  const before = await swatches(page).allInnerTexts();
  await page.getByRole("button", { name: "Next landscape" }).click();
  expect(await swatches(page).allInnerTexts()).not.toEqual(before);
});

test("a photo of your own can be exported as CSS and as a poster", async ({ page }) => {
  const red = await page.evaluate(() => {
    const canvas = document.createElement("canvas");
    const context = canvas.getContext("2d");
    context.fillStyle = "#ff0000";
    context.fillRect(0, 0, canvas.width, canvas.height);
    return canvas.toDataURL("image/png").split(",")[1];
  });
  await page.locator("#file").setInputFiles({
    name: "my.red.wall.png",
    mimeType: "image/png",
    buffer: Buffer.from(red, "base64"),
  });
  await expect(swatches(page)).toHaveText([/#FF0000\s*100%/]);

  const saved = page.waitForEvent("download");
  await page.getByRole("button", { name: "Palette" }).click();
  const css = await saved;
  expect(css.suggestedFilename()).toBe("tinta-my.red.wall.css");
  const chunks = await (await css.createReadStream()).toArray();
  expect(Buffer.concat(chunks).toString()).toBe(":root {\n  --tinta-1: #FF0000;\n}\n");

  const printed = page.waitForEvent("download");
  await page.getByRole("button", { name: "Poster" }).click();
  expect((await printed).suggestedFilename()).toBe("tinta-my.red.wall.png");
});

test("a file that is not a picture is refused", async ({ page }) => {
  await page.locator("#file").setInputFiles({
    name: "notes.png",
    mimeType: "image/png",
    buffer: Buffer.from("not a picture"),
  });
  await expect(page.locator("#status")).toHaveText("Pick a JPG, PNG or WebP.");
  await expect(swatches(page)).toHaveCount(5);
});

test("Portuguese is the default language", async ({ page }) => {
  await page.goto(address);
  await expect(page.locator("html")).toHaveAttribute("lang", "pt-PT");
  await expect(page.getByText("Outra paisagem")).toBeVisible();
});

test("has no accessibility problems that axe can find", async ({ page }) => {
  const { violations } = await new AxeBuilder({ page }).analyze();
  expect(violations.map(({ id, nodes }) => [id, nodes.map(({ html }) => html)])).toEqual([]);
});
