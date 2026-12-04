// makefun-news-image-20261203 — submission entry point.
// The picture is already rendered; this script's only job is to drop that
// finished PNG where the grader looks for it: /output/entry.png.

const fs = require("node:fs");
const path = require("node:path");

// Anchor every path to the folder holding this script, so it does not matter
// which directory the runner happens to start us in.
const scriptDir = __dirname;
const finishedPicture = path.join(scriptDir, "entry.png");

const outputFolder = "/output";
const outputFile = path.join(outputFolder, "entry.png");

// Fail loudly but cleanly if the finished artwork is missing — no raw stack.
if (!fs.existsSync(finishedPicture)) {
  console.error(`Error: source image not found at ${finishedPicture}`);
  process.exit(1);
}

// A fresh sandbox may not have the target directory yet.
fs.mkdirSync(outputFolder, { recursive: true });

// Straight byte-for-byte copy — no re-encoding of the artwork.
fs.copyFileSync(finishedPicture, outputFile);
const bytesCopied = fs.statSync(outputFile).size;
console.log(`Copied ${bytesCopied} bytes to ${outputFile}`);
