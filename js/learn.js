Object.assign(TEXT.en, {
  lessonTitle: "What is HTML?",
  lesson: "HTML builds the structure of a web page. It uses tags. <h1> makes a big heading, <p> makes a paragraph and <button> makes a button.",
  q1: "What does HTML build?", q2: "Which tag makes a paragraph?", q3: "Which tag makes a button?",
  a1: "Page structure", b1: "Phone battery",
  check: "Check answers", pass: "Well done! 🎉", retry: "Not yet. Try again."
});
Object.assign(TEXT.ta, {
  lessonTitle: "HTML என்றால் என்ன?",
  lesson: "HTML ஒரு இணையப் பக்கத்தின் கட்டமைப்பை உருவாக்குகிறது. அது tags பயன்படுத்துகிறது. <h1> பெரிய தலைப்பையும், <p> பத்தியையும், <button> பொத்தானையும் உருவாக்கும்.",
  q1: "HTML எதை உருவாக்குகிறது?", q2: "பத்தியை உருவாக்கும் tag எது?", q3: "பொத்தானை உருவாக்கும் tag எது?",
  a1: "பக்கத்தின் கட்டமைப்பு", b1: "தொலைபேசி பேட்டரி",
  check: "விடைகளைச் சரிபார்", pass: "அருமை! 🎉", retry: "இன்னும் இல்லை. மீண்டும் முயலுங்கள்."
});
Object.assign(TEXT.hi, {
  lessonTitle: "HTML क्या है?",
  lesson: "HTML वेब पेज का ढाँचा बनाता है। इसमें tags होते हैं। <h1> बड़ा शीर्षक, <p> अनुच्छेद और <button> बटन बनाता है।",
  q1: "HTML क्या बनाता है?", q2: "कौन-सा tag अनुच्छेद बनाता है?", q3: "कौन-सा tag बटन बनाता है?",
  a1: "पेज का ढाँचा", b1: "फ़ोन की बैटरी",
  check: "उत्तर जाँचें", pass: "बहुत बढ़िया! 🎉", retry: "अभी नहीं। फिर कोशिश करें।"
});

const QUIZ = [
  { q: "q1", options: ["b1", "a1"], right: 1 },
  { q: "q2", options: ["<p>", "<h1>"], right: 0 },
  { q: "q3", options: ["<h1>", "<button>"], right: 1 }
];

function safe(text) {
  return text.replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function showLearn() {
  const page = document.getElementById("learn");
  page.style.paddingBottom = "96px";
  let html = '<h2 data-text="lessonTitle"></h2><p data-text="lesson"></p>';

  QUIZ.forEach(function (item) {
    html += '<p><b data-text="' + item.q + '"></b></p>';
    item.options.forEach(function (option, j) {
      const label = TEXT.en[option]
        ? '<span data-text="' + option + '"></span>'
        : safe(option);
      html += '<label><input type="radio" name="' + item.q +
        '" value="' + j + '"> ' + label + "</label>";
    });
  });

  page.innerHTML = html + '<button id="check" data-text="check"></button><p id="result"></p>';

  document.getElementById("check").addEventListener("click", function () {
    const passed = QUIZ.every(function (item) {
      const chosen = page.querySelector('input[name="' + item.q + '"]:checked');
      return chosen && Number(chosen.value) === item.right;
    });
    const result = document.getElementById("result");
    result.dataset.text = passed ? "pass" : "retry";
    if (passed && completeActivity("lesson-html", 40)) {
      showJourney();
    }
    setLanguage(document.documentElement.lang);
  });
  setLanguage(document.documentElement.lang);
}

showLearn();
