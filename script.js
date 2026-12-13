// ARES Coffee Co. — Website | Brand toggle, pressable products, basket.
// No tracking, no network calls, nothing stored. Prices from Ant's menu card.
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
  btnWebsite.addEventListener("click", function () { goView("website"); });
  btnBrand.addEventListener("click", function () { goView("brand"); });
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

  /* ---------- Menu + basket ---------- */
  var MENU = [
    { id: "espresso", meta: "60ml · Vegan · No allergens", name: "Espresso", price: 2.80, desc: "Short, bold and intense — the ARES way to start.", img: "assets/boldly/fav-espresso-glass-cutout.svg", w: 1057, h: 989, alt: "Espresso with golden crema in a clear glass mug", cutout: "fav-tint-cream" },
    { id: "americano", meta: "240ml · Vegan · No allergens", name: "Americano", price: 3.20, desc: "Long and smooth, roasted for slow mornings.", img: "assets/boldly/fav-americano-glass-cutout.svg", w: 892, h: 1100, alt: "Americano black coffee in a tall clear glass mug", cutout: "fav-tint-cream fav-drink-tall" },
    { id: "cortado", meta: "120ml · Vegetarian · Contains milk", name: "Cortado", price: 3.40, desc: "Espresso softened with warm milk, perfectly balanced.", img: "assets/boldly/fav-cortado-glass-cutout.svg", w: 884, h: 1100, alt: "Cortado in a small clear glass with heart latte art", cutout: "fav-tint-cream", tag: "Popular" },
    { id: "flat-white", meta: "180ml · Vegetarian · Contains milk", name: "Flat White", price: 3.60, desc: "Velvety milk over a double shot. Creamy and bold.", img: "assets/boldly/fav-flat-white-glass-cutout.svg", w: 903, h: 1100, alt: "Flat white with rosetta latte art in a faceted clear glass", cutout: "fav-tint-cream" },
    { id: "spiced-fig-latte", meta: "350ml iced · Vegetarian · Contains milk", name: "Spiced Fig & Cacao Latte", price: 4.40, desc: "Our signature — spiced fig and dark cacao warmth.", img: "assets/boldly/fav-spiced-fig-latte-ant-cutout.svg", w: 600, h: 1100, alt: "Iced spiced fig and cacao latte in a tall glass with caramel drizzle over ice", cutout: "fav-tint-cream fav-drink-tall", tag: "Popular" },
    { id: "cold-brew", meta: "350ml iced · Vegan · No allergens", name: "Cold Brew", price: 3.90, desc: "Slow-steeped and served over ice. Chilled to perfection.", img: "assets/boldly/fav-cold-brew-ant-cutout.svg", w: 617, h: 1100, alt: "Cold brew coffee over ice in a tall glass", cutout: "fav-tint-cream fav-drink-tall", tag: "Popular" },
    { id: "honey-sesame-ring", meta: "Baked daily · Vegetarian · Contains gluten, milk, egg", name: "Glazed Honey Ring", price: 3.50, desc: "Glazed in golden honey, baked for your roast.", img: "assets/boldly/fav-honey-sesame-ring-ant-cutout2.svg", w: 1100, h: 893, alt: "Glazed honey ring pastry", cutout: "fav-tint-cream" },
    { id: "butter-croissant", meta: "Baked daily · Vegetarian · Contains gluten, milk, egg", name: "Butter Croissant", price: 3.20, desc: "Flaky, buttery and warm from the oven.", img: "assets/boldly/fav-butter-croissant-ant-cutout2.svg", w: 1100, h: 717, alt: "Golden butter croissant", cutout: "fav-tint-cream" },
    { id: "dark-cacao-cookie", meta: "Baked daily · Vegetarian · Contains gluten, milk, egg, soya", name: "Dark Cacao Cookie", price: 3.10, desc: "Soft centre, dark cacao chunks, baked daily.", img: "assets/boldly/fav-dark-cacao-cookie-ant-cutout2.svg", w: 1100, h: 812, alt: "Dark cacao chunk cookie", cutout: "fav-tint-cream" }
  ];
  var COMBOS = [
    { id: "combo-espresso-croissant", name: "Espresso + Croissant combo", price: 6.00 },
    { id: "combo-flatwhite-cookie", name: "Flat White + Cookie combo", price: 6.70 },
    { id: "combo-latte-ring", name: "Spiced Fig Latte + Honey Ring combo", price: 7.90 }
  ];
  var basket = {}; // id -> qty

  function itemById(id) { return MENU.concat(COMBOS).find(function (m) { return m.id === id; }); }

  function addToBasket(id, btn) {
    basket[id] = (basket[id] || 0) + 1;
    renderBasket(true);
    if (btn) {
      var label = btn.textContent;
      btn.textContent = "Added";
      btn.classList.remove("is-added");
      void btn.offsetWidth;
      btn.classList.add("is-added");
      setTimeout(function () { btn.textContent = label; btn.classList.remove("is-added"); }, 900);
    }
  }

  function renderMenu() {
    var grid = document.getElementById("fav-grid");
    MENU.forEach(function (m) {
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
    document.querySelectorAll("[data-add]").forEach(function (btn) {
      btn.addEventListener("click", function () { addToBasket(btn.getAttribute("data-add"), btn); });
    });
  }

  var basketList = document.getElementById("basket-list");
  var basketEmpty = document.getElementById("basket-empty");
  var basketTotal = document.getElementById("basket-total");
  var basketCount = document.getElementById("basket-count");

  function renderBasket(pop) {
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
        basket[id] -= 1; if (basket[id] < 1) delete basket[id]; renderBasket();
      });
      var q = document.createElement("span");
      q.textContent = qty; q.setAttribute("aria-label", "Quantity " + qty);
      var plus = document.createElement("button");
      plus.type = "button"; plus.className = "qty-btn"; plus.textContent = "+";
      plus.setAttribute("aria-label", "Add one more " + m.name);
      plus.addEventListener("click", function () { basket[id] += 1; renderBasket(); });
      var line = document.createElement("span");
      line.className = "basket-row-total";
      line.textContent = fmt.format(m.price * qty);
      li.append(name, minus, q, plus, line);
      basketList.appendChild(li);
    });
    basketEmpty.hidden = count > 0;
    basketTotal.textContent = fmt.format(total);
    basketCount.textContent = count;
    if (pop && !reducedMotion) {
      var basketBtn = document.getElementById("basket-open");
      [basketCount, basketBtn].forEach(function (el) {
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
  document.getElementById("basket-open").addEventListener("click", function () { basketDialog.showModal(); });
  document.getElementById("basket-close").addEventListener("click", function () { basketDialog.close(); });
  document.getElementById("basket-clear").addEventListener("click", function () { basket = {}; renderBasket(); });
  basketDialog.addEventListener("click", function (e) { if (e.target === basketDialog) basketDialog.close(); });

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
    if (!p) return;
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
  document.getElementById("dialog-close").addEventListener("click", function () { dialog.close(); });
  dialog.addEventListener("click", function (e) { if (e.target === dialog) dialog.close(); });
  dialog.addEventListener("close", function () { if (lastOpener) lastOpener.focus(); });

  /* ---------- Honest forms (nothing is sent anywhere) ---------- */
  var reserveForm = document.getElementById("reserve-form");
  if (reserveForm) {
    reserveForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var f = new FormData(reserveForm);
      var when = [f.get("date"), f.get("time")].filter(Boolean).join(" at ");
      document.getElementById("reserve-status").textContent =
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
      document.getElementById("newsletter-status").textContent =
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
        copyStatus.textContent = hex + " copied.";
        sw.classList.remove("is-copied");
        void sw.offsetWidth;
        sw.classList.add("is-copied");
        setTimeout(function () { sw.classList.remove("is-copied"); }, 600);
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(hex).then(done, function () {
          copyStatus.textContent = hex;
        });
      } else {
        copyStatus.textContent = hex;
      }
    });
  });

  /* ---------- Scroll reveals (once, progressive enhancement) ---------- */
  if (!reducedMotion && "IntersectionObserver" in window) {
    var revealTargets = document.querySelectorAll(
      ".section .eyebrow, .section h2, .menu-note, .ed-photo, .ed-copy p," +
      ".category, .fav-card, .combo-card, .story-card, .gallery-grid img," +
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
