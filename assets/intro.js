(function () {
  "use strict";

  const root = document.documentElement;
  const intro = document.getElementById("intro");
  if (!intro) {
    root.classList.remove("intro-enabled");
    return;
  }
  if (!root.classList.contains("intro-enabled")) return;

  let finished = false;

  function remember() {
    try {
      sessionStorage.setItem("kards-intro-seen", "1");
    } catch {
      // private mode / storage disabled
    }
  }

  function finish() {
    if (finished) return;
    finished = true;
    remember();
    intro.classList.add("is-leaving");
    window.setTimeout(() => {
      root.classList.remove("intro-enabled");
      intro.hidden = true;
    }, 680);
  }

  const skip = document.getElementById("introSkip");
  if (skip) skip.addEventListener("click", finish);

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" || event.key === "Enter") finish();
  });

  window.setTimeout(finish, 2000);
})();
