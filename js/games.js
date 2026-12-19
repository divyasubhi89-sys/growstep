// More games for the Fun page: memory match, word scramble, quick maths and a daily creative challenge.
// Needs fun.js, report.js and lessons.js to load first.
(function () {
  Object.assign(TEXT.en, {
    gmMore: "More games and challenges", gmMemory: "Memory match", gmWord: "Word scramble", gmMath: "Quick maths",
    gmCreate: "Creative challenge", gmBack: "Back to Fun", gmMoves: "Moves", gmAgain: "Play again",
    gmWinMemory: "You matched them all! +10 XP once a day 🎉", gmCheck: "Check", gmSkip: "Skip",
    gmType: "Type the word", gmHint: "Hint: it starts with", gmRight: "Correct!", gmWrong: "Not quite. Try again or skip.",
    gmWord: "Word scramble", gmGood: "Great job! +10 XP once a day 🎉", gmKeep: "Good try! Play again for the bonus.",
    gmQ: "Question", gmScore: "Score", gmDraw: "Drawing", gmPhoto: "Photo", gmWrite: "Writing",
    gmDone: "I did it! +10 XP", gmDoneToday: "Done today ✅", gmCreateNote: "Pick one and spend about 10 minutes. You do not have to share it."
  });
  Object.assign(TEXT.ta, {
    gmMore: "மேலும் விளையாட்டுகள், சவால்கள்", gmMemory: "நினைவு ஜோடி", gmWord: "சொல் கலக்கல்", gmMath: "விரைவுக் கணிதம்",
    gmCreate: "படைப்பாற்றல் சவால்", gmBack: "விளையாட்டுக்குத் திரும்பு", gmMoves: "நகர்வுகள்", gmAgain: "மீண்டும் விளையாடு",
    gmWinMemory: "எல்லா ஜோடிகளையும் கண்டுபிடித்தீர்கள்! நாளுக்கு ஒரு முறை +10 XP 🎉", gmCheck: "சரிபார்", gmSkip: "தவிர்",
    gmType: "சொல்லை எழுதுங்கள்", gmHint: "குறிப்பு: தொடங்கும் எழுத்து", gmRight: "சரி!", gmWrong: "இன்னும் இல்லை. மீண்டும் முயலுங்கள் அல்லது தவிருங்கள்.",
    gmGood: "அருமை! நாளுக்கு ஒரு முறை +10 XP 🎉", gmKeep: "நல்ல முயற்சி! போனஸுக்கு மீண்டும் விளையாடுங்கள்.",
    gmQ: "கேள்வி", gmScore: "மதிப்பெண்", gmDraw: "வரைதல்", gmPhoto: "புகைப்படம்", gmWrite: "எழுத்து",
    gmDone: "செய்து முடித்தேன்! +10 XP", gmDoneToday: "இன்று முடிந்தது ✅", gmCreateNote: "ஒன்றைத் தேர்ந்தெடுத்து சுமார் 10 நிமிடம் செய்யுங்கள். யாருக்கும் காட்ட வேண்டியதில்லை."
  });
  Object.assign(TEXT.hi, {
    gmMore: "और खेल और चुनौतियाँ", gmMemory: "याददाश्त जोड़ी", gmWord: "शब्द पहेली", gmMath: "तेज़ गणित",
    gmCreate: "रचनात्मक चुनौती", gmBack: "खेल पर वापस", gmMoves: "चालें", gmAgain: "फिर खेलें",
    gmWinMemory: "आपने सब जोड़ियाँ मिला लीं! दिन में एक बार +10 XP 🎉", gmCheck: "जाँचें", gmSkip: "छोड़ें",
    gmType: "शब्द लिखें", gmHint: "संकेत: यह इस अक्षर से शुरू होता है", gmRight: "सही!", gmWrong: "अभी नहीं। फिर कोशिश करें या छोड़ दें।",
    gmGood: "शाबाश! दिन में एक बार +10 XP 🎉", gmKeep: "अच्छी कोशिश! बोनस के लिए फिर खेलें।",
    gmQ: "प्रश्न", gmScore: "अंक", gmDraw: "चित्र", gmPhoto: "फ़ोटो", gmWrite: "लेखन",
    gmDone: "मैंने कर लिया! +10 XP", gmDoneToday: "आज पूरा ✅", gmCreateNote: "एक चुनें और लगभग 10 मिनट दें। किसी को दिखाना ज़रूरी नहीं।"
  });

  // Daily creative prompts: [English, Tamil, Hindi]
  const PROMPTS = {
    gmDraw: [
      ["Your favourite tree", "உங்களுக்குப் பிடித்த மரம்", "आपका पसंदीदा पेड़"],
      ["A robot that waters plants", "செடிகளுக்குத் தண்ணீர் ஊற்றும் ரோபோ", "पौधों को पानी देने वाला रोबोट"],
      ["Your dream house", "உங்கள் கனவு வீடு", "आपका सपनों का घर"],
      ["Your morning, drawn with five shapes", "ஐந்து வடிவங்களில் உங்கள் காலை", "पाँच आकारों में आपकी सुबह"],
      ["A plant wearing sunglasses", "கண்ணாடி அணிந்த ஒரு செடி", "चश्मा पहने हुए एक पौधा"]
    ],
    gmPhoto: [
      ["Something green", "பச்சை நிறத்தில் ஏதாவது", "कुछ हरा"],
      ["An interesting shadow", "ஒரு சுவாரஸ்யமான நிழல்", "एक दिलचस्प परछाईं"],
      ["Something round", "வட்டமான ஏதாவது", "कुछ गोल"],
      ["The sky today", "இன்றைய வானம்", "आज का आसमान"],
      ["A small detail most people miss", "பலர் கவனிக்காத ஒரு சிறிய விவரம்", "एक छोटी बात जो अधिकतर लोग नहीं देखते"]
    ],
    gmWrite: [
      ["Three good things about today", "இன்றைய மூன்று நல்ல விஷயங்கள்", "आज की तीन अच्छी बातें"],
      ["A letter to yourself one year ago", "ஒரு வருடத்துக்கு முந்தைய உங்களுக்கு ஒரு கடிதம்", "एक साल पहले के खुद को एक पत्र"],
      ["Describe your perfect Sunday", "உங்கள் சிறந்த ஞாயிற்றுக்கிழமையை விவரியுங்கள்", "अपने सबसे अच्छे रविवार का वर्णन करें"],
      ["What you want to learn this year", "இந்த ஆண்டு நீங்கள் கற்க விரும்புவது", "इस साल आप क्या सीखना चाहते हैं"],
      ["A short story that starts: The door was already open", "இப்படித் தொடங்கும் ஒரு சிறுகதை: கதவு ஏற்கனவே திறந்திருந்தது", "ऐसी छोटी कहानी जो यहाँ से शुरू हो: दरवाज़ा पहले से खुला था"]
    ]
  };
  ["game-memory", "game-word", "game-math", "creative-gmDraw", "creative-gmPhoto", "creative-gmWrite"].forEach(function (id) { POINTS[id] = 10; });

  const WORDS = ["PYTHON", "SERVER", "BROWSER", "FUNCTION", "ARRAY", "VARIABLE", "DATABASE", "NETWORK", "BUDGET", "ALGORITHM", "LOOP", "COMMIT", "FIREWALL", "PASSWORD", "SPROUT"];
  const refresh = () => setLanguage(document.documentElement.lang);

  function shuffle(list) {
    const copy = list.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  // One screen that is redrawn for each game
  const page = document.createElement("section");
  page.id = "game";
  page.className = "screen";
  page.style.paddingBottom = "110px";
  document.body.appendChild(page);
  PAGES.push("game");

  function add(tag, text, key) {
    const element = document.createElement(tag);
    if (key) element.dataset.text = key;
    if (text) element.textContent = text;
    page.appendChild(element);
    return element;
  }
  function start(icon, titleKey) {
    page.textContent = "";
    const title = add("h2", icon + " ");
    const word = document.createElement("span");
    word.dataset.text = titleKey;
    title.append(word);
  }
  function backButton() {
    const back = add("button", null, "gmBack");
    back.className = "choice";
    back.addEventListener("click", () => showScreen("fun"));
  }
  // Give XP once a day and refresh the Journey page
  function reward(id) {
    if (completeActivity(id, 10)) showJourney();
  }

  // 1. Memory match
  function memory() {
    start("🧠", "gmMemory");
    const icons = ["🍎", "🚀", "🎵", "🌟", "🐶", "🌈"];
    const deck = shuffle(icons.concat(icons));
    let first = null, locked = false, moves = 0, matched = 0;
    const counter = add("p");
    const countWord = document.createElement("span");
    countWord.dataset.text = "gmMoves";
    const countNumber = document.createElement("b");
    counter.append(countWord, ": ", countNumber);
    countNumber.textContent = "0";
    const grid = add("div");
    grid.style.cssText = "display:grid;grid-template-columns:repeat(3,1fr);gap:12px";
    const message = add("p");
    deck.forEach(function (icon) {
      const card = document.createElement("button");
      card.className = "choice";
      card.style.cssText = "font-size:34px;padding:18px 0";
      card.textContent = "❓";
      card.addEventListener("click", function () {
        if (locked || card.disabled || (first && first.card === card)) return;
        card.textContent = icon;
        if (!first) { first = { card: card, icon: icon }; return; }
        moves++;
        countNumber.textContent = moves;
        if (first.icon === icon) {
          card.disabled = first.card.disabled = true;
          first = null;
          matched++;
          if (matched === icons.length) {
            message.dataset.text = "gmWinMemory";
            reward("game-memory");
            refresh();
          }
        } else {
          locked = true;
          const other = first.card;
          first = null;
          setTimeout(function () {
            card.textContent = "❓";
            other.textContent = "❓";
            locked = false;
          }, 700);
        }
      });
      grid.appendChild(card);
    });
    const again = add("button", null, "gmAgain");
    again.addEventListener("click", memory);
    backButton();
    refresh();
  }

  // 2. Word scramble
  function wordGame() {
    start("🔤", "gmWord");
    const words = shuffle(WORDS).slice(0, 5);
    let index = 0, solved = 0;
    const area = add("div");
    area.style.cssText = "display:flex;flex-direction:column;gap:12px";

    function scramble(word) {
      let letters = shuffle(word.split(""));
      for (let tries = 0; letters.join("") === word && tries < 10; tries++) letters = shuffle(letters);
      return letters.join(" ");
    }
    function round() {
      area.textContent = "";
      if (index >= words.length) {
        const result = document.createElement("p");
        result.dataset.text = solved >= 3 ? "gmGood" : "gmKeep";
        const score = document.createElement("b");
        score.textContent = solved + " / " + words.length;
        area.append(score, result);
        if (solved >= 3) reward("game-word");
        const again = document.createElement("button");
        again.dataset.text = "gmAgain";
        again.addEventListener("click", wordGame);
        area.appendChild(again);
        return refresh();
      }
      const word = words[index];
      const big = document.createElement("div");
      big.textContent = scramble(word);
      big.style.cssText = "font-size:34px;font-weight:800;letter-spacing:4px";
      const hint = document.createElement("small");
      const hintWord = document.createElement("span");
      hintWord.dataset.text = "gmHint";
      hint.append(hintWord, " " + word[0] + " (" + word.length + ")");
      const input = document.createElement("input");
      input.type = "text";
      input.autocapitalize = "characters";
      input.style.cssText = "width:100%;padding:12px;font-size:18px;text-align:center;border-radius:16px";
      const feedback = document.createElement("p");
      const check = document.createElement("button");
      check.dataset.text = "gmCheck";
      const skip = document.createElement("button");
      skip.className = "choice";
      skip.dataset.text = "gmSkip";
      const submit = function () {
        if (input.value.trim().toUpperCase() === word) {
          solved++;
          index++;
          round();
        } else {
          feedback.dataset.text = "gmWrong";
          refresh();
        }
      };
      check.addEventListener("click", submit);
      input.addEventListener("keydown", (event) => { if (event.key === "Enter") submit(); });
      skip.addEventListener("click", function () { index++; round(); });
      area.append(big, hint, input, check, skip, feedback);
      refresh();
    }
    round();
    backButton();
  }

  // 3. Quick maths
  function maths() {
    start("➗", "gmMath");
    const area = add("div");
    area.style.cssText = "display:flex;flex-direction:column;gap:12px";
    let number = 0, score = 0;
    const total = 10;

    function makeQuestion() {
      const kind = Math.floor(Math.random() * 3);
      const a = 2 + Math.floor(Math.random() * 11);
      const b = 2 + Math.floor(Math.random() * 11);
      if (kind === 0) return { text: a + " + " + b * 3, answer: a + b * 3 };
      if (kind === 1) return { text: (a + b) + " − " + a, answer: b };
      return { text: a + " × " + b, answer: a * b };
    }
    function round() {
      area.textContent = "";
      if (number >= total) {
        const final = document.createElement("b");
        final.textContent = score + " / " + total;
        const result = document.createElement("p");
        result.dataset.text = score >= 8 ? "gmGood" : "gmKeep";
        if (score >= 8) reward("game-math");
        const again = document.createElement("button");
        again.dataset.text = "gmAgain";
        again.addEventListener("click", maths);
        area.append(final, result, again);
        return refresh();
      }
      number++;
      const question = makeQuestion();
      const label = document.createElement("small");
      const labelWord = document.createElement("span");
      labelWord.dataset.text = "gmQ";
      label.append(labelWord, " " + number + " / " + total);
      const big = document.createElement("div");
      big.textContent = question.text + " = ?";
      big.style.cssText = "font-size:34px;font-weight:800";
      const options = new Set([question.answer]);
      while (options.size < 3) {
        const wrong = question.answer + (Math.floor(Math.random() * 9) - 4);
        if (wrong > 0) options.add(wrong);
      }
      area.append(label, big);
      shuffle([...options]).forEach(function (value) {
        const choice = document.createElement("button");
        choice.className = "choice";
        choice.textContent = value;
        choice.addEventListener("click", function () {
          if (value === question.answer) score++;
          round();
        });
        area.appendChild(choice);
      });
      refresh();
    }
    round();
    backButton();
  }

  // 4. Daily creative challenge: the same prompts all day, new ones tomorrow
  function creative() {
    start("🎨", "gmCreate");
    add("small", null, "gmCreateNote");
    const dayNumber = Math.floor(new Date().setHours(0, 0, 0, 0) / 86400000);
    const lang = { en: 0, ta: 1, hi: 2 }[document.documentElement.lang] || 0;
    Object.keys(PROMPTS).forEach(function (kind) {
      const prompts = PROMPTS[kind];
      const card = add("div");
      card.className = "stats";
      card.style.cssText = "display:flex;flex-direction:column;gap:8px";
      const label = document.createElement("b");
      label.dataset.text = kind;
      const prompt = document.createElement("div");
      prompt.textContent = prompts[dayNumber % prompts.length][lang];
      const id = "creative-" + kind;
      const done = progress.done.includes(new Date().toDateString() + ":" + id);
      const button = document.createElement("button");
      button.dataset.text = done ? "gmDoneToday" : "gmDone";
      button.disabled = done;
      button.addEventListener("click", function () {
        reward(id);
        button.dataset.text = "gmDoneToday";
        button.disabled = true;
        refresh();
      });
      card.append(label, prompt, button);
    });
    backButton();
    refresh();
  }

  // Put the game buttons on the Fun page. fun.js redraws that page, so we redraw ours too.
  function addHub() {
    const fun = document.getElementById("fun");
    const heading = document.createElement("h2");
    heading.dataset.text = "gmMore";
    fun.appendChild(heading);
    [["🧠", "gmMemory", memory], ["🔤", "gmWord", wordGame], ["➗", "gmMath", maths], ["🎨", "gmCreate", creative]]
      .forEach(function (item) {
        const button = document.createElement("button");
        button.className = "choice";
        button.append(item[0] + " ");
        const word = document.createElement("span");
        word.dataset.text = item[1];
        button.appendChild(word);
        button.addEventListener("click", function () {
          item[2]();
          showScreen("game");
          window.scrollTo(0, 0);
        });
        fun.appendChild(button);
      });
    refresh();
  }
  const showFunBefore = showFun;
  showFun = function () {
    showFunBefore();
    addHub();
  };
  showFun();

  // Weekly report: games count as games, not as daily activities
  const weekBefore = weekSummary;
  weekSummary = function () {
    const sum = weekBefore();
    let extra = 0;
    for (let back = 0; back < 7; back++) {
      const day = new Date();
      day.setDate(day.getDate() - back);
      const start = day.toDateString() + ":";
      progress.done.forEach(function (key) {
        if (key.startsWith(start) && key.slice(start.length).startsWith("game-")) extra++;
      });
    }
    sum.games += extra;
    sum.habits = Math.max(0, sum.habits - extra);
    return sum;
  };
})();
