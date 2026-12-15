const { chromium } = require("playwright");
(async () => {
  const b = await chromium.launch({ channel: "chrome" });
  try {
    const p = await b.newPage();
    await p.goto(
      require("node:url").pathToFileURL(
        require("node:path").resolve("index.html"),
      ).href + "?lang=en",
    );
    const scores = await p.evaluate(
      (data) =>
        data.map((group, i) =>
          group.reduce((sum, ex) => {
            lines = ex.map(([x, y]) => x.map((a, j) => [a, y[j]]));
            return sum + Number(predict()[0][0] === names[i]);
          }, 0),
        ),
      require("./held.json"),
    );
    console.log(
      scores,
      scores.reduce((a, b) => a + b, 0),
    );
  } finally {
    await b.close();
  }
})();
