const test = require("node:test");
const assert = require("node:assert");
const { loadApp } = require("./helpers");

const FILES = ["lang.js", "app.js", "engine.js", "backup.js"];
const app = () => loadApp(FILES);
const storage = (obj) => ({ getItem: (k) => (k in obj ? obj[k] : null), setItem: (k, v) => { obj[k] = String(v); } });
const text = (data, extra) => JSON.stringify(Object.assign({ app: "growstep", version: 1, data: data }, extra));
const good = {
  "growstep-progress": { xp: 140, done: ["Tue Dec 15 2026:walk"] },
  "growstep-money": { items: [{ id: 1, type: "expense", amount: 500, cat: "cTravel", date: "2026-12-15" }], budget: 3000 },
  "growstep-language": "ta"
};
const plain = (v) => JSON.parse(JSON.stringify(v));

test("a backup can be built and read back", () => {
  const a = app();
  const saved = {
    "growstep-progress": JSON.stringify(good["growstep-progress"]),
    "growstep-money": JSON.stringify(good["growstep-money"]),
    "growstep-language": "ta"
  };
  const backup = a.GrowBackup.buildBackup(storage(saved));
  const result = a.GrowBackup.readBackup(JSON.stringify(backup));
  assert.strictEqual(result.ok, true);
  assert.deepStrictEqual(plain(result.data), good);
});

test("restoring writes the data back to storage", () => {
  const a = app();
  const target = {};
  a.GrowBackup.applyBackup(a.GrowBackup.readBackup(text(good)).data, storage(target));
  assert.strictEqual(JSON.parse(target["growstep-progress"]).xp, 140);
  assert.strictEqual(target["growstep-language"], "ta");
});

test("files that are not GrowStep backups are refused", () => {
  const a = app();
  ["", "not json", "[]", "null", "42", '"x"', "{}",
    text(good, { app: "other" }), text(good, { version: 2 }),
    JSON.stringify({ app: "growstep", version: 1 }),
    JSON.stringify({ app: "growstep", version: 1, data: [] }),
    JSON.stringify({ app: "growstep", version: 1, data: {} })
  ].forEach((t) => assert.strictEqual(a.GrowBackup.readBackup(t).ok, false, "should refuse: " + t));
  assert.strictEqual(a.GrowBackup.readBackup(null).ok, false);
  assert.strictEqual(a.GrowBackup.readBackup(123).ok, false);
});

test("a file that is too large is refused", () => {
  assert.strictEqual(app().GrowBackup.readBackup("x".repeat(2000001)).ok, false);
});

test("bad values inside a backup are refused", () => {
  const a = app();
  const bad = [
    { "growstep-progress": { xp: -5, done: [] } },
    { "growstep-progress": { xp: "lots", done: [] } },
    { "growstep-progress": { xp: 1e12, done: [] } },
    { "growstep-progress": { xp: 5, done: "x" } },
    { "growstep-progress": { xp: 5, done: [1, 2] } },
    { "growstep-progress": { xp: 5, done: ["x".repeat(200)] } },
    { "growstep-language": "fr" },
    { "growstep-money": { items: [{ type: "gift", amount: 1, cat: "x", date: "d" }] } },
    { "growstep-money": { items: [{ type: "income", amount: "1", cat: "x", date: "d" }] } },
    { "growstep-goals": { items: [{ name: 5, target: 1, saved: 0, id: 1 }] } },
    { "growstep-petcare": { days: [1] } },
    { "growstep-health": { water: { a: "x" }, weights: [] } }
  ];
  bad.forEach((data) => assert.strictEqual(a.GrowBackup.readBackup(text(data)).ok, false, JSON.stringify(data)));
});

test("unknown keys in a file are ignored and never written", () => {
  const a = app();
  const result = a.GrowBackup.readBackup(text(Object.assign({}, good, {
    "growstep-owner": "someone", evil: "x", "__proto__": { polluted: true }
  })));
  assert.strictEqual(result.ok, true);
  assert.deepStrictEqual(Object.keys(result.data).sort(), Object.keys(good).sort());
  assert.strictEqual({}.polluted, undefined);
});

test("the account link is never backed up", () => {
  const a = app();
  const backup = a.GrowBackup.buildBackup(storage({ "growstep-owner": "uid123", "growstep-progress": JSON.stringify(good["growstep-progress"]) }));
  assert.deepStrictEqual(Object.keys(backup.data), ["growstep-progress"]);
});

test("damaged saved data is left out of a backup", () => {
  const a = app();
  const backup = a.GrowBackup.buildBackup(storage({ "growstep-progress": "{oops", "growstep-money": JSON.stringify({ items: "x" }) }));
  assert.deepStrictEqual(Object.keys(backup.data), []);
});

test("backup texts exist in all 3 languages", () => {
  const a = app();
  const keys = Object.keys(a.__get("TEXT.en")).filter((k) => k.startsWith("bk"));
  assert.ok(keys.length >= 7);
  ["ta", "hi"].forEach((l) => keys.forEach((k) => assert.ok(a.__get("TEXT." + l)[k], l + " missing " + k)));
});

test("everything that is backed up is also wiped by Delete data on this phone", () => {
  const fs = require("node:fs");
  const settings = fs.readFileSync(require("node:path").join(__dirname, "..", "js", "settings.js"), "utf8");
  const wiped = settings.slice(settings.indexOf("function clearPhone"), settings.indexOf("page.querySelectorAll"));
  app().GrowBackup.keys.filter((k) => k !== "growstep-language").forEach((k) =>
    assert.ok(wiped.includes(k), "clearPhone does not remove " + k));
});
