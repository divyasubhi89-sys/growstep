Object.assign(TEXT.en, {
  health: "Health", water: "Water glasses today", weight: "Weight (kg)", height: "Height (cm)",
  saveWeight: "Save weight", calc: "Calculate BMI", clearAll: "Delete all health data",
  confirmClear: "Tap again to delete", invalid: "Please enter a realistic number.",
  bmiNote: "For adults 18+ only (not during pregnancy). A general guide, not a diagnosis. WHO healthy range: 18.5–24.9. For Asian adults, health risk can rise from 23. Ask a doctor if you have questions.",
  localOnly: "Saved only on this phone. Others who use this app on this phone can see it."
});
Object.assign(TEXT.ta, {
  health: "ஆரோக்கியம்", water: "இன்று குடித்த தண்ணீர் (குவளைகள்)", weight: "எடை (kg)", height: "உயரம் (cm)",
  saveWeight: "எடையைச் சேமி", calc: "BMI கணக்கிடு", clearAll: "எல்லா ஆரோக்கியத் தரவையும் நீக்கு",
  confirmClear: "நீக்க மீண்டும் தட்டவும்", invalid: "சரியான எண்ணை உள்ளிடவும்.",
  bmiNote: "18 வயதுக்கு மேற்பட்டவர்களுக்கு மட்டும் (கர்ப்ப காலத்தில் அல்ல). இது பொதுவான வழிகாட்டி, நோய்க் கணிப்பு அல்ல. WHO ஆரோக்கிய வரம்பு: 18.5–24.9. ஆசியர்களுக்கு 23 முதல் உடல்நல ஆபத்து அதிகரிக்கலாம். சந்தேகம் இருந்தால் மருத்துவரிடம் கேளுங்கள்.",
  localOnly: "இந்தத் தொலைபேசியில் மட்டுமே சேமிக்கப்படும். இதே தொலைபேசியில் இந்த app பயன்படுத்துவோர் பார்க்க முடியும்."
});
Object.assign(TEXT.hi, {
  health: "सेहत", water: "आज पिए पानी के गिलास", weight: "वज़न (kg)", height: "लंबाई (cm)",
  saveWeight: "वज़न सेव करें", calc: "BMI निकालें", clearAll: "सेहत का सारा डेटा हटाएँ",
  confirmClear: "हटाने के लिए फिर दबाएँ", invalid: "सही संख्या लिखें।",
  bmiNote: "सिर्फ़ 18+ वयस्कों के लिए (गर्भावस्था में नहीं)। यह सामान्य जानकारी है, निदान नहीं। WHO स्वस्थ सीमा: 18.5–24.9. एशियाई वयस्कों में 23 से जोखिम बढ़ सकता है। सवाल हो तो डॉक्टर से पूछें।",
  localOnly: "सिर्फ़ इसी फ़ोन में सेव होता है। इस फ़ोन पर यह app चलाने वाले इसे देख सकते हैं।"
});

let health = { water: {}, weights: [] };
try {
  health = JSON.parse(localStorage.getItem("growstep-health")) || health;
} catch (error) {
  console.log("Could not read health data");
}
function saveHealth() {
  localStorage.setItem("growstep-health", JSON.stringify(health));
}

const healthPage = document.createElement("section");
healthPage.id = "health";
healthPage.className = "screen";
healthPage.style.paddingBottom = "96px";
const field = "width:100%;padding:12px;font-size:16px;border:1px solid #2f6b4f;border-radius:12px";
healthPage.innerHTML = `
  <h2 data-text="health"></h2>
  <span data-text="water"></span>
  <div class="stats" style="display:flex;justify-content:space-around;align-items:center">
    <button id="less">−</button><b id="glasses"></b><button id="more">+</button>
  </div>
  <span data-text="weight"></span>
  <input id="weightInput" type="number" inputmode="decimal" style="${field}">
  <button id="saveWeight" data-text="saveWeight"></button>
  <div id="history"></div>
  <span data-text="height"></span>
  <input id="heightInput" type="number" inputmode="decimal" style="${field}">
  <button id="calc" data-text="calc"></button>
  <p id="bmi"></p>
  <small data-text="bmiNote"></small>
  <small data-text="localOnly"></small>
  <button id="clearHealth" class="choice" data-text="clearAll"></button>`;
document.body.appendChild(healthPage);
PAGES.push("health");

const el = (id) => document.getElementById(id);
const today = () => new Date().toDateString();

function drawHealth() {
  el("glasses").textContent = health.water[today()] || 0;
  el("history").textContent = health.weights
    .slice(-5).reverse()
    .map((item) => item.date + ": " + item.kg + " kg")
    .join("  |  ");
}

function changeWater(step) {
  health.water[today()] = Math.max(0, (health.water[today()] || 0) + step);
  saveHealth();
  drawHealth();
}

// Returns the number if it is in a sensible range, otherwise shows a message
function readNumber(id, min, max) {
  const value = Number(el(id).value);
  if (value >= min && value <= max) return value;
  el("bmi").dataset.text = "invalid";
  setLanguage(document.documentElement.lang);
  return null;
}

function clearMessage() {
  delete el("bmi").dataset.text;
  el("bmi").textContent = "";
}

el("more").addEventListener("click", () => changeWater(1));
el("less").addEventListener("click", () => changeWater(-1));

el("saveWeight").addEventListener("click", function () {
  clearMessage();
  const kg = readNumber("weightInput", 20, 300);
  if (kg === null) return;
  const date = new Date().toLocaleDateString("en-GB");
  health.weights = health.weights.filter((item) => item.date !== date); // one per day
  health.weights.push({ date: date, kg: kg });
  saveHealth();
  drawHealth();
});

el("calc").addEventListener("click", function () {
  clearMessage();
  const kg = readNumber("weightInput", 20, 300);
  const cm = readNumber("heightInput", 100, 250);
  if (kg === null || cm === null) return;
  el("bmi").textContent = "BMI: " + (kg / (cm / 100) ** 2).toFixed(1);
});

el("clearHealth").addEventListener("click", function () {
  const button = el("clearHealth");
  if (button.dataset.text === "clearAll") {
    button.dataset.text = "confirmClear";
  } else {
    health = { water: {}, weights: [] };
    localStorage.removeItem("growstep-health");
    el("weightInput").value = "";
    el("heightInput").value = "";
    clearMessage();
    button.dataset.text = "clearAll";
    drawHealth();
  }
  setLanguage(document.documentElement.lang);
});

const healthButton = document.createElement("button");
healthButton.className = "choice";
healthButton.dataset.text = "health";
healthButton.addEventListener("click", function () {
  drawHealth();
  showScreen("health");
});
el("home").appendChild(healthButton);
setLanguage(document.documentElement.lang);
