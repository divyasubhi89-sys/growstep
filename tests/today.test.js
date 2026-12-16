const test = require("node:test");
const assert = require("node:assert");
const { loadApp } = require("./helpers");

const FILES = ["lang.js", "app.js", "engine.js", "journey.js", "pet.js", "today.js"];
const today = () => new Date().toDateString();

test("the first step is Learn when nothing is done", () => {
  const app = loadApp(FILES);
  assert.strictEqual(app.GrowToday.nextStep().id, "learn");
});

test("done activities are skipped", () => {
  const app = loadApp(FILES, {
    "growstep-progress": JSON.stringify({ xp: 40, done: [today() + ":learn", today() + ":walk"] })
  });
  assert.strictEqual(app.GrowToday.nextStep().id, "water");
});

test("activities from other days do not count", () => {
  const app = loadApp(FILES, {
    "growstep-progress": JSON.stringify({ xp: 80, done: ["Mon Jan 01 2024:learn", "Mon Jan 01 2024:walk"] })
  });
  assert.strictEqual(app.GrowToday.nextStep().id, "learn");
});

test("no step is left when all 4 are done", () => {
  const done = ["learn", "walk", "water", "create"].map((id) => today() + ":" + id);
  const app = loadApp(FILES, { "growstep-progress": JSON.stringify({ xp: 80, done: done }) });
  assert.strictEqual(app.GrowToday.nextStep(), null);
});

test("the step moves on after you finish one", () => {
  const app = loadApp(FILES);
  assert.strictEqual(app.GrowToday.nextStep().id, "learn");
  app.completeActivity("learn", 20);
  assert.strictEqual(app.GrowToday.nextStep().id, "walk");
});

test("today texts exist in all 3 languages", () => {
  const app = loadApp(FILES);
  ["todayStep", "todayDone"].forEach((k) =>
    ["en", "ta", "hi"].forEach((l) => assert.ok(app.__get("TEXT." + l)[k], l + " missing " + k)));
});
