// A big content pack: 12 more lessons and a flashcard deck. Needs lessons.js and report.js first.
Object.assign(TEXT.en, {
  packCS: "Computer science", packSkills: "Skills and aptitude", packLife: "Life and knowledge",
  fcTitle: "Flashcards", fcTap: "Tap the card to flip it", fcNext: "Next card", fcShuffle: "Shuffle",
  fcBack: "Back to lessons", fcCount: "Card", fcDone: "10 cards reviewed! +10 XP once a day 🎉",
  fcNote: "Cards are in English for now."
});
Object.assign(TEXT.ta, {
  packCS: "கணினி அறிவியல்", packSkills: "திறன்களும் திறனறிவும்", packLife: "வாழ்க்கையும் பொது அறிவும்",
  fcTitle: "நினைவு அட்டைகள்", fcTap: "அட்டையைத் தட்டித் திருப்புங்கள்", fcNext: "அடுத்த அட்டை", fcShuffle: "கலக்கு",
  fcBack: "பாடங்களுக்குத் திரும்பு", fcCount: "அட்டை", fcDone: "10 அட்டைகள் பார்த்தாயிற்று! நாளுக்கு ஒரு முறை +10 XP 🎉",
  fcNote: "அட்டைகள் இப்போதைக்கு ஆங்கிலத்தில் உள்ளன."
});
Object.assign(TEXT.hi, {
  packCS: "कंप्यूटर साइंस", packSkills: "कौशल और अभिक्षमता", packLife: "जीवन और सामान्य ज्ञान",
  fcTitle: "फ़्लैशकार्ड", fcTap: "कार्ड पलटने के लिए दबाएँ", fcNext: "अगला कार्ड", fcShuffle: "मिलाएँ",
  fcBack: "पाठों पर वापस", fcCount: "कार्ड", fcDone: "10 कार्ड देख लिए! दिन में एक बार +10 XP 🎉",
  fcNote: "कार्ड अभी अंग्रेज़ी में हैं।"
});

const PACK = [
  { group: "packCS", items: [
    { id: "lesson-git", icon: "🌿", title: "Git and GitHub",
      text: "Git saves versions of your project. A commit is a saved snapshot with a message. A repository, or repo, holds your project and its history. GitHub stores repos online so you can share them and work with others. A branch lets you try changes without touching the main version.",
      quiz: [
        { q: "What is a commit?", options: ["A website address", "A saved snapshot of your project", "A programming language"], right: 1 },
        { q: "What does GitHub do?", options: ["Edits photos", "Plays music", "Stores repositories online"], right: 2 },
        { q: "Why use a branch?", options: ["To try changes without touching the main version", "To delete the repository", "To speed up the internet"], right: 0 }
      ] },
    { id: "lesson-sql", icon: "🗄️", title: "SQL basics",
      text: "SQL is used to work with data in tables. SELECT reads data, INSERT adds a row, UPDATE changes rows and DELETE removes rows. WHERE filters which rows are used. Example: SELECT name FROM students WHERE age > 18;",
      quiz: [
        { q: "Which command reads data?", options: ["SELECT", "INSERT", "DROP"], right: 0 },
        { q: "What does WHERE do?", options: ["Closes the database", "Filters which rows are used", "Creates a table"], right: 1 },
        { q: "Which command adds a new row?", options: ["UPDATE", "DELETE", "INSERT"], right: 2 }
      ] },
    { id: "lesson-ds", icon: "📚", title: "Data structures",
      text: "An array stores items in order, and you reach each one by its position, called an index, which usually starts at 0. A stack works last in, first out, like a pile of plates. A queue works first in, first out, like people waiting in line. Choosing the right structure makes programs simpler and faster.",
      quiz: [
        { q: "Which structure is last in, first out?", options: ["Queue", "Stack", "Array"], right: 1 },
        { q: "In most languages, the first item of an array has index:", options: ["0", "1", "-1"], right: 0 },
        { q: "A queue is like:", options: ["A pile of plates", "A mirror", "A line of people waiting"], right: 2 }
      ] },
    { id: "lesson-net", icon: "🌐", title: "How the internet works",
      text: "Your device asks a server for a web page using HTTP, or HTTPS when the connection is secure. A domain name like example.com is turned into an IP address by DNS. Your browser then shows the page it receives. HTTPS encrypts the connection so others cannot read it.",
      quiz: [
        { q: "What turns a domain name into an IP address?", options: ["DNS", "CSS", "SQL"], right: 0 },
        { q: "Which is the secure version of HTTP?", options: ["FTP", "HTTPS", "SMTP"], right: 1 },
        { q: "What does a browser do?", options: ["Makes the internet faster", "Stores passwords forever", "Shows the page it receives from a server"], right: 2 }
      ] },
    { id: "lesson-security", icon: "🔐", title: "Online safety",
      text: "Use a long, unique password for each account. Turn on two-step verification when it is offered. Be careful with links and attachments in unexpected messages, because phishing tricks people into giving away private information. Keep your phone and apps updated.",
      quiz: [
        { q: "What is a good password habit?", options: ["Use one password everywhere", "Use a long, unique password for each account", "Share it with a friend"], right: 1 },
        { q: "What is phishing?", options: ["A trick to get your private information", "A fast internet plan", "A type of antivirus"], right: 0 },
        { q: "What adds an extra layer of login safety?", options: ["A shorter password", "Turning off updates", "Two-step verification"], right: 2 }
      ] }
  ] },
  { group: "packSkills", items: [
    { id: "lesson-percent", icon: "➗", title: "Percentages",
      text: "A percentage means out of 100. To find 20% of 150, multiply 150 by 20 and divide by 100, which gives 30. To increase a number by 10%, multiply it by 1.10. Percentages help with discounts, marks and interest.",
      quiz: [
        { q: "What is 20% of 150?", options: ["20", "30", "15"], right: 1 },
        { q: "To increase a value by 10%, multiply by:", options: ["0.10", "10", "1.10"], right: 2 },
        { q: "Percent means out of:", options: ["100", "10", "1000"], right: 0 }
      ] },
    { id: "lesson-comm", icon: "💬", title: "Communication skills",
      text: "Good communication starts with listening. Speak clearly and keep your message short. Use polite words and a calm tone, even when you disagree. In emails, write a clear subject line and end with what you need next.",
      quiz: [
        { q: "Good communication starts with:", options: ["Speaking loudly", "Listening", "Interrupting"], right: 1 },
        { q: "A good email subject line is:", options: ["Empty", "Hi", "Clear about the topic"], right: 2 },
        { q: "When you disagree, it is best to:", options: ["Stay calm and polite", "Shout", "Stop talking forever"], right: 0 }
      ] },
    { id: "lesson-time", icon: "⏰", title: "Time management",
      text: "Write down your tasks and choose the two or three most important ones for today. Break big tasks into small steps. Work in short focused blocks, for example 25 minutes, then take a short break. Keep your phone away while you focus.",
      quiz: [
        { q: "How many top tasks should you choose for today?", options: ["All twenty", "Two or three important ones", "None"], right: 1 },
        { q: "How can you handle a big task?", options: ["Wait until the last day", "Ignore it", "Break it into small steps"], right: 2 },
        { q: "A common focus block is:", options: ["25 minutes", "5 hours", "10 seconds"], right: 0 }
      ] },
    { id: "lesson-english", icon: "✍️", title: "English grammar tips",
      text: "A sentence needs a subject and a verb. Use a before consonant sounds and an before vowel sounds, like an apple. Their shows ownership, there shows place, and they're means they are. Reading short texts every day builds your vocabulary.",
      quiz: [
        { q: "Which is correct?", options: ["a apple", "an apple", "an banana"], right: 1 },
        { q: "They're means:", options: ["They are", "Their own", "Over there"], right: 0 },
        { q: "Which word shows ownership?", options: ["There", "They're", "Their"], right: 2 }
      ] }
  ] },
  { group: "packLife", items: [
    { id: "lesson-moneybasics", icon: "💰", title: "Money basics",
      text: "A budget is a plan for your money. A simple rule is 50-30-20: about half for needs, 30% for wants and 20% for savings. Pay yourself first by saving as soon as you get money. An emergency fund covers surprises.",
      quiz: [
        { q: "In the 50-30-20 rule, how much goes to savings?", options: ["50%", "30%", "20%"], right: 2 },
        { q: "What is a budget?", options: ["A plan for your money", "A bank loan", "A type of coin"], right: 0 },
        { q: "Pay yourself first means:", options: ["Spend first, save later", "Save as soon as you get money", "Never save"], right: 1 }
      ] },
    { id: "lesson-health", icon: "🥗", title: "Healthy habits",
      text: "Sleep, water and movement support your energy and mood. Most adults need about 7 to 9 hours of sleep. Short walks and stretching during study breaks help. If you are worried about your health, talk to a doctor.",
      quiz: [
        { q: "Most adults need about how many hours of sleep?", options: ["3 to 4", "7 to 9", "12 to 14"], right: 1 },
        { q: "Who should you ask about health worries?", options: ["A random video", "Nobody", "A doctor"], right: 2 },
        { q: "What helps during study breaks?", options: ["Short walks and stretching", "Skipping meals", "Staying awake all night"], right: 0 }
      ] },
    { id: "lesson-gk", icon: "🌍", title: "General knowledge: India",
      text: "India's capital is New Delhi. The Constitution of India came into force on 26 January 1950, which is celebrated as Republic Day. Independence Day is on 15 August. The Ganga is one of the country's most important rivers.",
      quiz: [
        { q: "What is the capital of India?", options: ["Mumbai", "New Delhi", "Chennai"], right: 1 },
        { q: "When is Republic Day?", options: ["15 August", "2 October", "26 January"], right: 2 },
        { q: "When is Independence Day?", options: ["15 August", "26 January", "14 November"], right: 0 }
      ] }
  ] }
];

// Add the lessons to the Learn page, in groups
PACK.forEach(function (group) {
  const packHeading = document.createElement("h2");
  packHeading.dataset.text = group.group;
  learnPage.appendChild(packHeading);
  group.items.forEach(function (lesson) {
    POINTS[lesson.id] = 40; // so the weekly report counts it
    const packButton = document.createElement("button");
    packButton.className = "choice";
    packButton.textContent = lesson.icon + " " + lesson.title;
    packButton.addEventListener("click", () => openLesson(lesson));
    learnPage.appendChild(packButton);
  });
});

// Flashcards
const CARDS = [
  ["HTML", "The structure of a web page"], ["CSS", "The style and layout of a web page"],
  ["JavaScript", "The language that makes web pages interactive"], ["Variable", "A named place that stores a value"],
  ["Function", "A reusable group of steps"], ["Array", "An ordered list of items"],
  ["Loop", "Repeats steps again and again"], ["Bug", "A mistake in a program"],
  ["Algorithm", "A step-by-step way to solve a problem"], ["Database", "An organised collection of data"],
  ["API", "A way for programs to talk to each other"], ["Server", "A computer that sends pages or data to others"],
  ["Browser", "An app for viewing web pages"], ["Encryption", "Scrambling data so only the right key can read it"],
  ["Phishing", "A trick to steal private information"], ["Firewall", "Blocks unwanted network traffic"],
  ["Commit", "A saved snapshot in Git"], ["Budget", "A plan for your money"],
  ["Interest", "Extra money paid for borrowing, or earned by saving"], ["Resume", "A short document about your education, skills and projects"]
];
POINTS.flashcards = 10;

const flashPage = document.createElement("section");
flashPage.id = "flash";
flashPage.className = "screen";
flashPage.style.paddingBottom = "110px";
document.body.appendChild(flashPage);
PAGES.push("flash");

let flashOrder = CARDS.map((card, index) => index);
let flashPos = 0;
let flashFlipped = false;
const flashSeen = new Set();

function flashShuffle() {
  for (let i = flashOrder.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [flashOrder[i], flashOrder[j]] = [flashOrder[j], flashOrder[i]];
  }
  flashPos = 0;
  flashFlipped = false;
}

function drawFlash() {
  const card = CARDS[flashOrder[flashPos]];
  flashPage.textContent = "";
  const add = function (tag, text, key) {
    const element = document.createElement(tag);
    if (key) element.dataset.text = key;
    if (text) element.textContent = text;
    flashPage.appendChild(element);
    return element;
  };
  const title = add("h2", "🃏 ");
  const titleWord = document.createElement("span");
  titleWord.dataset.text = "fcTitle";
  title.append(titleWord);

  const counter = add("p", " " + (flashPos + 1) + " / " + CARDS.length);
  const counterWord = document.createElement("span");
  counterWord.dataset.text = "fcCount";
  counter.prepend(counterWord);

  const face = add("button", flashFlipped ? card[1] : card[0]);
  face.className = "stats";
  face.style.cssText = "min-height:170px;font-size:" + (flashFlipped ? "22px" : "34px") + ";color:inherit";
  face.addEventListener("click", function () {
    flashFlipped = !flashFlipped;
    if (flashFlipped) flashSeen.add(flashOrder[flashPos]);
    drawFlash();
    if (flashSeen.size >= 10 && completeActivity("flashcards", 10)) {
      showJourney();
      const done = document.createElement("p");
      done.dataset.text = "fcDone";
      flashPage.appendChild(done);
      setLanguage(document.documentElement.lang);
    }
  });
  add("small", null, "fcTap");

  const next = add("button", null, "fcNext");
  next.addEventListener("click", function () {
    flashPos = (flashPos + 1) % CARDS.length;
    flashFlipped = false;
    drawFlash();
  });
  const shuffle = add("button", null, "fcShuffle");
  shuffle.className = "choice";
  shuffle.addEventListener("click", function () { flashShuffle(); drawFlash(); });
  const back = add("button", null, "fcBack");
  back.className = "choice";
  back.addEventListener("click", () => showScreen("learn"));
  add("small", null, "fcNote");
  setLanguage(document.documentElement.lang);
}

const flashOpen = document.createElement("button");
flashOpen.textContent = "🃏 ";
const flashWord = document.createElement("span");
flashWord.dataset.text = "fcTitle";
flashOpen.appendChild(flashWord);
flashOpen.addEventListener("click", function () {
  flashShuffle();
  drawFlash();
  showScreen("flash");
  window.scrollTo(0, 0);
});
learnPage.appendChild(flashOpen);
setLanguage(document.documentElement.lang);
                                                        
