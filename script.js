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

// Dark hero product carousel — swaps product, copy and palette together.
(function () {
  "use strict";
  var hero = document.querySelector(".hero-dark");
  if (!hero) return;
  var products = {
    warrior: {
      name: "Warrior Blend", ghost: "WARRIOR", price: 14.5, unit: "/ 340 g bag",
      img: "assets/product-warrior.webp", w: 450, h: 710,
      alt: "Warrior Blend coffee bag in black with the bronze ARES Coffee Roasters badge",
      desc: "Dark roast, whole bean. Cocoa, toasted hazelnut and a whisper of smoke — built for early starts and long shifts.",
      basketName: "Warrior Blend"
    },
    spartan: {
      name: "Spartan Espresso", ghost: "SPARTAN", price: 13.5, unit: "/ 283 g bag",
      img: "assets/product-spartan.webp", w: 380, h: 570,
      alt: "Spartan Espresso coffee bag in terracotta with the ARES Coffee Roasters badge",
      desc: "Espresso roast, fine grind. Dark cherry and molasses with a bronze crema — short, direct, uncompromising.",
      basketName: "Spartan Espresso"
    },
    mug: {
      name: "Bronze Helmet Mug", ghost: "BRONZE", price: 16, unit: "/ stoneware mug",
      img: "assets/product-mug.webp", w: 430, h: 335,
      alt: "Bronze stoneware mug with the ARES Coffee Roasters badge",
      desc: "Stoneware in a bronze glaze, stamped with the helmet. Heavy in the hand, the way a mug should be.",
      basketName: "Bronze Helmet Mug"
    },
    duo: {
      name: "Phalanx Duo Set", ghost: "PHALANX", price: 26, unit: "/ gift box",
      img: "assets/product-cup.webp", w: 350, h: 490,
      alt: "Black ARES takeaway coffee cup with bronze badge",
      desc: "Both roasts and the takeaway cup in one gift box. The full line-up, ready to march.",
      basketName: "Phalanx Duo Set"
    }
  };
  var order = ["warrior", "spartan", "mug", "duo"];
  var current = "warrior";
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var gbp = new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP" });
  var img = document.getElementById("hero-product-img");
  var nameEl = document.getElementById("hero-product-name");
  var descEl = document.getElementById("hero-product-desc");
  var priceEl = document.getElementById("hero-product-price");
  var unitEl = document.getElementById("hero-product-unit");
  var ghostEl = document.getElementById("hero-ghost");
  var thumbs = document.querySelectorAll("[data-hero-choice]");

  function show(key) {
    var p = products[key];
    if (!p || key === current && hero.getAttribute("data-hero-product") === key) {
      // still allow first paint sync below
      if (key === current && nameEl.textContent === p.name) return;
    }
    current = key;
    hero.setAttribute("data-hero-product", key);
    thumbs.forEach(function (btn) {
      var active = btn.getAttribute("data-hero-choice") === key;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
    function swap() {
      img.src = p.img; img.width = p.w; img.height = p.h; img.alt = p.alt;
      nameEl.textContent = p.name;
      descEl.textContent = p.desc;
      priceEl.textContent = gbp.format(p.price);
      unitEl.textContent = p.unit;
      ghostEl.textContent = p.ghost;
      img.classList.remove("is-swapping");
    }
    if (reduced) { swap(); return; }
    img.classList.add("is-swapping");
    window.setTimeout(swap, 240);
  }

  var timer = null;
  var pauseBtn = document.getElementById("hero-pause");
  function startAuto() {
    if (reduced || timer) return;
    timer = window.setInterval(function () {
      show(order[(order.indexOf(current) + 1) % order.length]);
    }, 5200);
  }
  function stopAuto() {
    if (timer) { window.clearInterval(timer); timer = null; }
  }
  thumbs.forEach(function (btn) {
    btn.addEventListener("click", function () {
      show(btn.getAttribute("data-hero-choice"));
      stopAuto(); startAuto();
    });
  });
  hero.addEventListener("pointerenter", stopAuto);
  hero.addEventListener("pointerleave", function () {
    if (pauseBtn && pauseBtn.getAttribute("aria-pressed") !== "true") startAuto();
  });
  hero.addEventListener("focusin", stopAuto);
  if (pauseBtn) {
    if (reduced) {
      pauseBtn.setAttribute("aria-pressed", "true");
      pauseBtn.textContent = "Play rotation";
    }
    pauseBtn.addEventListener("click", function () {
      var paused = pauseBtn.getAttribute("aria-pressed") !== "true";
      pauseBtn.setAttribute("aria-pressed", String(paused));
      pauseBtn.textContent = paused ? "Play rotation" : "Pause rotation";
      if (paused) stopAuto(); else startAuto();
    });
  }
  startAuto();

  var orderBtn = document.getElementById("hero-order");
  if (orderBtn) orderBtn.addEventListener("click", function () {
    var target = products[current].basketName;
    document.querySelectorAll(".add-to-basket").forEach(function (btn) {
      if (btn.getAttribute("data-product") === target) btn.click();
    });
    var shop = document.getElementById("shop");
    if (shop) shop.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
  });
})();

// Motion layer: scroll entrances with stagger, bean parallax, basket pop.
(function () {
  "use strict";
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Scroll entrances — transform/opacity only, once, staggered per group.
  var targets = document.querySelectorAll(
    ".section h2, .section .lede, .roast-card, .product-card, " +
    ".mockup-figure, .device-figure, .menu-table, .story-grid > *, " +
    ".newsletter form, .basket-bar"
  );
  if (!reduced && "IntersectionObserver" in window) {
    var groups = new Map();
    targets.forEach(function (el) {
      var section = el.closest("section") || document.body;
      var index = groups.get(section) || 0;
      groups.set(section, index + 1);
      el.classList.add("reveal");
      el.style.setProperty("--reveal-delay", Math.min(index, 6) * 80 + "ms");
    });
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    targets.forEach(function (el) { observer.observe(el); });
  }

  // Bean parallax — rAF-throttled, no per-frame allocation.
  var hero = document.querySelector(".hero-dark");
  if (hero && !reduced && window.matchMedia("(pointer: fine)").matches) {
    var ticking = false, px = 0, py = 0;
    hero.addEventListener("pointermove", function (event) {
      var rect = hero.getBoundingClientRect();
      px = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      py = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(function () {
          hero.style.setProperty("--px", px.toFixed(3));
          hero.style.setProperty("--py", py.toFixed(3));
          ticking = false;
        });
      }
    });
  }

  // Basket pop when an item is added — feedback to the action.
  var bar = document.querySelector(".basket-bar");
  if (bar && !reduced) {
    document.querySelectorAll(".add-to-basket").forEach(function (btn) {
      btn.addEventListener("click", function () {
        bar.classList.remove("pop");
        void bar.offsetWidth;
        bar.classList.add("pop");
      });
    });
  }
})();
