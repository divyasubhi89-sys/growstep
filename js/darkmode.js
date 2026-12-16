// Dark mode: a switch on the Settings page. The look itself is in css/dark.css.
(function () {
  Object.assign(TEXT.en, {
    dmTitle: "Appearance", dmDark: "🌙 Switch to dark mode", dmLight: "☀️ Switch to light mode"
  });
  Object.assign(TEXT.ta, {
    dmTitle: "தோற்றம்", dmDark: "🌙 இருண்ட பயன்முறைக்கு மாறு", dmLight: "☀️ ஒளிரும் பயன்முறைக்கு மாறு"
  });
  Object.assign(TEXT.hi, {
    dmTitle: "दिखावट", dmDark: "🌙 डार्क मोड चालू करें", dmLight: "☀️ लाइट मोड चालू करें"
  });

  const KEY = "growstep-theme";

  function savedTheme() {
    try {
      return localStorage.getItem(KEY) === "dark" ? "dark" : "light";
    } catch (error) {
      return "light";
    }
  }

  function setTheme(theme) {
    theme = theme === "dark" ? "dark" : "light";
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem(KEY, theme);
    } catch (error) {
      // the theme still changes for this visit
    }
    return theme;
  }

  document.documentElement.dataset.theme = savedTheme();
  window.GrowTheme = { savedTheme: savedTheme, setTheme: setTheme };

  if (typeof document.addEventListener !== "function") return;
  document.addEventListener("DOMContentLoaded", function () {
    const page = document.getElementById("settings");
    if (!page) return;
    const title = document.createElement("b");
    title.dataset.text = "dmTitle";
    const button = document.createElement("button");
    button.className = "choice";
    const draw = function () {
      button.dataset.text = document.documentElement.dataset.theme === "dark" ? "dmLight" : "dmDark";
      setLanguage(document.documentElement.lang);
    };
    button.addEventListener("click", function () {
      setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
      draw();
    });
    page.insertBefore(title, page.querySelector("[data-text='stLang']"));
    page.insertBefore(button, page.querySelector("[data-text='stLang']"));
    draw();
  });
})();
