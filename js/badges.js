Object.assign(TEXT.en, {
  badges: "Badges", hintBadges: "Streaks and rewards", streakTitle: "Day streak", best: "Best",
  days: "days", fresh: "A fresh start today is all you need. 🌱",
  keepGoing: "Nice! Come back tomorrow to keep it going. Rest days are okay too.",
  locked: "Locked", unlocked: "Unlocked",
  bFirst: "First step", bFirstD: "Complete any activity",
  bStreak3: "3-day streak", bStreak3D: "Be active 3 days in a row",
  bStreak7: "7-day streak", bStreak7D: "Be active 7 days in a row",
  bScholar: "Scholar", bScholarD: "Pass 3 different lessons",
  bAll: "All-rounder", bAllD: "Finish all 4 daily activities in one day",
  bPlayer: "Player", bPlayerD: "Play 5 games",
  bLevel3: "Level 3", bLevel3D: "Reach 200 XP",
  bTree: "Tree grower", bTreeD: "Reach 600 XP"
});
Object.assign(TEXT.ta, {
  badges: "பதக்கங்கள்", hintBadges: "தொடர் நாட்கள், பரிசுகள்", streakTitle: "தொடர் நாட்கள்", best: "சிறந்தது",
  days: "நாட்கள்", fresh: "இன்று புதிதாகத் தொடங்கினால் போதும். 🌱",
  keepGoing: "நன்று! தொடர நாளை வாருங்கள். ஓய்வு நாட்களும் பரவாயில்லை.",
  locked: "பூட்டப்பட்டது", unlocked: "திறந்தது",
  bFirst: "முதல் அடி", bFirstD: "ஏதேனும் ஒரு செயலை முடிக்கவும்",
  bStreak3: "3 நாள் தொடர்", bStreak3D: "தொடர்ந்து 3 நாள் செயல்படுங்கள்",
  bStreak7: "7 நாள் தொடர்", bStreak7D: "தொடர்ந்து 7 நாள் செயல்படுங்கள்",
  bScholar: "அறிஞர்", bScholarD: "3 வெவ்வேறு பாடங்களில் தேர்ச்சி பெறுங்கள்",
  bAll: "பன்முகத் திறன்", bAllD: "ஒரே நாளில் 4 தினசரி செயல்களையும் முடிக்கவும்",
  bPlayer: "விளையாட்டு வீரர்", bPlayerD: "5 விளையாட்டுகள் விளையாடுங்கள்",
  bLevel3: "நிலை 3", bLevel3D: "200 XP அடையுங்கள்",
  bTree: "மரம் வளர்த்தவர்", bTreeD: "600 XP அடையுங்கள்"
});
Object.assign(TEXT.hi, {
  badges: "बैज", hintBadges: "लगातार दिन और इनाम", streakTitle: "लगातार दिन", best: "सबसे अच्छा",
  days: "दिन", fresh: "आज नई शुरुआत ही काफ़ी है। 🌱",
  keepGoing: "बढ़िया! जारी रखने के लिए कल आइए। आराम के दिन भी ठीक हैं।",
  locked: "बंद", unlocked: "खुल गया",
  bFirst: "पहला कदम", bFirstD: "कोई भी काम पूरा करें",
  bStreak3: "3 दिन की लय", bStreak3D: "लगातार 3 दिन सक्रिय रहें",
  bStreak7: "7 दिन की लय", bStreak7D: "लगातार 7 दिन सक्रिय रहें",
  bScholar: "विद्वान", bScholarD: "3 अलग-अलग पाठ पास करें",
  bAll: "हरफ़नमौला", bAllD: "एक दिन में चारों रोज़ के काम पूरे करें",
  bPlayer: "खिलाड़ी", bPlayerD: "5 खेल खेलें",
  bLevel3: "स्तर 3", bLevel3D: "200 XP तक पहुँचें",
  bTree: "पेड़ उगाने वाला", bTreeD: "600 XP तक पहुँचें"
});

// Read the saved activity list: "Tue Dec 15 2026:walk" becomes a day and an activity
function activityList() {
  return progress.done
    .map(function (key) {
      const cut = key.indexOf(":");
      return { day: key.slice(0, cut), id: key.slice(cut + 1) };
    })
    .filter((item) => !item.id.startsWith("test"));
}

// Current and best streak, counted in days
function streaks() {
  const days = new Set(activityList().map((item) => item.day));
  let current = 0;
  const walk = new Date();
  if (!days.has(walk.toDateString())) walk.setDate(walk.getDate() - 1); // today may still come
  while (days.has(walk.toDateString())) {
    current++;
    walk.setDate(walk.getDate() - 1);
  }
  const times = [...days].map((day) => new Date(day).getTime()).sort((a, b) => a - b);
  let best = times.length ? 1 : 0;
  let run = 1;
  for (let i = 1; i < times.length; i++) {
    run = Math.round((times[i] - times[i - 1]) / 86400000) === 1 ? run + 1 : 1;
    best = Math.max(best, run);
  }
  return { current: current, best: Math.max(best, current), today: days.has(new Date().toDateString()) };
}

const BADGES = [
  { icon: "🌱", name: "bFirst", test: (a) => a.items.length >= 1 },
  { icon: "🔥", name: "bStreak3", test: (a) => a.streak.best >= 3 },
  { icon: "⚡", name: "bStreak7", test: (a) => a.streak.best >= 7 },
  { icon: "🎓", name: "bScholar", test: (a) => new Set(a.items.filter((i) => i.id.startsWith("lesson-")).map((i) => i.id)).size >= 3 },
  { icon: "🌈", name: "bAll", test: (a) => [...new Set(a.items.map((i) => i.day))].some((day) =>
      ["learn", "walk", "water", "create"].every((id) => a.items.some((i) => i.day === day && i.id === id))) },
  { icon: "🎮", name: "bPlayer", test: (a) => a.items.filter((i) => i.id === "riddle" || i.id === "rather").length >= 5 },
  { icon: "🏆", name: "bLevel3", test: () => progress.xp >= 200 },
  { icon: "🌳", name: "bTree", test: () => progress.xp >= 600 }
];

const badgePage = document.createElement("section");
badgePage.id = "badges";
badgePage.className = "screen";
badgePage.style.paddingBottom = "110px";
document.body.appendChild(badgePage);
PAGES.push("badges");

function showBadges() {
  const streak = streaks();
  const info = { items: activityList(), streak: streak };
  const make = function (tag, text, key) {
    const element = document.createElement(tag);
    if (key) element.dataset.text = key;
    if (text) element.textContent = text;
    return element;
  };

  badgePage.textContent = "";
  badgePage.append(make("h2", "🏅 "));
  badgePage.firstChild.append(make("span", null, "badges"));

  const box = make("div");
  box.className = "stats";
  const big = make("div", "🔥 " + streak.current + " ");
  big.style.fontSize = "30px";
  big.append(make("span", null, "days"));
  const small = make("div");
  small.append(make("span", null, "best"), make("span", ": " + streak.best));
  box.append(make("div", null, "streakTitle"), big, small);
  const note = make("p", null, streak.current === 0 ? "fresh" : "keepGoing");
  box.append(note);
  badgePage.append(box);

  const grid = make("div");
  grid.style.cssText = "display:grid;grid-template-columns:1fr 1fr;gap:14px";
  BADGES.forEach(function (badge) {
    const got = badge.test(info);
    const card = make("div");
    card.className = "stats";
    card.style.padding = "14px 8px";
    card.style.opacity = got ? "1" : "0.55";
    if (!got) card.style.filter = "grayscale(1)";
    const icon = make("div", got ? badge.icon : "🔒");
    icon.style.fontSize = "36px";
    const title = make("b", null, badge.name);
    const desc = make("small", null, badge.name + "D");
    card.append(icon, title, make("br"), desc);
    grid.append(card);
  });
  badgePage.append(grid);
  setLanguage(document.documentElement.lang);
}

// A card on the Home grid
const badgeCard = document.createElement("button");
badgeCard.className = "card";
badgeCard.innerHTML = '🏅 <span data-text="badges"></span><small class="hint" data-text="hintBadges"></small>';
badgeCard.addEventListener("click", function () {
  showBadges();
  showScreen("badges");
});
document.querySelector("#home .grid").appendChild(badgeCard);

// Show the streak next to your level on Home
const showProgressBefore = showProgress;
showProgress = function () {
  showProgressBefore();
  const stats = document.querySelector("#home .stats");
  const now = streaks().current;
  if (stats && now > 0) stats.append(" · 🔥 " + now);
};
showProgress();
setLanguage(document.documentElement.lang);
                                                   
