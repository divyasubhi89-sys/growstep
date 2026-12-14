let progress = { xp: 0, done: [] };
try {
  progress = JSON.parse(localStorage.getItem("growstep-progress")) || progress;
} catch (error) {
  console.log("Could not read saved progress");
}

function showProgress() {
  const words = TEXT[document.documentElement.lang];
  const level = Math.floor(progress.xp / 100) + 1;
  document.querySelector(".stats").innerHTML =
    '🌿 <span data-text="level">' + words.level + "</span> " + level +
    " · " + progress.xp + ' <span data-text="xp">' + words.xp + "</span>";
}

function completeActivity(id, xp) {
  const key = new Date().toDateString() + ":" + id;
  if (progress.done.includes(key)) return false;
  progress.done.push(key);
  progress.xp += xp;
  localStorage.setItem("growstep-progress", JSON.stringify(progress));
  showProgress();
  return true;
}

showProgress();
