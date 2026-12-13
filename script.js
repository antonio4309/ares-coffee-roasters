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
    latte: {
      name: "Warrior Iced Latte", ghost: "LATTE", price: 5.8, unit: "/ 16 oz cup",
      img: "assets/drink-latte.webp", w: 482, h: 1005,
      alt: "Warrior Iced Latte in a clear cup, marbled espresso and milk over ice with whipped cream and coffee beans",
      desc: "Double espresso marbled through cold milk over ice, whipped top, cocoa dust. Built for early starts and long shifts.",
      basketName: "Warrior Iced Latte", temp: "cold"
    },
    matcha: {
      name: "Spartan Matcha", ghost: "MATCHA", price: 6.2, unit: "/ 16 oz cup",
      img: "assets/drink-matcha.webp", w: 424, h: 920,
      alt: "Spartan Matcha in a clear cup, ceremonial green matcha layered over milk and ice with whipped cream",
      desc: "Ceremonial-grade matcha whisked to order, layered over milk and ice. Green, clean, uncompromising.",
      basketName: "Spartan Matcha", temp: "cold"
    },
    cocoa: {
      name: "Bronze Cocoa", ghost: "COCOA", price: 5.6, unit: "/ 16 oz cup",
      img: "assets/drink-cocoa.webp", w: 475, h: 1043,
      alt: "Bronze Cocoa in a clear cup, dark chocolate drink over ice with whipped cream and chocolate shavings",
      desc: "Dark cocoa folded through cold milk, chocolate shavings on whipped cream. Armour for a cold morning.",
      basketName: "Bronze Cocoa", temp: "cold"
    },
    lemon: {
      name: "Phalanx Lemon Tea", ghost: "LEMON", price: 5.2, unit: "/ 16 oz cup",
      img: "assets/drink-lemon.webp", w: 373, h: 720,
      alt: "Phalanx Lemon Tea in a clear cup, amber iced tea with lemon slices, crushed ice and mint",
      desc: "Amber tea over crushed ice, Sicilian lemon and mint. The lightest spear in the line-up.",
      basketName: "Phalanx Lemon Tea", temp: "cold"
    },
    flatwhite: {
      name: "Ares Flat White", ghost: "FLAT WHITE", price: 4.1, unit: "/ 12 oz cup",
      img: "assets/drink-flatwhite.webp", w: 405, h: 487,
      alt: "Ares Flat White in a faceted glass tumbler with the ARES badge, steam rising",
      desc: "Double shot under velvet milk, poured slow and served hot. No fuss, all armour.",
      basketName: "Ares Flat White", temp: "hot"
    },
    honeylatte: {
      name: "Bronze Honey Latte", ghost: "HONEY", price: 4.8, unit: "/ 12 oz cup",
      img: "assets/drink-honeylatte.webp", w: 521, h: 900,
      alt: "Bronze Honey Latte in a tall glass mug with honey-drizzled foam and the ARES badge",
      desc: "Greek honey and cinnamon folded through hot whipped milk. Bronze in a cup.",
      basketName: "Bronze Honey Latte", temp: "hot"
    },
    cappuccino: {
      name: "Spartan Cappuccino", ghost: "CAPPUCCINO", price: 4.3, unit: "/ 12 oz cup",
      img: "assets/drink-cappuccino.webp", w: 419, h: 339,
      alt: "Spartan Cappuccino in a wide glass cappuccino cup with cocoa-dusted foam and the ARES badge",
      desc: "Thick foam, cocoa dust, bronze roast underneath. Short, direct, hot.",
      basketName: "Spartan Cappuccino", temp: "hot"
    },
    greek: {
      name: "Greek Coffee", ghost: "GREEK", price: 3.8, unit: "/ small cup",
      img: "assets/drink-greek.webp", w: 341, h: 295,
      alt: "Greek Coffee in a small glass demitasse cup with thick foam, steam rising, ARES badge",
      desc: "Fine-ground and briki-brewed the unhurried way, thick foam on top.",
      basketName: "Greek Coffee", temp: "hot"
    }
  };
  var order = ["latte", "matcha", "cocoa", "lemon", "flatwhite", "honeylatte", "cappuccino", "greek"];
  var current = "latte";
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
    if (!nameEl || !img) return; // static Harbor-style hero
    var p = products[key];
    if (!p || key === current && hero.getAttribute("data-hero-product") === key) {
      // still allow first paint sync below
      if (key === current && nameEl.textContent === p.name) return;
    }
    current = key;
    hero.setAttribute("data-hero-product", key);
    hero.setAttribute("data-temp", p.temp || "cold");
    syncTempToggle(p.temp || "cold");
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

  var tempBtns = document.querySelectorAll("[data-temp-choice]");
  function syncTempToggle(temp) {
    tempBtns.forEach(function (btn) {
      var active = btn.getAttribute("data-temp-choice") === temp;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
    thumbs.forEach(function (btn) {
      btn.hidden = btn.getAttribute("data-temp") !== temp;
    });
    var eyebrow = hero.querySelector(".eyebrow");
    if (eyebrow) eyebrow.textContent = temp === "hot" ? "Hot drinks, made to order" : "Iced drinks, made to order";
    var tagline = hero.querySelector(".hero-tagline");
    if (tagline) tagline.innerHTML = temp === "hot" ? "Poured slow,<br>served hot." : "Poured slow,<br>served cold.";
  }
  tempBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var temp = btn.getAttribute("data-temp-choice");
      show(temp === "hot" ? "flatwhite" : "latte");
      stopAuto(); startAuto();
    });
  });
  syncTempToggle("cold");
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

// Animmaster-style touches: magnetic button + hero cursor glow.
(function () {
  "use strict";
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fine = window.matchMedia("(pointer: fine)").matches;
  if (reduced || !fine) return;

  document.querySelectorAll(".magnetic").forEach(function (btn) {
    btn.addEventListener("pointermove", function (event) {
      var rect = btn.getBoundingClientRect();
      var x = (event.clientX - rect.left - rect.width / 2) * 0.28;
      var y = (event.clientY - rect.top - rect.height / 2) * 0.38;
      btn.style.transform = "translate(" + x.toFixed(1) + "px," + y.toFixed(1) + "px)";
    });
    btn.addEventListener("pointerleave", function () { btn.style.transform = ""; });
  });

  var hero = document.querySelector(".hero-dark");
  if (hero) {
    var ticking = false, mx = 50, my = 40;
    hero.addEventListener("pointermove", function (event) {
      var rect = hero.getBoundingClientRect();
      mx = ((event.clientX - rect.left) / rect.width) * 100;
      my = ((event.clientY - rect.top) / rect.height) * 100;
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(function () {
          hero.style.setProperty("--mx", mx.toFixed(1) + "%");
          hero.style.setProperty("--my", my.toFixed(1) + "%");
          ticking = false;
        });
      }
    });
  }
})();

// Reserve form: honest status, no fake booking.
(function () {
  var form = document.getElementById("reserve-form");
  if (!form) return;
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var status = form.querySelector(".form-status");
    if (!form.checkValidity()) { form.reportValidity(); return; }
    if (status) status.textContent = "Table requests open soon — join the list below and we will tell you first.";
  });
})();
