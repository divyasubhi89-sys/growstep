// A richer splash screen and welcome screen. Needs lang.js and app.js to load first.
Object.assign(TEXT.en, {
  splashTag: "Learn better. Live healthier. Feel happier.",
  introOne: "Learn something new every day",
  introTwo: "Take care of your health",
  introThree: "Grow a plant as you grow"
});
Object.assign(TEXT.ta, {
  splashTag: "நன்றாகக் கற்றுக்கொள்ளுங்கள். ஆரோக்கியமாக வாழுங்கள். மகிழ்ச்சியாக இருங்கள்.",
  introOne: "ஒவ்வொரு நாளும் புதிதாகக் கற்றுக்கொள்ளுங்கள்",
  introTwo: "உங்கள் உடல்நலத்தைக் கவனியுங்கள்",
  introThree: "நீங்கள் வளரும்போது உங்கள் செடியும் வளரும்"
});
Object.assign(TEXT.hi, {
  splashTag: "बेहतर सीखें। स्वस्थ रहें। खुश रहें।",
  introOne: "हर दिन कुछ नया सीखें",
  introTwo: "अपनी सेहत का ध्यान रखें",
  introThree: "आप बढ़ें, आपका पौधा भी बढ़े"
});

// Styles for the new parts
const introStyle = document.createElement("style");
introStyle.textContent = `
  #splash, #welcome { position: relative; overflow: hidden; }
  #splash > *, #welcome > * { position: relative; z-index: 1; }
  #splash > .bubbles { position: absolute; inset: 0; z-index: 0; pointer-events: none; }
  #splash h1 {
    font-size: 50px;
    background: linear-gradient(90deg, #7a5af8, #ff6fb0, #5bc0ff);
    -webkit-background-clip: text; background-clip: text; color: transparent;
  }
  #splash .sprout { font-size: 120px; animation: pulse 1.6s ease-in-out infinite; }
  @keyframes pulse { 50% { transform: scale(1.12); } }
  .splash-tag { max-width: 290px; margin: 0 auto; font-size: 17px; line-height: 1.5; }
  .loader { width: 200px; height: 10px; margin: 16px auto 0; border-radius: 999px; background: rgba(122, 90, 248, 0.18); overflow: hidden; }
  .loader i { display: block; height: 100%; width: 0; border-radius: 999px; background: linear-gradient(90deg, #5bc0ff, #7a5af8, #ff6fb0); animation: fill 1.9s ease-out forwards; }
  @keyframes fill { to { width: 100%; } }
  .bubble {
    position: absolute; bottom: -90px; border-radius: 50%;
    background: radial-gradient(circle at 30% 30%, rgba(255, 255, 255, 0.95), rgba(122, 90, 248, 0.25));
    animation: rise linear infinite;
  }
  @keyframes rise { to { transform: translateY(-115vh); opacity: 0.3; } }
  .feature {
    display: flex; align-items: center; gap: 14px; text-align: left;
    background: #fff; color: #3a2a78; font-weight: 500;
    padding: 20px; border-radius: 28px;
    box-shadow: 0 10px 26px rgba(122, 90, 248, 0.14);
    animation: pop 0.5s ease both;
  }
  .feature b { font-size: 34px; }
  @keyframes pop { from { opacity: 0; transform: translateY(16px) scale(0.96); } to { opacity: 1; transform: none; } }
  @media (prefers-reduced-motion: reduce) {
    .bubble, #splash .sprout, .loader i, .feature { animation: none; }
    .loader i { width: 100%; }
  }`;
document.head.appendChild(introStyle);

// Splash screen: bubbles, tagline and loading bar
const introSplash = document.getElementById("splash");
const bubbles = document.createElement("div");
bubbles.className = "bubbles";
[[60, 8, 9, 0], [34, 22, 7, 1.5], [78, 38, 11, 0.8], [26, 55, 8, 2.4], [52, 70, 10, 0.3], [40, 86, 7.5, 1.9], [20, 46, 12, 3.2]]
  .forEach(function (b) {
    const bubble = document.createElement("span");
    bubble.className = "bubble";
    bubble.style.cssText = "width:" + b[0] + "px;height:" + b[0] + "px;left:" + b[1] + "%;animation-duration:" + b[2] + "s;animation-delay:" + b[3] + "s";
    bubbles.appendChild(bubble);
  });
const tagline = document.createElement("p");
tagline.className = "splash-tag";
tagline.dataset.text = "splashTag";
const loader = document.createElement("div");
loader.className = "loader";
loader.appendChild(document.createElement("i"));
introSplash.append(bubbles, tagline, loader);

// Welcome screen: three feature cards before the Continue button
const introWelcome = document.getElementById("welcome");
const continueButton = introWelcome.querySelector("button");
[["📚", "introOne"], ["💧", "introTwo"], ["🪴", "introThree"]].forEach(function (item, index) {
  const card = document.createElement("div");
  card.className = "feature";
  card.style.animationDelay = 0.2 + index * 0.25 + "s";
  const icon = document.createElement("b");
  icon.textContent = item[0];
  const words = document.createElement("span");
  words.dataset.text = item[1];
  card.append(icon, words);
  introWelcome.insertBefore(card, continueButton);
});

setLanguage(document.documentElement.lang);

// Open the link with ?welcome=1 to preview the Welcome screen. Nothing is deleted.
if (location.search.includes("welcome=1")) {
  setTimeout(function () { showScreen("welcome"); }, 2100);
}
