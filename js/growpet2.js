// GrowPet wardrobe, celebrations and bonus daily activities.
// Needs pet.js, petcare.js, badges.js, journey.js and report.js to load first.
(function () {
  Object.assign(TEXT.en, {
    wdTitle: "Wardrobe", wdNone: "No accessory", wdLocked: "Unlocks at", wdHint: "Earn XP to unlock new accessories for your plant.",
    bnTitle: "Bonus activities", bnStretch: "Stretch for 5 minutes", bnGoal: "Do one small step toward a goal",
    bnResume: "Improve one line of your resume", bnRead: "Read or learn for 10 minutes",
    celLevel: "Level up! You reached level", celStage: "Your plant grew into:", celBadge: "New badge unlocked!", celAcc: "New accessory unlocked!"
  });
  Object.assign(TEXT.ta, {
    wdTitle: "அலமாரி", wdNone: "அணிகலன் இல்லை", wdLocked: "திறக்கும் XP", wdHint: "உங்கள் செடிக்குப் புதிய அணிகலன்களைத் திறக்க XP சம்பாதியுங்கள்.",
    bnTitle: "கூடுதல் செயல்கள்", bnStretch: "5 நிமிடம் உடலை நீட்டுங்கள்", bnGoal: "ஒரு இலக்கை நோக்கி ஒரு சிறிய அடி எடுங்கள்",
    bnResume: "உங்கள் ரெஸ்யூமில் ஒரு வரியை மேம்படுத்துங்கள்", bnRead: "10 நிமிடம் படியுங்கள் அல்லது கற்றுக்கொள்ளுங்கள்",
    celLevel: "நிலை உயர்வு! நீங்கள் அடைந்த நிலை", celStage: "உங்கள் செடி வளர்ந்து ஆனது:", celBadge: "புதிய பதக்கம் கிடைத்தது!", celAcc: "புதிய அணிகலன் திறக்கப்பட்டது!"
  });
  Object.assign(TEXT.hi, {
    wdTitle: "अलमारी", wdNone: "कोई सजावट नहीं", wdLocked: "खुलेगा", wdHint: "अपने पौधे की नई सजावट खोलने के लिए XP कमाएँ।",
    bnTitle: "बोनस काम", bnStretch: "5 मिनट स्ट्रेचिंग करें", bnGoal: "किसी लक्ष्य की ओर एक छोटा कदम बढ़ाएँ",
    bnResume: "अपने रिज़्यूमे की एक पंक्ति सुधारें", bnRead: "10 मिनट पढ़ें या कुछ सीखें",
    celLevel: "लेवल अप! आप पहुँचे लेवल", celStage: "आपका पौधा बढ़कर बना:", celBadge: "नया बैज मिला!", celAcc: "नई सजावट खुली!"
  });

  const ACCESSORIES = [["🎀", 100], ["🕶️", 200], ["🎩", 300], ["🌼", 400], ["👑", 500], ["✨", 600]];
  const BONUS = [["🧘", "bnStretch", "bonus-stretch"], ["🎯", "bnGoal", "bonus-goal"], ["💼", "bnResume", "bonus-resume"], ["📖", "bnRead", "bonus-read"]];
  BONUS.forEach((item) => (POINTS[item[2]] = 10));
  const WEAR_KEY = "growstep-wardrobe";
  const refresh = () => setLanguage(document.documentElement.lang);

  function worn() {
    try { return String(JSON.parse(localStorage.getItem(WEAR_KEY)) || ""); } catch (error) { return ""; }
  }
  const wear = (icon) => localStorage.setItem(WEAR_KEY, JSON.stringify(icon));

  // ---------- Styles for celebrations ----------
  const style = document.createElement("style");
  style.textContent = `
    .confetti { position: fixed; top: -30px; z-index: 50; pointer-events: none; animation: fall linear forwards; }
    @keyframes fall { to { transform: translateY(112vh) rotate(360deg); opacity: 0.8; } }
    .toast {
      position: fixed; left: 50%; bottom: 110px; transform: translateX(-50%); z-index: 60;
      background: #fff; color: #3a2a78; padding: 14px 20px; border-radius: 22px; max-width: 88%;
      text-align: center; font-weight: 700; box-shadow: 0 12px 30px rgba(122, 90, 248, 0.35);
    }`;
  (document.head || document.body).appendChild(style);

  function celebrate(lines) {
    const toast = document.createElement("div");
    toast.className = "toast";
    lines.forEach(function (line) {
      const row = document.createElement("div");
      row.textContent = line;
      toast.appendChild(row);
    });
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 3600);
    if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const pieces = ["🎉", "✨", "🌟", "💜", "🌱"];
    for (let i = 0; i < 36; i++) {
      const piece = document.createElement("span");
      piece.className = "confetti";
      piece.textContent = pieces[i % pieces.length];
      piece.style.cssText = "left:" + Math.random() * 96 + "%;font-size:" + (18 + Math.random() * 16) + "px;animation-duration:" +
        (2 + Math.random() * 2) + "s;animation-delay:" + Math.random() * 0.8 + "s";
      document.body.appendChild(piece);
      setTimeout(() => piece.remove(), 5000);
    }
  }

  // What the player has reached right now
  function state() {
    const info = { items: activityList(), streak: streaks() };
    let stage = 0;
    while (stage < STAGES.length - 1 && progress.xp >= STAGES[stage + 1].xp) stage++;
    return {
      level: Math.floor(progress.xp / 100) + 1, stage: stage,
      badges: BADGES.filter((badge) => badge.test(info)).map((badge) => badge.name),
      accessories: ACCESSORIES.filter((a) => progress.xp >= a[1]).length
    };
  }

  // Compare before and after each time XP is earned
  const earn = completeActivity;
  completeActivity = function (id, xp) {
    const before = state();
    const added = earn(id, xp);
    if (added) {
      const after = state();
      const words = TEXT[document.documentElement.lang] || TEXT.en;
      const lines = [];
      if (after.level > before.level) lines.push("🎉 " + words.celLevel + " " + after.level);
      if (after.stage > before.stage) lines.push("🌱 " + words.celStage + " " + words[STAGES[after.stage].name] + " " + STAGES[after.stage].icon);
      after.badges.filter((name) => !before.badges.includes(name)).forEach((name) => lines.push("🏅 " + words.celBadge + " " + (words[name] || "")));
      if (after.accessories > before.accessories) lines.push("🎀 " + words.celAcc);
      if (lines.length) celebrate(lines);
    }
    return added;
  };

  // ---------- GrowPet: wardrobe ----------
  const showPetBefore = showPet;
  showPet = function () {
    showPetBefore();
    const page = document.getElementById("pet");
    const sprout = page.querySelector(".sprout");
    const icon = sprout ? sprout.textContent : "";
    const current = worn();
    const unlocked = ACCESSORIES.filter((a) => progress.xp >= a[1]).map((a) => a[0]);

    if (sprout) {
      sprout.textContent = "";
      if (current && unlocked.includes(current)) {
        const hat = document.createElement("div");
        hat.textContent = current;
        hat.style.cssText = "font-size:46px;line-height:1;margin-bottom:-14px";
        sprout.appendChild(hat);
      }
      const plant = document.createElement("div");
      plant.textContent = icon;
      sprout.appendChild(plant);
    }

    const title = document.createElement("b");
    title.dataset.text = "wdTitle";
    page.appendChild(title);
    const row = document.createElement("div");
    row.style.cssText = "display:flex;flex-wrap:wrap;gap:8px;justify-content:center";
    const none = document.createElement("button");
    none.className = current ? "choice" : "";
    none.dataset.text = "wdNone";
    none.addEventListener("click", function () { wear(""); showPet(); });
    row.appendChild(none);
    ACCESSORIES.forEach(function (item) {
      const open = progress.xp >= item[1];
      const button = document.createElement("button");
      button.className = open && current === item[0] ? "" : "choice";
      button.style.fontSize = "24px";
      button.textContent = open ? item[0] : "🔒";
      button.disabled = !open;
      if (open) button.addEventListener("click", function () { wear(item[0]); showPet(); });
      row.appendChild(button);
      if (!open) {
        const need = document.createElement("small");
        need.append(item[0] + " ");
        const word = document.createElement("span");
        word.dataset.text = "wdLocked";
        need.append(word, " " + item[1] + " XP");
        need.style.width = "100%";
        row.appendChild(need);
      }
    });
    page.appendChild(row);
    const hint = document.createElement("small");
    hint.dataset.text = "wdHint";
    page.appendChild(hint);
    refresh();
  };

  // ---------- Journey: bonus activities ----------
  const showJourneyBefore = showJourney;
  showJourney = function () {
    showJourneyBefore();
    const page = document.getElementById("journey");
    const heading = document.createElement("h2");
    heading.dataset.text = "bnTitle";
    page.appendChild(heading);
    BONUS.forEach(function (item) {
      const done = progress.done.includes(new Date().toDateString() + ":" + item[2]);
      const button = document.createElement("button");
      button.className = "card";
      button.append((done ? "✅ " : item[0] + " "));
      const word = document.createElement("span");
      word.dataset.text = item[1];
      button.append(word, " (+10 XP)");
      button.disabled = done;
      button.addEventListener("click", function () {
        completeActivity(item[2], 10);
        showJourney();
      });
      page.appendChild(button);
    });
    refresh();
  };

  showJourney();
  showPet();
})();
