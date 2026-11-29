/* Language switcher: remember choice, redirect from the root page.
   Root page (index.html) must have data-lang-redirect on <body>. */
(function () {
  "use strict";

  var LANGS = ["kk", "ru", "en"];

  function storeLang(value) {
    try {
      window.localStorage.setItem("lang", value);
    } catch (error) {
      /* Storage unavailable (private mode etc.) — language is simply not saved. */
    }
  }

  function readLang() {
    try {
      var value = window.localStorage.getItem("lang");
      return value && LANGS.indexOf(value) !== -1 ? value : null;
    } catch (error) {
      return null;
    }
  }

  function init() {
    /* Switcher links: remember the chosen language, then follow the link. */
    var links = document.querySelectorAll(".lang-switch__link[data-lang]");
    Array.prototype.forEach.call(links, function (link) {
      link.addEventListener("click", function () {
        storeLang(link.getAttribute("data-lang"));
      });
    });

    var body = document.body;
    if (!body || !body.hasAttribute("data-lang-redirect")) return;

    /* Root page only: send the visitor to their preferred language folder. */
    var target = readLang();
    if (!target) {
      var browserLangs = window.navigator.languages || [window.navigator.language || "en"];
      for (var i = 0; i < browserLangs.length; i++) {
        var tag = browserLangs[i].toLowerCase();
        for (var j = 0; j < LANGS.length; j++) {
          if (tag === LANGS[j] || tag.indexOf(LANGS[j] + "-") === 0) {
            target = LANGS[j];
            break;
          }
        }
        if (target) break;
      }
    }

    var url = (target || "en") + "/";
    if (url !== window.location.pathname) {
      window.location.replace(url);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
