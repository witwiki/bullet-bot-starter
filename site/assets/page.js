// Dual prompts: Cursor (default) + Claude (secondary). Prompts are fixed in each page's HTML on
// purpose: never take them from the URL, or anyone could make a link on this domain that opens an
// agent with their own instructions. Do not auto-navigate away from the page.
(function () {
  var fitBox = function (box) {
    if (!box) return;
    box.style.height = "auto";
    box.style.height = box.scrollHeight + 2 + "px";
  };

  var wireCopy = function (buttonId, box) {
    var copy = document.getElementById(buttonId);
    if (!copy || !box) return;
    var prompt = box.value.trim();
    box.value = prompt;
    fitBox(box);
    var icon = function (done) {
      var path = copy.querySelector("path");
      if (!path) return;
      path.setAttribute("d", done ? "M5 12.5l4.5 4.5L19 7.5" : "M9 9h10v10H9zM5 15V5h10");
      copy.classList.toggle("done", done);
      copy.setAttribute("aria-label", done ? "Copied" : "Copy");
    };
    copy.addEventListener("click", async function () {
      try {
        if (!navigator.clipboard) throw new Error("no clipboard");
        await navigator.clipboard.writeText(prompt);
      } catch (_) {
        box.focus();
        box.select();
        return;
      }
      icon(true);
      setTimeout(function () { icon(false); }, 2000);
    });
  };

  var cursorBox = document.getElementById("prompt-cursor");
  var claudeBox = document.getElementById("prompt-claude") || document.getElementById("prompt");

  wireCopy("copy-cursor", cursorBox);
  wireCopy("copy-claude", claudeBox);
  wireCopy("copy", claudeBox);

  window.addEventListener("resize", function () {
    fitBox(cursorBox);
    fitBox(claudeBox);
  });

  // Claude deep links only — from the Claude prompt text fixed in HTML, never from location.search.
  if (claudeBox) {
    var q = encodeURIComponent(claudeBox.value.trim());
    var openApp = document.getElementById("open-app");
    var openWeb = document.getElementById("open-web");
    if (openApp) openApp.href = "claude://code/new?q=" + q;
    if (openWeb) openWeb.href = "https://claude.ai/code?q=" + q;
  }
})();
