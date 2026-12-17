import { getApp } from "https://www.gstatic.com/firebasejs/13.1.0/firebase-app.js";
import {
  getAuth, onAuthStateChanged, signInWithEmailAndPassword,
  createUserWithEmailAndPassword, sendPasswordResetEmail
} from "https://www.gstatic.com/firebasejs/13.1.0/firebase-auth.js";

const auth = getAuth(getApp());

Object.assign(TEXT.en, {
  gTitle: "Welcome back", gSub: "Log in to continue. New here? Tap Sign up.", gLang: "Language",
  gEmail: "Email", gPassword: "Password (6+ characters)", gLogin: "Log in", gSignup: "Sign up",
  gForgot: "Forgot password?", gWait: "Please wait...", gBad: "Wrong email or password.",
  gUsed: "This email is already registered. Try logging in.", gWeak: "Password is too short.",
  gBadEmail: "Enter a valid email.", gFail: "Something went wrong. Check your internet and try again.",
  gReset: "If this email has an account, a reset link was sent. Check your inbox and spam.",
  gNeedEmail: "Enter your email above first."
});
Object.assign(TEXT.ta, {
  gTitle: "மீண்டும் வருக", gSub: "தொடர உள்நுழையவும். புதியவரா? பதிவு செய் என்பதைத் தட்டவும்.", gLang: "மொழி",
  gEmail: "மின்னஞ்சல்", gPassword: "கடவுச்சொல் (6+ எழுத்துகள்)", gLogin: "உள்நுழை", gSignup: "பதிவு செய்",
  gForgot: "கடவுச்சொல் மறந்துவிட்டதா?", gWait: "காத்திருக்கவும்...", gBad: "தவறான மின்னஞ்சல் அல்லது கடவுச்சொல்.",
  gUsed: "இந்த மின்னஞ்சல் ஏற்கனவே பதிவு செய்யப்பட்டுள்ளது. உள்நுழைந்து பாருங்கள்.", gWeak: "கடவுச்சொல் மிகச் சிறியது.",
  gBadEmail: "சரியான மின்னஞ்சலை உள்ளிடவும்.", gFail: "ஏதோ தவறு. இணைய இணைப்பைச் சரிபார்த்து மீண்டும் முயலுங்கள்.",
  gReset: "இந்த மின்னஞ்சலுக்குக் கணக்கு இருந்தால், மீட்டமைப்பு இணைப்பு அனுப்பப்பட்டது. இன்பாக்ஸ், ஸ்பாமைப் பாருங்கள்.",
  gNeedEmail: "முதலில் மேலே மின்னஞ்சலை உள்ளிடவும்."
});
Object.assign(TEXT.hi, {
  gTitle: "फिर से स्वागत है", gSub: "जारी रखने के लिए लॉग इन करें। नए हैं? साइन अप दबाएँ।", gLang: "भाषा",
  gEmail: "ईमेल", gPassword: "पासवर्ड (6+ अक्षर)", gLogin: "लॉग इन", gSignup: "साइन अप",
  gForgot: "पासवर्ड भूल गए?", gWait: "कृपया रुकें...", gBad: "गलत ईमेल या पासवर्ड।",
  gUsed: "यह ईमेल पहले से पंजीकृत है। लॉग इन करके देखें।", gWeak: "पासवर्ड बहुत छोटा है।",
  gBadEmail: "सही ईमेल लिखें।", gFail: "कुछ गलत हुआ। इंटरनेट जाँचकर फिर कोशिश करें।",
  gReset: "अगर इस ईमेल का खाता है, तो रीसेट लिंक भेज दिया गया है। इनबॉक्स और स्पैम देखें।",
  gNeedEmail: "पहले ऊपर ईमेल लिखें।"
});

// The login page
const page = document.createElement("section");
page.id = "login";
page.className = "screen";
const field = "width:100%;padding:14px;font-size:17px;border:2px solid #d9ccff;border-radius:20px";
page.innerHTML = `
  <div class="sprout">🌱</div>
  <h2 data-text="gTitle"></h2>
  <p data-text="gSub"></p>
  <span data-text="gEmail"></span>
  <input id="gMail" type="email" autocomplete="email" style="${field}">
  <span data-text="gPassword"></span>
  <input id="gPass" type="password" autocomplete="current-password" style="${field}">
  <button id="gLoginBtn" data-text="gLogin"></button>
  <button id="gSignupBtn" class="choice" data-text="gSignup"></button>
  <button id="gForgotBtn" class="choice" data-text="gForgot" style="font-size:15px;padding:10px"></button>
  <p id="gMsg"></p>
  <b data-text="gLang"></b>
  <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap">
    <button class="choice" data-g-lang="en" style="font-size:15px;padding:10px 16px">English</button>
    <button class="choice" data-g-lang="ta" style="font-size:15px;padding:10px 16px">தமிழ்</button>
    <button class="choice" data-g-lang="hi" style="font-size:15px;padding:10px 16px">हिन्दी</button>
  </div>`;
document.body.appendChild(page);

const $ = (id) => document.getElementById(id);
const refresh = () => setLanguage(document.documentElement.lang);

function say(key) {
  const line = $("gMsg");
  if (key) line.dataset.text = key;
  else { delete line.dataset.text; line.textContent = ""; }
  refresh();
}

const ERRORS = {
  "auth/invalid-credential": "gBad", "auth/wrong-password": "gBad", "auth/user-not-found": "gBad",
  "auth/email-already-in-use": "gUsed", "auth/weak-password": "gWeak", "auth/invalid-email": "gBadEmail"
};

async function run(action) {
  const buttons = [$("gLoginBtn"), $("gSignupBtn")];
  buttons.forEach((button) => (button.disabled = true));
  say("gWait");
  try {
    await action(auth, $("gMail").value.trim(), $("gPass").value);
    $("gPass").value = "";
    say(null); // the gate below moves you to Home
  } catch (error) {
    console.log(error.code);
    say(ERRORS[error.code] || "gFail");
  }
  buttons.forEach((button) => (button.disabled = false));
}

$("gLoginBtn").addEventListener("click", () => run(signInWithEmailAndPassword));
$("gSignupBtn").addEventListener("click", () => run(createUserWithEmailAndPassword));
$("gPass").addEventListener("keydown", (event) => { if (event.key === "Enter") run(signInWithEmailAndPassword); });

$("gForgotBtn").addEventListener("click", async function () {
  const email = $("gMail").value.trim();
  if (!email) return say("gNeedEmail");
  try {
    await sendPasswordResetEmail(auth, email);
    say("gReset");
  } catch (error) {
    console.log(error.code);
    say(error.code === "auth/invalid-email" ? "gBadEmail" : "gFail");
  }
});

page.querySelectorAll("[data-g-lang]").forEach(function (button) {
  button.addEventListener("click", function () {
    localStorage.setItem("growstep-language", button.dataset.gLang);
    setLanguage(button.dataset.gLang);
  });
});

// The gate: before login only these screens can open
const OPEN = ["splash", "welcome", "language", "login"];
const openScreen = window.showScreen;
let ready = false;   // has Firebase told us who is logged in yet?
let user = null;
let wanted = null;   // a screen requested before Firebase answered

window.showScreen = function (id) {
  if (id === "login" && user) return openScreen("home");
  if (OPEN.includes(id)) return openScreen(id);
  if (!ready) { wanted = id; return; }
  openScreen(user ? id : "login");
};

onAuthStateChanged(auth, function (person) {
  const first = !ready;
  user = person;
  ready = true;
  const current = document.querySelector(".screen.active");
  const here = current ? current.id : "splash";

  if (first) {
    // The splash timer asks for the next screen itself. If it already asked, answer now.
    if (wanted) window.showScreen(wanted);
  } else if (user) {
    if (here === "login") window.showScreen("home");
  } else if (!OPEN.includes(here)) {
    openScreen("login"); // logged out from inside the app
  }
  wanted = null;
  refresh();
});

refresh();
  
