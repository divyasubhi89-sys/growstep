import { getApp } from "https://www.gstatic.com/firebasejs/13.1.0/firebase-app.js";
import { getAuth, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/13.1.0/firebase-auth.js";
import { getFirestore, doc, getDoc, setDoc } from "https://www.gstatic.com/firebasejs/13.1.0/firebase-firestore.js";

// auth.js has already started Firebase, so we reuse it
const auth = getAuth(getApp());
const db = getFirestore(getApp());
let ready = false; // never upload before the cloud copy has been read

TEXT.en.note = "When you log in, your XP is saved to your account.";
TEXT.ta.note = "நீங்கள் உள்நுழைந்தால், உங்கள் XP உங்கள் கணக்கில் சேமிக்கப்படும்.";
TEXT.hi.note = "लॉग इन करने पर आपका XP आपके खाते में सेव होता है।";
setLanguage(document.documentElement.lang);

async function upload() {
  const user = auth.currentUser;
  if (!user || !ready) return;
  try {
    await setDoc(doc(db, "users", user.uid), { xp: progress.xp, done: progress.done });
  } catch (error) {
    console.log("Could not save:", error.code);
  }
}

onAuthStateChanged(auth, async (user) => {
  ready = false;
  if (!user) return;
  try {
    const snapshot = await getDoc(doc(db, "users", user.uid));
    const cloud = snapshot.exists() ? snapshot.data() : { xp: 0, done: [] };
    const owner = localStorage.getItem("growstep-owner");

    if (owner && owner !== user.uid) {
      // A different person was using this phone: don't mix their XP
      progress = cloud;
    } else {
  const done = [...new Set([...progress.done, ...cloud.done])];
  // Add up the XP for every activity in the combined list
  const total = done.reduce((sum, key) => sum + (POINTS[key.split(":")[1]] || 0), 0);
  progress = { xp: Math.max(progress.xp, cloud.xp, total), done };
    }

    localStorage.setItem("growstep-owner", user.uid);
    localStorage.setItem("growstep-progress", JSON.stringify(progress));
    ready = true;
    showProgress();
    showJourney();
    await upload();
  } catch (error) {
    console.log("Could not load:", error.code);
  }
});

// Save to the cloud every time an activity gives XP
const earn = window.completeActivity;
window.completeActivity = function (id, xp) {
  const added = earn(id, xp);
  if (added) upload();
  return added;
};
