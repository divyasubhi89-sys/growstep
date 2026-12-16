const test = require("node:test");
const assert = require("node:assert");
const { loadApp } = require("./helpers");

const FILES = ["lang.js", "app.js", "engine.js", "journey.js", "pet.js", "learn.js", "fun.js",
  "report.js", "lessons.js", "badges.js", "petcare.js"];

function day(daysAgo) {
  const d = new Date();
  d.setDate(d.getDate() - daysAgo);
  return d.toDateString();
}

function appWith(care, progress) {
  const storage = {};
  if (care) storage["growstep-petcare"] = JSON.stringify(care);
  if (progress) storage["growstep-progress"] = JSON.stringify(progress);
  return loadApp(FILES, storage);
}

test("a new plant is thirsty", () => {
  assert.strictEqual(appWith().GrowCare.careMood(), "thirsty");
});

test("watering makes the plant happy and gives 5 XP", () => {
  const app = appWith();
  assert.strictEqual(app.GrowCare.waterPet(), true);
  assert.strictEqual(app.GrowCare.careMood(), "happy");
  assert.strictEqual(app.__get("progress.xp"), 5);
});

test("you can water only once a day", () => {
  const app = appWith();
  app.GrowCare.waterPet();
  assert.strictEqual(app.GrowCare.waterPet(), false);
  assert.strictEqual(app.__get("progress.xp"), 5);
  assert.strictEqual(app.GrowCare.state().days.length, 1);
});

test("watered yesterday means thirsty, missed longer means sleepy", () => {
  assert.strictEqual(appWith({ days: [day(1)] }).GrowCare.careMood(), "thirsty");
  assert.strictEqual(appWith({ days: [day(3)] }).GrowCare.careMood(), "sleepy");
});

test("the plant never dies: sleepy plants can still be watered", () => {
  const app = appWith({ days: [day(10)] });
  assert.strictEqual(app.GrowCare.careMood(), "sleepy");
  assert.strictEqual(app.GrowCare.waterPet(), true);
  assert.strictEqual(app.GrowCare.careMood(), "happy");
});

test("watering is saved and loaded again", () => {
  const first = appWith();
  first.GrowCare.waterPet();
  const second = loadApp(FILES, first.__store);
  assert.strictEqual(second.GrowCare.careMood(), "happy");
});

test("broken saved care data does not crash the app", () => {
  const app = loadApp(FILES, { "growstep-petcare": "{oops" });
  assert.strictEqual(app.GrowCare.careMood(), "thirsty");
  const wrongShape = loadApp(FILES, { "growstep-petcare": JSON.stringify({ days: "nope" }) });
  assert.strictEqual(wrongShape.GrowCare.careMood(), "thirsty");
});

test("only the last 60 watering days are kept", () => {
  const old = Array.from({ length: 80 }, (_, i) => day(i + 1));
  const app = appWith({ days: old });
  app.GrowCare.waterPet();
  assert.strictEqual(app.GrowCare.state().days.length, 60);
});

test("garden friends come from unlocked badges", () => {
  assert.strictEqual(appWith().GrowCare.gardenFriends().length, 0);
  const app = appWith(null, { xp: 200, done: [day(0) + ":walk"] });
  const friends = Array.from(app.GrowCare.gardenFriends());
  assert.ok(friends.includes("🌼"), "First step gives a flower");
  assert.ok(friends.includes("🍎"), "200 XP gives an apple");
  assert.ok(!friends.includes("🐦"), "600 XP is not reached");
});

test("pet care texts exist in all 3 languages", () => {
  const app = appWith();
  const keys = Object.keys(app.__get("TEXT.en")).filter((k) => k.startsWith("care"));
  assert.ok(keys.length >= 7);
  ["ta", "hi"].forEach((l) => keys.forEach((k) => assert.ok(app.__get("TEXT." + l)[k], l + " missing " + k)));
});

test("watering counts in the weekly report's XP", () => {
  const app = appWith();
  app.GrowCare.waterPet();
  assert.strictEqual(app.weekSummary().weekXp, 5);
});
