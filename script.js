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

  // Join form.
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
        "You are on the list. First letter lands with the next roast drop.";
      form.reset();
    });
  }

  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
})();

// 3D tilt, basket and coin — enhancements, all optional.
(function () {
  "use strict";
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer = window.matchMedia("(pointer: fine)").matches;

  // Pointer-driven 3D tilt (transform only, reset on leave).
  if (!reduced && finePointer) {
    document.querySelectorAll("[data-tilt]").forEach(function (el) {
      el.addEventListener("pointermove", function (event) {
        var rect = el.getBoundingClientRect();
        var x = (event.clientX - rect.left) / rect.width - 0.5;
        var y = (event.clientY - rect.top) / rect.height - 0.5;
        el.style.setProperty("--ry", (x * 14).toFixed(2) + "deg");
        el.style.setProperty("--rx", (-y * 12).toFixed(2) + "deg");
      });
      el.addEventListener("pointerleave", function () {
        el.style.setProperty("--rx", "0deg");
        el.style.setProperty("--ry", "0deg");
      });
    });
  }

  // Basket — counts and totals.
  var gbp = new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP" });
  var basket = [];
  var summary = document.querySelector(".basket-summary");
  function renderBasket(message) {
    if (!summary) return;
    if (message) { summary.textContent = message; return; }
    if (!basket.length) { summary.textContent = "Basket is empty."; return; }
    var total = basket.reduce(function (sum, item) { return sum + item.price; }, 0);
    var names = basket.map(function (item) { return item.name; }).join(", ");
    summary.textContent =
      basket.length + (basket.length === 1 ? " item" : " items") +
      " — " + names + " — total " + gbp.format(total) + ".";
  }
  document.querySelectorAll(".add-to-basket").forEach(function (btn) {
    btn.addEventListener("click", function () {
      basket.push({ name: btn.getAttribute("data-product"), price: Number(btn.getAttribute("data-price")) });
      renderBasket();
    });
  });
  var clear = document.getElementById("basket-clear");
  if (clear) clear.addEventListener("click", function () { basket = []; renderBasket(); });
  var checkout = document.getElementById("basket-checkout");
  if (checkout) checkout.addEventListener("click", function () {
    renderBasket(basket.length
      ? "Online ordering opens soon — join the list below and we will tell you first."
      : "Basket is empty — add a product first.");
  });

  // Coin spin pause control (autoplay motion needs a pause).
  var coin = document.getElementById("badge-coin");
  var toggle = document.getElementById("coin-toggle");
  if (coin && toggle) {
    if (reduced) {
      coin.classList.add("paused");
      toggle.setAttribute("aria-pressed", "true");
      toggle.textContent = "Play coin spin";
    }
    toggle.addEventListener("click", function () {
      var paused = coin.classList.toggle("paused");
      toggle.setAttribute("aria-pressed", String(paused));
      toggle.textContent = paused ? "Play coin spin" : "Pause coin spin";
    });
  }
})();
