// Scores the shipped model in a real browser, on the drawings that holdout.py kept aside.

const path = require("node:path");
const { pathToFileURL } = require("node:url");
const { chromium } = require("@playwright/test");
const held = require("./held.json");

async function main() {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage();
    await page.goto(pathToFileURL(path.join(__dirname, "..", "index.html")).href);
    const correct = await page.evaluate(
      (groups) =>
        groups.map(
          (drawings, label) =>
            drawings.filter((drawing) => classify(fromQuickDraw(drawing))[0].label === label)
              .length,
        ),
      held,
    );
    const total = correct.reduce((sum, count) => sum + count, 0);
    console.log(correct.join(" "));
    console.log(`Correct: ${total} of ${held.flat().length}`);
  } finally {
    await browser.close();
  }
}

main();
