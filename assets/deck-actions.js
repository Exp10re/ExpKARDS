(function () {
  "use strict";

  function fallbackCopy(text) {
    var area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    try {
      document.execCommand("copy");
    } finally {
      area.remove();
    }
  }

  document.querySelectorAll("[data-copy-deck]").forEach(function (button) {
    button.addEventListener("click", function () {
      var code = button.closest(".deck-code")?.querySelector("code");
      var text = code ? code.textContent : "";
      if (!text) return;

      var lines = text
        .split(/\r?\n/)
        .map(function (line) {
          return line.trim();
        })
        .filter(Boolean);
      var lastLine = lines[lines.length - 1] || "";
      if (lastLine.indexOf("%%") === 0) {
        text = lastLine;
      }

      var done = function () {
        var original = button.textContent;
        button.textContent = "已复制";
        button.classList.add("copied");
        window.setTimeout(function () {
          button.textContent = original;
          button.classList.remove("copied");
        }, 1600);
      };

      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(done).catch(function () {
          fallbackCopy(text);
          done();
        });
      } else {
        fallbackCopy(text);
        done();
      }
    });
  });
})();
