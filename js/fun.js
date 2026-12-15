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
Object.assign(TEXT.en, {
  p1: "What has hands but cannot clap?", p2: "What has teeth but cannot bite?",
  p3: "What has one eye but cannot see?", p4: "What goes up but never comes down?",
  p5: "What has a neck but no head?", p6: "What follows you in sunlight but disappears in the dark?",
  p7: "What has four legs but cannot walk?", p8: "The more you take, the more you leave behind. What are they?",
  oClock: "Clock", oChair: "Chair", oComb: "Comb", oSpoon: "Spoon",
  oNeedle: "Needle", oBall: "Ball", oAge: "Age", oRain: "Rain",
  oBottle: "Bottle", oPlate: "Plate", oShadow: "Shadow", oShoe: "Shoe",
  oTable: "Table", oDog: "Dog", oSteps: "Footsteps", oCoins: "Coins"
});
Object.assign(TEXT.ta, {
  p1: "கைகள் உண்டு, ஆனால் தட்ட முடியாது. அது என்ன?", p2: "பற்கள் உண்டு, ஆனால் கடிக்காது. அது என்ன?",
  p3: "ஒரு கண் உண்டு, ஆனால் பார்க்காது. அது என்ன?", p4: "ஏறிக்கொண்டே போகும், இறங்கவே இறங்காது. அது என்ன?",
  p5: "கழுத்து உண்டு, ஆனால் தலை இல்லை. அது என்ன?", p6: "வெயிலில் பின்தொடரும், இருட்டில் மறையும். அது என்ன?",
  p7: "நான்கு கால்கள் உண்டு, ஆனால் நடக்காது. அது என்ன?", p8: "எடுக்க எடுக்க பின்னால் விட்டுச் செல்வது எது?",
  oClock: "கடிகாரம்", oChair: "நாற்காலி", oComb: "சீப்பு", oSpoon: "கரண்டி",
  oNeedle: "ஊசி", oBall: "பந்து", oAge: "வயது", oRain: "மழை",
  oBottle: "பாட்டில்", oPlate: "தட்டு", oShadow: "நிழல்", oShoe: "காலணி",
  oTable: "மேசை", oDog: "நாய்", oSteps: "காலடிகள்", oCoins: "நாணயங்கள்"
});
Object.assign(TEXT.hi, {
  p1: "किसके हाथ हैं, पर वह ताली नहीं बजा सकता?", p2: "किसके दाँत हैं, पर वह काटता नहीं?",
  p3: "किसकी एक आँख है, पर वह देख नहीं सकती?", p4: "क्या है जो बढ़ती है, पर कभी घटती नहीं?",
  p5: "किसकी गर्दन है, पर सिर नहीं?", p6: "जो धूप में साथ चले और अँधेरे में गायब हो जाए, वह क्या है?",
  p7: "किसके चार पैर हैं, पर वह चल नहीं सकती?", p8: "जितने ज़्यादा लो, उतने ही पीछे छोड़ते जाओ। क्या?",
  oClock: "घड़ी", oChair: "कुर्सी", oComb: "कंघी", oSpoon: "चम्मच",
  oNeedle: "सुई", oBall: "गेंद", oAge: "उम्र", oRain: "बारिश",
  oBottle: "बोतल", oPlate: "थाली", oShadow: "परछाईं", oShoe: "जूता",
  oTable: "मेज़", oDog: "कुत्ता", oSteps: "कदम", oCoins: "सिक्के"
});

RIDDLES.push(
  { q: "p1", options: ["oClock", "oChair"], right: "oClock" },
  { q: "p2", options: ["oSpoon", "oComb"], right: "oComb" },
  { q: "p3", options: ["oNeedle", "oBall"], right: "oNeedle" },
  { q: "p4", options: ["oRain", "oAge"], right: "oAge" },
  { q: "p5", options: ["oBottle", "oPlate"], right: "oBottle" },
  { q: "p6", options: ["oShoe", "oShadow"], right: "oShadow" },
  { q: "p7", options: ["oTable", "oDog"], right: "oTable" },
  { q: "p8", options: ["oCoins", "oSteps"], right: "oSteps" }
);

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
