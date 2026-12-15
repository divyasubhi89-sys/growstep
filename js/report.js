Object.assign(TEXT.en, {
  report: "Weekly report", activeDays: "Active days", weekXp: "XP this week",
  lessons: "Lessons passed", habits: "Daily activities", walks: "Walks", games: "Games played",
  tipStart: "Start small: try one activity today.",
  tipMore: "Good start! Try to be active on one more day next week.",
  tipGreat: "Wonderful week! Keep your steady pace."
});
Object.assign(TEXT.ta, {
  report: "வார அறிக்கை", activeDays: "செயல்பட்ட நாட்கள்", weekXp: "இந்த வார XP",
  lessons: "முடித்த பாடங்கள்", habits: "தினசரி செயல்கள்", walks: "நடைப்பயிற்சிகள்", games: "விளையாடிய விளையாட்டுகள்",
  tipStart: "சிறிதாகத் தொடங்குங்கள்: இன்று ஒரு செயலைச் செய்யுங்கள்.",
  tipMore: "நல்ல தொடக்கம்! அடுத்த வாரம் இன்னும் ஒரு நாள் செயல்படுங்கள்.",
  tipGreat: "அருமையான வாரம்! இதே வேகத்தில் தொடருங்கள்."
});
Object.assign(TEXT.hi, {
  report: "साप्ताहिक रिपोर्ट", activeDays: "सक्रिय दिन", weekXp: "इस हफ़्ते का XP",
  lessons: "पूरे किए पाठ", habits: "रोज़ के काम", walks: "सैर", games: "खेले गए खेल",
  tipStart: "छोटी शुरुआत करें: आज एक काम कीजिए।",
  tipMore: "अच्छी शुरुआत! अगले हफ़्ते एक दिन और सक्रिय रहें।",
  tipGreat: "शानदार हफ़्ता! ऐसे ही चलते रहें।"
});

// XP given by each activity
const POINTS = { learn: 20, walk: 20, water: 20, create: 20, "lesson-html": 40, "lesson-css": 40, riddle: 10, rather: 10 };

// Count what was done in the last 7 days, including today
function weekSummary() {
  const sum = { activeDays: 0, weekXp: 0, lessons: 0, habits: 0, walks: 0, games: 0 };
  for (let back = 0; back < 7; back++) {
    const day = new Date();
    day.setDate(day.getDate() - back);
    const start = day.toDateString() + ":";
    const ids = progress.done
      .filter((key) => key.startsWith(start))
      .map((key) => key.slice(start.length))
      .filter((id) => POINTS[id]); // ignores old test entries

    if (ids.length) sum.activeDays++;
    ids.forEach(function (id) {
      sum.weekXp += POINTS[id];
      if (id.startsWith("lesson-")) sum.lessons++;
      else if (id === "riddle" || id === "rather") sum.games++;
      else sum.habits++;
      if (id === "walk") sum.walks++;
    });
  }
  return sum;
}

const reportPage = document.createElement("section");
reportPage.id = "report";
reportPage.className = "screen";
document.body.appendChild(reportPage);
PAGES.push("report"); // keeps the bottom bar visible

function showReport() {
  const sum = weekSummary();
  let html = '<h2 data-text="report"></h2>';
  Object.keys(sum).forEach(function (name) {
    html += '<div class="stats"><span data-text="' + name + '"></span>: <b>' +
      sum[name] + (name === "activeDays" ? " / 7" : "") + "</b></div>";
  });
  const tip = sum.activeDays === 0 ? "tipStart" : sum.activeDays < 5 ? "tipMore" : "tipGreat";
  reportPage.innerHTML = html + '<p data-text="' + tip + '"></p>';
  reportPage.style.paddingBottom = "96px";
  setLanguage(document.documentElement.lang);
}

// Button on the home page
const reportButton = document.createElement("button");
reportButton.className = "choice";
reportButton.dataset.text = "report";
reportButton.addEventListener("click", function () {
  showReport();
  showScreen("report");
});
document.getElementById("home").appendChild(reportButton);
setLanguage(document.documentElement.lang);
