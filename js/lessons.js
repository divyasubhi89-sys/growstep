// Button and heading words (the lesson texts themselves are in English for now)
Object.assign(TEXT.en, {
  lsMore: "More lessons", lsBack: "Back to lessons", lsCheck: "Check answers",
  lsPass: "Well done! +40 XP once a day 🎉", lsRetry: "Not yet. Read the lesson again and retry.",
  lsNote: "Lesson text is in English for now."
});
Object.assign(TEXT.ta, {
  lsMore: "மேலும் பாடங்கள்", lsBack: "பாடங்களுக்குத் திரும்பு", lsCheck: "விடைகளைச் சரிபார்",
  lsPass: "அருமை! நாளுக்கு ஒரு முறை +40 XP 🎉", lsRetry: "இன்னும் இல்லை. பாடத்தை மீண்டும் படித்து முயலுங்கள்.",
  lsNote: "பாட உரை இப்போதைக்கு ஆங்கிலத்தில் உள்ளது."
});
Object.assign(TEXT.hi, {
  lsMore: "और पाठ", lsBack: "पाठों पर वापस", lsCheck: "उत्तर जाँचें",
  lsPass: "बहुत बढ़िया! दिन में एक बार +40 XP 🎉", lsRetry: "अभी नहीं। पाठ फिर पढ़ें और दोबारा कोशिश करें।",
  lsNote: "पाठ का लेख अभी अंग्रेज़ी में है।"
});

// "right" counts options from 0
const LESSONS = [
  {
    id: "lesson-js", icon: "💻", title: "JavaScript basics",
    text: "A variable stores a value. Write let age = 20; to make one that can change. Use === to check if two values are exactly equal. A function groups steps so you can reuse them: function hello() { ... }. Use console.log() to print a value while testing.",
    quiz: [
      { q: "Which keyword creates a variable that can change?", options: ["print", "let", "loop"], right: 1 },
      { q: "Which operator checks that two values are exactly equal?", options: ["=", "=>", "==="], right: 2 },
      { q: "What does a function do?", options: ["Groups steps you can reuse", "Paints the page", "Deletes variables"], right: 0 }
    ]
  },
  {
    id: "lesson-python", icon: "🐍", title: "Python basics",
    text: "Python uses print() to show text. Indentation (spaces at the start of a line) shows which lines belong together. A list holds many items in square brackets, like fruits = [\"apple\", \"mango\"]. A line starting with # is a comment that Python ignores.",
    quiz: [
      { q: "Which function shows text on the screen?", options: ["show()", "echo()", "print()"], right: 2 },
      { q: "How do you write a comment?", options: ["# my note", "// my note", "<!-- my note -->"], right: 0 },
      { q: "Which one is a list?", options: ["<1, 2, 3>", "[1, 2, 3]", "|1, 2, 3|"], right: 1 }
    ]
  },
  {
    id: "lesson-resume", icon: "📄", title: "Resume tips",
    text: "A fresher's resume works best on one page. Include contact details, education, projects and skills. Start project lines with action words like built or designed, and say what you achieved. Add links to your GitHub or live projects. Always check spelling.",
    quiz: [
      { q: "What is a good length for a fresher's resume?", options: ["One page", "Five pages", "Ten pages"], right: 0 },
      { q: "Which line is the strongest?", options: ["Was responsible for apps", "Built a quiz app used by 20 friends", "Did some things"], right: 1 },
      { q: "What helps employers see your work?", options: ["A long life story", "Photos of friends", "Links to GitHub or live projects"], right: 2 }
    ]
  },
  {
    id: "lesson-interview", icon: "🎤", title: "Interview tips",
    text: "Before an interview, research the company and read the job description. Practise a one-minute answer to \"Tell me about yourself\". Be ready to explain your projects: what, why and how. If you do not know something, say so honestly and explain how you would find out. End by asking one thoughtful question.",
    quiz: [
      { q: "What should you do before an interview?", options: ["Skip preparation", "Research the company", "Memorise random facts"], right: 1 },
      { q: "You do not know an answer. What is best?", options: ["Say so honestly and explain how you would find out", "Make something up", "Stay silent"], right: 0 },
      { q: "How can you end the interview well?", options: ["Check your phone", "Leave quickly", "Ask one thoughtful question"], right: 2 }
    ]
  }
];

// The lesson page
const lessonPage = document.createElement("section");
lessonPage.id = "lesson";
lessonPage.className = "screen";
lessonPage.style.paddingBottom = "110px";
document.body.appendChild(lessonPage);
PAGES.push("lesson");

function openLesson(lesson) {
  lessonPage.textContent = "";
  const add = function (tag, text, key) {
    const element = document.createElement(tag);
    if (key) element.dataset.text = key;
    if (text) element.textContent = text;
    lessonPage.appendChild(element);
    return element;
  };

  add("h2", lesson.icon + " " + lesson.title);
  add("p", lesson.text);
  add("small", null, "lsNote");

  lesson.quiz.forEach(function (item, number) {
    add("p", item.q).style.fontWeight = "700";
    item.options.forEach(function (option, index) {
      const label = document.createElement("label");
      const input = document.createElement("input");
      input.type = "radio";
      input.name = "ls" + number;
      input.value = index;
      label.append(input, " " + option);
      lessonPage.appendChild(label);
    });
  });

  const check = add("button", null, "lsCheck");
  const result = add("p");
  const back = add("button", null, "lsBack");
  back.className = "choice";

  check.addEventListener("click", function () {
    const passed = lesson.quiz.every(function (item, number) {
      const chosen = lessonPage.querySelector('input[name="ls' + number + '"]:checked');
      return chosen && Number(chosen.value) === item.right;
    });
    result.dataset.text = passed ? "lsPass" : "lsRetry";
    if (passed && completeActivity(lesson.id, 40)) showJourney();
    setLanguage(document.documentElement.lang);
  });
  back.addEventListener("click", () => showScreen("learn"));

  setLanguage(document.documentElement.lang);
  showScreen("lesson");
  window.scrollTo(0, 0);
}

// Add the list of lessons to the Learn page
const learnPage = document.getElementById("learn");
const heading = document.createElement("h2");
heading.dataset.text = "lsMore";
learnPage.appendChild(heading);
LESSONS.forEach(function (lesson) {
  const button = document.createElement("button");
  button.className = "choice";
  button.textContent = lesson.icon + " " + lesson.title;
  button.addEventListener("click", () => openLesson(lesson));
  learnPage.appendChild(button);
});

// Weekly report: count every "lesson-..." as a lesson
POINTS["lesson-js"] = POINTS["lesson-python"] = POINTS["lesson-resume"] = POINTS["lesson-interview"] = 40;
weekSummary = function () {
  const sum = { activeDays: 0, weekXp: 0, lessons: 0, habits: 0, walks: 0, games: 0 };
  for (let back = 0; back < 7; back++) {
    const day = new Date();
    day.setDate(day.getDate() - back);
    const start = day.toDateString() + ":";
    const ids = progress.done
      .filter((key) => key.startsWith(start))
      .map((key) => key.slice(start.length))
      .filter((id) => POINTS[id]);
    if (ids.length) sum.activeDays++;
    ids.forEach(function (id) {
      sum.weekXp += POINTS[id];
      if (id.startsWith("lesson-")) sum.lessons++;
      else if (id === "riddle" || id === "rather") sum.games++;
      else sum.habits++;
      if (id === "walk") sum.walks++;
    });
  }
  return sum;
};

setLanguage(document.documentElement.lang);
