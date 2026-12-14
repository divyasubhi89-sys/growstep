const PAGES = ["home", "learn", "journey", "fun", "pet"];

function showScreen(id) {
  document.querySelectorAll(".screen").forEach(function (screen) {
    screen.classList.toggle("active", screen.id === id);
  });
  document.querySelector("nav").classList.toggle("show", PAGES.includes(id));
  document.querySelectorAll("nav button").forEach(function (button) {
    button.classList.toggle("current", button.dataset.go === id);
  });
}

function setLanguage(lang) {
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-text]").forEach(function (element) {
    element.textContent = TEXT[lang][element.dataset.text];
  });
}

const saved = localStorage.getItem("growstep-language");
setLanguage(TEXT[saved] ? saved : "en");

document.querySelectorAll("[data-go]").forEach(function (button) {
  button.addEventListener("click", function () {
    showScreen(button.dataset.go);
  });
});

document.querySelectorAll("[data-lang]").forEach(function (button) {
  button.addEventListener("click", function () {
    setLanguage(button.dataset.lang);
    localStorage.setItem("growstep-language", button.dataset.lang);
    showScreen("home");
  });
});

setTimeout(function () {
  showScreen(TEXT[saved] ? "home" : "welcome");
}, 2000);
