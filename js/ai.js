import { getApp } from "https://www.gstatic.com/firebasejs/13.1.0/firebase-app.js";
import { initializeAppCheck, ReCaptchaEnterpriseProvider } from "https://www.gstatic.com/firebasejs/13.1.0/firebase-app-check.js";
import { getAI, getGenerativeModel, GoogleAIBackend, Schema } from "https://www.gstatic.com/firebasejs/13.1.0/firebase-ai.js";

// Models to try, in order. If the first one is unavailable, the next is used.
const MODELS = ["gemini-3.5-flash-lite", "gemini-3.8-flash", "gemini-2.5-flash-lite"];
const DAILY_LIMIT = 5;
const SUPPORT_EMAIL = "growstep.help@gmail.com";
const TOPICS = [
  "JavaScript basics", "Python basics", "SQL basics", "HTML and CSS basics", "Git and GitHub",
  "Data structures", "How the internet works", "Online safety", "Percentages",
  "English grammar", "Money basics", "Healthy habits (general, not medical advice)", "General knowledge: India"
];

// App Check proves that requests come from the real GrowStep app
const app = getApp();
try {
  initializeAppCheck(app, {
    provider: new ReCaptchaEnterpriseProvider("6LcVmkouAAAAAK5GOo_NgXBqvvz8chhzRC-hUb6K"),
    isTokenAutoRefreshEnabled: true
  });
} catch (error) {
  console.log("App Check:", error.message);
}
const ai = getAI(app, { backend: new GoogleAIBackend() });

const schema = Schema.object({
  properties: {
    questions: Schema.array({
      items: Schema.object({
        properties: {
          q: Schema.string(),
          options: Schema.array({ items: Schema.string() }),
          right: Schema.integer()
        }
      })
    })
  }
});

Object.assign(TEXT.en, {
  aiTitle: "AI Quiz", aiTopic: "Choose a topic", aiMake: "Make a quiz", aiLeft: "AI quizzes left today",
  aiNote: "Quizzes are made by AI and can contain mistakes. Check important facts.",
  aiWait: "Making your quiz... this can take a few seconds.", aiCheck: "Check answers",
  aiPass: "All correct! +30 XP once a day 🎉", aiTry: "Some answers are wrong. Try again or make a new quiz.",
  aiFail: "The AI is busy or unavailable. Please try again later.",
  aiLimit: "You have used today's AI quizzes. Come back tomorrow, or try the lessons.",
  aiReport: "Report a problem", aiBack: "Back to lessons"
});
Object.assign(TEXT.ta, {
  aiTitle: "AI வினாடி வினா", aiTopic: "தலைப்பைத் தேர்ந்தெடுங்கள்", aiMake: "வினாடி வினா உருவாக்கு", aiLeft: "இன்று மீதமுள்ள AI வினாடி வினாக்கள்",
  aiNote: "வினாடி வினாக்களை AI உருவாக்குகிறது; தவறுகள் இருக்கலாம். முக்கியமான தகவல்களைச் சரிபாருங்கள்.",
  aiWait: "உங்கள் வினாடி வினா தயாராகிறது... சில விநாடிகள் ஆகலாம்.", aiCheck: "விடைகளைச் சரிபார்",
  aiPass: "எல்லாம் சரி! நாளுக்கு ஒரு முறை +30 XP 🎉", aiTry: "சில விடைகள் தவறு. மீண்டும் முயலுங்கள் அல்லது புதிய வினாடி வினா உருவாக்குங்கள்.",
  aiFail: "AI இப்போது பிஸியாக உள்ளது அல்லது கிடைக்கவில்லை. பிறகு முயலுங்கள்.",
  aiLimit: "இன்றைய AI வினாடி வினாக்களைப் பயன்படுத்திவிட்டீர்கள். நாளை வாருங்கள், அல்லது பாடங்களை முயலுங்கள்.",
  aiReport: "சிக்கலைத் தெரிவி", aiBack: "பாடங்களுக்குத் திரும்பு"
});
Object.assign(TEXT.hi, {
  aiTitle: "AI क्विज़", aiTopic: "विषय चुनें", aiMake: "क्विज़ बनाएँ", aiLeft: "आज बचे AI क्विज़",
  aiNote: "क्विज़ AI बनाता है और उसमें गलतियाँ हो सकती हैं। ज़रूरी बातें जाँच लें।",
  aiWait: "आपका क्विज़ बन रहा है... कुछ सेकंड लग सकते हैं।", aiCheck: "उत्तर जाँचें",
  aiPass: "सब सही! दिन में एक बार +30 XP 🎉", aiTry: "कुछ उत्तर गलत हैं। फिर कोशिश करें या नया क्विज़ बनाएँ।",
  aiFail: "AI अभी व्यस्त है या उपलब्ध नहीं है। बाद में कोशिश करें।",
  aiLimit: "आज के AI क्विज़ पूरे हो गए। कल आइए, या पाठ आज़माएँ।",
  aiReport: "समस्या बताएँ", aiBack: "पाठों पर वापस"
});
POINTS["ai-quiz"] = 30;

// How many quizzes were made today (kept on this phone)
const usageKey = "growstep-aiquiz";
function usedToday() {
  try {
    const saved = JSON.parse(localStorage.getItem(usageKey));
    if (saved && saved.day === new Date().toDateString()) return saved.count;
  } catch (error) { /* ignore */ }
  return 0;
}
function addUse() {
  localStorage.setItem(usageKey, JSON.stringify({ day: new Date().toDateString(), count: usedToday() + 1 }));
}

// Only well-formed questions are accepted
function clean(data) {
  if (!data || !Array.isArray(data.questions)) return null;
  const list = data.questions.filter((item) =>
    item && typeof item.q === "string" && item.q.length > 3 && item.q.length <= 220 &&
    Array.isArray(item.options) && item.options.length === 3 &&
    item.options.every((option) => typeof option === "string" && option.length > 0 && option.length <= 140) &&
    Number.isInteger(item.right) && item.right >= 0 && item.right <= 2
  ).slice(0, 5);
  return list.length >= 3 ? list : null;
}

async function makeQuiz(topic) {
  const prompt = "Write 5 beginner multiple-choice quiz questions about: " + topic + ". " +
    "Each question has exactly 3 options and exactly one correct option. " +
    "right is the index of the correct option (0, 1 or 2); vary its position. " +
    "Make wrong options plausible. Keep every question under 120 characters. " +
    "Use only well-established facts. Write in English.";
  let lastError = null;
  for (const name of MODELS) {
    try {
      const model = getGenerativeModel(ai, {
        model: name,
        systemInstruction: "You write short beginner quiz questions only. Never give medical, legal or financial advice.",
        generationConfig: { responseMimeType: "application/json", responseSchema: schema, maxOutputTokens: 2000 }
      });
      const result = await model.generateContent(prompt);
      const questions = clean(JSON.parse(result.response.text()));
      if (questions) return questions;
      lastError = new Error("Bad quiz format");
    } catch (error) {
      console.log("AI error with " + name + ":", error.message);
      lastError = error;
    }
  }
  throw lastError;
}

// The quiz page
const page = document.createElement("section");
page.id = "aiquiz";
page.className = "screen";
page.style.paddingBottom = "110px";
document.body.appendChild(page);
PAGES.push("aiquiz");

function add(tag, text, key) {
  const element = document.createElement(tag);
  if (key) element.dataset.text = key;
  if (text) element.textContent = text;
  page.appendChild(element);
  return element;
}
const refresh = () => setLanguage(document.documentElement.lang);

function showStart(messageKey) {
  page.textContent = "";
  const title = add("h2", "🤖 ");
  const word = document.createElement("span");
  word.dataset.text = "aiTitle";
  title.append(word);
  add("small", null, "aiNote");
  add("span", null, "aiTopic");
  const select = add("select");
  select.style.cssText = "width:100%;padding:12px;font-size:16px;border-radius:16px";
  TOPICS.forEach(function (topic) {
    const option = document.createElement("option");
    option.value = topic;
    option.textContent = topic;
    select.appendChild(option);
  });
  const left = add("p");
  const leftWord = document.createElement("span");
  leftWord.dataset.text = "aiLeft";
  left.append(leftWord, ": " + Math.max(0, DAILY_LIMIT - usedToday()));
  const make = add("button", null, "aiMake");
  const message = add("p", null, messageKey);
  const back = add("button", null, "aiBack");
  back.className = "choice";
  back.addEventListener("click", () => showScreen("learn"));

  make.addEventListener("click", async function () {
    if (usedToday() >= DAILY_LIMIT) {
      message.dataset.text = "aiLimit";
      return refresh();
    }
    make.disabled = true;
    message.dataset.text = "aiWait";
    refresh();
    try {
      const questions = await makeQuiz(select.value);
      addUse();
      showQuiz(select.value, questions);
    } catch (error) {
      make.disabled = false;
      message.dataset.text = "aiFail";
      refresh();
    }
  });
  refresh();
}

function showQuiz(topic, questions) {
  page.textContent = "";
  add("h2", "🤖 " + topic);
  add("small", null, "aiNote");
  questions.forEach(function (item, number) {
    add("p", item.q).style.fontWeight = "700";
    item.options.forEach(function (text, index) {
      const label = document.createElement("label");
      const input = document.createElement("input");
      input.type = "radio";
      input.name = "ai" + number;
      input.value = index;
      label.append(input, " " + text);
      page.appendChild(label);
    });
  });
  const check = add("button", null, "aiCheck");
  const result = add("p");
  check.addEventListener("click", function () {
    const passed = questions.every(function (item, number) {
      const chosen = page.querySelector('input[name="ai' + number + '"]:checked');
      return chosen && Number(chosen.value) === item.right;
    });
    result.dataset.text = passed ? "aiPass" : "aiTry";
    if (passed && completeActivity("ai-quiz", 30)) showJourney();
    refresh();
  });
  const again = add("button", null, "aiMake");
  again.className = "choice";
  again.addEventListener("click", () => showStart(null));
  const report = add("a", null, "aiReport");
  report.href = "mailto:" + SUPPORT_EMAIL + "?subject=" + encodeURIComponent("GrowStep AI quiz problem: " + topic);
  report.style.cssText = "color:#6a45e8;font-weight:600;text-decoration:underline;text-align:center";
  const back = add("button", null, "aiBack");
  back.className = "choice";
  back.addEventListener("click", () => showScreen("learn"));
  refresh();
  window.scrollTo(0, 0);
}

// A button on the Learn page
const open = document.createElement("button");
open.textContent = "🤖 ";
const openWord = document.createElement("span");
openWord.dataset.text = "aiTitle";
open.appendChild(openWord);
open.addEventListener("click", function () {
  showStart(null);
  showScreen("aiquiz");
  window.scrollTo(0, 0);
});
learnPage.appendChild(open);
refresh();
    
