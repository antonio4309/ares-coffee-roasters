// ARES Coffee Co. — Website | Brand toggle, pressable products, basket.
// No tracking, no network calls. Basket ids/quantities only are kept in localStorage.
(function () {
  "use strict";
  var fmt = new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP" });
  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Website | Brand toggle ---------- */
  var viewWebsite = document.getElementById("view-website");
  var viewBrand = document.getElementById("view-brand");
  var btnWebsite = document.getElementById("toggle-website");
  var btnBrand = document.getElementById("toggle-brand");
  var viewToggle = document.getElementById("view-toggle");
  var currentView = "website";

  function showView(name, push) {
    if (!viewWebsite || !viewBrand || !btnWebsite || !btnBrand || !viewToggle) return;
    var brand = name === "brand";
    var switching = name !== currentView;
    currentView = name;
    viewWebsite.hidden = brand;
    viewBrand.hidden = !brand;
    btnWebsite.classList.toggle("is-active", !brand);
    btnBrand.classList.toggle("is-active", brand);
    btnWebsite.setAttribute("aria-pressed", String(!brand));
    btnBrand.setAttribute("aria-pressed", String(brand));
    viewToggle.classList.toggle("is-brand", brand);
    if (switching && !reducedMotion) {
      var shown = brand ? viewBrand : viewWebsite;
      var cls = brand ? "view-enter-right" : "view-enter-left";
      shown.classList.remove("view-enter-right", "view-enter-left");
      void shown.offsetWidth; /* restart the animation */
      shown.classList.add(cls);
      shown.addEventListener("animationend", function handler() {
        shown.classList.remove(cls);
        shown.removeEventListener("animationend", handler);
      });
    }
    if (push) {
      try { history.replaceState(null, "", brand ? "#brand" : "#website"); } catch (e) {}
    }
  }
  function goView(name) {
    showView(name, true);
    window.scrollTo({ top: 0, behavior: "auto" });
  }
  if (btnWebsite) btnWebsite.addEventListener("click", function () { goView("website"); });
  if (btnBrand) btnBrand.addEventListener("click", function () { goView("brand"); });
  document.querySelectorAll("[data-go-brand]").forEach(function (b) {
    b.addEventListener("click", function () { goView("brand"); });
  });
  document.querySelectorAll("[data-go-website]").forEach(function (b) {
    b.addEventListener("click", function () { goView("website"); });
  });
  if (location.hash === "#brand") { currentView = "brand"; showView("brand", false); }

  /* ---------- ARES marquee pause ---------- */
  var marqueeStrip = document.querySelector(".repeat-strip");
  var marqueePause = document.getElementById("marquee-pause");
  if (marqueeStrip && marqueePause) {
    marqueePause.addEventListener("click", function () {
      var paused = marqueeStrip.classList.toggle("is-paused");
      marqueePause.setAttribute("aria-pressed", String(paused));
      marqueePause.textContent = paused ? "Play" : "Pause";
      marqueePause.setAttribute("aria-label", paused ? "Play the moving ARES strip" : "Pause the moving ARES strip");
    });
  }

  /* ---------- Mobile navigation ---------- */
  var navToggle = document.getElementById("nav-toggle");
  var mobileNav = document.getElementById("mobile-nav");
  function setNav(open) {
    if (!navToggle || !mobileNav) return;
    mobileNav.hidden = !open;
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
    navToggle.textContent = open ? "Close" : "Menu";
  }
  if (navToggle && mobileNav) {
    navToggle.addEventListener("click", function () {
      var open = mobileNav.hidden;
      setNav(open);
      if (open) { var first = mobileNav.querySelector("a"); if (first) first.focus(); }
    });
    mobileNav.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () { setNav(false); });
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !mobileNav.hidden) { setNav(false); navToggle.focus(); }
    });
  }

  /* Broken images: hide gracefully, keep alt available to AT via title. */
  document.addEventListener("error", function (e) {
    var t = e.target;
    if (t && t.tagName === "IMG") { t.classList.add("img-broken"); if (t.alt) t.title = t.alt; }
  }, true);

  /* ---------- Menu + basket ---------- */
  var MENU = [
    { id: "espresso", category: "hot", meta: "60ml · Vegan · No allergens", name: "Espresso", price: 2.80, desc: "Short, bold and intense — the ARES way to start.", img: "assets/boldly/fav-espresso-glass-cutout.svg", w: 1057, h: 989, alt: "Espresso with golden crema in a clear glass mug", cutout: "fav-tint-cream" },
    { id: "americano", category: "hot", meta: "240ml · Vegan · No allergens", name: "Americano", price: 3.20, desc: "Long and smooth, roasted for slow mornings.", img: "assets/boldly/fav-americano-glass-cutout.svg", w: 892, h: 1100, alt: "Americano black coffee in a tall clear glass mug", cutout: "fav-tint-cream fav-drink-tall" },
    { id: "cortado", category: "hot", meta: "120ml · Vegetarian · Contains milk", name: "Cortado", price: 3.40, desc: "Espresso softened with warm milk, perfectly balanced.", img: "assets/boldly/fav-cortado-glass-cutout.svg", w: 884, h: 1100, alt: "Cortado in a small clear glass with heart latte art", cutout: "fav-tint-cream", tag: "Popular" },
    { id: "flat-white", category: "hot", meta: "180ml · Vegetarian · Contains milk", name: "Flat White", price: 3.60, desc: "Velvety milk over a double shot. Creamy and bold.", img: "assets/boldly/fav-flat-white-glass-cutout.svg", w: 903, h: 1100, alt: "Flat white with rosetta latte art in a faceted clear glass", cutout: "fav-tint-cream" },
    { id: "spiced-fig-latte", category: "iced", meta: "350ml iced · Vegetarian · Contains milk", name: "Spiced Fig & Cacao Latte", price: 4.40, desc: "Our signature — spiced fig and dark cacao warmth.", img: "assets/boldly/fav-spiced-fig-latte-ant-cutout.svg", w: 600, h: 1100, alt: "Iced spiced fig and cacao latte in a tall glass with caramel drizzle over ice", cutout: "fav-tint-cream fav-drink-tall", tag: "Popular" },
    { id: "cold-brew", category: "iced", meta: "350ml iced · Vegan · No allergens", name: "Cold Brew", price: 3.90, desc: "Slow-steeped and served over ice. Properly cold.", img: "assets/boldly/fav-cold-brew-ant-cutout.svg", w: 617, h: 1100, alt: "Cold brew coffee over ice in a tall glass", cutout: "fav-tint-cream fav-drink-tall", tag: "Popular" },
    { id: "honey-sesame-ring", category: "bakery", meta: "Baked daily · Vegetarian · Contains gluten, milk, egg", name: "Glazed Honey Ring", price: 3.50, desc: "Glazed in golden honey, baked for your roast.", img: "assets/boldly/fav-honey-sesame-ring-ant-cutout2.svg", w: 1100, h: 893, alt: "Glazed honey ring pastry", cutout: "fav-tint-cream" },
    { id: "butter-croissant", category: "bakery", meta: "Baked daily · Vegetarian · Contains gluten, milk, egg", name: "Butter Croissant", price: 3.20, desc: "Flaky, buttery and warm from the oven.", img: "assets/boldly/fav-butter-croissant-ant-cutout2.svg", w: 1100, h: 717, alt: "Golden butter croissant", cutout: "fav-tint-cream" },
    { id: "dark-cacao-cookie", category: "bakery", meta: "Baked daily · Vegetarian · Contains gluten, milk, egg, soya", name: "Dark Cacao Cookie", price: 3.10, desc: "Soft centre, dark cacao chunks, baked daily.", img: "assets/boldly/fav-dark-cacao-cookie-ant-cutout2.svg", w: 1100, h: 812, alt: "Dark cacao chunk cookie", cutout: "fav-tint-cream" }
  ];
  var COMBOS = [
    { id: "combo-espresso-croissant", name: "Espresso + Croissant combo", price: 6.00 },
    { id: "combo-flatwhite-cookie", name: "Flat White + Cookie combo", price: 6.70 },
    { id: "combo-latte-ring", name: "Spiced Fig Latte + Honey Ring combo", price: 7.90 }
  ];
  var BASKET_KEY = "ares-basket-v1";
  var basket = loadBasket(); // id -> qty, validated against MENU/COMBOS
  function loadBasket() {
    try {
      var raw = JSON.parse(window.localStorage.getItem(BASKET_KEY) || "{}");
      var clean = {};
      Object.keys(raw).forEach(function (id) {
        var qty = Math.floor(Number(raw[id]));
        if (itemById(id) && qty >= 1 && qty <= 99) clean[id] = qty;
      });
      return clean;
    } catch (e) { return {}; }
  }
  function saveBasket() {
    try { window.localStorage.setItem(BASKET_KEY, JSON.stringify(basket)); } catch (e) {}
  }
  function announceBasket(msg) {
    var el = document.getElementById("basket-announce");
    if (el) el.textContent = msg;
  }

  function itemById(id) { return MENU.concat(COMBOS).find(function (m) { return m.id === id; }); }

  function addToBasket(id, btn) {
    var item = itemById(id);
    if (!item) return;
    basket[id] = Math.min((basket[id] || 0) + 1, 99);
    saveBasket();
    renderBasket(true);
    announceBasket(item.name + " added to basket.");
    if (btn) {
      var label = btn.textContent;
      btn.textContent = "Added";
      btn.classList.remove("is-added");
      void btn.offsetWidth;
      btn.classList.add("is-added");
      setTimeout(function () { btn.textContent = label; btn.classList.remove("is-added"); }, 900);
    }
  }

  function renderMenu(filter) {
    var grid = document.getElementById("fav-grid");
    if (!grid) return;
    grid.innerHTML = "";
    var items = MENU.filter(function (m) { return !filter || filter === "all" || m.category === filter; });
    var status = document.getElementById("menu-filter-status");
    if (status) status.textContent = "Showing " + items.length + " menu items.";
    items.forEach(function (m) {
      var card = document.createElement("article");
      card.className = "fav-card";
      var wrap = document.createElement("div");
      wrap.className = "fav-img-wrap";
      var img = document.createElement("img");
      img.src = m.img; img.alt = m.alt; img.width = m.w; img.height = m.h; img.loading = "lazy";
      if (m.cutout) img.className = "fav-cutout " + m.cutout;
      wrap.appendChild(img);
      if (m.tag) {
        var tag = document.createElement("span");
        tag.className = "fav-tag"; tag.textContent = m.tag;
        wrap.appendChild(tag);
      }
      var body = document.createElement("div");
      body.className = "fav-body";
      var h = document.createElement("h3"); h.textContent = m.name;
      var d = document.createElement("p"); d.className = "fav-desc"; d.textContent = m.desc;
      var meta = document.createElement("p"); meta.className = "fav-meta"; meta.textContent = m.meta || "";
      var foot = document.createElement("p"); foot.className = "fav-foot";
      var price = document.createElement("span");
      price.className = "fav-price"; price.textContent = fmt.format(m.price);
      var add = document.createElement("button");
      add.type = "button"; add.className = "add-btn"; add.textContent = "Add";
      add.setAttribute("aria-label", "Add " + m.name + " to basket, " + fmt.format(m.price));
      add.addEventListener("click", function () { addToBasket(m.id, add); });
      foot.append(price, add);
      body.append(h, d, meta, foot);
      card.append(wrap, body);
      grid.appendChild(card);
    });
  }
  document.querySelectorAll("[data-add]").forEach(function (btn) {
    btn.addEventListener("click", function () { addToBasket(btn.getAttribute("data-add"), btn); });
  });
  document.querySelectorAll("[data-filter]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      document.querySelectorAll("[data-filter]").forEach(function (b) {
        var on = b === btn;
        b.classList.toggle("is-active", on);
        b.setAttribute("aria-pressed", String(on));
      });
      renderMenu(btn.getAttribute("data-filter"));
    });
  });

  var basketList = document.getElementById("basket-list");
  var basketEmpty = document.getElementById("basket-empty");
  var basketTotal = document.getElementById("basket-total");
  var basketCount = document.getElementById("basket-count");

  function renderBasket(pop) {
    if (!basketList || !basketEmpty || !basketTotal || !basketCount) return;
    basketList.innerHTML = "";
    var total = 0, count = 0;
    Object.keys(basket).forEach(function (id) {
      var m = itemById(id), qty = basket[id];
      if (!m || qty < 1) return;
      total += m.price * qty; count += qty;
      var li = document.createElement("li");
      li.className = "basket-row";
      var name = document.createElement("span");
      name.className = "basket-row-name";
      name.textContent = m.name;
      var minus = document.createElement("button");
      minus.type = "button"; minus.className = "qty-btn"; minus.textContent = "−";
      minus.setAttribute("aria-label", "Remove one " + m.name);
      minus.addEventListener("click", function () {
        basket[id] -= 1; if (basket[id] < 1) delete basket[id];
        saveBasket(); renderBasket();
        announceBasket(m.name + " quantity updated.");
      });
      var q = document.createElement("span");
      q.textContent = qty; q.setAttribute("aria-label", "Quantity " + qty);
      var plus = document.createElement("button");
      plus.type = "button"; plus.className = "qty-btn"; plus.textContent = "+";
      plus.setAttribute("aria-label", "Add one more " + m.name);
      plus.addEventListener("click", function () {
        basket[id] = Math.min(basket[id] + 1, 99);
        saveBasket(); renderBasket();
        announceBasket(m.name + " quantity updated.");
      });
      var remove = document.createElement("button");
      remove.type = "button"; remove.className = "remove-btn"; remove.textContent = "Remove";
      remove.setAttribute("aria-label", "Remove " + m.name + " from basket");
      remove.addEventListener("click", function () {
        delete basket[id]; saveBasket(); renderBasket();
        announceBasket(m.name + " removed from basket.");
      });
      var line = document.createElement("span");
      line.className = "basket-row-total";
      line.textContent = fmt.format(m.price * qty);
      li.append(name, minus, q, plus, line, remove);
      basketList.appendChild(li);
    });
    basketEmpty.hidden = count > 0;
    basketTotal.textContent = fmt.format(total);
    basketCount.textContent = count;
    if (pop && !reducedMotion) {
      var basketBtn = document.getElementById("basket-open");
      [basketCount, basketBtn].filter(Boolean).forEach(function (el) {
        el.classList.remove("is-pop");
        void el.offsetWidth;
        el.classList.add("is-pop");
        el.addEventListener("animationend", function handler() {
          el.classList.remove("is-pop");
          el.removeEventListener("animationend", handler);
        });
      });
    }
  }
  renderMenu();
  renderBasket();

  var basketDialog = document.getElementById("basket-dialog");
  var basketOpenBtn = document.getElementById("basket-open");
  var basketCloseBtn = document.getElementById("basket-close");
  var basketClearBtn = document.getElementById("basket-clear");
  if (basketDialog && basketOpenBtn) basketOpenBtn.addEventListener("click", function () { basketDialog.showModal(); });
  if (basketDialog && basketCloseBtn) basketCloseBtn.addEventListener("click", function () { basketDialog.close(); });
  if (basketClearBtn) basketClearBtn.addEventListener("click", function () {
    basket = {}; saveBasket(); renderBasket(); announceBasket("Basket cleared.");
  });
  if (basketDialog) {
    basketDialog.addEventListener("click", function (e) { if (e.target === basketDialog) basketDialog.close(); });
    basketDialog.addEventListener("close", function () { if (basketOpenBtn) basketOpenBtn.focus(); });
  }

  /* ---------- Pressable products ---------- */
  var PRODUCTS = {
    bag: {
      title: "Spiced Fig & Dark Cacao",
      desc: "Whole bean \u2022 500g. 100% roasted Arabica coffee beans with natural spiced fig and dark cacao essence. For best results: 60g of freshly ground coffee per 1L of filtered water. Press a view to turn the bag.",
      views: [
        { label: "Front", src: "assets/boldly/blend-spiced-fig-cutout.svg", w: 721, h: 1100, alt: "Front of the terracotta ARES pouch \u2014 warrior, ARES, Boldly Brewed, Spiced Fig and Dark Cacao 500g" },
        { label: "Angle", src: "assets/boldly/bag-angle-cutout.svg", w: 679, h: 1100, alt: "Terracotta ARES bag at an angle" },
        { label: "Back", src: "assets/boldly/bag-back-cutout.svg", w: 645, h: 1100, alt: "Back of the bag \u2014 Our Story, ingredients, meander border" },
        { label: "Side", src: "assets/boldly/bag-side-cutout.svg", w: 389, h: 1100, alt: "Side of the bag \u2014 brew guide, 60g per 1L, helmet mark" }
      ]
    },
    mediterranean: {
      title: "Mediterranean Espresso Blend",
      desc: "Whole bean \u2022 1kg, in the kraft ARES bag. Boldly Brewed.",
      views: [{ label: "Front", src: "assets/boldly/blend-mediterranean-espresso-cutout.svg", w: 651, h: 1100, alt: "Kraft ARES coffee bag \u2014 Mediterranean Espresso Blend, whole bean coffee, 1kg" }]
    },
    hazelnut: {
      title: "Roasted Hazelnut & Honey",
      desc: "Whole bean \u2022 500g, in the olive ARES pouch. Boldly Brewed.",
      views: [{ label: "Front", src: "assets/boldly/blend-hazelnut-honey-cutout.svg", w: 647, h: 1100, alt: "Olive ARES coffee pouch \u2014 Roasted Hazelnut and Honey, whole bean coffee, 500g" }]
    }
  };

  var dialog = document.getElementById("product-dialog");
  var dialogImg = document.getElementById("dialog-img");
  var dialogTitle = document.getElementById("dialog-title");
  var dialogDesc = document.getElementById("dialog-desc");
  var dialogViews = document.getElementById("dialog-views");
  var lastOpener = null;

  function openProduct(key, opener) {
    var p = PRODUCTS[key];
    if (!p || !dialog || !dialogImg || !dialogTitle || !dialogDesc || !dialogViews) return;
    lastOpener = opener;
    dialogTitle.textContent = p.title;
    dialogDesc.textContent = p.desc;
    dialogViews.innerHTML = "";
    p.views.forEach(function (v, i) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "view-btn";
      b.textContent = v.label;
      b.setAttribute("aria-pressed", String(i === 0));
      b.setAttribute("aria-label", "Show " + v.label.toLowerCase() + " view of " + p.title);
      b.addEventListener("click", function () {
        dialogViews.querySelectorAll(".view-btn").forEach(function (x) {
          x.setAttribute("aria-pressed", String(x === b));
        });
        function swap() {
          dialogImg.src = v.src;
          dialogImg.alt = v.alt;
          dialogImg.width = v.w;
          dialogImg.height = v.h;
          dialogImg.classList.remove("is-switching");
        }
        if (reducedMotion || dialogImg.getAttribute("src") === v.src) { swap(); return; }
        dialogImg.classList.add("is-switching");
        setTimeout(swap, 170);
      });
      dialogViews.appendChild(b);
    });
    p.views.forEach(function (v) { var pre = new Image(); pre.src = v.src; });
    dialogImg.classList.remove("is-switching");
    dialogImg.src = p.views[0].src;
    dialogImg.alt = p.views[0].alt;
    dialogImg.width = p.views[0].w;
    dialogImg.height = p.views[0].h;
    dialog.showModal();
  }
  document.querySelectorAll("[data-product]").forEach(function (card) {
    card.addEventListener("click", function () { openProduct(card.getAttribute("data-product"), card); });
  });
  var dialogCloseBtn = document.getElementById("dialog-close");
  if (dialog && dialogCloseBtn) dialogCloseBtn.addEventListener("click", function () { dialog.close(); });
  if (dialog) {
    dialog.addEventListener("click", function (e) { if (e.target === dialog) dialog.close(); });
    dialog.addEventListener("close", function () { if (lastOpener) lastOpener.focus(); });
  }

  /* ---------- This week at ARES ----------
     EDIT WEEKLY: change WEEK_UPDATED and the WEEK entries below.
     Keep it honest: only list what is genuinely on. */
  var WEEK_UPDATED = "Updated for the week of 15 December 2026";
  var WEEK = [
    { note: "roaster's pick this week", title: "Coffee of the week",
      img: "assets/boldly/blend-spiced-fig-cutout.svg", w: 700, h: 1100,
      alt: "Spiced Fig and Dark Cacao whole bean bag",
      text: "Spiced Fig & Dark Cacao. Warm spice, dark chocolate, no syrupy nonsense. Try it as a flat white or take a 500g bag home." },
    { title: "Seasonal menu",
      img: "assets/boldly/fav-spiced-fig-latte-ant-cutout.svg", w: 600, h: 1100,
      alt: "Iced spiced fig latte",
      text: "Winter means spiced fig in everything we can get away with — hot latte, iced latte, and the honey ring next to it. When it is gone, it is gone." },
    { title: "Meet the roaster",
      img: "assets/boldly/barista.svg", w: 1200, h: 800,
      alt: "Barista in an ARES apron",
      text: "The person roasting your coffee drinks it first, every batch. If it is not good enough for our own cup, it does not go in yours." },
    { note: "yes, it really looks like this", title: "Behind the scenes",
      img: "assets/boldly/croissant-bags.svg", w: 1024, h: 1024,
      alt: "Croissants in ARES pastry bags",
      text: "Bakes in the morning, beans roasted in small batches, cups everywhere. Real café life is a bit messy — the coffee still has to be right." }
  ];
  (function renderWeek() {
    var grid = document.getElementById("alive-grid");
    var label = document.getElementById("week-updated");
    if (label) label.textContent = WEEK_UPDATED;
    if (!grid) return;
    WEEK.forEach(function (item) {
      var card = document.createElement("article");
      card.className = "alive-card";
      var img = document.createElement("img");
      img.src = item.img; img.alt = item.alt; img.width = item.w; img.height = item.h; img.loading = "lazy";
      card.appendChild(img);
      if (item.note) {
        var note = document.createElement("p");
        note.className = "hand-note"; note.textContent = item.note;
        card.appendChild(note);
      }
      var h3 = document.createElement("h3"); h3.textContent = item.title;
      var p = document.createElement("p"); p.textContent = item.text;
      card.append(h3, p);
      grid.appendChild(card);
    });
  })();

  /* ---------- Honest forms (nothing is sent anywhere) ---------- */
  var reserveForm = document.getElementById("reserve-form");
  if (reserveForm) {
    var dateInput = reserveForm.querySelector('input[name="date"]');
    if (dateInput) {
      var today = new Date();
      var iso = today.getFullYear() + "-" +
        String(today.getMonth() + 1).padStart(2, "0") + "-" +
        String(today.getDate()).padStart(2, "0");
      dateInput.min = iso;
    }
    reserveForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var f = new FormData(reserveForm);
      var status = document.getElementById("reserve-status");
      var party = Number(f.get("party"));
      if (dateInput && f.get("date") && f.get("date") < dateInput.min) {
        if (status) status.textContent = "Please choose a date from today onwards. Nothing has been sent.";
        dateInput.focus(); return;
      }
      if (!party || party < 1 || party > 20) {
        if (status) status.textContent = "Party size must be between 1 and 20. Nothing has been sent.";
        return;
      }
      var when = [f.get("date"), f.get("time")].filter(Boolean).join(" at ");
      if (status) status.textContent =
        "Not submitted yet: table requests open soon, so this has NOT been sent or confirmed. " +
        "Your details: " + (f.get("first") || "") + " " + (f.get("last") || "") +
        (when ? ", " + when : "") + ", party of " + (f.get("party") || "?") +
        ". Please order at the counter for now.";
    });
  }
  var newsletterForm = document.getElementById("newsletter-form");
  if (newsletterForm) {
    newsletterForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var nStatus = document.getElementById("newsletter-status");
      if (nStatus) nStatus.textContent =
        "Newsletter sign-up opens soon — your email has not been sent or stored.";
    });
  }

  /* Section anchors always land on the Website view */
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    var hash = a.getAttribute("href");
    if (hash.length < 2 || hash === "#brand" || hash === "#website") return;
    a.addEventListener("click", function (e) {
      var target = document.querySelector(hash);
      if (!target) return;
      e.preventDefault();
      if (currentView !== "website") showView("website", true);
      target.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
      try { history.replaceState(null, "", hash); } catch (err) {}
    });
  });

  /* ---------- Colour copy ---------- */
  var copyStatus = document.getElementById("copy-status");
  document.querySelectorAll("[data-copy]").forEach(function (sw) {
    sw.addEventListener("click", function () {
      var hex = sw.getAttribute("data-copy");
      function done() {
        if (copyStatus) copyStatus.textContent = hex + " copied.";
        sw.classList.remove("is-copied");
        void sw.offsetWidth;
        sw.classList.add("is-copied");
        setTimeout(function () { sw.classList.remove("is-copied"); }, 600);
      }
      function fallback() {
        var ta = document.createElement("textarea");
        ta.value = hex;
        ta.setAttribute("readonly", "");
        ta.style.position = "absolute"; ta.style.left = "-9999px";
        document.body.appendChild(ta);
        ta.select();
        var ok = false;
        try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
        document.body.removeChild(ta);
        if (ok) { done(); }
        else if (copyStatus) { copyStatus.textContent = "Copy this hex: " + hex; }
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(hex).then(done, fallback);
      } else {
        fallback();
      }
    });
  });

  /* ---------- Scroll reveals (once, progressive enhancement) ---------- */
  if (!reducedMotion && "IntersectionObserver" in window) {
    var revealTargets = document.querySelectorAll(
      ".section .eyebrow, .section h2, .menu-note, .ed-photo, .ed-copy p," +
      ".category, .fav-card, .combo-card, .story-card, .alive-card, .gallery-grid img," +
      ".reserve-copy, .reserve-card, .visit-photo, .visit-copy," +
      ".product-card, .split-copy, .split-img, .brand-grid img, .swatch," +
      ".copy-status, .meander-band, .system-note, .brand-hero .eyebrow," +
      ".brand-hero .lede, .brand-hero .btn, .footer-ares, .site-footer p"
    );
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        revealObserver.unobserve(el);
        el.classList.add("is-in");
        /* Clean up after the reveal so hover transforms stay snappy. */
        setTimeout(function () {
          el.classList.remove("js-reveal", "is-in");
          el.style.removeProperty("--reveal-delay");
          if (el.classList.contains("story-card")) el.classList.add("is-floating");
        }, 1100);
      });
    }, { threshold: 0, rootMargin: "0px 0px 14% 0px" });
    var staggerCount = new Map();
    revealTargets.forEach(function (el) {
      var parent = el.parentElement;
      var n = (staggerCount.get(parent) || 0) + 1;
      staggerCount.set(parent, n);
      var delay = Math.min((n - 1) * 70, 280);
      /* Column stagger so rows ripple left-to-right like the video. */
      if (el.classList.contains("fav-card")) delay = ((n - 1) % 3) * 110;
      if (el.classList.contains("category")) { delay = (n - 1) * 110; el.classList.add("js-pop"); }
      if (el.classList.contains("product-card")) delay = ((n - 1) % 3) * 90;
      if (el.classList.contains("combo-card") || el.classList.contains("story-card")) delay = ((n - 1) % 3) * 110;
      if (el.classList.contains("reserve-copy") || el.classList.contains("visit-copy")) el.classList.add("js-from-left");
      if (el.classList.contains("reserve-card") || el.classList.contains("visit-photo")) el.classList.add("js-from-right");
      el.style.setProperty("--reveal-delay", delay + "ms");
      el.classList.add("js-reveal");
      revealObserver.observe(el);
    });
    /* Straight away, no refresh needed: anything already on screen (or
       scrolled past on reload) reveals on the next frame, and we re-check
       on load/pageshow in case layout or scroll restoration moved things. */
    function revealSweep() {
      var vh = window.innerHeight || 0;
      document.querySelectorAll(".js-reveal:not(.is-in)").forEach(function (el) {
        var r = el.getBoundingClientRect();
        if (r.top < vh * 1.08 && r.bottom > 0) {
          revealObserver.unobserve(el);
          el.classList.add("is-in");
          setTimeout(function () {
            el.classList.remove("js-reveal", "is-in");
            el.style.removeProperty("--reveal-delay");
            if (el.classList.contains("story-card")) el.classList.add("is-floating");
          }, 1100);
        } else if (r.bottom <= 0) {
          revealObserver.unobserve(el);
          el.classList.remove("js-reveal");
          el.style.removeProperty("--reveal-delay");
        }
      });
    }
    requestAnimationFrame(function () { requestAnimationFrame(revealSweep); });
    window.addEventListener("load", revealSweep);
    window.addEventListener("pageshow", revealSweep);
    setTimeout(revealSweep, 600);
  }

  /* ---------- Scroll-driven parallax (video style) ----------
     rAF-throttled, passive listener, reads batched before writes.
     Sets CSS vars only; transforms live in styles.css. */
  var siteHeader = document.querySelector(".site-header");
  function headerState() {
    if (siteHeader) siteHeader.classList.toggle("is-scrolled", window.scrollY > 24);
  }
  headerState();
  if (!reducedMotion) {
    var heroBand = document.querySelector(".hero-band");
    var galleryGrid = document.querySelector(".gallery-grid");
    var gallerySection = document.getElementById("gallery");
    var parallaxItems = Array.prototype.slice.call(document.querySelectorAll("[data-parallax]"));
    var ticking = false;
    function clamp01(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
    function updateParallax() {
      ticking = false;
      headerState();
      var vh = window.innerHeight || 1;
      var factor = window.innerWidth < 700 ? 0.45 : 1;
      /* --- reads --- */
      var heroRect = heroBand && viewWebsite && !viewWebsite.hidden ? heroBand.getBoundingClientRect() : null;
      var galRect = gallerySection && !viewWebsite.hidden ? gallerySection.getBoundingClientRect() : null;
      var rects = parallaxItems.map(function (el) { return el.getBoundingClientRect(); });
      /* --- writes --- */
      if (heroRect && heroRect.bottom > 0 && heroRect.height > 0) {
        var hp = clamp01(-heroRect.top / heroRect.height);
        heroBand.style.setProperty("--hero-text-y", (-hp * 74 * factor).toFixed(1) + "px");
        heroBand.style.setProperty("--hero-prod-y", (hp * 130 * factor).toFixed(1) + "px");
        heroBand.style.setProperty("--hero-prod-rot", (hp * 2.6 * factor).toFixed(2) + "deg");
        heroBand.style.setProperty("--hero-prod-scale", (1 - hp * 0.045).toFixed(3));
      }
      parallaxItems.forEach(function (el, i) {
        var r = rects[i];
        if (!r.height || r.bottom < -80 || r.top > vh + 80) return;
        var speed = parseFloat(el.getAttribute("data-parallax")) || 0;
        var offset = (r.top + r.height / 2) - vh / 2;
        el.style.setProperty("--py", (-offset * speed * factor).toFixed(1) + "px");
      });
      if (galleryGrid && galRect && galRect.height > 0) {
        var gp = clamp01((vh - galRect.top) / (vh + galRect.height));
        galleryGrid.style.setProperty("--gx", ((0.5 - gp) * 92 * factor).toFixed(1) + "px");
      }
    }
    function requestParallax() {
      if (!ticking) { ticking = true; window.requestAnimationFrame(updateParallax); }
    }
    window.addEventListener("scroll", requestParallax, { passive: true });
    window.addEventListener("resize", requestParallax, { passive: true });
    document.querySelectorAll(".toggle-btn,[data-go-brand],[data-go-website]").forEach(function (b) {
      b.addEventListener("click", function () { setTimeout(requestParallax, 60); });
    });
    updateParallax();

    /* Pause ambient floats while offscreen. */
    if ("IntersectionObserver" in window) {
      var floatObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          entry.target.classList.toggle("float-paused", !entry.isIntersecting);
        });
      }, { threshold: 0 });
      document.querySelectorAll(".story-card,.hero-sticker").forEach(function (el) {
        floatObserver.observe(el);
      });
    }
  } else {
    window.addEventListener("scroll", headerState, { passive: true });
  }
})();
