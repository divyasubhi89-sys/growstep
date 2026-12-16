// Backup and restore: save your data to a file, and load it back on this or another phone.
(function () {
  Object.assign(TEXT.en, {
    bkTitle: "Backup",
    bkBody: "Save your XP, health, money and goals to a file, and load it back later. The file is not encrypted and has your private records, so keep it safe.",
    bkSave: "Download backup", bkLoad: "Load a backup file",
    bkSure: "Tap again to replace my data",
    bkReady: "This backup file looks right. Loading it replaces the data on this phone.",
    bkBad: "That file is not a GrowStep backup, or it is damaged. Nothing was changed.",
    bkEmpty: "There is nothing to back up yet."
  });
  Object.assign(TEXT.ta, {
    bkTitle: "காப்புப்பிரதி",
    bkBody: "உங்கள் XP, ஆரோக்கியம், பணம், இலக்குகளை ஒரு கோப்பாகச் சேமித்து, பின்னர் மீண்டும் ஏற்றலாம். கோப்பு encrypt செய்யப்படவில்லை; உங்கள் தனிப்பட்ட பதிவுகள் இருக்கும், எனவே பத்திரமாக வைத்திருங்கள்.",
    bkSave: "காப்புப்பிரதியைப் பதிவிறக்கு", bkLoad: "காப்புப்பிரதிக் கோப்பை ஏற்று",
    bkSure: "என் தரவை மாற்ற மீண்டும் தட்டவும்",
    bkReady: "இந்தக் காப்புப்பிரதிக் கோப்பு சரியாக உள்ளது. ஏற்றினால் இந்தத் தொலைபேசியில் உள்ள தரவு மாறும்.",
    bkBad: "இது GrowStep காப்புப்பிரதி இல்லை, அல்லது சேதமடைந்துள்ளது. எதுவும் மாற்றப்படவில்லை.",
    bkEmpty: "காப்புப்பிரதி எடுக்க இன்னும் எதுவும் இல்லை."
  });
  Object.assign(TEXT.hi, {
    bkTitle: "बैकअप",
    bkBody: "अपना XP, सेहत, पैसे और लक्ष्य एक फ़ाइल में सेव करें और बाद में वापस लोड करें। फ़ाइल encrypted नहीं है और उसमें आपके निजी रिकॉर्ड हैं, इसलिए उसे संभालकर रखें।",
    bkSave: "बैकअप डाउनलोड करें", bkLoad: "बैकअप फ़ाइल लोड करें",
    bkSure: "मेरा डेटा बदलने के लिए फिर दबाएँ",
    bkReady: "यह बैकअप फ़ाइल सही लगती है। लोड करने पर इस फ़ोन का डेटा बदल जाएगा।",
    bkBad: "यह GrowStep का बैकअप नहीं है, या खराब है। कुछ नहीं बदला।",
    bkEmpty: "अभी बैकअप के लिए कुछ नहीं है।"
  });

  const LANGUAGES = ["en", "ta", "hi"];
  const isObject = (v) => v !== null && typeof v === "object" && !Array.isArray(v);
  const isNumber = (v) => typeof v === "number" && Number.isFinite(v);
  const isText = (v, max) => typeof v === "string" && v.length <= max;

  // Only these keys are ever saved or loaded. Each has a check for the shape of its data.
  const CHECKS = {
    "growstep-progress": (v) => isObject(v) && isNumber(v.xp) && v.xp >= 0 && v.xp <= 10000000 &&
      Array.isArray(v.done) && v.done.length <= 20000 && v.done.every((s) => isText(s, 80)),
    "growstep-health": (v) => isObject(v) && isObject(v.water) &&
      Object.values(v.water).every(isNumber) &&
      Array.isArray(v.weights) && v.weights.every((w) => isObject(w) && isText(w.date, 20) && isNumber(w.kg)),
    "growstep-money": (v) => isObject(v) && Array.isArray(v.items) && (v.budget === undefined || isNumber(v.budget)) &&
      v.items.every((i) => isObject(i) && isText(i.date, 12) && isNumber(i.amount) &&
        (i.type === "income" || i.type === "expense") && isText(i.cat, 20)),
    "growstep-goals": (v) => isObject(v) && Array.isArray(v.items) && v.items.length <= 10 &&
      v.items.every((g) => isObject(g) && isText(g.name, 30) && isNumber(g.target) && isNumber(g.saved) && isText(String(g.id), 40)),
    "growstep-petcare": (v) => isObject(v) && Array.isArray(v.days) && v.days.length <= 60 && v.days.every((s) => isText(s, 20)),
    "growstep-language": (v) => LANGUAGES.includes(v)
  };
  const KEYS = Object.keys(CHECKS);

  // Make the backup file's contents from what is saved on this phone
  function buildBackup(storage) {
    const data = {};
    KEYS.forEach(function (key) {
      const raw = storage.getItem(key);
      if (raw === null) return;
      try {
        const value = key === "growstep-language" ? raw : JSON.parse(raw);
        if (CHECKS[key](value)) data[key] = value;
      } catch (error) {
        // skip data that cannot be read
      }
    });
    return { app: "growstep", version: 1, savedOn: new Date().toISOString(), data: data };
  }

  // Check a file's text. Returns { ok: true, data } or { ok: false }. Never trusts the file.
  function readBackup(text) {
    if (typeof text !== "string" || text.length > 2000000) return { ok: false };
    let file;
    try {
      file = JSON.parse(text);
    } catch (error) {
      return { ok: false };
    }
    if (!isObject(file) || file.app !== "growstep" || file.version !== 1 || !isObject(file.data)) return { ok: false };
    const data = {};
    for (const key of KEYS) {
      if (!Object.prototype.hasOwnProperty.call(file.data, key)) continue;
      if (!CHECKS[key](file.data[key])) return { ok: false };
      data[key] = file.data[key];
    }
    return Object.keys(data).length ? { ok: true, data: data } : { ok: false };
  }

  function applyBackup(data, storage) {
    KEYS.forEach(function (key) {
      if (!Object.prototype.hasOwnProperty.call(data, key)) return;
      storage.setItem(key, key === "growstep-language" ? data[key] : JSON.stringify(data[key]));
    });
  }

  window.GrowBackup = { buildBackup: buildBackup, readBackup: readBackup, applyBackup: applyBackup, keys: KEYS };

  // The buttons live on the Settings page, which is created after this file runs
  if (typeof document.addEventListener !== "function") return;
  document.addEventListener("DOMContentLoaded", function () {
    const page = document.getElementById("settings");
    if (!page) return;
    const make = function (tag, key) {
      const element = document.createElement(tag);
      if (key) element.dataset.text = key;
      return element;
    };
    const refresh = () => setLanguage(document.documentElement.lang);

    const section = make("div");
    section.style.cssText = "display:flex;flex-direction:column;gap:12px";
    const saveButton = make("button", "bkSave");
    saveButton.className = "choice";
    const loadButton = make("button", "bkLoad");
    loadButton.className = "choice";
    const file = make("input");
    file.type = "file";
    file.accept = ".json,application/json";
    file.style.display = "none";
    const message = make("p");
    section.append(make("b", "bkTitle"), make("small", "bkBody"), saveButton, loadButton, file, message);
    page.insertBefore(section, document.getElementById("stHome"));

    let pending = null;
    const say = function (key) {
      if (key) message.dataset.text = key;
      else { delete message.dataset.text; message.textContent = ""; }
      refresh();
    };

    saveButton.addEventListener("click", function () {
      const backup = buildBackup(localStorage);
      if (!Object.keys(backup.data).length) return say("bkEmpty");
      const blob = new Blob([JSON.stringify(backup)], { type: "application/json" });
      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = "growstep-backup-" + new Date().toISOString().slice(0, 10) + ".json";
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 1000);
      say(null);
    });

    loadButton.addEventListener("click", function () {
      if (!pending) return file.click();
      applyBackup(pending, localStorage);
      location.reload();
    });

    file.addEventListener("change", async function () {
      pending = null;
      loadButton.dataset.text = "bkLoad";
      const chosen = file.files && file.files[0];
      file.value = "";
      if (!chosen) return;
      const result = readBackup(chosen.size > 2000000 ? null : await chosen.text());
      if (!result.ok) return say("bkBad");
      pending = result.data;
      loadButton.dataset.text = "bkSure";
      say("bkReady");
    });
  });
})();
