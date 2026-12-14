Object.assign(TEXT.en, {
  riddle: "Riddle", r1: "What has keys but cannot open locks?", r2: "What gets wetter the more it dries?",
  keyboard: "Keyboard", door: "Door", towel: "Towel", sun: "Sun",
  correct: "Correct! 🎉", wrong: "Try again.", another: "Next riddle",
  wyr: "Would you rather...", fly: "Be able to fly", languages: "Speak every language",
  nice: "Nice choice! 😄"
});
Object.assign(TEXT.ta, {
  riddle: "விடுகதை", r1: "keys உண்டு, ஆனால் பூட்டைத் திறக்காது. அது என்ன?", r2: "துடைக்கத் துடைக்க நனையும். அது என்ன?",
  keyboard: "விசைப்பலகை", door: "கதவு", towel: "துண்டு", sun: "சூரியன்",
  correct: "சரி! 🎉", wrong: "மீண்டும் முயலுங்கள்.", another: "அடுத்த விடுகதை",
  wyr: "எதை விரும்புவீர்கள்?", fly: "பறக்கும் திறன்", languages: "எல்லா மொழிகளும் பேசும் திறன்",
  nice: "நல்ல தேர்வு! 😄"
});
Object.assign(TEXT.hi, {
  riddle: "पहेली", r1: "किसमें keys हैं, पर वह ताला नहीं खोलता?", r2: "जो पोंछते-पोंछते गीला होता जाए, वह क्या है?",
  keyboard: "कीबोर्ड", door: "दरवाज़ा", towel: "तौलिया", sun: "सूरज",
  correct: "सही! 🎉", wrong: "फिर कोशिश करें।", another: "अगली पहेली",
  wyr: "आप क्या चुनेंगे?", fly: "उड़ने की शक्ति", languages: "हर भाषा बोलना",
  nice: "बढ़िया पसंद! 😄"
});

const RIDDLES = [
  { q: "r1", options: ["door", "keyboard"], right: "keyboard" },
  { q: "r2", options: ["towel", "sun"], right: "towel" }
];
let riddleNumber = 0;

function choice(key) {
  return '<button class="choice" data-answer="' + key + '" data-text="' + key + '"></button>';
}

function reply(id, message, game) {
  document.getElementById(id).dataset.text = message;
  if (game && completeActivity(game, 10)) showJourney();
  setLanguage(document.documentElement.lang);
}

function showFun() {
  const page = document.getElementById("fun");
  const riddle = RIDDLES[riddleNumber];
  page.style.paddingBottom = "96px";
  page.innerHTML =
    '<h2 data-text="riddle"></h2><p data-text="' + riddle.q + '"></p>' +
    '<div id="answers">' + riddle.options.map(choice).join(" ") + "</div>" +
    '<p id="riddleResult"></p><button id="another" data-text="another"></button>' +
    '<h2 data-text="wyr"></h2>' +
    '<div id="rather">' + choice("fly") + " " + choice("languages") + "</div>" +
    '<p id="ratherResult"></p>';

  page.querySelectorAll("#answers button").forEach(function (button) {
    button.addEventListener("click", function () {
      const right = button.dataset.answer === riddle.right;
      reply("riddleResult", right ? "correct" : "wrong", right ? "riddle" : null);
    });
  });
  page.querySelectorAll("#rather button").forEach(function (button) {
    button.addEventListener("click", function () {
      reply("ratherResult", "nice", "rather");
    });
  });
  document.getElementById("another").addEventListener("click", function () {
    riddleNumber = (riddleNumber + 1) % RIDDLES.length;
    showFun();
  });
  setLanguage(document.documentElement.lang);
}

showFun();
