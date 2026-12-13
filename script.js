// ARES Coffee Roasters — small, honest enhancements only.
// No tracking, no network calls, nothing stored.

(function () {
  "use strict";

  // Prices formatted for the visitor's locale, always in pounds.
  var gbp = new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP" });
  document.querySelectorAll("[data-price]").forEach(function (el) {
    var value = Number(el.getAttribute("data-price"));
    if (Number.isFinite(value)) el.textContent = gbp.format(value);
  });

  // Badge background preview — state lives in the URL so it can be shared.
  var badge = document.getElementById("badge");
  var choices = document.querySelectorAll("[data-badge-choice]");
  function setBadge(name, push) {
    if (!badge) return;
    badge.setAttribute("data-badge-bg", name);
    choices.forEach(function (btn) {
      btn.setAttribute("aria-pressed", String(btn.getAttribute("data-badge-choice") === name));
    });
    if (push) {
      var url = new URL(window.location.href);
      url.searchParams.set("badge", name);
      window.history.replaceState(null, "", url);
    }
  }
  var initial = new URLSearchParams(window.location.search).get("badge");
  if (initial && ["parchment", "black", "bronze", "crimson"].indexOf(initial) !== -1) {
    setBadge(initial, false);
  }
  choices.forEach(function (btn) {
    btn.addEventListener("click", function () {
      setBadge(btn.getAttribute("data-badge-choice"), true);
    });
  });

  // Tap-to-copy palette swatches, announced politely.
  var copyStatus = document.querySelector(".copy-status");
  document.querySelectorAll(".swatch").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var hex = btn.getAttribute("data-hex");
      function done() { if (copyStatus) copyStatus.textContent = "Copied " + hex + " to your clipboard."; }
      function failed() { if (copyStatus) copyStatus.textContent = "Copy failed — the hex value is " + hex + "."; }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(hex).then(done, failed);
      } else {
        failed();
      }
    });
  });

  // Join form — concept site, so say so plainly instead of faking a signup.
  var form = document.getElementById("join-form");
  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var input = document.getElementById("join-email");
      var status = form.querySelector(".form-status");
      if (!input.checkValidity()) {
        status.textContent = "That email address does not look complete — check it and try again.";
        input.focus();
        return;
      }
      status.textContent =
        "Thank you. ARES is a concept brand for now, so no list exists yet — nothing was sent or stored.";
      form.reset();
    });
  }

  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
