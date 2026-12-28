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

const guesses = (page) => page.locator(".score");

test("a sample is recognised", async ({ page }) => {
  await page.getByRole("button", { name: "umbrella" }).click();
  await expect(page.getByRole("heading", { name: "umbrella?" })).toBeVisible();
  await expect(guesses(page)).toHaveCount(3);
});

test("drawing replaces the sample, and undo takes a stroke back", async ({ page }) => {
  await page.getByRole("button", { name: "Clear" }).click();
  await expect(page.getByText("Draw one of the 12 shapes.")).toBeVisible();

  const paper = await page.locator("canvas").boundingBox();
  const middle = { x: paper.x + paper.width / 2, y: paper.y + paper.height * 0.4 };
  await page.mouse.move(middle.x + 80, middle.y);
  await page.mouse.down();
  for (let step = 1; step <= 24; step++) {
    const angle = (step / 24) * 2 * Math.PI;
    await page.mouse.move(middle.x + 80 * Math.cos(angle), middle.y + 80 * Math.sin(angle));
  }
  await page.mouse.up();
  await expect(guesses(page)).toHaveCount(3);

  await page.getByRole("button", { name: "Undo" }).click();
  await expect(guesses(page)).toHaveCount(0);
});

test("most of the bundled drawings are recognised in a real browser", async ({ page }) => {
  const correct = await page.evaluate(
    () =>
      network.examples.flatMap((drawings, label) =>
        drawings.filter((drawing) => classify(fromQuickDraw(drawing))[0].label === label),
      ).length,
  );
  expect(correct).toBeGreaterThanOrEqual(48); // of 60, none of them used for training
});

test("Portuguese is the default language", async ({ page }) => {
  await page.goto(address);
  await expect(page.locator("html")).toHaveAttribute("lang", "pt-PT");
  await expect(page.getByText("Desenha. Uma rede neuronal tenta adivinhar o que é.")).toBeVisible();
});

test("has no accessibility problems that axe can find", async ({ page }) => {
  const { violations } = await new AxeBuilder({ page }).analyze();
  expect(violations.map(({ id, nodes }) => [id, nodes.map(({ html }) => html)])).toEqual([]);
});
