// GrowPet care: water your plant once a day, see how it feels, and collect garden friends from badges.
(function () {
  Object.assign(TEXT.en, {
    careWater: "Water your plant (+5 XP)", careWatered: "Watered today 💧",
    careHappy: "Your plant is happy today. 😊",
    careThirsty: "Your plant is thirsty. A drink would help! 💧",
    careSleepy: "Your plant missed you. A drink today will perk it up. 🌤️",
    careGarden: "Your garden", careGardenEmpty: "Earn badges to bring friends to your garden."
  });
  Object.assign(TEXT.ta, {
    careWater: "செடிக்குத் தண்ணீர் ஊற்று (+5 XP)", careWatered: "இன்று தண்ணீர் ஊற்றியாச்சு 💧",
    careHappy: "உங்கள் செடி இன்று மகிழ்ச்சியாக இருக்கிறது. 😊",
    careThirsty: "உங்கள் செடிக்குத் தாகம். கொஞ்சம் தண்ணீர் ஊற்றுங்கள்! 💧",
    careSleepy: "உங்கள் செடி உங்களைத் தேடியது. இன்று தண்ணீர் ஊற்றினால் புத்துணர்ச்சி பெறும். 🌤️",
    careGarden: "உங்கள் தோட்டம்", careGardenEmpty: "பதக்கங்களைப் பெற்றால் தோட்டத்துக்கு நண்பர்கள் வருவார்கள்."
  });
  Object.assign(TEXT.hi, {
    careWater: "पौधे को पानी दें (+5 XP)", careWatered: "आज पानी दे दिया 💧",
    careHappy: "आपका पौधा आज खुश है। 😊",
    careThirsty: "आपके पौधे को प्यास लगी है। थोड़ा पानी दें! 💧",
    careSleepy: "आपके पौधे को आपकी याद आई। आज पानी देने से वह फिर खिल उठेगा। 🌤️",
    careGarden: "आपका बगीचा", careGardenEmpty: "बैज जीतें, बगीचे में दोस्त आएँगे।"
  });

  // Watering counts for the weekly report and for syncing XP between phones
  if (typeof POINTS !== "undefined") POINTS["pet-water"] = 5;

  const KEY = "growstep-petcare";
  let care = { days: [] };
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    if (saved && Array.isArray(saved.days)) care = saved;
  } catch (error) {
    console.log("Could not read pet care data");
  }

  function dayText(back) {
    const date = new Date();
    date.setDate(date.getDate() - back);
    return date.toDateString();
  }

  function wateredToday() {
    return care.days.includes(dayText(0));
  }

  // happy: watered today. thirsty: new, or watered yesterday. sleepy: missed more than a day.
  function careMood() {
    if (wateredToday()) return "happy";
    if (!care.days.length || care.days.includes(dayText(1))) return "thirsty";
    return "sleepy";
  }

  function waterPet() {
    if (wateredToday()) return false;
    care.days.push(dayText(0));
    care.days = care.days.slice(-60);
    localStorage.setItem(KEY, JSON.stringify(care));
    completeActivity("pet-water", 5);
    showPet();
    return true;
  }

  // One garden friend for each badge you have unlocked
  const FRIENDS = {
    bFirst: "🌼", bStreak3: "🦋", bStreak7: "⭐", bScholar: "🐝",
    bAll: "🌈", bPlayer: "🐞", bLevel3: "🍎", bTree: "🐦"
  };

  function gardenFriends() {
    if (typeof BADGES === "undefined") return [];
    const info = { items: activityList(), streak: streaks() };
    return BADGES.filter((badge) => FRIENDS[badge.name] && badge.test(info))
      .map((badge) => FRIENDS[badge.name]);
  }

  const showPetBefore = showPet;
  showPet = function () {
    showPetBefore();
    const page = document.getElementById("pet");
    page.style.paddingBottom = "110px";
    const make = function (tag, key) {
      const element = document.createElement(tag);
      if (key) element.dataset.text = key;
      return element;
    };

    const mood = careMood();
    page.append(make("p", { happy: "careHappy", thirsty: "careThirsty", sleepy: "careSleepy" }[mood]));

    const button = make("button", wateredToday() ? "careWatered" : "careWater");
    button.disabled = wateredToday();
    button.addEventListener("click", waterPet);
    page.append(button);

    page.append(make("b", "careGarden"));
    const friends = gardenFriends();
    if (friends.length) {
      const row = document.createElement("div");
      row.style.fontSize = "34px";
      row.textContent = friends.join(" ");
      page.append(row);
    } else {
      page.append(make("small", "careGardenEmpty"));
    }
    setLanguage(document.documentElement.lang);
  };

  window.GrowCare = { careMood: careMood, waterPet: waterPet, gardenFriends: gardenFriends, state: () => care };
  showProgress();
})();
