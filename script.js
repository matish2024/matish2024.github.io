// Light/dark switch. Follows the device setting until the visitor picks one.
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
      button.textContent = current() === "dark" ? "Light mode" : "Dark mode";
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
