const test = require("node:test");
const assert = require("node:assert");
const { loadApp } = require("./helpers");

const FILES = ["lang.js", "app.js", "engine.js", "journey.js", "pet.js", "learn.js", "fun.js",
  "report.js", "lessons.js", "badges.js", "petcare.js", "money.js", "goals.js"];

const fresh = (storage) => loadApp(FILES, storage);
const items = (app) => JSON.parse(JSON.stringify(app.GrowGoals.state().items));

test("a goal can be added and starts at 0%", () => {
  const app = fresh();
  assert.strictEqual(app.GrowGoals.addGoal("Phone", 15000), null);
  const [goal] = items(app);
  assert.strictEqual(goal.name, "Phone");
  assert.strictEqual(goal.target, 15000);
  assert.strictEqual(goal.saved, 0);
  assert.strictEqual(app.GrowGoals.percent(goal), 0);
});

test("bad goals are refused", () => {
  const app = fresh();
  assert.strictEqual(app.GrowGoals.addGoal("", 100), "goalInvalid");
  assert.strictEqual(app.GrowGoals.addGoal("   ", 100), "goalInvalid");
  assert.strictEqual(app.GrowGoals.addGoal("Bike", 0), "goalInvalid");
  assert.strictEqual(app.GrowGoals.addGoal("Bike", -5), "goalInvalid");
  assert.strictEqual(app.GrowGoals.addGoal("Bike", "abc"), "goalInvalid");
  assert.strictEqual(app.GrowGoals.addGoal("Bike", 99999999), "goalInvalid");
  assert.strictEqual(items(app).length, 0);
});

test("a long name is cut to 30 characters", () => {
  const app = fresh();
  app.GrowGoals.addGoal("x".repeat(80), 100);
  assert.strictEqual(items(app)[0].name.length, 30);
});

test("savings add up and the percentage follows", () => {
  const app = fresh();
  app.GrowGoals.addGoal("Trip", 2000);
  const id = items(app)[0].id;
  assert.strictEqual(app.GrowGoals.addSavings(id, 500), null);
  assert.strictEqual(app.GrowGoals.addSavings(id, 500.5), null);
  const goal = items(app)[0];
  assert.strictEqual(goal.saved, 1000.5);
  assert.strictEqual(app.GrowGoals.percent(goal), 50);
});

test("the bar stops at 100% when you save more than the target", () => {
  const app = fresh();
  app.GrowGoals.addGoal("Book", 100);
  const id = items(app)[0].id;
  app.GrowGoals.addSavings(id, 250);
  assert.strictEqual(app.GrowGoals.percent(items(app)[0]), 100);
});

test("bad savings amounts are refused", () => {
  const app = fresh();
  app.GrowGoals.addGoal("Trip", 2000);
  const id = items(app)[0].id;
  assert.strictEqual(app.GrowGoals.addSavings(id, 0), "goalInvalid");
  assert.strictEqual(app.GrowGoals.addSavings(id, -10), "goalInvalid");
  assert.strictEqual(app.GrowGoals.addSavings(id, "x"), "goalInvalid");
  assert.strictEqual(app.GrowGoals.addSavings("missing", 10), "goalInvalid");
  assert.strictEqual(items(app)[0].saved, 0);
});

test("at most 10 goals", () => {
  const app = fresh();
  for (let i = 0; i < 10; i++) assert.strictEqual(app.GrowGoals.addGoal("Goal " + i, 100), null);
  assert.strictEqual(app.GrowGoals.addGoal("One more", 100), "goalMax");
  assert.strictEqual(items(app).length, 10);
});

test("a goal can be deleted without touching the others", () => {
  const app = fresh();
  app.GrowGoals.addGoal("A", 100);
  app.GrowGoals.addGoal("B", 100);
  app.GrowGoals.removeGoal(items(app)[0].id);
  assert.deepStrictEqual(items(app).map((g) => g.name), ["B"]);
});

test("goals are saved and loaded again", () => {
  const first = fresh();
  first.GrowGoals.addGoal("Phone", 15000);
  first.GrowGoals.addSavings(items(first)[0].id, 3000);
  const second = fresh(first.__store);
  assert.strictEqual(items(second)[0].saved, 3000);
});

test("broken saved goals do not crash the app", () => {
  assert.strictEqual(items(fresh({ "growstep-goals": "{oops" })).length, 0);
  assert.strictEqual(items(fresh({ "growstep-goals": JSON.stringify({ items: "nope" }) })).length, 0);
});

test("goal texts exist in all 3 languages", () => {
  const app = fresh();
  const keys = Object.keys(app.__get("TEXT.en")).filter((k) => k.startsWith("goal"));
  assert.ok(keys.length >= 10);
  ["ta", "hi"].forEach((l) => keys.forEach((k) => assert.ok(app.__get("TEXT." + l)[k], l + " missing " + k)));
});
