Object.assign(TEXT.en, {
  seed: "Seed", sprout: "Sprout", plant: "Young plant", tree: "Tree",
  nextStage: "XP to the next stage", grown: "Fully grown!"
});
Object.assign(TEXT.ta, {
  seed: "விதை", sprout: "முளை", plant: "இளம் செடி", tree: "மரம்",
  nextStage: "அடுத்த நிலைக்குத் தேவையான XP", grown: "முழுமையாக வளர்ந்துவிட்டது!"
});
Object.assign(TEXT.hi, {
  seed: "बीज", sprout: "अंकुर", plant: "छोटा पौधा", tree: "पेड़",
  nextStage: "अगले चरण के लिए XP", grown: "पूरा बड़ा हो गया!"
});

const STAGES = [
  { xp: 0, icon: "🌰", name: "seed" },
  { xp: 100, icon: "🌱", name: "sprout" },
  { xp: 300, icon: "🌿", name: "plant" },
  { xp: 600, icon: "🌳", name: "tree" }
];

function showPet() {
  let i = 0;
  while (i < STAGES.length - 1 && progress.xp >= STAGES[i + 1].xp) i++;
  const stage = STAGES[i];
  const next = STAGES[i + 1];

  let html = '<div class="sprout">' + stage.icon + "</div>" +
    '<h2 data-text="' + stage.name + '"></h2>';

  if (next) {
    html += '<progress max="' + (next.xp - stage.xp) + '" value="' +
      (progress.xp - stage.xp) + '" style="width:100%;height:20px"></progress>' +
      "<p>" + (next.xp - progress.xp) + ' <span data-text="nextStage"></span></p>';
  } else {
    html += '<p data-text="grown"></p>';
  }

  document.getElementById("pet").innerHTML = html;
  setLanguage(document.documentElement.lang);
}

const oldShowProgress = showProgress;
showProgress = function () {
  oldShowProgress();
  showPet();
};

showPet();
