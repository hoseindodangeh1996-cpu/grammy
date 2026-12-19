/* =========================================================
   GRAMMY — MAIN SCRIPT
   Language & theme switches · Navigation · Women-only sections
   Pricing · Contact · Reveal · Particles
   Text comes from js/i18n.js; numbers come from js/config.js.
   ========================================================= */

(function () {
  "use strict";

  /* SITE_DATA = config.js + owner's saved changes (see js/store.js) */
  var CONFIG = window.SITE_DATA || window.SITE_CONFIG || {};
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- helpers ---------- */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function t(key) { return window.t ? window.t(key) : key; }
  function escapeHTML(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function digits(s) { return String(s || "").replace(/[^\d]/g, ""); }
  function list(key) { var v = t(key); return Array.isArray(v) ? v : []; }

  /* ---------- CONTACT LINKS (shared with the floor plan) ---------- */
  var contact = CONFIG.contact || {};
  window.SiteContact = {
    whatsappUrl: function (message) {
      var n = digits(contact.whatsapp);
      if (n.length < 8) return null;
      return "https://wa.me/" + n + "?text=" + encodeURIComponent(message || t("contact.waMsg"));
    },
    phoneUrl: function () {
      var n = digits(contact.phone);
      return n.length < 8 ? null : "tel:+" + n;
    },
    instagramUrl: function () {
      var h = String(contact.instagram || "").replace(/^@/, "").trim();
      return h ? "https://www.instagram.com/" + encodeURIComponent(h) + "/" : null;
    }
  };

  /* ---------- THEME (light / dark) ---------- */
  var THEME_KEY = "her-hostel-theme";
  function applyTheme(mode) {
    document.documentElement.setAttribute("data-theme", mode);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", mode === "dark" ? "#0F0C0B" : "#3A322F");
  }
  function setupTheme() {
    var btn = $("#theme-toggle");
    applyTheme(document.documentElement.getAttribute("data-theme") || "light");
    if (!btn) return;
    btn.addEventListener("click", function () {
      var next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next);
      try { localStorage.setItem(THEME_KEY, next); } catch (e) { /* private mode */ }
    });
  }

  /* ---------- LANGUAGE MENU ---------- */
  function setupLanguage() {
    var wrap = $("#lang"), btn = $("#lang-toggle"), menu = $("#lang-menu");
    if (!wrap || !btn || !menu || !window.I18N) return;
    menu.removeAttribute("hidden");

    function close() {
      wrap.classList.remove("is-open");
      btn.setAttribute("aria-expanded", "false");
    }
    function renderOptions() {
      var current = window.I18N.getLang();
      menu.innerHTML = window.I18N.LANGS.map(function (l) {
        var on = l.code === current;
        return '<li role="none"><button class="lang__option" role="option" type="button" data-lang="' + l.code +
          '" lang="' + l.code + '" aria-selected="' + on + '" aria-current="' + on + '">' +
          escapeHTML(l.native) + "<small>" + l.short + "</small></button></li>";
      }).join("");
    }
    renderOptions();

    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      var open = !wrap.classList.contains("is-open");
      wrap.classList.toggle("is-open", open);
      btn.setAttribute("aria-expanded", String(open));
    });
    menu.addEventListener("click", function (e) {
      var opt = e.target.closest("[data-lang]");
      if (!opt) return;
      window.I18N.setLang(opt.getAttribute("data-lang"));
      close();
    });
    document.addEventListener("click", function (e) { if (!wrap.contains(e.target)) close(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
    document.addEventListener("langchange", renderOptions);
  }

  /* ---------- CTAs (WhatsApp, or a safe link to the contact section) ---------- */
  function setupWhatsAppCtas() {
    var url = window.SiteContact.whatsappUrl();
    $$("[data-whatsapp-cta]").forEach(function (a) {
      if (a.hasAttribute("data-room-cta")) return; // handled by floor plan
      var label = a.querySelector("[data-cta-label]");
      if (url) {
        a.href = url; a.target = "_blank"; a.rel = "noopener";
        if (label) label.textContent = label.getAttribute("data-cta-book") === "1" ? t("cta.book") : label.textContent;
      } else {
        /* no number yet → scroll to the contact section, never a dead link */
        a.href = "#contact"; a.removeAttribute("target");
        if (label) label.textContent = t("cta.contact");
      }
    });
  }

  /* ---------- CONTACT SECTION ---------- */
  var ICONS = {
    whatsapp: '<path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.7-1.2 2.2 2.2 0 0 0 .2-1.2c-.1-.1-.3-.2-.5-.3Z" fill="currentColor"/>',
    phone: '<path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1Z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/>',
    instagram: '<rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="1.7"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="1.7"/><circle cx="17.3" cy="6.7" r="1.1" fill="currentColor"/>'
  };

  function contactItem(key, title, value, url, hint) {
    var icon = '<span class="contact__icon"><svg viewBox="0 0 24 24" aria-hidden="true">' + ICONS[key] + "</svg></span>";
    var arrow = '<svg class="contact__arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    if (url) {
      var ext = url.indexOf("http") === 0 ? ' target="_blank" rel="noopener"' : "";
      return '<a class="contact__item contact__item--' + key + '" href="' + escapeHTML(url) + '"' + ext + ">" + icon +
        '<span class="contact__text"><small>' + title + "</small><strong>" + escapeHTML(value) + "</strong></span>" + arrow + "</a>";
    }
    return '<div class="contact__item is-placeholder" aria-disabled="true">' + icon +
      '<span class="contact__text"><small>' + title + "</small><strong>" + hint + "</strong></span>" +
      '<span class="tag">' + escapeHTML(t("tag.placeholder")) + "</span></div>";
  }

  function renderContact() {
    var el = $("#contact-list");
    if (!el) return;
    var ig = String(contact.instagram || "").replace(/^@/, "");
    el.innerHTML =
      contactItem("whatsapp", t("contact.wa"), contact.whatsapp, window.SiteContact.whatsappUrl(), t("contact.waHint")) +
      contactItem("phone", t("contact.phone"), contact.phone, window.SiteContact.phoneUrl(), t("contact.phoneHint")) +
      contactItem("instagram", t("contact.ig"), "@" + ig, window.SiteContact.instagramUrl(), t("contact.igHint"));
  }

  /* ---------- PRICING ---------- */
  function priceItem(plan, i, currency) {
    var tr = (t("plans") || {})[plan.id] || {};
    var featured = plan.featured ? " price--featured" : "";
    return '<article class="price' + featured + '" data-reveal style="--d:' + (i * 0.12) + 's">' +
      '<div class="price__top"><h3 class="price__title">' + escapeHTML(tr.title || plan.id) + "</h3>" +
      (plan.featured ? '<span class="price__badge">' + escapeHTML(t("prices.badge")) + "</span>" : "") + "</div>" +
      '<p class="price__amount"><span class="price__cur">' + escapeHTML(currency) + "</span>" +
      '<span class="price__num" data-count="' + Number(plan.price) + '">' + Number(plan.price) + "</span></p>" +
      '<p class="price__period">' + escapeHTML(tr.period || "") + "</p>" +
      '<p class="price__desc">' + escapeHTML(tr.description || "") + "</p>" +
      '<span class="price__line" aria-hidden="true"></span>' +
      "</article>";
  }

  function renderPricing() {
    var p = CONFIG.pricing || {};
    var plans = p.plans || [];
    var cur = p.currency || "$";
    var primary = $("#prices-primary"), priv = $("#prices-private");
    if (primary) primary.innerHTML = plans.filter(function (x) { return x.group === "bed"; })
      .map(function (x, i) { return priceItem(x, i, cur); }).join("");
    if (priv) {
      var list = plans.filter(function (x) { return x.group === "private"; });
      if (p.showPrivateRooms && list.length) {
        priv.innerHTML = '<p class="prices__label">' + escapeHTML(t("prices.private")) + "</p>" +
          list.map(function (x, i) { return priceItem(x, i, cur); }).join("");
        priv.hidden = false;
      } else {
        priv.hidden = true;
      }
    }
  }

  function countUp(node) {
    var target = Number(node.getAttribute("data-count"));
    if (reduceMotion || !target) return;
    var start = null, dur = 1100;
    function step(ts) {
      if (!start) start = ts;
      var k = Math.min(1, (ts - start) / dur);
      var eased = 1 - Math.pow(1 - k, 3);
      node.textContent = Math.round(target * eased);
      if (k < 1) requestAnimationFrame(step);
    }
    node.textContent = "0";
    requestAnimationFrame(step);
  }

  /* ---------- NAVIGATION ---------- */
  function setupNav() {
    var nav = $("#nav"), toggle = $("#nav-toggle"), menu = $("#nav-menu");
    function onScroll() { nav.classList.toggle("is-scrolled", window.scrollY > 40); }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    function close() {
      document.body.classList.remove("menu-open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", t("nav.menuOpen"));
    }
    toggle.addEventListener("click", function () {
      var open = !document.body.classList.contains("menu-open");
      document.body.classList.toggle("menu-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? t("nav.menuClose") : t("nav.menuOpen"));
    });
    $$("a", menu).forEach(function (a) { a.addEventListener("click", close); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
    window.addEventListener("resize", function () { if (window.innerWidth > 900) close(); });

    /* active link while scrolling */
    var links = $$(".nav__link");
    if (!("IntersectionObserver" in window)) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var id = en.target.id;
        links.forEach(function (l) { l.classList.toggle("is-active", l.getAttribute("href") === "#" + id); });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    ["about", "safety", "rooms", "prices", "faq", "contact"].forEach(function (id) {
      var s = document.getElementById(id); if (s) io.observe(s);
    });
  }

  /* ---------- HERO ---------- */
  function setupHero() {
    requestAnimationFrame(function () { document.body.classList.add("is-ready"); });
  }

  /* ---------- SCROLL REVEAL ---------- */
  var revealIO = null;
  function setupReveal() {
    var items = $$("[data-reveal]");
    if (reduceMotion || !("IntersectionObserver" in window)) {
      items.forEach(function (n) { n.classList.add("is-visible"); });
      return;
    }
    revealIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        en.target.classList.add("is-visible");
        $$("[data-count]", en.target).forEach(countUp);
        revealIO.unobserve(en.target);
      });
    }, { threshold: 0.15, rootMargin: "0px 0px -8% 0px" });
    items.forEach(function (n) { revealIO.observe(n); });
  }

  /* ---------- FLOATING PARTICLES (canvas, lightweight) ---------- */
  function setupParticles() {
    var canvas = $("#particles");
    if (!canvas || reduceMotion) return;
    var ctx = canvas.getContext("2d");
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var W = 0, H = 0, parts = [], running = false, visible = true, raf = 0;

    function resize() {
      var r = canvas.getBoundingClientRect();
      W = r.width; H = r.height;
      canvas.width = W * dpr; canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var count = Math.round(Math.min(60, (W * H) / 26000));
      parts = [];
      for (var i = 0; i < count; i++) parts.push(make(true));
    }
    function make(anywhere) {
      return {
        x: Math.random() * W,
        y: anywhere ? Math.random() * H : H + 10,
        r: Math.random() * 1.8 + 0.4,
        vx: (Math.random() - 0.5) * 0.12,
        vy: -(Math.random() * 0.22 + 0.05),
        a: Math.random() * 0.35 + 0.08,
        phase: Math.random() * Math.PI * 2,
        tint: Math.random() < 0.35
      };
    }
    function frame(ts) {
      ctx.clearRect(0, 0, W, H);
      for (var i = 0; i < parts.length; i++) {
        var p = parts[i];
        p.x += p.vx + Math.sin(ts / 4000 + p.phase) * 0.08;
        p.y += p.vy;
        if (p.y < -10 || p.x < -10 || p.x > W + 10) parts[i] = p = make(false);
        var flicker = 0.75 + Math.sin(ts / 1600 + p.phase) * 0.25;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.tint
          ? "rgba(200,125,101," + (p.a * flicker) + ")"
          : "rgba(255,255,255," + (p.a * flicker * 0.8) + ")";
        ctx.fill();
      }
      raf = requestAnimationFrame(frame);
    }
    function start() { if (!running && visible && !document.hidden) { running = true; raf = requestAnimationFrame(frame); } }
    function stop() { running = false; cancelAnimationFrame(raf); }

    resize();
    var rt;
    window.addEventListener("resize", function () { clearTimeout(rt); rt = setTimeout(resize, 200); });
    document.addEventListener("visibilitychange", function () { document.hidden ? stop() : start(); });
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (e) { visible = e[0].isIntersecting; visible ? start() : stop(); }).observe(canvas);
    }
    start();
  }

  /* ---------- FLOOR PLAN mobile hint ---------- */
  function setupPlanScroll() {
    var sc = $("#plan-scroll"), hint = $("#plan-hint");
    if (!sc || !hint) return;
    function check() { hint.hidden = sc.scrollWidth <= sc.clientWidth + 4; }
    check();
    window.addEventListener("resize", check);
    sc.addEventListener("scroll", function () { if (sc.scrollLeft > 30) hint.classList.add("is-faded"); }, { passive: true });
  }

  /* ---------- WOMEN-ONLY SECTIONS (text from i18n, structure from config) ---------- */
  function renderSafety() {
    var el = $("#safety-list");
    var items = list("safety");
    if (!el) return;
    el.innerHTML = items.map(function (s, i) {
      return '<article class="feature" data-reveal style="--d:' + (i * 0.08) + 's">' +
        '<span class="feature__num">' + String(i + 1).padStart(2, "0") + "</span>" +
        '<h3 class="feature__title">' + escapeHTML(s.title) + "</h3>" +
        '<p class="feature__text">' + escapeHTML(s.text) + "</p></article>";
    }).join("");
  }

  function renderAmenities() {
    var el = $("#amenity-list");
    if (!el) return;
    el.innerHTML = list("amenities").map(function (a) { return "<li>" + escapeHTML(a) + "</li>"; }).join("");
  }

  function renderGallery() {
    var g = $("#gallery");
    if (!g) return;
    g.innerHTML = list("gallery").map(function (p) {
      return '<figure class="shot"><div class="shot__frame" aria-hidden="true"><span>' + escapeHTML(t("photo.soon")) + "</span></div>" +
        '<figcaption><strong>' + escapeHTML(p.title) + "</strong> " + escapeHTML(p.caption) + "</figcaption></figure>";
    }).join("");
  }

  function renderReviews() {
    var r = $("#review-list");
    if (!r) return;
    var items = list("reviews");
    var ratings = (CONFIG.reviews || []);
    r.innerHTML = items.map(function (rv, i) {
      var rating = ratings[i] ? ratings[i].rating : 5;
      var stars = "";
      for (var s = 0; s < 5; s++) stars += s < rating ? "★" : "☆";
      return '<article class="review"><p class="review__stars" aria-label="' + rating + ' / 5">' + stars + "</p>" +
        '<p class="review__text">' + escapeHTML(rv.text) + "</p>" +
        '<p class="review__author">' + escapeHTML(rv.author) + "</p></article>";
    }).join("");
  }

  function renderNearby() {
    var n = $("#nearby-list");
    if (!n) return;
    n.innerHTML = list("nearby").map(function (x) {
      return "<li><span>" + escapeHTML(x.place) + "</span><strong>" + escapeHTML(x.detail) + "</strong></li>";
    }).join("");
  }

  function renderFaq() {
    var f = $("#faq-list");
    if (!f) return;
    f.innerHTML = list("faq").map(function (item, i) {
      return '<details class="faq-item"' + (i === 0 ? " open" : "") + "><summary>" + escapeHTML(item.q) +
        "</summary><p>" + escapeHTML(item.a) + "</p></details>";
    }).join("");
  }

  /* ---------- FLOOR PLAN (room names come from i18n) ---------- */
  function translatedRooms() {
    var word = t("plan.roomWord");
    return (CONFIG.rooms || []).map(function (r) {
      return { id: r.id, name: word + " " + r.id, capacity: r.capacity, available: r.available };
    });
  }

  /* ---------- RENDER EVERYTHING (runs at start and on language change) ---------- */
  function renderAll() {
    renderSafety();
    renderAmenities();
    renderGallery();
    renderReviews();
    renderNearby();
    renderFaq();
    renderPricing();
    renderContact();
    setupWhatsAppCtas();
    if (window.FloorPlan) window.FloorPlan.setRooms(translatedRooms());
  }

  /* ---------- INIT ---------- */
  setupTheme();
  setupLanguage();
  if (window.FloorPlan) {
    window.FloorPlan.init({ svgId: "floor-plan", rooms: translatedRooms() });
  }
  renderAll();
  setupNav();
  setupHero();
  setupReveal();
  setupParticles();
  setupPlanScroll();

  /* live data from the database arrived (or changed): redraw map and prices */
  window.addEventListener("grammy:data", function () {
    CONFIG = window.SITE_DATA || CONFIG;
    renderAll();
    $$("[data-reveal]").forEach(function (n) { n.classList.add("is-visible"); });
  });

  document.addEventListener("langchange", function () {
    renderAll();
    /* re-rendered cards should appear at once, without replaying animations */
    $$("[data-reveal]").forEach(function (n) { n.classList.add("is-visible"); });
  });
})();
