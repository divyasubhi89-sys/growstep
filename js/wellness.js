// Wellness tools: sleep, exercise, food diary, journal and charts. Needs health.js to load first.
(function () {
  Object.assign(TEXT.en, {
    wlTitle: "Wellness tools", wlSleep: "Sleep", wlExercise: "Exercise", wlFood: "Food diary", wlJournal: "Wellness journal",
    wlCharts: "Week at a glance", wlBack: "Back", wlSave: "Save", wlAdd: "Add", wlDelete: "Delete", wlNone: "Nothing here yet.",
    wlSaved: "Saved ✅", wlInvalid: "Please enter a sensible number.", wlLast7: "Last 7 days",
    wlHours: "Hours slept last night", wlSleepNote: "Most adults need about 7 to 9 hours of sleep. If you often sleep badly, talk to a doctor.",
    wlType: "Type of exercise", wlMinutes: "Minutes", wlWeekMin: "Minutes this week",
    wlExNote: "Health experts suggest at least 150 minutes of moderate activity a week for adults. Go at your own pace.",
    wlWalk: "Walk", wlRun: "Run", wlYoga: "Yoga", wlCycle: "Cycling", wlGym: "Gym", wlSport: "Sport", wlOther: "Other",
    wlMeal: "Meal", wlBreakfast: "Breakfast", wlLunch: "Lunch", wlDinner: "Dinner", wlSnack: "Snack", wlWhat: "What did you have?",
    wlFoodNote: "No calorie counting here. This is just a simple record.",
    wlMood: "How do you feel?", wlWrite: "Write a few words (optional)",
    wlHelp: "If you feel very low or unsafe, please talk to someone you trust. In India you can call Tele-MANAS, free and open 24 hours, on 14416.",
    wlWater: "Water (glasses)", wlSleepHrs: "Sleep (hours)", wlExMin: "Exercise (minutes)", wlOpen: "Wellness tools"
  });
  Object.assign(TEXT.ta, {
    wlTitle: "நல்வாழ்வுக் கருவிகள்", wlSleep: "தூக்கம்", wlExercise: "உடற்பயிற்சி", wlFood: "உணவுக் குறிப்பேடு", wlJournal: "நல்வாழ்வு நாட்குறிப்பு",
    wlCharts: "இந்த வாரம் ஒரே பார்வையில்", wlBack: "பின்செல்", wlSave: "சேமி", wlAdd: "சேர்", wlDelete: "நீக்கு", wlNone: "இன்னும் எதுவும் இல்லை.",
    wlSaved: "சேமிக்கப்பட்டது ✅", wlInvalid: "சரியான எண்ணை உள்ளிடவும்.", wlLast7: "கடந்த 7 நாட்கள்",
    wlHours: "நேற்றிரவு தூங்கிய மணி நேரம்", wlSleepNote: "பெரும்பாலான பெரியவர்களுக்கு சுமார் 7 முதல் 9 மணி நேரத் தூக்கம் தேவை. அடிக்கடி நன்றாகத் தூங்க முடியவில்லை என்றால் மருத்துவரிடம் பேசுங்கள்.",
    wlType: "உடற்பயிற்சி வகை", wlMinutes: "நிமிடங்கள்", wlWeekMin: "இந்த வார நிமிடங்கள்",
    wlExNote: "பெரியவர்கள் வாரத்துக்குக் குறைந்தது 150 நிமிடம் மிதமான செயல்பாடு செய்யலாம் என்று சுகாதார நிபுணர்கள் கூறுகிறார்கள். உங்கள் வேகத்தில் செய்யுங்கள்.",
    wlWalk: "நடை", wlRun: "ஓட்டம்", wlYoga: "யோகா", wlCycle: "சைக்கிள்", wlGym: "ஜிம்", wlSport: "விளையாட்டு", wlOther: "மற்றவை",
    wlMeal: "உணவு வேளை", wlBreakfast: "காலை உணவு", wlLunch: "மதிய உணவு", wlDinner: "இரவு உணவு", wlSnack: "சிற்றுண்டி", wlWhat: "என்ன சாப்பிட்டீர்கள்?",
    wlFoodNote: "இங்கே கலோரி கணக்கு இல்லை. இது ஒரு எளிய பதிவு மட்டுமே.",
    wlMood: "இப்போது எப்படி உணர்கிறீர்கள்?", wlWrite: "சில சொற்கள் எழுதுங்கள் (விருப்பம்)",
    wlHelp: "நீங்கள் மிகவும் சோர்வாக அல்லது பாதுகாப்பற்றதாக உணர்ந்தால், நம்பிக்கைக்குரிய ஒருவரிடம் பேசுங்கள். இந்தியாவில் இலவச 24 மணி நேர Tele-MANAS சேவையை 14416 எண்ணில் அழைக்கலாம்.",
    wlWater: "தண்ணீர் (குவளைகள்)", wlSleepHrs: "தூக்கம் (மணி)", wlExMin: "உடற்பயிற்சி (நிமிடம்)", wlOpen: "நல்வாழ்வுக் கருவிகள்"
  });
  Object.assign(TEXT.hi, {
    wlTitle: "वेलनेस टूल", wlSleep: "नींद", wlExercise: "व्यायाम", wlFood: "खाने की डायरी", wlJournal: "वेलनेस जर्नल",
    wlCharts: "इस हफ़्ते की झलक", wlBack: "वापस", wlSave: "सेव करें", wlAdd: "जोड़ें", wlDelete: "हटाएँ", wlNone: "अभी यहाँ कुछ नहीं।",
    wlSaved: "सेव हो गया ✅", wlInvalid: "सही संख्या लिखें।", wlLast7: "पिछले 7 दिन",
    wlHours: "कल रात कितने घंटे सोए", wlSleepNote: "ज़्यादातर वयस्कों को करीब 7 से 9 घंटे की नींद चाहिए। अगर अक्सर नींद खराब रहती है तो डॉक्टर से बात करें।",
    wlType: "व्यायाम का प्रकार", wlMinutes: "मिनट", wlWeekMin: "इस हफ़्ते के मिनट",
    wlExNote: "स्वास्थ्य विशेषज्ञ वयस्कों को हफ़्ते में कम से कम 150 मिनट मध्यम गतिविधि सुझाते हैं। अपनी गति से करें।",
    wlWalk: "टहलना", wlRun: "दौड़", wlYoga: "योग", wlCycle: "साइकिल", wlGym: "जिम", wlSport: "खेल", wlOther: "अन्य",
    wlMeal: "भोजन", wlBreakfast: "नाश्ता", wlLunch: "दोपहर का खाना", wlDinner: "रात का खाना", wlSnack: "हल्का नाश्ता", wlWhat: "आपने क्या खाया?",
    wlFoodNote: "यहाँ कैलोरी की गिनती नहीं है। यह बस एक सरल रिकॉर्ड है।",
    wlMood: "आप कैसा महसूस कर रहे हैं?", wlWrite: "कुछ शब्द लिखें (ज़रूरी नहीं)",
    wlHelp: "अगर आप बहुत उदास या असुरक्षित महसूस करें, तो किसी भरोसेमंद व्यक्ति से बात करें। भारत में आप मुफ़्त 24 घंटे चलने वाली Tele-MANAS सेवा को 14416 पर कॉल कर सकते हैं।",
    wlWater: "पानी (गिलास)", wlSleepHrs: "नींद (घंटे)", wlExMin: "व्यायाम (मिनट)", wlOpen: "वेलनेस टूल"
  });
  ["wellness-sleep", "wellness-exercise", "wellness-journal"].forEach(function (id, i) { POINTS[id] = [5, 10, 10][i]; });

  const LOCALES = { en: "en-IN", ta: "ta-IN", hi: "hi-IN" };
  const MOODS = ["😊", "🙂", "😐", "😕", "😢"];
  const refresh = () => setLanguage(document.documentElement.lang);
  const today = () => new Date().toDateString();
  const dayBack = (n) => { const d = new Date(); d.setDate(d.getDate() - n); return d; };
  const shortDate = (text) => new Date(text).toLocaleDateString("en-IN", { day: "numeric", month: "short" });

  function data() {
    health.sleep = health.sleep || {};
    health.exercise = health.exercise || [];
    health.food = health.food || [];
    health.journal = health.journal || [];
    return health;
  }

  // The wellness screen
  const page = document.createElement("section");
  page.id = "wellness";
  page.className = "screen";
  page.style.paddingBottom = "110px";
  document.body.appendChild(page);
  PAGES.push("wellness");

  function add(tag, text, key, parent) {
    const element = document.createElement(tag);
    if (key) element.dataset.text = key;
    if (text) element.textContent = text;
    (parent || page).appendChild(element);
    return element;
  }
  function begin(icon, titleKey) {
    page.textContent = "";
    const title = add("h2", icon + " ");
    add("span", null, titleKey, title);
  }
  function backButton(toMenu) {
    const back = add("button", null, "wlBack");
    back.className = "choice";
    back.addEventListener("click", () => (toMenu ? menu() : showScreen("health")));
  }
  function field(type) {
    const input = add("input");
    input.type = type;
    input.style.cssText = "width:100%;padding:12px;font-size:16px;border-radius:16px";
    return input;
  }
  function chooser(keys) {
    const select = add("select");
    select.style.cssText = "width:100%;padding:12px;font-size:16px;border-radius:16px";
    keys.forEach(function (key) {
      const option = document.createElement("option");
      option.value = key;
      option.dataset.text = key;
      select.appendChild(option);
    });
    return select;
  }
  function message(key) {
    const line = page.querySelector("#wlMsg") || Object.assign(add("p"), { id: "wlMsg" });
    if (key) line.dataset.text = key; else { delete line.dataset.text; line.textContent = ""; }
    refresh();
  }
  function reward(id) {
    if (completeActivity(id, POINTS[id])) showJourney();
  }

  // A row of 7 bars, oldest day first
  function bars(values, unitMax, color) {
    const row = add("div");
    row.style.cssText = "display:flex;gap:8px;align-items:flex-end;justify-content:space-between;height:130px";
    const locale = LOCALES[document.documentElement.lang] || "en-IN";
    values.forEach(function (item) {
      const column = document.createElement("div");
      column.style.cssText = "flex:1;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;height:100%;gap:4px";
      const number = document.createElement("small");
      number.textContent = item.value ? Math.round(item.value * 10) / 10 : "";
      const bar = document.createElement("div");
      bar.style.cssText = "width:100%;border-radius:8px;background:" + color + ";height:" +
        (item.value ? Math.max(4, Math.min(100, (item.value / unitMax) * 90)) : 2) + "px;opacity:" + (item.value ? 1 : 0.25);
      const label = document.createElement("small");
      label.textContent = item.date.toLocaleDateString(locale, { weekday: "narrow" });
      column.append(number, bar, label);
      row.appendChild(column);
    });
    return row;
  }
  const last7 = (read) => [6, 5, 4, 3, 2, 1, 0].map((n) => ({ date: dayBack(n), value: read(dayBack(n).toDateString()) }));

  // Menu
  function menu() {
    begin("🌿", "wlTitle");
    [["😴", "wlSleep", sleep], ["🏃", "wlExercise", exercise], ["🍽️", "wlFood", food],
     ["📓", "wlJournal", journal], ["📊", "wlCharts", charts]].forEach(function (item) {
      const button = add("button");
      button.className = "choice";
      button.append(item[0] + " ");
      add("span", null, item[1], button);
      button.addEventListener("click", item[2]);
    });
    add("small", null, "wlHelp");
    backButton(false);
    refresh();
  }

  function sleep() {
    begin("😴", "wlSleep");
    add("span", null, "wlHours");
    const input = field("number");
    input.step = "0.5";
    input.inputMode = "decimal";
    input.value = data().sleep[today()] || "";
    const save = add("button", null, "wlSave");
    message(null);
    save.addEventListener("click", function () {
      const hours = Number(input.value);
      if (!(hours > 0 && hours <= 24)) return message("wlInvalid");
      data().sleep[today()] = hours;
      saveHealth();
      reward("wellness-sleep");
      sleep();
      message("wlSaved");
    });
    add("b", null, "wlLast7");
    bars(last7((day) => data().sleep[day] || 0), 12, "#7a5af8");
    add("small", null, "wlSleepNote");
    backButton(true);
    refresh();
  }

  function exercise() {
    begin("🏃", "wlExercise");
    add("span", null, "wlType");
    const kind = chooser(["wlWalk", "wlRun", "wlYoga", "wlCycle", "wlGym", "wlSport", "wlOther"]);
    add("span", null, "wlMinutes");
    const minutes = field("number");
    minutes.inputMode = "numeric";
    const addButton = add("button", null, "wlAdd");
    message(null);
    addButton.addEventListener("click", function () {
      const value = Math.round(Number(minutes.value));
      if (!(value >= 1 && value <= 300)) return message("wlInvalid");
      data().exercise.push({ date: today(), kind: kind.value, min: value });
      data().exercise = data().exercise.slice(-200);
      saveHealth();
      reward("wellness-exercise");
      exercise();
      message("wlSaved");
    });
    const perDay = (day) => data().exercise.filter((e) => e.date === day).reduce((sum, e) => sum + e.min, 0);
    const week = last7(perDay);
    const total = week.reduce((sum, d) => sum + d.value, 0);
    const line = add("p");
    add("span", null, "wlWeekMin", line);
    line.append(": ");
    add("b", String(total), null, line);
    bars(week, 90, "#ff6fb0");
    add("small", null, "wlExNote");
    backButton(true);
    refresh();
  }

  function listEntries(items, describe, saveAfter) {
    const list = add("div");
    list.style.cssText = "display:flex;flex-direction:column;gap:8px";
    if (!items.length) add("p", null, "wlNone", list);
    items.slice(-8).reverse().forEach(function (entry) {
      const card = add("div", null, null, list);
      card.className = "stats";
      card.style.fontSize = "16px";
      describe(card, entry);
      const remove = add("button", null, "wlDelete", card);
      remove.className = "choice";
      remove.style.cssText = "padding:6px 14px;font-size:14px;margin-top:6px";
      remove.addEventListener("click", function () { saveAfter(entry); });
    });
  }

  function food() {
    begin("🍽️", "wlFood");
    add("small", null, "wlFoodNote");
    add("span", null, "wlMeal");
    const meal = chooser(["wlBreakfast", "wlLunch", "wlDinner", "wlSnack"]);
    add("span", null, "wlWhat");
    const what = field("text");
    what.maxLength = 60;
    const addButton = add("button", null, "wlAdd");
    addButton.addEventListener("click", function () {
      const text = what.value.trim();
      if (!text) return;
      data().food.push({ date: today(), meal: meal.value, text: text });
      data().food = data().food.slice(-200);
      saveHealth();
      food();
    });
    listEntries(data().food.filter((f) => f.date === today()), function (card, entry) {
      add("b", null, entry.meal, card);
      card.append(": " + entry.text + " ");
    }, function (entry) {
      data().food = data().food.filter((f) => f !== entry);
      saveHealth();
      food();
    });
    backButton(true);
    refresh();
  }

  function journal() {
    begin("📓", "wlJournal");
    add("span", null, "wlMood");
    let mood = "🙂";
    const row = add("div");
    row.style.cssText = "display:flex;gap:8px;justify-content:center";
    MOODS.forEach(function (emoji) {
      const button = add("button", emoji, null, row);
      button.className = "choice";
      button.style.cssText = "font-size:26px;padding:8px 12px";
      button.addEventListener("click", function () {
        mood = emoji;
        row.querySelectorAll("button").forEach((b) => (b.style.outline = b === button ? "3px solid #7a5af8" : "none"));
      });
    });
    add("span", null, "wlWrite");
    const text = add("textarea");
    text.rows = 4;
    text.maxLength = 300;
    text.style.cssText = "width:100%;padding:12px;font-size:16px;border-radius:16px";
    const save = add("button", null, "wlSave");
    save.addEventListener("click", function () {
      data().journal.push({ date: today(), mood: mood, text: text.value.trim() });
      data().journal = data().journal.slice(-200);
      saveHealth();
      reward("wellness-journal");
      journal();
      message("wlSaved");
    });
    message(null);
    listEntries(data().journal, function (card, entry) {
      card.append(entry.mood + " " + shortDate(entry.date));
      if (entry.text) add("p", entry.text, null, card);
    }, function (entry) {
      data().journal = data().journal.filter((j) => j !== entry);
      saveHealth();
      journal();
    });
    add("small", null, "wlHelp");
    backButton(true);
    refresh();
  }

  function charts() {
    begin("📊", "wlCharts");
    [["wlWater", (day) => (data().water || {})[day] || 0, 10, "#5bc0ff"],
     ["wlSleepHrs", (day) => data().sleep[day] || 0, 12, "#7a5af8"],
     ["wlExMin", (day) => data().exercise.filter((e) => e.date === day).reduce((s, e) => s + e.min, 0), 90, "#ff6fb0"]]
      .forEach(function (item) {
        add("b", null, item[0]);
        bars(last7(item[1]), item[2], item[3]);
      });
    backButton(true);
    refresh();
  }

  // A button on the Health page, above "Delete all health data"
  const open = document.createElement("button");
  open.append("🌿 ");
  const word = document.createElement("span");
  word.dataset.text = "wlOpen";
  open.appendChild(word);
  open.addEventListener("click", function () {
    menu();
    showScreen("wellness");
    window.scrollTo(0, 0);
  });
  healthPage.insertBefore(open, document.getElementById("clearHealth"));
  refresh();
})();
