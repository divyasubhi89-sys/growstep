import { initializeApp } from "https://www.gstatic.com/firebasejs/13.1.0/firebase-app.js";
import {
  getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword,
  signOut, onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/13.1.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyDTDLDA8yHIIsdOJ7XNQdZyQIxqDo53pL8",
  authDomain: "growstep-f696f.firebaseapp.com",
  projectId: "growstep-f696f",
  storageBucket: "growstep-f696f.firebasestorage.app",
  messagingSenderId: "218686083632",
  appId: "1:218686083632:web:9dd802f962b2dda392d3f5"
};
const auth = getAuth(initializeApp(firebaseConfig));

// Words for the account screen
Object.assign(TEXT.en, {
  account: "My account", email: "Email", password: "Password (6+ characters)",
  signup: "Sign up", login: "Log in", logout: "Log out", signedIn: "You are signed in.",
  wait: "Please wait...", badLogin: "Wrong email or password.",
  used: "This email is already registered.", weak: "Password is too short.",
  badEmail: "Enter a valid email.", failed: "Something went wrong. Try again.",
  note: "Your XP is still saved only on this phone."
});
Object.assign(TEXT.ta, {
  account: "என் கணக்கு", email: "மின்னஞ்சல்", password: "கடவுச்சொல் (6+ எழுத்துகள்)",
  signup: "பதிவு செய்", login: "உள்நுழை", logout: "வெளியேறு", signedIn: "நீங்கள் உள்நுழைந்துள்ளீர்கள்.",
  wait: "காத்திருக்கவும்...", badLogin: "தவறான மின்னஞ்சல் அல்லது கடவுச்சொல்.",
  used: "இந்த மின்னஞ்சல் ஏற்கனவே பதிவு செய்யப்பட்டுள்ளது.", weak: "கடவுச்சொல் மிகச் சிறியது.",
  badEmail: "சரியான மின்னஞ்சலை உள்ளிடவும்.", failed: "ஏதோ தவறு. மீண்டும் முயலுங்கள்.",
  note: "உங்கள் XP இன்னும் இந்தத் தொலைபேசியில் மட்டுமே சேமிக்கப்படுகிறது."
});
Object.assign(TEXT.hi, {
  account: "मेरा खाता", email: "ईमेल", password: "पासवर्ड (6+ अक्षर)",
  signup: "साइन अप", login: "लॉग इन", logout: "लॉग आउट", signedIn: "आप लॉग इन हैं।",
  wait: "कृपया रुकें...", badLogin: "गलत ईमेल या पासवर्ड।",
  used: "यह ईमेल पहले से पंजीकृत है।", weak: "पासवर्ड बहुत छोटा है।",
  badEmail: "सही ईमेल लिखें।", failed: "कुछ गलत हुआ। फिर कोशिश करें।",
  note: "आपका XP अभी सिर्फ़ इसी फ़ोन में सेव है।"
});

// Build the account screen
const screen = document.createElement("section");
screen.id = "account";
screen.className = "screen";
const box = "padding:14px;font-size:16px;border:1px solid #2f6b4f;border-radius:12px";
screen.innerHTML = `
  <h2 data-text="account"></h2>
  <div id="loggedOut" style="display:flex;flex-direction:column;gap:12px">
    <span data-text="email"></span>
    <input id="email" type="email" autocomplete="email" style="${box}">
    <span data-text="password"></span>
    <input id="password" type="password" style="${box}">
    <button id="login" data-text="login"></button>
    <button id="signup" class="choice" data-text="signup"></button>
  </div>
  <div id="loggedIn" style="display:none;flex-direction:column;gap:12px">
    <p data-text="signedIn"></p>
    <b id="who"></b>
    <button id="logout" data-text="logout"></button>
  </div>
  <p id="authMessage"></p>
  <small data-text="note"></small>
  <button id="back" class="choice" data-text="home"></button>`;
document.body.appendChild(screen);

// Button on the home page that opens the account screen
const open = document.createElement("button");
open.className = "choice";
open.dataset.text = "account";
open.addEventListener("click", () => showScreen("account"));
document.getElementById("home").appendChild(open);

const find = (id) => document.getElementById(id);

function message(key) {
  const line = find("authMessage");
  if (key) {
    line.dataset.text = key;
  } else {
    delete line.dataset.text;
    line.textContent = "";
  }
  setLanguage(document.documentElement.lang);
}

// Turn Firebase error codes into simple messages
const ERRORS = {
  "auth/invalid-credential": "badLogin",
  "auth/email-already-in-use": "used",
  "auth/weak-password": "weak",
  "auth/invalid-email": "badEmail"
};

async function run(action) {
  message("wait");
  try {
    await action(auth, find("email").value.trim(), find("password").value);
    find("password").value = "";
    message(null);
  } catch (error) {
    console.log(error.code);
    message(ERRORS[error.code] || "failed");
  }
}

find("login").addEventListener("click", () => run(signInWithEmailAndPassword));
find("signup").addEventListener("click", () => run(createUserWithEmailAndPassword));
find("logout").addEventListener("click", () => signOut(auth));
find("back").addEventListener("click", () => showScreen("home"));

// Runs whenever someone logs in or out
onAuthStateChanged(auth, (user) => {
  find("loggedOut").style.display = user ? "none" : "flex";
  find("loggedIn").style.display = user ? "flex" : "none";
  find("who").textContent = user ? user.email : "";
});

setLanguage(document.documentElement.lang);
      
