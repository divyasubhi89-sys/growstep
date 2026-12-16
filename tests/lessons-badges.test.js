const test = require("node:test");
const assert = require("node:assert");
const { loadApp } = require("./helpers");

const FILES = ["lang.js", "app.js", "engine.js", "journey.js", "pet.js", "learn.js", "fun.js",
  "report.js", "lessons.js", "badges.js"];

// A saved activity key such as "Tue Dec 15 2026:walk", for a day some days ago
function key(daysAgo, id) {
  const d = new Date();
  d.setDate(d.getDate() - daysAgo);
  return d.toDateString() + ":" + id;
}

function appWith(keys, xp = 0) {
  const app = loadApp(FILES, {
    "growstep-progress": JSON.stringify({ xp: xp, done: keys })
  });
  return app;
}

const streaks = (app) => JSON.parse(JSON.stringify(app.streaks()));

// Which badges are unlocked, by name
function unlocked(app) {
  const info = { items: app.activityList(), streak: app.streaks() };
  return Array.from(app.__get("BADGES"))
    .filter((b) => b.test(info))
    .map((b) => b.name);
}

test("streak counts days in a row, ending today", () => {
  const s = streaks(appWith([key(0, "walk"), key(1, "walk"), key(2, "water")]));
  assert.strictEqual(s.current, 3);
  assert.strictEqual(s.best, 3);
});

test("streak is kept if you were active yesterday but not yet today", () => {
  const s = streaks(appWith([key(1, "walk"), key(2, "walk")]));
  assert.strictEqual(s.current, 2);
});

test("streak resets after a missed day, best is remembered", () => {
  const s = streaks(appWith([key(0, "walk"), key(3, "walk"), key(4, "walk"), key(5, "walk")]));
  assert.strictEqual(s.current, 1);
  assert.strictEqual(s.best, 3);
});

test("no activity means no streak", () => {
  const s = streaks(appWith([]));
  assert.strictEqual(s.current, 0);
  assert.strictEqual(s.best, 0);
});

test("First step and streak badges unlock at the right time", () => {
  assert.deepStrictEqual(unlocked(appWith([])), []);
  assert.ok(unlocked(appWith([key(0, "walk")])).includes("bFirst"));
  const two = unlocked(appWith([key(0, "walk"), key(1, "walk")]));
  assert.ok(!two.includes("bStreak3"), "2 days must not unlock the 3-day streak");
  const three = unlocked(appWith([key(0, "walk"), key(1, "walk"), key(2, "walk")]));
  assert.ok(three.includes("bStreak3") && !three.includes("bStreak7"));
});

test("Scholar needs 3 different lessons, not the same one twice", () => {
  const same = unlocked(appWith([key(0, "lesson-html"), key(1, "lesson-html"), key(2, "lesson-html")]));
  assert.ok(!same.includes("bScholar"));
  const diff = unlocked(appWith([key(0, "lesson-html"), key(0, "lesson-css"), key(0, "lesson-js")]));
  assert.ok(diff.includes("bScholar"));
});

test("All-rounder needs all 4 daily activities on the same day", () => {
  const split = unlocked(appWith([key(0, "learn"), key(0, "walk"), key(1, "water"), key(1, "create")]));
  assert.ok(!split.includes("bAll"));
  const full = unlocked(appWith([key(0, "learn"), key(0, "walk"), key(0, "water"), key(0, "create")]));
  assert.ok(full.includes("bAll"));
});

test("Player needs 5 games, and XP badges unlock at 200 and 600", () => {
  const games = [0, 1, 2].map((d) => key(d, "riddle")).concat([key(0, "rather"), key(1, "rather")]);
  assert.ok(unlocked(appWith(games)).includes("bPlayer"));
  assert.ok(!unlocked(appWith(games.slice(0, 4))).includes("bPlayer"));
  assert.ok(unlocked(appWith([], 200)).includes("bLevel3"));
  assert.ok(!unlocked(appWith([], 199)).includes("bLevel3"));
  assert.ok(unlocked(appWith([], 600)).includes("bTree"));
});

test("every badge has a name and description in all 3 languages", () => {
  const app = appWith([]);
  Array.from(app.__get("BADGES")).forEach((b) => {
    ["en", "ta", "hi"].forEach((l) => {
      const t = app.__get("TEXT." + l);
      assert.ok(t[b.name], l + " missing " + b.name);
      assert.ok(t[b.name + "D"], l + " missing " + b.name + "D");
    });
  });
});

test("every language still has the same keys after lessons and badges load", () => {
  const app = appWith([]);
  const keys = (l) => Object.keys(app.__get("TEXT." + l)).sort();
  ["ta", "hi"].forEach((l) => {
    const missing = keys("en").filter((k) => !keys(l).includes(k));
    assert.deepStrictEqual(missing, [], l + " is missing: " + missing.join(", "));
  });
});

test("every lesson has 3 questions with a valid correct answer", () => {
  const app = appWith([]);
  const lessons = Array.from(app.__get("LESSONS"));
  assert.ok(lessons.length >= 4);
  const ids = lessons.map((l) => l.id);
  assert.strictEqual(new Set(ids).size, ids.length, "lesson ids must be unique");
  lessons.forEach((l) => {
    assert.ok(l.text.length > 50, l.id + " has no real text");
    assert.strictEqual(l.quiz.length, 3, l.id + " should have 3 questions");
    l.quiz.forEach((q) => {
      assert.ok(q.options.length >= 2, l.id + ": too few options");
      assert.ok(Number.isInteger(q.right) && q.right >= 0 && q.right < q.options.length,
        l.id + ': "' + q.q + '" has a bad answer index');
      assert.strictEqual(new Set(q.options).size, q.options.length, l.id + ": duplicate options");
    });
  });
});

test("every lesson gives 40 XP in the weekly report", () => {
  const app = appWith([]);
  const points = app.__get("POINTS");
  Array.from(app.__get("LESSONS")).forEach((l) => assert.strictEqual(points[l.id], 40, l.id));
  assert.strictEqual(points["lesson-html"], 40);
  assert.strictEqual(points["lesson-css"], 40);
});

test("weekly report counts the new lessons", () => {
  const app = appWith([key(0, "lesson-js"), key(0, "lesson-python"), key(1, "lesson-resume")]);
  const s = JSON.parse(JSON.stringify(app.weekSummary()));
  assert.strictEqual(s.lessons, 3);
  assert.strictEqual(s.weekXp, 120);
});
