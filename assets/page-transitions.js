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
  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  let previousIndex = currentIndex;
  let navigating = false;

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

  if (previousIndex !== currentIndex) {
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
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => place(currentIndex)).catch(() => {});
  }

  function shouldSkipLink(event, link, url) {
    return (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      !link ||
      link.hasAttribute("download") ||
      (link.target && link.target !== "_self") ||
      url.origin !== window.location.origin ||
      url.href === window.location.href ||
      (url.pathname === window.location.pathname &&
        url.search === window.location.search &&
        Boolean(url.hash))
    );
  }

  document.addEventListener("click", (event) => {
    if (reduceMotion) return;

    const link = event.target.closest("a");
    if (!link) return;
    const url = new URL(link.href, window.location.href);
    if (shouldSkipLink(event, link, url)) return;
    if (navigating) {
      event.preventDefault();
      return;
    }

    event.preventDefault();
    navigating = true;

    const targetIndex = links.indexOf(link);
    if (targetIndex >= 0) {
      place(targetIndex);
      try {
        window.sessionStorage.setItem(storageKey, String(targetIndex));
      } catch {
        // ignore
      }
    }

    document.documentElement.classList.add("is-page-leaving");
    window.setTimeout(() => {
      window.location.assign(url.href);
    }, 170);
  });

  window.addEventListener("pageshow", (event) => {
    if (!event.persisted) return;
    navigating = false;
    document.documentElement.classList.remove("is-page-leaving");
    place(currentIndex);
  });
})();
