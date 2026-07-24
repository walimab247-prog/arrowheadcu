/*
 * Arrowhead CU Info — shared front-end behaviour.
 * This is an unofficial, informational reference site about Arrowhead Credit
 * Union (arrowheadcu.org). It is not affiliated with or endorsed by them.
 *
 * Handles:
 *   1. FAQ accordion (expand/collapse answers + rotate the plus icon)
 *   2. Mobile navigation menu toggle
 *   3. Smooth in-page anchor scrolling
 *   4. Auto-updating footer year
 */
(function () {
  "use strict";

  function initFaq() {
    var items = document.querySelectorAll("[data-faq-item]");
    items.forEach(function (item) {
      var trigger = item.querySelector("[data-faq-trigger]");
      var answer = item.querySelector("[data-faq-answer]");
      var icon = item.querySelector("[data-faq-icon]");
      if (!trigger || !answer) {
        return;
      }
      // Collapsed by default.
      answer.hidden = true;

      trigger.setAttribute("role", "button");
      trigger.setAttribute("tabindex", "0");
      trigger.setAttribute("aria-expanded", "false");

      function toggle() {
        var isOpen = !answer.hidden;
        answer.hidden = isOpen;
        trigger.setAttribute("aria-expanded", String(!isOpen));
        if (icon) {
          icon.classList.toggle("rotate-45", !isOpen);
        }
      }

      trigger.addEventListener("click", toggle);
      trigger.addEventListener("keydown", function (event) {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          toggle();
        }
      });
    });
  }

  function initMobileMenu() {
    var toggle = document.querySelector("[data-menu-toggle]");
    var menu = document.querySelector("[data-mobile-menu]");
    if (!toggle || !menu) {
      return;
    }
    menu.hidden = true;
    toggle.setAttribute("aria-label", "Toggle navigation menu");
    toggle.setAttribute("aria-expanded", "false");

    function setOpen(open) {
      menu.hidden = !open;
      toggle.setAttribute("aria-expanded", String(open));
      toggle.classList.toggle("is-open", open);
    }

    toggle.addEventListener("click", function () {
      setOpen(menu.hidden);
    });

    // Close the menu after following a link.
    menu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setOpen(false);
      });
    });

    // Close on Escape.
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        setOpen(false);
      }
    });
  }

  function initSmoothAnchors() {
    document.querySelectorAll('a[href^="#"]').forEach(function (link) {
      var targetId = link.getAttribute("href");
      if (!targetId || targetId === "#") {
        return;
      }
      link.addEventListener("click", function (event) {
        var target = document.querySelector(targetId);
        if (target) {
          event.preventDefault();
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    });
  }

  function initYear() {
    var nodes = document.querySelectorAll("[data-year]");
    var year = String(new Date().getFullYear());
    nodes.forEach(function (node) {
      node.textContent = year;
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initFaq();
    initMobileMenu();
    initSmoothAnchors();
    initYear();
  });
})();
