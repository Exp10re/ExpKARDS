(function () {
  "use strict";

  const $ = (selector) => document.querySelector(selector);
  const list = $("#postLibraryList");
  if (!list) return;

  const cards = [...list.querySelectorAll("li")];
  const ui = {
    search: $("#postSearch"),
    category: $("#postCategory"),
    author: $("#postAuthor"),
    reset: $("#resetPostFilters"),
    results: $("#postResults"),
    empty: $("#postLibraryEmpty"),
    more: $("#postLoadMore"),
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

  addOptions(ui.category, "category");
  addOptions(ui.author, "author");

  function matches() {
    const query = ui.search.value.trim().toLowerCase();
    return cards.filter((card) => {
      if (query && !card.dataset.search.includes(query)) return false;
      if (ui.category.value && card.dataset.category !== ui.category.value) {
        return false;
      }
      if (ui.author.value && card.dataset.author !== ui.author.value) {
        return false;
      }
      return true;
    });
  }

  function render() {
    const result = matches();
    for (const card of cards) card.hidden = true;
    for (const card of result.slice(0, shown)) card.hidden = false;

    const hasFilters =
      ui.search.value.trim() || ui.category.value || ui.author.value;
    ui.results.textContent = hasFilters
      ? `筛选出 ${result.length} 篇`
      : `共 ${result.length} 篇`;
    ui.empty.hidden = result.length !== 0;
    ui.more.hidden = result.length <= shown;
    if (!ui.more.hidden) {
      ui.more.textContent = `加载更多（还有 ${result.length - shown} 篇）`;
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
  ui.category.addEventListener("change", resetPaging);
  ui.author.addEventListener("change", resetPaging);
  ui.more.addEventListener("click", () => {
    shown += pageSize;
    render();
  });
  ui.reset.addEventListener("click", () => {
    ui.search.value = "";
    ui.category.value = "";
    ui.author.value = "";
    resetPaging();
  });

  render();
})();
