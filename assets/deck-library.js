(function () {
  "use strict";

  const $ = (selector) => document.querySelector(selector);
  const grid = $("#deckLibraryGrid");
  if (!grid) return;

  const cards = [...grid.querySelectorAll(".library-deck-card")];
  const ui = {
    search: $("#deckSearch"),
    main: $("#filterMain"),
    ally: $("#filterAlly"),
    style: $("#filterStyle"),
    format: $("#filterFormat"),
    author: $("#filterAuthor"),
    featured: $("#filterFeatured"),
    live: $("#filterLive"),
    reset: $("#resetDeckFilters"),
    results: $("#deckResults"),
    empty: $("#deckLibraryEmpty"),
    more: $("#deckLoadMore"),
  };
  const pageSize = 8;
  let shown = pageSize;
  let searchTimer = null;

  function addOptions(select, key) {
    const values = [
      ...new Set(
        cards
          .map((card) => card.dataset[key] || "")
          .filter((value) => value.trim()),
      ),
    ].sort((a, b) => a.localeCompare(b, "zh-CN"));

    for (const value of values) {
      const option = document.createElement("option");
      option.value = value;
      option.textContent = value;
      select.append(option);
    }
  }

  addOptions(ui.main, "main");
  addOptions(ui.ally, "ally");
  addOptions(ui.style, "style");
  addOptions(ui.format, "format");
  addOptions(ui.author, "author");

  function filteredCards() {
    const query = ui.search.value.trim().toLowerCase();
    return cards.filter((card) => {
      if (query && !card.dataset.search.includes(query)) return false;
      if (ui.main.value && card.dataset.main !== ui.main.value) return false;
      if (ui.ally.value && card.dataset.ally !== ui.ally.value) return false;
      if (ui.style.value && card.dataset.style !== ui.style.value) return false;
      if (ui.format.value && card.dataset.format !== ui.format.value) return false;
      if (ui.author.value && card.dataset.author !== ui.author.value) return false;
      if (ui.featured.checked && card.dataset.featured !== "1") return false;
      if (ui.live.checked && card.dataset.live !== "1") return false;
      return true;
    });
  }

  function render() {
    const matches = filteredCards();
    for (const card of cards) card.hidden = true;
    for (const card of matches.slice(0, shown)) card.hidden = false;

    const hasFilters =
      ui.search.value.trim() ||
      ui.main.value ||
      ui.ally.value ||
      ui.style.value ||
      ui.format.value ||
      ui.author.value ||
      ui.featured.checked ||
      ui.live.checked;

    ui.results.textContent = hasFilters
      ? `筛选出 ${matches.length} 套`
      : `共 ${matches.length} 套`;
    ui.empty.hidden = matches.length !== 0;
    ui.more.hidden = matches.length <= shown;
    if (!ui.more.hidden) {
      ui.more.textContent = `加载更多（还有 ${matches.length - shown} 套）`;
    }
  }

  function resetPaging() {
    shown = pageSize;
    render();
  }

  ui.search.addEventListener("input", () => {
    window.clearTimeout(searchTimer);
    searchTimer = window.setTimeout(resetPaging, 160);
  });
  for (const select of [ui.main, ui.ally, ui.style, ui.format, ui.author]) {
    select.addEventListener("change", resetPaging);
  }
  for (const checkbox of [ui.featured, ui.live]) {
    checkbox.addEventListener("change", resetPaging);
  }
  ui.more.addEventListener("click", () => {
    shown += pageSize;
    render();
  });
  ui.reset.addEventListener("click", () => {
    ui.search.value = "";
    ui.main.value = "";
    ui.ally.value = "";
    ui.style.value = "";
    ui.format.value = "";
    ui.author.value = "";
    ui.featured.checked = false;
    ui.live.checked = false;
    resetPaging();
  });

  render();
})();
