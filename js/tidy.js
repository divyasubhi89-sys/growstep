// Turn the extra Home buttons into cards, like the first four
const home = document.getElementById("home");
const grid = home.querySelector(".grid");
const icons = { report: "📊", future: "💌", health: "💧", money: "💰", account: "👤" };

Object.keys(icons).forEach(function (name) {
  const button = home.querySelector('button[data-text="' + name + '"]');
  if (!button) return; // skip if that file did not load
  delete button.dataset.text;
  button.className = "card";
  button.innerHTML = icons[name] + ' <span data-text="' + name + '"></span>';
  grid.appendChild(button);
});

grid.querySelectorAll(".card").forEach(function (card) {
  card.style.padding = "18px 6px";
  card.style.fontSize = "16px";
});

// Keep "Change language" small, at the bottom
const language = home.querySelector('button[data-go="language"]');
language.className = "choice";
language.style.padding = "10px";
language.style.fontSize = "14px";
home.appendChild(language);

setLanguage(document.documentElement.lang);
