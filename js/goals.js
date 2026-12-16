// Savings goals: save towards things you want. Shown at the bottom of the Money screen.
(function () {
  Object.assign(TEXT.en, {
    goalsTitle: "Savings goals", goalName: "Goal name", goalTarget: "Target amount (₹)",
    goalAdd: "Add goal", goalAmount: "Amount to add (₹)", goalSave: "Add savings",
    goalDone: "Goal reached! 🎉", goalNone: "No goals yet. Add one above.",
    goalInvalid: "Enter a name and an amount above 0.", goalMax: "You can keep up to 10 goals.",
    goalNote: "Goals are separate from your income and spending above.",
    goalDelete: "Delete goal", goalSure: "Tap again to delete"
  });
  Object.assign(TEXT.ta, {
    goalsTitle: "சேமிப்பு இலக்குகள்", goalName: "இலக்கின் பெயர்", goalTarget: "இலக்குத் தொகை (₹)",
    goalAdd: "இலக்கைச் சேர்", goalAmount: "சேர்க்க வேண்டிய தொகை (₹)", goalSave: "சேமிப்பைச் சேர்",
    goalDone: "இலக்கை அடைந்துவிட்டீர்கள்! 🎉", goalNone: "இன்னும் இலக்குகள் இல்லை. மேலே ஒன்றைச் சேர்க்கவும்.",
    goalInvalid: "பெயரையும், 0-க்கு மேல் தொகையையும் உள்ளிடவும்.", goalMax: "அதிகபட்சம் 10 இலக்குகள் வைத்துக்கொள்ளலாம்.",
    goalNote: "இலக்குகள் மேலே உள்ள வருமானம், செலவிலிருந்து தனியாக இருக்கும்.",
    goalDelete: "இலக்கை நீக்கு", goalSure: "நீக்க மீண்டும் தட்டவும்"
  });
  Object.assign(TEXT.hi, {
    goalsTitle: "बचत के लक्ष्य", goalName: "लक्ष्य का नाम", goalTarget: "लक्ष्य की रकम (₹)",
    goalAdd: "लक्ष्य जोड़ें", goalAmount: "जोड़ने की रकम (₹)", goalSave: "बचत जोड़ें",
    goalDone: "लक्ष्य पूरा हुआ! 🎉", goalNone: "अभी कोई लक्ष्य नहीं। ऊपर एक जोड़ें।",
    goalInvalid: "नाम और 0 से ज़्यादा रकम लिखें।", goalMax: "आप 10 लक्ष्य तक रख सकते हैं।",
    goalNote: "लक्ष्य ऊपर की आमदनी और खर्च से अलग हैं।",
    goalDelete: "लक्ष्य हटाएँ", goalSure: "हटाने के लिए फिर दबाएँ"
  });

  const KEY = "growstep-goals";
  const MAX_GOALS = 10;
  const MAX_MONEY = 10000000;

  let goals = { items: [] };
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    if (saved && Array.isArray(saved.items)) goals = saved;
  } catch (error) {
    console.log("Could not read savings goals");
  }
  const save = () => localStorage.setItem(KEY, JSON.stringify(goals));

  // Each of these returns null when it worked, or the key of an error message
  function addGoal(name, target) {
    name = String(name || "").trim().slice(0, 30);
    target = Number(target);
    if (!name || !(target > 0 && target <= MAX_MONEY)) return "goalInvalid";
    if (goals.items.length >= MAX_GOALS) return "goalMax";
    goals.items.push({
      id: Date.now() + "-" + Math.floor(Math.random() * 1000000),
      name: name, target: Math.round(target), saved: 0
    });
    save();
    return null;
  }

  function addSavings(id, amount) {
    amount = Number(amount);
    const goal = goals.items.find((item) => item.id === id);
    if (!goal || !(amount > 0 && amount <= MAX_MONEY)) return "goalInvalid";
    goal.saved = Math.min(Math.round((goal.saved + amount) * 100) / 100, MAX_MONEY);
    save();
    return null;
  }

  function removeGoal(id) {
    goals.items = goals.items.filter((item) => item.id !== id);
    save();
  }

  const percent = (goal) => Math.min(100, Math.round((goal.saved / goal.target) * 100));
  const rupees = (n) => "₹" + n.toLocaleString("en-IN");

  // Screen parts
  if (typeof moneyPage === "undefined") return;
  const make = function (tag, key, text) {
    const element = document.createElement(tag);
    if (key) element.dataset.text = key;
    if (text) element.textContent = text;
    return element;
  };
  const refresh = () => setLanguage(document.documentElement.lang);

  const section = make("div");
  section.style.cssText = "display:flex;flex-direction:column;gap:12px";
  const nameInput = make("input");
  nameInput.maxLength = 30;
  const targetInput = make("input");
  targetInput.type = "number";
  targetInput.inputMode = "numeric";
  const addButton = make("button", "goalAdd");
  const message = make("p");
  const list = make("div");
  list.style.cssText = "display:flex;flex-direction:column;gap:12px";

  section.append(make("h2", "goalsTitle"), make("span", "goalName"), nameInput,
    make("span", "goalTarget"), targetInput, addButton, message, list, make("small", "goalNote"));
  moneyPage.appendChild(section);

  function say(key) {
    if (key) message.dataset.text = key;
    else { delete message.dataset.text; message.textContent = ""; }
    refresh();
  }

  function draw() {
    list.textContent = "";
    if (!goals.items.length) list.append(make("p", "goalNone"));
    goals.items.forEach(function (goal) {
      const card = make("div");
      card.className = "stats";
      card.style.cssText = "display:flex;flex-direction:column;gap:8px";
      const bar = make("progress");
      bar.max = 100;
      bar.value = percent(goal);
      bar.style.width = "100%";
      const amount = make("input");
      amount.type = "number";
      amount.inputMode = "decimal";
      const add = make("button", "goalSave");
      const remove = make("button", "goalDelete");
      remove.className = "choice";

      add.addEventListener("click", function () {
        const problem = addSavings(goal.id, amount.value);
        if (problem) return say(problem);
        say(null);
        draw();
      });
      remove.addEventListener("click", function () {
        if (remove.dataset.text === "goalDelete") {
          remove.dataset.text = "goalSure";
          return refresh();
        }
        removeGoal(goal.id);
        draw();
      });

      card.append(make("b", null, goal.name),
        make("span", null, rupees(goal.saved) + " / " + rupees(goal.target) + "  (" + percent(goal) + "%)"),
        bar);
      if (goal.saved >= goal.target) card.append(make("p", "goalDone"));
      card.append(make("span", "goalAmount"), amount, add, remove);
      list.append(card);
    });
    refresh();
  }

  addButton.addEventListener("click", function () {
    const problem = addGoal(nameInput.value, targetInput.value);
    if (problem) return say(problem);
    nameInput.value = "";
    targetInput.value = "";
    say(null);
    draw();
  });

  window.GrowGoals = {
    addGoal: addGoal, addSavings: addSavings, removeGoal: removeGoal,
    percent: percent, state: () => goals
  };
  draw();
})();
