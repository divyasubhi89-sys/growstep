// Adds a small description under each Home card
Object.assign(TEXT.en, {
  hintLearn: "Lessons and quizzes", hintJourney: "Daily tasks that give XP",
  hintFun: "Riddles and games", hintPet: "Watch your plant grow",
  hintReport: "Your week at a glance", hintFuture: "Letters to your future self",
  hintHealth: "Water and weight", hintMoney: "Income, spending, budget",
  hintAccount: "Log in to save XP"
});
Object.assign(TEXT.ta, {
  hintLearn: "பாடங்கள், வினாடி வினா", hintJourney: "XP தரும் தினசரி செயல்கள்",
  hintFun: "விடுகதை, விளையாட்டுகள்", hintPet: "உங்கள் செடி வளர்வதைப் பாருங்கள்",
  hintReport: "இந்த வாரத்தின் சுருக்கம்", hintFuture: "எதிர்கால உங்களுக்குக் கடிதங்கள்",
  hintHealth: "தண்ணீர், எடை பதிவு", hintMoney: "வருமானம், செலவு, பட்ஜெட்",
  hintAccount: "XP சேமிக்க உள்நுழையுங்கள்"
});
Object.assign(TEXT.hi, {
  hintLearn: "पाठ और क्विज़", hintJourney: "रोज़ के काम, XP पाएँ",
  hintFun: "पहेलियाँ और खेल", hintPet: "अपना पौधा बढ़ते देखें",
  hintReport: "हफ़्ते की झलक", hintFuture: "भविष्य के आपको पत्र",
  hintHealth: "पानी और वज़न", hintMoney: "आमदनी, खर्च, बजट",
  hintAccount: "XP सेव करने के लिए लॉग इन"
});

const names = {
  learn: "hintLearn", journey: "hintJourney", fun: "hintFun", pet: "hintPet",
  report: "hintReport", future: "hintFuture", health: "hintHealth",
  money: "hintMoney", account: "hintAccount"
};

document.querySelectorAll("#home .card").forEach(function (card) {
  const label = card.querySelector("span");
  const name = card.dataset.go || (label && label.dataset.text);
  if (!names[name]) return;
  const hint = document.createElement("small");
  hint.className = "hint";
  hint.dataset.text = names[name];
  card.appendChild(hint);
});

setLanguage(document.documentElement.lang);
