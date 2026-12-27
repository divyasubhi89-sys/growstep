import { getApp } from "https://www.gstatic.com/firebasejs/13.1.0/firebase-app.js";
import {
  getAuth, onAuthStateChanged, signOut, EmailAuthProvider,
  reauthenticateWithCredential, deleteUser
} from "https://www.gstatic.com/firebasejs/13.1.0/firebase-auth.js";
import {
  getFirestore, collection, getDocs, deleteDoc, doc
} from "https://www.gstatic.com/firebasejs/13.1.0/firebase-firestore.js";

const auth = getAuth(getApp());
const db = getFirestore(getApp());

Object.assign(TEXT.en, {
  settings: "Settings", hintSettings: "Language, privacy, delete data",
  stLang: "Language", stAccount: "Account", stNotIn: "You are not logged in.",
  stPhoneTitle: "Data on this phone",
  stPhoneBody: "Deletes your XP, health records and money records from this phone. Your language stays. If you are logged in, your saved XP can come back from your account.",
  stPhoneBtn: "Delete data on this phone", stSure: "Tap again to confirm",
  stCloudTitle: "Delete my account",
  stCloudBody: "Permanently deletes your login, your saved XP and all Future Self messages. This cannot be undone.",
  stPassword: "Enter your password to confirm", stDelAcc: "Delete my account and data",
  stWrongPass: "Wrong password.", stFailed: "Something went wrong. Try again.",
  stPrivacyTitle: "What we store",
  stPrivacy: "On this phone: language, XP, health and money records. In your account, if you log in: email, XP and Future Self messages (not encrypted). We never collect bank details or your location."
});
Object.assign(TEXT.ta, {
  settings: "அமைப்புகள்", hintSettings: "மொழி, தனியுரிமை, தரவு நீக்கம்",
  stLang: "மொழி", stAccount: "கணக்கு", stNotIn: "நீங்கள் உள்நுழையவில்லை.",
  stPhoneTitle: "இந்தத் தொலைபேசியில் உள்ள தரவு",
  stPhoneBody: "இந்தத் தொலைபேசியிலிருந்து உங்கள் XP, ஆரோக்கியப் பதிவுகள், பணப் பதிவுகளை நீக்கும். மொழி அப்படியே இருக்கும். நீங்கள் உள்நுழைந்திருந்தால், கணக்கில் சேமித்த XP மீண்டும் வரலாம்.",
  stPhoneBtn: "இந்தத் தொலைபேசியில் உள்ள தரவை நீக்கு", stSure: "உறுதிசெய்ய மீண்டும் தட்டவும்",
  stCloudTitle: "என் கணக்கை நீக்கு",
  stCloudBody: "உங்கள் உள்நுழைவு, சேமித்த XP, எல்லா Future Self செய்திகளையும் நிரந்தரமாக நீக்கும். இதைத் திரும்பப் பெற முடியாது.",
  stPassword: "உறுதிசெய்ய கடவுச்சொல்லை உள்ளிடவும்", stDelAcc: "என் கணக்கையும் தரவையும் நீக்கு",
  stWrongPass: "தவறான கடவுச்சொல்.", stFailed: "ஏதோ தவறு. மீண்டும் முயலுங்கள்.",
  stPrivacyTitle: "நாங்கள் சேமிப்பவை",
  stPrivacy: "இந்தத் தொலைபேசியில்: மொழி, XP, ஆரோக்கிய மற்றும் பணப் பதிவுகள். உள்நுழைந்தால் உங்கள் கணக்கில்: மின்னஞ்சல், XP, Future Self செய்திகள் (encrypt செய்யப்படவில்லை). வங்கி விவரங்கள், இருப்பிடம் ஆகியவற்றை நாங்கள் சேகரிப்பதில்லை."
});
Object.assign(TEXT.hi, {
  settings: "सेटिंग्स", hintSettings: "भाषा, गोपनीयता, डेटा हटाएँ",
  stLang: "भाषा", stAccount: "खाता", stNotIn: "आप लॉग इन नहीं हैं।",
  stPhoneTitle: "इस फ़ोन का डेटा",
  stPhoneBody: "इस फ़ोन से आपका XP, सेहत और पैसों के रिकॉर्ड हटाता है। भाषा बनी रहती है। अगर आप लॉग इन हैं, तो खाते में सेव XP वापस आ सकता है।",
  stPhoneBtn: "इस फ़ोन का डेटा हटाएँ", stSure: "पक्का करने के लिए फिर दबाएँ",
  stCloudTitle: "मेरा खाता हटाएँ",
  stCloudBody: "आपका लॉग इन, सेव XP और सारे Future Self संदेश हमेशा के लिए हट जाते हैं। इसे वापस नहीं किया जा सकता।",
  stPassword: "पक्का करने के लिए पासवर्ड लिखें", stDelAcc: "मेरा खाता और डेटा हटाएँ",
  stWrongPass: "गलत पासवर्ड।", stFailed: "कुछ गलत हुआ। फिर कोशिश करें।",
  stPrivacyTitle: "हम क्या सेव करते हैं",
  stPrivacy: "इस फ़ोन में: भाषा, XP, सेहत और पैसों के रिकॉर्ड। लॉग इन करने पर आपके खाते में: ईमेल, XP और Future Self संदेश (encrypted नहीं)। हम बैंक की जानकारी या आपकी लोकेशन नहीं लेते।"
});

const page = document.createElement("section");
page.id = "settings";
page.className = "screen";
page.style.paddingBottom = "110px";
const box = "width:100%;padding:12px;font-size:16px;border:1px solid #7a5af8;border-radius:16px";
page.innerHTML = `
  <h2>⚙️ <span data-text="settings"></span></h2>
  <b data-text="stLang"></b>
  <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap">
    <button class="choice" data-pick="en">English</button>
    <button class="choice" data-pick="ta">தமிழ்</button>
    <button class="choice" data-pick="hi">हिन्दी</button>
  </div>
  <b data-text="stAccount"></b>
  <p id="stWho"></p>
  <button id="stLogout" data-text="logout" style="display:none"></button>
  <b data-text="stPhoneTitle"></b>
  <small data-text="stPhoneBody"></small>
  <button id="stPhone" class="choice" data-text="stPhoneBtn"></button>
  <div id="stCloud" style="display:none;flex-direction:column;gap:12px">
    <b data-text="stCloudTitle"></b>
    <small data-text="stCloudBody"></small>
    <span data-text="stPassword"></span>
    <input id="stPass" type="password" autocomplete="current-password" style="${box}">
    <button id="stDelete" class="choice" data-text="stDelAcc"></button>
  </div>
  <p id="stMsg"></p>
  <b data-text="stPrivacyTitle"></b>
  <small data-text="stPrivacy"></small>
  <button id="stHome" class="choice" data-text="home"></button>`;
document.body.appendChild(page);
PAGES.push("settings");

const $ = (id) => document.getElementById(id);
const say = (key) => {
  if (key) $("stMsg").dataset.text = key;
  else { delete $("stMsg").dataset.text; $("stMsg").textContent = ""; }
  setLanguage(document.documentElement.lang);
};

// Press once to arm the button, press again to run it
function confirmTwice(button, normal, action) {
  button.addEventListener("click", async function () {
    if (button.dataset.text === normal) {
      button.dataset.text = "stSure";
      setLanguage(document.documentElement.lang);
      return;
    }
    button.dataset.text = normal;
    setLanguage(document.documentElement.lang);
    await action();
  });
}

function clearPhone() {
    ["growstep-progress", "growstep-owner", "growstep-health", "growstep-money",
    "growstep-goals", "growstep-petcare","growstep-profile", "growstep-dreams", "growstep-aiquiz","growstep-wardrobe","growstep-companion"]
    .forEach((key) => localStorage.removeItem(key));
  location.reload();
}

page.querySelectorAll("[data-pick]").forEach(function (button) {
  button.addEventListener("click", function () {
    localStorage.setItem("growstep-language", button.dataset.pick);
    setLanguage(button.dataset.pick);
  });
});

$("stLogout").addEventListener("click", () => signOut(auth));
$("stHome").addEventListener("click", () => showScreen("home"));
confirmTwice($("stPhone"), "stPhoneBtn", async () => clearPhone());

confirmTwice($("stDelete"), "stDelAcc", async function () {
  const user = auth.currentUser;
  if (!user) return;
  try {
    // 1. Prove it is really you
    const credential = EmailAuthProvider.credential(user.email, $("stPass").value);
    await reauthenticateWithCredential(user, credential);
    // 2. Delete your cloud data, then the account itself
    const messages = await getDocs(collection(db, "users", user.uid, "messages"));
    await Promise.all(messages.docs.map((item) => deleteDoc(item.ref)));
    await deleteDoc(doc(db, "users", user.uid));
    await deleteUser(user);
    clearPhone();
  } catch (error) {
    console.log(error.code);
    say(error.code === "auth/invalid-credential" || error.code === "auth/wrong-password" ? "stWrongPass" : "stFailed");
  }
});

onAuthStateChanged(auth, function (user) {
  $("stWho").textContent = user ? user.email : "";
  if (!user) $("stWho").dataset.text = "stNotIn"; else delete $("stWho").dataset.text;
  $("stLogout").style.display = user ? "block" : "none";
  $("stCloud").style.display = user ? "flex" : "none";
  $("stPass").value = "";
  setLanguage(document.documentElement.lang);
});

// A card on the Home grid
const card = document.createElement("button");
card.className = "card";
card.dataset.go = "settings";
card.innerHTML = '⚙️ <span data-text="settings"></span><small class="hint" data-text="hintSettings"></small>';
card.addEventListener("click", () => showScreen("settings"));
document.querySelector("#home .grid").appendChild(card);
setLanguage(document.documentElement.lang);
