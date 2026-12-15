Object.assign(TEXT.en, {
  money: "Money", income: "Income", spent: "Spent", balance: "Balance",
  budget: "Monthly budget (₹)", saveBudget: "Save budget", spentOf: "of budget used",
  overBudget: "You went over budget this month. That's okay, plan next month calmly.",
  addEntry: "Add entry", amount: "Amount (₹)", type: "Type", category: "Category", add: "Add",
  expense: "Expense", cFood: "Food", cTravel: "Travel", cStudy: "Study", cFun: "Fun",
  cBills: "Bills", cOther: "Other", cSalary: "Pocket money / salary",
  thisMonth: "This month", moneyInvalid: "Enter an amount above 0.",
  moneyLocal: "Saved only on this phone. No bank details are collected.",
  clearMoney: "Delete all money data", sure: "Tap again to delete", noEntries: "No entries yet."
});
Object.assign(TEXT.ta, {
  money: "பணம்", income: "வருமானம்", spent: "செலவு", balance: "மீதம்",
  budget: "மாத பட்ஜெட் (₹)", saveBudget: "பட்ஜெட்டைச் சேமி", spentOf: "பட்ஜெட் பயன்படுத்தப்பட்டது",
  overBudget: "இந்த மாதம் பட்ஜெட்டை மீறிவிட்டீர்கள். பரவாயில்லை, அடுத்த மாதம் அமைதியாகத் திட்டமிடுங்கள்.",
  addEntry: "பதிவைச் சேர்", amount: "தொகை (₹)", type: "வகை", category: "பிரிவு", add: "சேர்",
  expense: "செலவு", cFood: "உணவு", cTravel: "பயணம்", cStudy: "படிப்பு", cFun: "பொழுதுபோக்கு",
  cBills: "கட்டணங்கள்", cOther: "மற்றவை", cSalary: "கைச்செலவு / சம்பளம்",
  thisMonth: "இந்த மாதம்", moneyInvalid: "0-க்கு மேல் தொகையை உள்ளிடவும்.",
  moneyLocal: "இந்தத் தொலைபேசியில் மட்டுமே சேமிக்கப்படும். வங்கி விவரங்கள் சேகரிக்கப்படுவதில்லை.",
  clearMoney: "எல்லா பணத் தரவையும் நீக்கு", sure: "நீக்க மீண்டும் தட்டவும்", noEntries: "இன்னும் பதிவுகள் இல்லை."
});
Object.assign(TEXT.hi, {
  money: "पैसे", income: "आमदनी", spent: "खर्च", balance: "बचत",
  budget: "मासिक बजट (₹)", saveBudget: "बजट सेव करें", spentOf: "बजट इस्तेमाल हुआ",
  overBudget: "इस महीने बजट से ज़्यादा खर्च हुआ। कोई बात नहीं, अगले महीने शांति से योजना बनाएँ।",
  addEntry: "एंट्री जोड़ें", amount: "रकम (₹)", type: "प्रकार", category: "श्रेणी", add: "जोड़ें",
  expense: "खर्च", cFood: "खाना", cTravel: "यात्रा", cStudy: "पढ़ाई", cFun: "मनोरंजन",
  cBills: "बिल", cOther: "अन्य", cSalary: "जेब खर्च / वेतन",
  thisMonth: "इस महीने", moneyInvalid: "0 से ज़्यादा रकम लिखें।",
  moneyLocal: "सिर्फ़ इसी फ़ोन में सेव होता है। बैंक की जानकारी नहीं ली जाती।",
  clearMoney: "पैसों का सारा डेटा हटाएँ", sure: "हटाने के लिए फिर दबाएँ", noEntries: "अभी कोई एंट्री नहीं।"
});

let money = { items: [], budget: 0 };
try {
  money = JSON.parse(localStorage.getItem("growstep-money")) || money;
} catch (error) {
  console.log("Could not read money data");
}
const saveMoney = () => localStorage.setItem("growstep-money", JSON.stringify(money));

const twoDigits = (n) => String(n).padStart(2, "0");
function todayText() {
  const d = new Date();
  return d.getFullYear() + "-" + twoDigits(d.getMonth() + 1) + "-" + twoDigits(d.getDate());
}
const rupees = (n) => "₹" + n.toLocaleString("en-IN");

const moneyPage = document.createElement("section");
moneyPage.id = "money";
moneyPage.className = "screen";
moneyPage.style.paddingBottom = "96px";
const box = "width:100%;padding:12px;font-size:16px;border:1px solid #2f6b4f;border-radius:12px;background:white";
const categories = ["cFood", "cTravel", "cStudy", "cFun", "cBills", "cOther"];
moneyPage.innerHTML = `
  <h2 data-text="money"></h2>
  <div class="stats"><span data-text="thisMonth"></span><br>
    <span data-text="income"></span>: <b id="mIncome"></b><br>
    <span data-text="spent"></span>: <b id="mSpent"></b><br>
    <span data-text="balance"></span>: <b id="mBalance"></b></div>
  <span data-text="budget"></span>
  <input id="budgetInput" type="number" inputmode="numeric" style="${box}">
  <button id="saveBudget" data-text="saveBudget"></button>
  <progress id="budgetBar" max="100" value="0" style="width:100%;height:18px"></progress>
  <p id="budgetNote"></p>
  <h2 data-text="addEntry"></h2>
  <span data-text="type"></span>
  <select id="entryType" style="${box}">
    <option value="expense" data-text="expense"></option>
    <option value="income" data-text="income"></option>
  </select>
  <span data-text="amount"></span>
  <input id="entryAmount" type="number" inputmode="decimal" style="${box}">
  <span data-text="category"></span>
  <select id="entryCategory" style="${box}">
    ${categories.map((c) => '<option value="' + c + '" data-text="' + c + '"></option>').join("")}
  </select>
  <button id="entryAdd" data-text="add"></button>
  <p id="moneyMsg"></p>
  <div id="entries" style="display:flex;flex-direction:column;gap:8px"></div>
  <small data-text="moneyLocal"></small>
  <button id="clearMoney" class="choice" data-text="clearMoney"></button>`;
document.body.appendChild(moneyPage);
PAGES.push("money");

const $ = (id) => document.getElementById(id);

function say(id, key) {
  if (key) $(id).dataset.text = key;
  else { delete $(id).dataset.text; $(id).textContent = ""; }
  setLanguage(document.documentElement.lang);
}

function drawMoney() {
  const month = todayText().slice(0, 7);
  const items = money.items.filter((item) => item.date.startsWith(month));
  const total = (type) => items.filter((i) => i.type === type).reduce((s, i) => s + i.amount, 0);
  const income = total("income");
  const spent = total("expense");

  $("mIncome").textContent = rupees(income);
  $("mSpent").textContent = rupees(spent);
  $("mBalance").textContent = rupees(income - spent);

  const percent = money.budget > 0 ? Math.round((spent / money.budget) * 100) : 0;
  $("budgetBar").value = Math.min(percent, 100);
  $("budgetBar").style.display = money.budget > 0 ? "block" : "none";
  if (money.budget > 0 && spent > money.budget) {
    say("budgetNote", "overBudget");
  } else if (money.budget > 0) {
    say("budgetNote", null);
    $("budgetNote").textContent = percent + "% ";
    const label = document.createElement("span");
    label.dataset.text = "spentOf";
    $("budgetNote").appendChild(label);
  } else {
    say("budgetNote", null);
  }

  // Newest first, at most 15 entries
  const list = $("entries");
  list.textContent = "";
  if (!items.length) {
    const none = document.createElement("p");
    none.dataset.text = "noEntries";
    list.appendChild(none);
  }
  items.slice().reverse().slice(0, 15).forEach(function (item) {
    const row = document.createElement("div");
    row.className = "stats";
    row.style.fontSize = "16px";
    const label = document.createElement("span");
    label.dataset.text = item.cat;
    const text = document.createElement("span");
    text.textContent = (item.type === "income" ? " +" : " −") + rupees(item.amount) + "  " + item.date.slice(5) + " ";
    const remove = document.createElement("button");
    remove.textContent = "✕";
    remove.style.padding = "4px 10px";
    remove.style.fontSize = "14px";
    remove.addEventListener("click", function () {
      money.items = money.items.filter((entry) => entry.id !== item.id);
      saveMoney();
      drawMoney();
    });
    row.append(label, text, remove);
    list.appendChild(row);
  });
  setLanguage(document.documentElement.lang);
}

$("saveBudget").addEventListener("click", function () {
  const value = Number($("budgetInput").value);
  money.budget = value > 0 && value <= 10000000 ? Math.round(value) : 0;
  saveMoney();
  drawMoney();
});

$("entryType").addEventListener("change", function () {
  // Income has no spending category
  $("entryCategory").disabled = $("entryType").value === "income";
});

$("entryAdd").addEventListener("click", function () {
  const amount = Number($("entryAmount").value);
  if (!(amount > 0 && amount <= 10000000)) return say("moneyMsg", "moneyInvalid");
  const type = $("entryType").value;
  money.items.push({
    id: Date.now(), type: type, amount: Math.round(amount * 100) / 100,
    cat: type === "income" ? "cSalary" : $("entryCategory").value, date: todayText()
  });
  saveMoney();
  $("entryAmount").value = "";
  say("moneyMsg", null);
  drawMoney();
});

$("clearMoney").addEventListener("click", function () {
  const button = $("clearMoney");
  if (button.dataset.text === "clearMoney") {
    button.dataset.text = "sure";
  } else {
    money = { items: [], budget: 0 };
    localStorage.removeItem("growstep-money");
    $("budgetInput").value = "";
    button.dataset.text = "clearMoney";
    drawMoney();
  }
  setLanguage(document.documentElement.lang);
});

const moneyButton = document.createElement("button");
moneyButton.className = "choice";
moneyButton.dataset.text = "money";
moneyButton.addEventListener("click", function () {
  $("budgetInput").value = money.budget || "";
  drawMoney();
  showScreen("money");
});
$("home").appendChild(moneyButton);
setLanguage(document.documentElement.lang);
