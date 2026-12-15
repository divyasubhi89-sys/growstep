import { getApp } from "https://www.gstatic.com/firebasejs/13.1.0/firebase-app.js";
import { getAuth, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/13.1.0/firebase-auth.js";
import {
  getFirestore, collection, addDoc, getDocs, deleteDoc
} from "https://www.gstatic.com/firebasejs/13.1.0/firebase-firestore.js";

const auth = getAuth(getApp());
const db = getFirestore(getApp());

Object.assign(TEXT.en, {
  future: "Future Self", writeNote: "Write to your future self", openDate: "Open on",
  saveNote: "Save message", needLogin: "Please log in under My account first.",
  fillBoth: "Write a message and choose a future date.", savedNote: "Saved! 💌",
  opensOn: "Opens on", remove: "Delete", confirmRemove: "Tap again to delete",
  privacy: "Saved in your account. It is not encrypted, so don't write passwords or secrets."
});
Object.assign(TEXT.ta, {
  future: "எதிர்கால நான்", writeNote: "உங்கள் எதிர்காலத்திற்கு எழுதுங்கள்", openDate: "திறக்கும் தேதி",
  saveNote: "செய்தியைச் சேமி", needLogin: "முதலில் என் கணக்கில் உள்நுழையவும்.",
  fillBoth: "செய்தி எழுதி, எதிர்காலத் தேதியைத் தேர்ந்தெடுக்கவும்.", savedNote: "சேமிக்கப்பட்டது! 💌",
  opensOn: "திறக்கும் தேதி", remove: "நீக்கு", confirmRemove: "நீக்க மீண்டும் தட்டவும்",
  privacy: "உங்கள் கணக்கில் சேமிக்கப்படும். இது encrypt செய்யப்படவில்லை; கடவுச்சொற்கள், ரகசியங்களை எழுத வேண்டாம்."
});
Object.assign(TEXT.hi, {
  future: "भविष्य का मैं", writeNote: "अपने भविष्य को लिखें", openDate: "खुलने की तारीख",
  saveNote: "संदेश सेव करें", needLogin: "पहले मेरा खाता में लॉग इन करें।",
  fillBoth: "संदेश लिखें और आगे की तारीख चुनें।", savedNote: "सेव हो गया! 💌",
  opensOn: "खुलेगा", remove: "हटाएँ", confirmRemove: "हटाने के लिए फिर दबाएँ",
  privacy: "आपके खाते में सेव होता है। यह encrypted नहीं है, इसलिए पासवर्ड या राज़ न लिखें।"
});

// A date as YYYY-MM-DD in the phone's own time zone
function dayText(date) {
  const two = (n) => String(n).padStart(2, "0");
  return date.getFullYear() + "-" + two(date.getMonth() + 1) + "-" + two(date.getDate());
}

const page = document.createElement("section");
page.id = "future";
page.className = "screen";
page.style.paddingBottom = "96px";
const box = "width:100%;padding:12px;font-size:16px;border:1px solid #2f6b4f;border-radius:12px";
page.innerHTML = `
  <h2 data-text="future"></h2>
  <span data-text="writeNote"></span>
  <textarea id="noteText" rows="5" maxlength="1000" style="${box}"></textarea>
  <span data-text="openDate"></span>
  <input id="noteDate" type="date" style="${box}">
  <button id="noteSave" data-text="saveNote"></button>
  <p id="noteStatus"></p>
  <small data-text="privacy"></small>
  <div id="noteList" style="display:flex;flex-direction:column;gap:12px"></div>`;
document.body.appendChild(page);
PAGES.push("future");

const find = (id) => document.getElementById(id);
const notes = () => collection(db, "users", auth.currentUser.uid, "messages");

function status(key) {
  const line = find("noteStatus");
  line.dataset.text = key;
  setLanguage(document.documentElement.lang);
}

// Make an element with a translated label or plain text
function make(tag, key, text) {
  const element = document.createElement(tag);
  if (key) element.dataset.text = key;
  if (text) element.textContent = text; // textContent never runs typed code
  return element;
}

async function showNotes() {
  find("noteList").textContent = "";
  if (!auth.currentUser) return status("needLogin");
  const uid = auth.currentUser.uid;
  try {
    const snapshot = await getDocs(notes());
    if (auth.currentUser?.uid !== uid) return;
    find("noteList").textContent = "";
    const today = dayText(new Date());
    const list = snapshot.docs.sort((a, b) => a.data().openOn.localeCompare(b.data().openOn));

    list.forEach(function (item) {
      const note = item.data();
      const card = make("div");
      card.className = "stats";
      if (note.openOn <= today) {
        card.append(make("p", null, "💌 " + note.openOn), make("p", null, note.text));
      } else {
        card.append(make("span", null, "🔒 "), make("span", "opensOn"), make("span", null, " " + note.openOn));
      }
      const remove = make("button", "remove");
      remove.className = "choice";
      remove.style.marginTop = "8px";
      remove.addEventListener("click", async function () {
        if (remove.dataset.text === "remove") {
          remove.dataset.text = "confirmRemove";
          setLanguage(document.documentElement.lang);
          return;
        }
        try {
          await deleteDoc(item.ref);
          showNotes();
        } catch (error) {
          status("failed");
        }
      });
      card.append(document.createElement("br"), remove);
      find("noteList").appendChild(card);
    });
    setLanguage(document.documentElement.lang);
  } catch (error) {
    console.log(error.code);
    status("failed");
  }
}

find("noteSave").addEventListener("click", async function () {
  if (!auth.currentUser) return status("needLogin");
  const text = find("noteText").value.trim();
  const openOn = find("noteDate").value;
  if (!text || !openOn || openOn <= dayText(new Date())) return status("fillBoth");

  find("noteSave").disabled = true; // stops double saving
  status("wait");
  try {
    await addDoc(notes(), { text: text, openOn: openOn, createdOn: dayText(new Date()) });
    find("noteText").value = "";
    find("noteDate").value = "";
    status("savedNote");
    showNotes();
  } catch (error) {
    console.log(error.code);
    status("failed");
  }
  find("noteSave").disabled = false;
});

// Never leave one person's messages on screen for another
onAuthStateChanged(auth, function () {
  find("noteList").textContent = "";
  find("noteText").value = "";
  find("noteStatus").textContent = "";
  delete find("noteStatus").dataset.text;
  if (auth.currentUser) showNotes();
});

const openButton = make("button", "future");
openButton.className = "choice";
openButton.addEventListener("click", function () {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  find("noteDate").min = dayText(tomorrow);
  showScreen("future");
  showNotes();
});
find("home").appendChild(openButton);
setLanguage(document.documentElement.lang);
    
