// 1. Light/dark switch. Follows the device setting until the visitor picks one.
(function () {
  var root = document.documentElement;
  var systemDark = window.matchMedia("(prefers-color-scheme: dark)");

  function read() {
    try { return localStorage.getItem("theme"); } catch (e) { return null; }
  }
  function save(theme) {
    try { localStorage.setItem("theme", theme); } catch (e) { /* storage blocked */ }
  }
  function current() {
    return root.dataset.theme || (systemDark.matches ? "dark" : "light");
  }

  // Runs in <head>, before the page is drawn, so there is no flash.
  var saved = read();
  if (saved === "light" || saved === "dark") root.dataset.theme = saved;

  document.addEventListener("DOMContentLoaded", function () {
    var button = document.getElementById("theme-toggle");
    function label() {
      var now = current();
      button.dataset.now = now;
      button.setAttribute("aria-label", "Switch to " + (now === "dark" ? "light" : "dark") + " mode");
    }
    button.hidden = false;
    label();
    button.addEventListener("click", function () {
      root.dataset.theme = current() === "dark" ? "light" : "dark";
      save(root.dataset.theme);
      label();
    });
    systemDark.addEventListener("change", label);
  });
})();

// 2. Scroll effects. Without this script, everything is simply visible.
document.addEventListener("DOMContentLoaded", function () {
  if (!("IntersectionObserver" in window)) return;

  // Ease blocks in as they scroll into view, once each.
  var reveal = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("seen");
      reveal.unobserve(entry.target);
    });
  }, { rootMargin: "0px 0px -6% 0px" });
  document.querySelectorAll("section > h2, .body:not(.timeline), .timeline .entry").forEach(function (block) {
    block.classList.add("reveal");
    reveal.observe(block);
  });

  // Underline the menu link for the section being read.
  var sections = Array.from(document.querySelectorAll("main > section"));
  var queued = false;
  var chosen = null; // a clicked menu link wins until the visitor scrolls
  function markCurrent() {
    queued = false;
    // The reading line slides from the top of the window to the bottom as you
    // scroll, so the short sections at the end of the page get their turn too.
    var room = document.documentElement.scrollHeight - window.innerHeight;
    var line = window.innerHeight * Math.min(1, window.scrollY / Math.max(room, 1));
    var now = sections.filter(function (section) {
      return section.getBoundingClientRect().top <= Math.max(line, 100);
    }).pop();
    if (chosen) now = chosen;
    document.querySelectorAll("nav a").forEach(function (link) {
      if (now && link.hash === "#" + now.id) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    });
  }
  window.addEventListener("scroll", function () {
    if (!queued) { queued = true; requestAnimationFrame(markCurrent); }
  }, { passive: true });
  document.querySelectorAll("nav a").forEach(function (link) {
    link.addEventListener("click", function () {
      chosen = document.querySelector(link.hash);
      markCurrent();
    });
  });
  ["wheel", "touchmove", "keydown", "pointerdown"].forEach(function (type) {
    window.addEventListener(type, function () { chosen = null; }, { passive: true });
  });
  markCurrent();
});
