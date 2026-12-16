// "Today's step": a button on Home that suggests one daily activity you have not done yet.
(function () {
  Object.assign(TEXT.en, {
    todayStep: "Today's step", todayDone: "All 4 done today. See you tomorrow! 🎉"
  });
  Object.assign(TEXT.ta, {
    todayStep: "இன்றைய அடி", todayDone: "இன்று 4-ம் முடிந்தது. நாளை சந்திப்போம்! 🎉"
  });
  Object.assign(TEXT.hi, {
    todayStep: "आज का कदम", todayDone: "आज चारों पूरे हुए। कल मिलते हैं! 🎉"
  });

  // The first daily activity that is not done yet, or null when all are done
  function nextStep() {
    const today = new Date().toDateString() + ":";
    return ACTIVITIES.find((activity) => !progress.done.includes(today + activity.id)) || null;
  }

  const button = document.createElement("button");
  button.className = "choice";
  button.addEventListener("click", () => showScreen("journey"));

  function draw() {
    const step = nextStep();
    button.textContent = "";
    const label = function (key) {
      const span = document.createElement("span");
      span.dataset.text = key;
      return span;
    };
    if (step) {
      button.append("🎯 ", label("todayStep"), ": " + step.icon + " ", label(step.text));
    } else {
      button.append(label("todayDone"));
    }
    setLanguage(document.documentElement.lang);
  }

  const stats = document.querySelector("#home .stats");
  if (stats && stats.after) stats.after(button);

  const showProgressBefore = showProgress;
  showProgress = function () {
    showProgressBefore();
    draw();
  };

  window.GrowToday = { nextStep: nextStep };
  draw();
})();
