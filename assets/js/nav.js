/* Mobile navigation: menu button toggles the navigation panel. */
(function () {
  "use strict";

  function init() {
    var nav = document.querySelector(".site-nav");
    var button = document.querySelector(".menu-button");
    if (!nav || !button) return;

    document.documentElement.classList.add("js");
    button.hidden = false;

    var menuLabel = "Open menu";
    var closeLabel = "Close menu";
    if (window.I18N) {
      var lang = document.documentElement.lang || "en";
      var dict = window.I18N[lang] || window.I18N.en;
      if (dict) {
        if (dict["menu.open"]) menuLabel = dict["menu.open"];
        if (dict["menu.close"]) closeLabel = dict["menu.close"];
      }
    }

    var list = nav.querySelector(".site-nav__list");

    function setExpanded(expanded) {
      button.setAttribute("aria-expanded", expanded ? "true" : "false");
      button.setAttribute("aria-label", expanded ? closeLabel : menuLabel);
      if (list) list.classList.toggle("is-open", expanded);
      nav.classList.toggle("is-open", expanded);
    }

    button.addEventListener("click", function () {
      var isOpen = button.getAttribute("aria-expanded") === "true";
      setExpanded(!isOpen);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && button.getAttribute("aria-expanded") === "true") {
        setExpanded(false);
        button.focus();
      }
    });

    document.addEventListener("click", function (event) {
      if (
        button.getAttribute("aria-expanded") === "true" &&
        !nav.contains(event.target)
      ) {
        setExpanded(false);
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
