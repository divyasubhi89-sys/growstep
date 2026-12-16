const test = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs");
const path = require("node:path");
const { loadApp } = require("./helpers");

const FILES = ["lang.js", "app.js", "darkmode.js"];

test("the app starts in light mode", () => {
  const app = loadApp(FILES);
  assert.strictEqual(app.GrowTheme.savedTheme(), "light");
  assert.strictEqual(app.document.documentElement.dataset.theme, "light");
});

test("dark mode is saved and used the next time", () => {
  const first = loadApp(FILES);
  first.GrowTheme.setTheme("dark");
  const second = loadApp(FILES, first.__store);
  assert.strictEqual(second.document.documentElement.dataset.theme, "dark");
});

test("any other saved value falls back to light", () => {
  const app = loadApp(FILES, { "growstep-theme": "<script>" });
  assert.strictEqual(app.document.documentElement.dataset.theme, "light");
  assert.strictEqual(app.GrowTheme.setTheme("purple"), "light");
});

test("dark mode texts exist in all 3 languages", () => {
  const app = loadApp(FILES);
  ["dmTitle", "dmDark", "dmLight"].forEach((k) =>
    ["en", "ta", "hi"].forEach((l) => assert.ok(app.__get("TEXT." + l)[k], l + " missing " + k)));
});

test("index.html loads every script and stylesheet that exists", () => {
  const root = path.join(__dirname, "..");
  const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
  const loaded = [...html.matchAll(/(?:src|href)="((?:js|css)\/[^"]+)"/g)].map((m) => m[1]);
  loaded.forEach((file) => assert.ok(fs.existsSync(path.join(root, file)), file + " is loaded but missing"));
  fs.readdirSync(path.join(root, "js")).forEach((file) =>
    assert.ok(loaded.includes("js/" + file), "js/" + file + " exists but index.html does not load it"));
  assert.ok(loaded.includes("css/dark.css"));
});
