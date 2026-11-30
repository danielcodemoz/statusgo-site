(function () {
  var root = document.documentElement;
  function sync() {
    var lang = root.getAttribute("data-lang") === "en" ? "en" : "pt";
    root.lang = lang === "en" ? "en" : "pt-MZ";
    document.querySelectorAll("[data-set-lang]").forEach(function (b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-set-lang") === lang ? "true" : "false");
    });
    document.querySelectorAll("img[data-alt-en]").forEach(function (img) {
      if (!img.hasAttribute("data-alt-pt")) img.setAttribute("data-alt-pt", img.alt);
      img.alt = img.getAttribute(lang === "en" ? "data-alt-en" : "data-alt-pt");
    });
    document.title = lang === "en"
      ? "StatusGo — keep the WhatsApp statuses you have seen"
      : "StatusGo — guarda os estados do WhatsApp que já viste";
    var tc = document.querySelector('meta[name="theme-color"]');
    if (tc) tc.setAttribute("content", root.getAttribute("data-theme") === "light" ? "#f5f8f8" : "#0b1214");
  }
  document.querySelectorAll("[data-set-lang]").forEach(function (b) {
    b.addEventListener("click", function () {
      var l = b.getAttribute("data-set-lang");
      root.setAttribute("data-lang", l);
      try { localStorage.setItem("statusgo-lang", l); } catch (e) {}
      sync();
    });
  });
  var tb = document.getElementById("theme-btn");
  if (tb) tb.addEventListener("click", function () {
    var t = root.getAttribute("data-theme") === "light" ? "dark" : "light";
    root.setAttribute("data-theme", t);
    try { localStorage.setItem("statusgo-theme", t); } catch (e) {}
    sync();
  });
  sync();
})();
