(function () {
  "use strict";

  const nav = document.querySelector(".site-nav");
  if (!nav) return;

  const links = [...nav.querySelectorAll("a")];
  const currentIndex = links.findIndex(
    (link) => link.getAttribute("aria-current") === "page",
  );
  if (currentIndex < 0) return;

  const indicator = document.createElement("span");
  indicator.className = "nav-indicator";
  indicator.setAttribute("aria-hidden", "true");
  nav.prepend(indicator);
  nav.classList.add("has-indicator");

  const storageKey = "kards-nav-active";
  let previousIndex = currentIndex;
  try {
    const stored = Number(window.sessionStorage.getItem(storageKey));
    if (Number.isInteger(stored) && stored >= 0 && stored < links.length) {
      previousIndex = stored;
    }
  } catch {
    // sessionStorage may be unavailable; no fallback needed
  }

  function place(index) {
    const link = links[index];
    if (!link) return;
    const navRect = nav.getBoundingClientRect();
    const linkRect = link.getBoundingClientRect();
    indicator.style.left = `${linkRect.left - navRect.left}px`;
    indicator.style.width = `${linkRect.width}px`;
  }

  place(previousIndex);
  indicator.classList.add("is-ready");

  const supportsViewTransition = CSS.supports(
    "view-transition-name: none",
  );

  if (supportsViewTransition) {
    place(currentIndex);
  } else if (previousIndex !== currentIndex) {
    window.requestAnimationFrame(() => place(currentIndex));
  } else {
    place(currentIndex);
  }

  try {
    window.sessionStorage.setItem(storageKey, String(currentIndex));
  } catch {
    // ignore
  }

  window.addEventListener("resize", () => place(currentIndex));
})();
