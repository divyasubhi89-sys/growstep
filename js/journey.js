Object.assign(TEXT.en, {
  learnTask: "Learn something new", walkTask: "Take a walk",
  waterTask: "Drink water", createTask: "Do something creative",
  completed: "Completed today"
});
Object.assign(TEXT.ta, {
  learnTask: "புதிதாக ஒன்றைக் கற்றுக்கொள்ளுங்கள்", walkTask: "நடைப்பயிற்சி செய்யுங்கள்",
  waterTask: "தண்ணீர் குடியுங்கள்", createTask: "படைப்பாற்றலுடன் ஒன்றைச் செய்யுங்கள்",
  completed: "இன்று முடித்தவை"
});
Object.assign(TEXT.hi, {
  learnTask: "कुछ नया सीखें", walkTask: "टहलने जाएँ",
  waterTask: "पानी पिएँ", createTask: "कुछ रचनात्मक करें",
  completed: "आज पूरे किए"
});

const ACTIVITIES = [
  { id: "learn", icon: "📚", text: "learnTask" },
  { id: "walk", icon: "🚶", text: "walkTask" },
  { id: "water", icon: "💧", text: "waterTask" },
  { id: "create", icon: "🎨", text: "createTask" }
];

function showJourney() {
  const page = document.getElementById("journey");
  page.style.paddingBottom = "96px";
  page.innerHTML = '<h2 data-text="journey"></h2>' +
    '<p><span data-text="completed"></span>: <b id="count"></b></p>';
  let count = 0;

  ACTIVITIES.forEach(function (activity) {
    const key = new Date().toDateString() + ":" + activity.id;
    const done = progress.done.includes(key);
    if (done) count++;

    const button = document.createElement("button");
    button.className = "card";
    button.innerHTML = (done ? "✅ " : activity.icon + " ") +
      '<span data-text="' + activity.text + '"></span> (+20 XP)';
    button.disabled = done;
    button.addEventListener("click", function () {
      completeActivity(activity.id, 20);
      showJourney();
    });
    page.appendChild(button);
  });

  document.getElementById("count").textContent =
    count + " / " + ACTIVITIES.length + (count === ACTIVITIES.length ? " 🎉" : "");
  setLanguage(document.documentElement.lang);
}

showJourney();
