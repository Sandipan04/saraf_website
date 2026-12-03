(function () {
  "use strict";

  /* ---------------- Mobile navigation drawer ---------------- */
  var toggle = document.querySelector(".nav-toggle");
  var drawer = document.getElementById("mobile-drawer");
  var scrim = document.querySelector(".drawer-scrim");
  var lastFocused = null;

  function isOpen() {
    return drawer && drawer.classList.contains("open");
  }

  function openDrawer() {
    if (!drawer || !toggle) return;
    lastFocused = document.activeElement;
    drawer.classList.add("open");
    if (scrim) scrim.classList.add("open");
    toggle.setAttribute("aria-expanded", "true");
    drawer.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    var first = drawer.querySelector("a");
    if (first) first.focus();
  }

  function closeDrawer() {
    if (!drawer || !toggle) return;
    drawer.classList.remove("open");
    if (scrim) scrim.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
    drawer.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastFocused && typeof lastFocused.focus === "function") {
      lastFocused.focus();
    }
  }

  if (toggle && drawer) {
    toggle.addEventListener("click", function () {
      if (isOpen()) {
        closeDrawer();
      } else {
        openDrawer();
      }
    });

    if (scrim) {
      scrim.addEventListener("click", closeDrawer);
    }

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && isOpen()) {
        closeDrawer();
      }
    });

    // Close the drawer if the viewport grows past the mobile breakpoint.
    var mq = window.matchMedia("(min-width: 1024px)");
    var onChange = function (event) {
      if (event.matches && isOpen()) {
        closeDrawer();
      }
    };
    if (mq.addEventListener) {
      mq.addEventListener("change", onChange);
    } else if (mq.addListener) {
      mq.addListener(onChange);
    }
  }

  /* ---------------- "Click for surprise" collapsible ---------------- */
  var surpriseToggle = document.querySelector(".surprise-toggle");
  var surprisePanel = document.getElementById("surprise-panel");

  if (surpriseToggle && surprisePanel) {
    surpriseToggle.addEventListener("click", function () {
      var expanded = surpriseToggle.getAttribute("aria-expanded") === "true";
      surpriseToggle.setAttribute("aria-expanded", String(!expanded));
      if (expanded) {
        surprisePanel.hidden = true;
      } else {
        surprisePanel.hidden = false;
      }
    });
  }
})();
