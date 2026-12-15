const test = require("node:test");
const assert = require("node:assert");
const { loadApp } = require("./helpers");

const CORE = ["lang.js", "app.js", "engine.js"];

test("every language has the same text keys", () => {
  const app = loadApp([...CORE, "journey.js", "pet.js", "learn.js", "fun.js", "report.js"]);
  const keys = (l) => Object.keys(app.__get("TEXT." + l)).sort();
  const en = keys("en");
  ["ta", "hi"].forEach((l) => {
    const missing = en.filter((k) => !keys(l).includes(k));
    assert.deepStrictEqual(missing, [], l + " is missing: " + missing.join(", "));
  });
});

test("an activity gives XP only once per day", () => {
  const app = loadApp(CORE);
  assert.strictEqual(app.completeActivity("walk", 20), true);
  assert.strictEqual(app.completeActivity("walk", 20), false);
  assert.strictEqual(app.__get("progress.xp"), 20);
});

test("progress is saved and loaded again", () => {
  const first = loadApp(CORE);
  first.completeActivity("water", 20);
  const second = loadApp(CORE, first.__store);
  assert.strictEqual(second.__get("progress.xp"), 20);
});

test("broken saved data does not crash the app", () => {
  const app = loadApp(CORE, { "growstep-progress": "{not json" });
  assert.strictEqual(app.__get("progress.xp"), 0);
});

test("every riddle has valid options and a correct answer", () => {
  const app = loadApp([...CORE, "journey.js", "pet.js", "learn.js", "fun.js"]);
  const riddles = app.__get("RIDDLES");
  assert.ok(riddles.length >= 10);
  riddles.forEach((r) => {
    ["en", "ta", "hi"].forEach((l) => {
      assert.ok(app.__get("TEXT." + l)[r.q], l + " missing question " + r.q);
      r.options.forEach((o) => assert.ok(app.__get("TEXT." + l)[o], l + " missing option " + o));
    });
    assert.ok(r.options.includes(r.right), r.q + ": correct answer is not an option");
  });
});

test("quiz answers point at real options", () => {
  const app = loadApp([...CORE, "journey.js", "pet.js", "learn.js"]);
  ["QUIZ", "CSS_QUIZ"].forEach((name) => {
    app.__get(name).forEach((q) => {
      assert.ok(q.right >= 0 && q.right < q.options.length, name + " " + q.q + " has a bad answer index");
      assert.ok(app.__get("TEXT.en")[q.q], name + " " + q.q + " has no question text");
    });
  });
});

test("weekly report counts lessons, games and walks", () => {
  const app = loadApp([...CORE, "journey.js", "pet.js", "report.js"]);
  app.completeActivity("walk", 20);
  app.completeActivity("lesson-html", 40);
  app.completeActivity("lesson-css", 40);
  app.completeActivity("riddle", 10);
  const s = JSON.parse(JSON.stringify(app.weekSummary()));
  assert.deepStrictEqual(s, { activeDays: 1, weekXp: 110, lessons: 2, habits: 1, walks: 1, games: 1 });
});

test("every lesson gives the same XP in the report as in the app", () => {
  const app = loadApp([...CORE, "journey.js", "pet.js", "learn.js", "report.js"]);
  const points = app.__get("POINTS");
  assert.strictEqual(points["lesson-html"], 40);
  assert.strictEqual(points["lesson-css"], 40);
});

test("GrowPet grows at 100, 300 and 600 XP", () => {
  const app = loadApp([...CORE, "journey.js", "pet.js"]);
  const stages = Array.from(app.__get("STAGES")).map((s) => s.xp);
  assert.strictEqual(stages.join(","), "0,100,300,600");
});
