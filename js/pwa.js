// Registers the service worker and adds an "Install app" button on Home.
Object.assign(TEXT.en, { pwaInstall: "Install the GrowStep app" });
Object.assign(TEXT.ta, { pwaInstall: "GrowStep செயலியை நிறுவு" });
Object.assign(TEXT.hi, { pwaInstall: "GrowStep ऐप इंस्टॉल करें" });

if ("serviceWorker" in navigator) {
  window.addEventListener("load", function () {
    navigator.serviceWorker.register("sw.js").catch(function (error) {
      console.log("Offline mode not available:", error);
    });
  });
}

let installEvent = null;
const installButton = document.createElement("button");
installButton.dataset.text = "pwaInstall";
installButton.style.display = "none";
document.getElementById("home").appendChild(installButton);

window.addEventListener("beforeinstallprompt", function (event) {
  event.preventDefault();
  installEvent = event;
  installButton.style.display = "";
  setLanguage(document.documentElement.lang);
});

installButton.addEventListener("click", async function () {
  if (!installEvent) return;
  installEvent.prompt();
  await installEvent.userChoice;
  installEvent = null;
  installButton.style.display = "none";
});

window.addEventListener("appinstalled", function () {
  installButton.style.display = "none";
});
setLanguage(document.documentElement.lang);
