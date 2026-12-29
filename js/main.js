/*!
 * Fave Network — shared site behaviour for every page.
 * Reads all content from window.FAVE_CONFIG (js/ranks-config.js).
 * Each page sets <body data-page="..."> and includes the mounts it needs.
 */
(function () {
  "use strict";

  var CFG = window.FAVE_CONFIG || {};
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  var PAGE = document.body.getAttribute("data-page") || "";

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function setText(sel, value) { $$(sel).forEach(function (el) { el.textContent = value == null ? "" : value; }); }
  function fmt(n) { return Number(n).toLocaleString("en-US"); }

  /* ---------- pixel art ---------- */
  function pixelSVG(iconKey, label) {
    var icon = (CFG.icons || {})[iconKey];
    if (!icon) return "";
    if (icon.img) {
      var cls = icon.isBrand ? "brand-tile" : "mc-item";
      var alt = label || icon.alt || "";
      var aria = alt ? ' alt="' + esc(alt) + '"' : ' alt=""';
      return '<img class="' + cls + '" src="' + esc(icon.img) + '"' + aria + ' decoding="async">';
    }
    if (!icon.matrix) return "";
    var pal = icon.palette || {};
    var h = icon.matrix.length;
    var w = icon.matrix[0].length;
    var rects = "";
    for (var y = 0; y < h; y++) {
      var row = icon.matrix[y];
      var x = 0;
      while (x < row.length) {
        var ch = row.charAt(x);
        if (ch === "." || ch === " " || !pal[ch]) { x++; continue; }
        var run = 1;
        while (x + run < row.length && row.charAt(x + run) === ch) run++;
        rects += '<rect x="' + x + '" y="' + y + '" width="' + run + '" height="1" fill="' + esc(pal[ch]) + '"/>';
        x += run;
      }
    }
    var a11y = label ? ' role="img" aria-label="' + esc(label) + '"' : ' aria-hidden="true" focusable="false"';
    return '<svg class="px" viewBox="0 0 ' + w + " " + h + '" shape-rendering="crispEdges"' + a11y + ">" + rects + "</svg>";
  }
  // Same renderer as pixelSVG, but from an inline {palette, matrix} object.
  function matrixSVG(icon, label) {
    if (!icon || !icon.matrix) return "";
    var pal = icon.palette || {};
    var h = icon.matrix.length, w = icon.matrix[0].length, rects = "";
    for (var y = 0; y < h; y++) {
      var row = icon.matrix[y], x = 0;
      while (x < row.length) {
        var ch = row.charAt(x);
        if (ch === "." || ch === " " || !pal[ch]) { x++; continue; }
        var run = 1;
        while (x + run < row.length && row.charAt(x + run) === ch) run++;
        rects += '<rect x="' + x + '" y="' + y + '" width="' + run + '" height="1" fill="' + esc(pal[ch]) + '"/>';
        x += run;
      }
    }
    return '<svg class="px" viewBox="0 0 ' + w + " " + h + '" shape-rendering="crispEdges" role="img" aria-label="' + esc(label || "") + '">' + rects + "</svg>";
  }

  function mountIcons() {
    $$("[data-icon]").forEach(function (el) { el.innerHTML = pixelSVG(el.getAttribute("data-icon")); });
  }
  function perksHTML(perks) {
    return '<ul class="perks">' + (perks || []).map(function (p) { return "<li>" + esc(p) + "</li>"; }).join("") + "</ul>";
  }

  /* ---------- currency ---------- */
  var CUR = CFG.currencies || { default: "USD", list: [{ code: "USD", symbol: "$" }], storageKey: "fave-currency" };
  var currency = CUR.default;
  function currencyInfo(code) {
    for (var i = 0; i < CUR.list.length; i++) if (CUR.list[i].code === code) return CUR.list[i];
    return CUR.list[0];
  }
  function formatPrice(price) {
    if (price == null) return "";
    var info = currencyInfo(currency);
    var amount = typeof price === "object" ? price[currency] : price;
    if (amount == null && typeof price === "object") { amount = price[CUR.default]; info = currencyInfo(CUR.default); }
    var num = Number(amount);
    var str = Number.isInteger(num) ? String(num) : num.toFixed(2);
    return (info.symbol || "") + str;
  }
  function loadCurrency() {
    try {
      var saved = localStorage.getItem(CUR.storageKey);
      if (saved && CUR.list.some(function (c) { return c.code === saved; })) currency = saved;
    } catch (e) {}
  }
  function buildCurrencyToggles() {
    $$("[data-currency-toggle]").forEach(function (wrap) {
      wrap.innerHTML = CUR.list.map(function (c) {
        return '<button type="button" data-currency="' + esc(c.code) + '" aria-pressed="false" aria-label="Show prices in ' + esc(c.code) + '">' +
          esc(c.symbol) + " " + esc(c.label || c.code) + "</button>";
      }).join("");
      wrap.addEventListener("click", function (e) {
        var btn = e.target.closest("[data-currency]");
        if (btn) setCurrency(btn.getAttribute("data-currency"));
      });
    });
  }
  function setCurrency(code) {
    currency = code;
    try { localStorage.setItem(CUR.storageKey, code); } catch (e) {}
    $$("[data-currency]").forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-currency") === code)); });
    $$("[data-price]").forEach(function (el) {
      var price;
      try { price = JSON.parse(el.getAttribute("data-price")); } catch (e) { return; }
      if (reduceMotion.matches) { el.textContent = formatPrice(price); return; }
      el.classList.add("is-switching");
      setTimeout(function () { el.textContent = formatPrice(price); el.classList.remove("is-switching"); }, 140);
    });
    $$("[data-price-code]").forEach(function (el) { el.textContent = code; });
  }

  /* ---------- header / nav ---------- */
  function isActive(item) {
    if (item.id === PAGE) return true;
    if (item.id === "legal" && ["privacy", "terms", "refunds"].indexOf(PAGE) !== -1) return true;
    return false;
  }
  function renderHeader() {
    var host = $("#site-header");
    if (!host) return;
    var s = CFG.server || {};
    var nav = CFG.nav || [];
    var more = CFG.navMore || [];
    var items = nav.map(function (n) {
      var cur = isActive(n) ? ' aria-current="page"' : "";
      return '<li' + (more.indexOf(n.id) !== -1 ? ' class="more-candidate"' : "") + '><a href="' + esc(n.href) + '"' + cur + ">" + esc(n.label) + "</a></li>";
    }).join("");
    var moreItems = nav.filter(function (n) { return more.indexOf(n.id) !== -1; });
    var moreActive = moreItems.some(isActive);
    var moreHTML = moreItems.length ? '<li class="nav-more" id="nav-more">' +
      '<button type="button" class="nav-more-btn" aria-expanded="false" aria-controls="nav-more-menu"' + (moreActive ? ' data-active="true"' : "") + '>More <span class="chev" aria-hidden="true"></span></button>' +
      '<ul class="nav-more-menu" id="nav-more-menu">' + moreItems.map(function (n) {
        return '<li><a href="' + esc(n.href) + '"' + (isActive(n) ? ' aria-current="page"' : "") + ">" + esc(n.label) + "</a></li>";
      }).join("") + "</ul></li>" : "";
    host.innerHTML = '<nav class="nav container" aria-label="Primary">' +
      '<a class="brand" href="index.html" aria-label="' + esc((CFG.brand && CFG.brand.name) || s.fullName || "Fave Network") + ' home">' +
      '<img class="brand-logo" src="' + esc((CFG.brand && CFG.brand.logo) || "assets/brand/fave-logo-512.png") + '" alt="' + esc((CFG.brand && CFG.brand.logoAlt) || "Fave Network logo") + '" width="42" height="42">' +
      '<span class="brand-name">' + esc((CFG.brand && CFG.brand.name) || "Fave Network") + "</span></a>" +
      '<button class="nav-toggle" type="button" aria-expanded="false" aria-controls="nav-links" aria-label="Open menu"><span aria-hidden="true"></span></button>' +
      '<ul class="nav-links" id="nav-links">' + items + moreHTML + "</ul></nav>";

    var toggle = $(".nav-toggle", host);
    var links = $("#nav-links", host);
    function closeMenu() { links.classList.remove("is-open"); toggle.setAttribute("aria-expanded", "false"); toggle.setAttribute("aria-label", "Open menu"); }
    toggle.addEventListener("click", function () {
      var open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      toggle.setAttribute("aria-label", open ? "Open menu" : "Close menu");
      links.classList.toggle("is-open", !open);
    });
    var moreWrap = $("#nav-more", host);
    var moreBtn = $(".nav-more-btn", host);
    function closeMore(focus) {
      if (!moreWrap) return;
      moreWrap.classList.remove("is-open");
      moreBtn.setAttribute("aria-expanded", "false");
      if (focus) moreBtn.focus();
    }
    if (moreBtn) {
      if (moreActive) moreBtn.style.color = "var(--blue)";
      moreBtn.addEventListener("click", function () {
        var open = moreBtn.getAttribute("aria-expanded") === "true";
        moreWrap.classList.toggle("is-open", !open);
        moreBtn.setAttribute("aria-expanded", String(!open));
      });
      document.addEventListener("click", function (e) { if (!moreWrap.contains(e.target)) closeMore(false); });
    }
    document.addEventListener("keydown", function (e) {
      if (e.key !== "Escape") return;
      if (links.classList.contains("is-open")) { closeMenu(); toggle.focus(); }
      if (moreWrap && moreWrap.classList.contains("is-open")) closeMore(true);
    });
    window.addEventListener("resize", function () { if (window.innerWidth > 860) closeMenu(); });
    var onScroll = function () { host.classList.toggle("is-scrolled", window.scrollY > 20); };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ---------- server info ---------- */
  function renderServer() {
    var s = CFG.server || {};
    var b = CFG.brand || {};
    var brandName = b.name || s.fullName || "Fave Network";
    var logoImg = $("[data-hero-logo]");
    if (logoImg) {
      logoImg.src = b.logo || "assets/brand/fave-logo-512.png";
      logoImg.alt = b.logoAlt || "Fave Network logo";
    }
    setText("[data-brand-title]", brandName);
    setText("[data-hero-eyebrow]", s.heroEyebrow);
    setText("[data-hero-tagline]", s.tagline);
    setText("[data-hero-sub]", s.heroSub);
    setText("[data-ip]", s.ip);
  }

  function initStatus() {
    var pills = $$("[data-status]");
    if (!pills.length) return;
    var s = CFG.server || {};
    var st = s.status || {};
    function show(state, text) {
      pills.forEach(function (p) {
        p.classList.remove("is-online", "is-offline");
        if (state) p.classList.add(state);
        var t = $("[data-status-text]", p);
        if (t) t.textContent = text;
      });
    }
    function fallback() { show("", (s.fullName || "Fave") + " · " + (s.ip || "")); }
    if (!st.enabled || !st.apiUrl || !s.ip) { fallback(); return; }
    show("", "Checking status…");
    var url = st.apiUrl.replace("{ip}", encodeURIComponent(s.ip));
    fetch(url).then(function (r) { if (!r.ok) throw new Error("bad"); return r.json(); }).then(function (d) {
      if (d && d.online) {
        var n = d.players && typeof d.players.online === "number" ? d.players.online : null;
        show("is-online", (st.onlineLabel || "Server online") + (n != null ? " · " + fmt(n) + " " + (st.playersSuffix || "players online") : ""));
      } else show("is-offline", st.offlineLabel || "Server offline");
    }).catch(function () { show("", st.unknownLabel || "Status unavailable"); });
  }

  /* ---------- hero orbit ---------- */
  function renderOrbit() {
    var host = $("#hero-orbit");
    if (!host) return;
    var ranks = CFG.ranks || [];
    var patrons = CFG.patrons || [];
    var cm = CFG.communityManager || {};
    var spots = [
      { key: ranks[0] && ranks[0].icon, glow: "rgba(77,163,255,.45)", d: ["8%", "30%", 92], m: ["11%", "12%", 44] },
      { key: ranks[1] && ranks[1].icon, glow: "rgba(168,107,240,.45)", d: ["91%", "28%", 100], m: ["89%", "12%", 46] },
      { key: ranks[2] && ranks[2].icon, glow: "rgba(255,90,60,.45)", d: ["6%", "72%", 78], m: null },
      { key: patrons[0] && patrons[0].icon, glow: "rgba(62,207,106,.4)", d: ["94%", "70%", 74], m: null },
      { key: patrons[2] && patrons[2].icon, glow: "rgba(242,184,36,.45)", d: ["80%", "10%", 60], m: null },
      { key: patrons[1] && patrons[1].icon, glow: "rgba(95,211,111,.4)", d: ["20%", "10%", 56], m: null },
      { key: cm.icon, glow: "rgba(255,79,216,.45)", d: ["95%", "48%", 64], m: null }
    ];
    host.innerHTML = spots.filter(function (s) { return s.key; }).map(function (s, i) {
      var dd = s.d, mm = s.m;
      var style = "--dx:" + dd[0] + ";--dy:" + dd[1] + ";--ds:" + dd[2] + "px;" +
        (mm ? "--mx:" + mm[0] + ";--my:" + mm[1] + ";--ms:" + mm[2] + "px;" : "--hide-mobile:1;") +
        "--glow:" + s.glow + ";--delay:-" + (i * 0.9).toFixed(1) + "s";
      return '<div class="orbit-item" style="' + style + '"><div class="orbit-chip">' + pixelSVG(s.key) + "</div></div>";
    }).join("");
  }

  /* ---------- hero slider ---------- */
  function initSlider() {
    var root = $("#hero-slider");
    if (!root) return;
    var cfg = CFG.heroSlider || {};
    var slides = cfg.slides || [];
    if (!slides.length) { root.hidden = true; return; }
    var track = $(".slider-track", root);
    var dots = $(".slider-dots", root);
    var status = $(".slider-status", root);
    var interval = cfg.intervalMs || 5000;
    var index = 0, timer = null, hovering = false, focused = false;

    root.setAttribute("aria-roledescription", "carousel");
    root.setAttribute("aria-label", cfg.label || "Featured");
    track.innerHTML = slides.map(function (sl, i) {
      return '<div class="slide" role="group" aria-roledescription="slide" aria-label="' + (i + 1) + " of " + slides.length + '" id="slide-' + i + '" style="--accent:' + esc(sl.accent || "#2f6fe0") + ";--accent2:" + esc(sl.accent2 || "#a98bff") + '">' +
        '<article class="slide-card">' +
          '<div class="slide-glyph">' + pixelSVG(sl.icon) + "</div>" +
          '<div class="slide-copy">' +
            (sl.kicker ? '<p class="slide-kicker">' + esc(sl.kicker) + "</p>" : "") +
            '<h2 class="slide-title">' + esc(sl.title) + "</h2>" +
            '<p class="slide-text">' + esc(sl.text) + "</p>" +
          "</div>" +
          '<a class="btn" href="' + esc(sl.href) + '">' + esc(sl.cta) + "</a>" +
        "</article></div>";
    }).join("");
    dots.innerHTML = slides.map(function (sl, i) {
      return '<button type="button" role="tab" aria-label="Show slide ' + (i + 1) + ": " + esc(sl.title) + '" aria-controls="slide-' + i + '" data-goto="' + i + '"></button>';
    }).join("");

    function go(i, announce) {
      index = (i + slides.length) % slides.length;
      track.style.transform = "translateX(-" + index * 100 + "%)";
      $$(".slide", track).forEach(function (el, k) {
        var on = k === index;
        el.classList.toggle("is-active", on);
        el.setAttribute("aria-hidden", String(!on));
        $$("a, button", el).forEach(function (f) { if (on) f.removeAttribute("tabindex"); else f.setAttribute("tabindex", "-1"); });
      });
      $$("button", dots).forEach(function (d, k) { d.setAttribute("aria-selected", String(k === index)); d.tabIndex = k === index ? 0 : -1; });
      if (announce && status) status.textContent = slides[index].title + ", slide " + (index + 1) + " of " + slides.length;
    }
    function stop() { if (timer) { clearInterval(timer); timer = null; } }
    function start() {
      stop();
      if (reduceMotion.matches || hovering || focused || document.hidden || slides.length < 2) return;
      timer = setInterval(function () { go(index + 1, false); }, interval);
    }
    function userGo(i) { go(i, true); start(); }

    $(".slider-prev", root).addEventListener("click", function () { userGo(index - 1); });
    $(".slider-next", root).addEventListener("click", function () { userGo(index + 1); });
    dots.addEventListener("click", function (e) { var b = e.target.closest("[data-goto]"); if (b) userGo(Number(b.getAttribute("data-goto"))); });
    root.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") { e.preventDefault(); userGo(index - 1); }
      else if (e.key === "ArrowRight") { e.preventDefault(); userGo(index + 1); }
      else if (e.key === "Home") { e.preventDefault(); userGo(0); }
      else if (e.key === "End") { e.preventDefault(); userGo(slides.length - 1); }
    });
    root.addEventListener("mouseenter", function () { hovering = true; stop(); });
    root.addEventListener("mouseleave", function () { hovering = false; start(); });
    root.addEventListener("focusin", function () { focused = true; stop(); });
    root.addEventListener("focusout", function (e) { if (!root.contains(e.relatedTarget)) { focused = false; start(); } });
    document.addEventListener("visibilitychange", function () { if (document.hidden) stop(); else start(); });
    if (reduceMotion.addEventListener) reduceMotion.addEventListener("change", start);

    var sx = null, sy = null;
    var vp = $(".slider-viewport", root);
    vp.addEventListener("touchstart", function (e) { var t = e.changedTouches[0]; sx = t.clientX; sy = t.clientY; stop(); }, { passive: true });
    vp.addEventListener("touchend", function (e) {
      if (sx == null) return;
      var t = e.changedTouches[0];
      var dx = t.clientX - sx, dy = t.clientY - sy;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) userGo(index + (dx < 0 ? 1 : -1)); else start();
      sx = sy = null;
    }, { passive: true });

    go(0, false);
    start();
  }

  /* ---------- particles (soft, light) ---------- */
  function initParticles() {
    var canvas = $("#hero-particles");
    if (!canvas || reduceMotion.matches) return;
    var ctx = canvas.getContext("2d");
    var parts = [], w = 0, h = 0, raf = 0;
    var colors = ["#4da3ff", "#a86bf0", "#3ecf6a", "#f2b824", "#ff7ab8"];
    function resize() {
      var r = canvas.getBoundingClientRect();
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width; h = r.height;
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    function spawn() {
      var n = Math.min(46, Math.round(w / 28));
      parts = [];
      for (var i = 0; i < n; i++) parts.push({ x: Math.random() * w, y: Math.random() * h, s: 3 + Math.floor(Math.random() * 4), v: .15 + Math.random() * .35, c: colors[i % colors.length], a: .18 + Math.random() * .3 });
    }
    function frame() {
      ctx.clearRect(0, 0, w, h);
      parts.forEach(function (p) {
        p.y -= p.v;
        if (p.y < -8) { p.y = h + 8; p.x = Math.random() * w; }
        ctx.globalAlpha = p.a; ctx.fillStyle = p.c;
        ctx.fillRect(Math.round(p.x), Math.round(p.y), p.s, p.s);
      });
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(frame);
    }
    resize(); spawn(); frame();
    window.addEventListener("resize", function () { resize(); spawn(); });
    document.addEventListener("visibilitychange", function () {
      if (document.hidden) cancelAnimationFrame(raf); else { cancelAnimationFrame(raf); frame(); }
    });
  }

  /* ---------- ranks ---------- */
  function renderRanks() {
    var host = $("#rank-grid");
    var sec = CFG.ranksSection || {};
    setText("[data-ranks-eyebrow]", sec.eyebrow);
    setText("[data-ranks-title]", sec.title);
    setText("[data-ranks-intro]", sec.intro);
    if (!host) return;
    host.innerHTML = (CFG.ranks || []).map(function (r) {
      var priceHTML = r.price
        ? '<span><span class="price-amount" data-price="' + esc(JSON.stringify(r.price)) + '"></span><span class="price-code" data-price-code></span></span>'
        : '<span class="earn">' + esc(r.earnLabel || "Earn it by playing") + "</span>";
      return '<li class="rank-card reveal" style="--accent:' + esc(r.accent) + ";--accent2:" + esc(r.accent2 || r.accent) + '"><div class="card-inner">' +
        '<div class="icon-stage">' + pixelSVG(r.icon, r.name + " icon") + "</div>" +
        '<p class="tier-label">' + esc(r.tierLabel || "") + "</p>" +
        '<h2 class="rank-name">' + esc(r.name) + "</h2>" +
        '<p class="rank-tagline">' + esc(r.tagline || "") + "</p>" +
        (r.grind ? '<p class="grind"><span>Typical time</span> <strong>' + esc(r.grind) + "</strong></p>" : "") +
        perksHTML(r.perks) +
        '<div class="price-row">' + priceHTML + "</div>" +
        "</div></li>";
    }).join("");
  }

  /* ---------- patrons ---------- */
  function renderPatrons() {
    var host = $("#patron-grid");
    var sec = CFG.patronSection || {};
    setText("[data-patron-eyebrow]", sec.eyebrow);
    setText("[data-patron-title]", sec.title);
    setText("[data-patron-intro]", sec.intro);
    setText("[data-patron-note]", sec.note);
    setText("[data-currency-label]", sec.currencyLabel || "Currency");
    if (!host) return;
    host.innerHTML = (CFG.patrons || []).map(function (p) {
      var label = (sec.buttonLabel || "Become a {name}").replace("{name}", p.name);
      return '<article class="patron-card reveal' + (p.featured ? " is-featured" : "") + '" data-tier="' + esc(p.id) + '" style="--accent:' + esc(p.accent) + ";--accent2:" + esc(p.accent2 || p.accent) + '"><div class="card-inner">' +
        (p.featured ? '<span class="featured-badge">POPULAR</span>' : "") +
        '<div class="icon-stage">' + pixelSVG(p.icon, p.name + " clover") + "</div>" +
        '<p class="tier-label">Patron tier ' + esc(p.short || "") + "</p>" +
        '<h2 class="rank-name">' + esc(p.name) + "</h2>" +
        perksHTML(p.perks) +
        '<div class="price-row"><span><span class="price-amount" data-price="' + esc(JSON.stringify(p.price)) + '"></span><span class="price-code" data-price-code></span></span></div>' +
        '<a class="btn" href="' + esc(p.donateUrl || "#") + '" target="_blank" rel="noopener noreferrer">' + esc(label) + "</a>" +
        "</div></article>";
    }).join("");
  }

  /* ---------- store: earned ranks summary ---------- */
  function renderStore() {
    var st = CFG.store || {};
    setText("[data-store-eyebrow]", st.eyebrow);
    setText("[data-store-title]", st.title);
    setText("[data-store-intro]", st.intro);
    setText("[data-store-note]", st.note);
    var host = $("#store-ranks");
    if (!host) return;
    host.innerHTML = (CFG.ranks || []).map(function (r) {
      return '<div class="store-rank reveal" style="--accent:' + esc(r.accent) + '"><span class="mini-icon">' + pixelSVG(r.icon) + "</span><div><strong>" + esc(r.name) + "</strong><span>" +
        esc(r.earnLabel || "Earn it by playing") + (r.grind ? " · " + esc(r.grind) : "") + "</span></div></div>";
    }).join("");
  }

  /* ---------- community manager ---------- */
  function renderCM() {
    var host = $("#cm-showcase");
    var cm = CFG.communityManager || {};
    if (host) {
      host.innerHTML = '<div class="cm-visual"><div class="cm-icon">' + pixelSVG(cm.icon, "Community Manager icon") + "</div></div>" +
        "<div>" +
        '<p class="eyebrow" style="color:#8a0f5c">' + esc(cm.eyebrow || "") + "</p>" +
        '<p class="cm-framing">' + esc(cm.framing || "") + "</p>" +
        '<h2 class="cm-title" id="cm-title">' + esc(cm.title || "") + "</h2>" +
        "<p>" + esc(cm.description || "") + "</p>" +
        '<ul class="cm-highlights">' + (cm.highlights || []).map(function (h) { return "<li><span>" + esc(h.label) + "</span><div>" + esc(h.value) + "</div></li>"; }).join("") + "</ul>" +
        perksHTML(cm.perks).replace('class="perks"', 'class="perks" style="--accent:#c2187f"') +
        '<a class="btn btn-discord" href="' + esc((CFG.server || {}).discordUrl || "#") + '" target="_blank" rel="noopener noreferrer">' + esc(cm.ctaLabel || "Discord") + "</a>" +
        "</div>";
    }
    var steps = $("#cm-steps");
    if (steps) steps.innerHTML = (cm.steps || []).map(function (s) { return '<li class="reveal"><h3>' + esc(s.title) + "</h3><p>" + esc(s.text) + "</p></li>"; }).join("");
  }

  /* ---------- leaderboard ---------- */
  function renderLeaderboard() {
    var host = $("#lb-panel");
    var lb = CFG.leaderboard || {};
    setText("[data-lb-eyebrow]", lb.eyebrow);
    setText("[data-lb-title]", lb.title);
    setText("[data-lb-intro]", lb.intro);
    if (!host) return;
    var tabs = lb.tabs || [];
    var current = tabs[0] && tabs[0].id;
    var data = lb.data || {};
    var sample = lb.isSample;
    host.innerHTML = '<div class="lb-tabs" role="tablist" aria-label="Leaderboard type">' + tabs.map(function (t, i) {
      return '<button type="button" role="tab" data-tab="' + esc(t.id) + '" aria-selected="' + (i === 0) + '">' + esc(t.label) + "</button>";
    }).join("") + '</div><div id="lb-body"></div>';
    function draw() {
      var tab = tabs.filter(function (t) { return t.id === current; })[0] || {};
      var rows = (data[current] || []).slice(0, lb.rows || 8);
      var body = $("#lb-body", host);
      if (!rows.length) { body.innerHTML = "<p>No entries yet.</p>"; return; }
      var top3 = rows.slice(0, 3);
      var podium = '<div class="podium">' + top3.map(function (r, i) {
        return '<div class="podium-item p' + (i + 1) + '"><div class="podium-rank">#' + (i + 1) + '</div><div class="podium-name">' + esc(r.name) + '</div><div class="podium-value">' + fmt(r.value) + " " + esc(tab.unit || "") + "</div></div>";
      }).join("") + "</div>";
      var top = rows[0].value || 1;
      var rest = rows.slice(3);
      var table = rest.length ? '<table class="lb-table"><thead><tr><th scope="col">#</th><th scope="col">Player</th><th scope="col" class="lb-bar-col"><span class="sr-only">Relative</span></th><th scope="col" class="num">' + esc(tab.label || "") + "</th></tr></thead><tbody>" +
        rest.map(function (r, i) {
          var pct = Math.max(4, Math.round((r.value / top) * 100));
          return '<tr><td class="lb-pos">' + String(i + 4).padStart(2, "0") + "</td><td>" + esc(r.name) + '</td><td class="lb-bar-col"><span class="lb-bar" aria-hidden="true"><span style="--w:' + pct + '%"></span></span></td><td class="num">' + fmt(r.value) + "</td></tr>";
        }).join("") + "</tbody></table>" : "";
      body.innerHTML = (sample ? '<span class="sample-badge">' + esc(lb.sampleLabel || "Sample data") + "</span>" : "") + podium + table;
    }
    host.addEventListener("click", function (e) {
      var b = e.target.closest("[data-tab]");
      if (!b) return;
      current = b.getAttribute("data-tab");
      $$("[data-tab]", host).forEach(function (x) { x.setAttribute("aria-selected", String(x === b)); });
      draw();
    });
    draw();
    if (lb.liveUrl) {
      fetch(lb.liveUrl).then(function (r) { if (!r.ok) throw new Error("bad"); return r.json(); }).then(function (d) {
        if (d && typeof d === "object") { data = d; sample = false; draw(); }
      }).catch(function () {});
    }
  }

  /* ---------- home explore ---------- */
  function renderExplore() {
    var host = $("#explore-grid");
    if (!host) return;
    var cards = [
      { href: "practice.html", icon: "botCrystal", badge: "8 Modes · 4 Tiers", title: "Practice Bots", text: "Train Crystal, Mace, Sword, Axe, UHC, Box Fight, Bridge and Dojo from Easy to God.", accent: "#0241c2", span: true },
      { href: "ranks.html", icon: "mcDiamond", badge: "Earned by play", title: "Earned Ranks", text: "Climb VIP, MVP and Champion purely through gameplay — zero pay-to-win.", accent: "#0696f9" },
      { href: "patron.html", icon: "store", badge: "Supporter", title: "Patron Tiers", text: "Green and gold clovers, supporter perks and multi-currency checkout.", accent: "#168a48" },
      { href: "cosmetics.html", icon: "mcElytra", badge: "3D Preview", title: "Cosmetic Preview", text: "Load your Java or Bedrock skin and try hats, halos, wings and capes in 3D.", accent: "#8b2cf5" },
      { href: "leaderboards.html", icon: "mcNetherStar", badge: "Competitive", title: "Leaderboards", text: "See who leads kills and wins across the network.", accent: "#d9480f" },
      { href: "status.html", icon: "mcCompass", badge: "Live Ping", title: "Network Status", text: "Real-time player counts, service health and Discord bot indicators.", accent: "#0052d9", span: true }
    ];
    host.innerHTML = cards.map(function (c, i) {
      return '<a class="explore-card reveal' + (c.span ? " is-wide" : "") + '" href="' + c.href + '" style="--accent:' + c.accent + ';--d:' + (i * 55) + 'ms">' +
        '<div class="explore-top"><div class="icon-stage icon-stage-sm">' + pixelSVG(c.icon) + '</div><span class="micro-badge">' + esc(c.badge) + '</span></div>' +
        "<h3>" + esc(c.title) + "</h3><p>" + esc(c.text) + "</p>" +
        '<span class="card-cta" aria-hidden="true">Explore &rarr;</span></a>';
    }).join("");
  }


  /* ---------- featured creators ---------- */
  function renderCreators() {
    var sections = $$(".creators");
    if (!sections.length) return;
    if (CFG.creatorsEnabled === false || !(CFG.creators || []).length) {
      sections.forEach(function (s) { s.hidden = true; s.innerHTML = ""; });
      return;
    }
    var sec = CFG.creatorsSection || {};
    setText("[data-creators-eyebrow]", sec.eyebrow);
    setText("[data-creators-title]", sec.title || "Featured creators");
    setText("[data-creators-intro]", sec.intro);
    var html = CFG.creators.map(function (c) {
      var art = c.image
        ? '<img src="' + esc(c.image) + '" alt="" width="128" height="128" loading="lazy">'
        : matrixSVG(c.avatar, "Pixel-art placeholder avatar for " + c.name);
      var link = c.url
        ? '<a class="creator-link" href="' + esc(c.url) + '" target="_blank" rel="noopener noreferrer">' + esc(sec.linkLabel || "Visit channel") + '<span class="vh"> for ' + esc(c.name) + " (opens YouTube in a new tab)</span></a>"
        : "";
      return '<li class="creator-card reveal"><div class="creator-avatar">' + art + "</div>" +
        '<h3 class="creator-name">' + esc(c.name) + "</h3>" +
        (c.handle ? '<p class="creator-handle">' + esc(c.handle) + "</p>" : "") +
        '<p class="creator-blurb">' + esc(c.blurb || "") + "</p>" + link + "</li>";
    }).join("");
    sections.forEach(function (s) {
      s.hidden = false;
      var grid = $(".creator-grid", s);
      if (grid) grid.innerHTML = html;
    });
  }

  /* ---------- marquee (decorative, transform-only animation) ---------- */
  function renderMarquee() {
    var host = $("#marquee");
    if (!host || !CFG.marquee || !CFG.marquee.length) return;
    var items = CFG.marquee.map(function (w) {
      if (typeof w === "string") return '<span>' + esc(w) + '</span><span class="sep" aria-hidden="true">&middot;</span>';
      return '<span class="marquee-pill"><img class="mc-item marquee-ic" src="' + esc(w.img) + '" alt="" width="22" height="22">' + esc(w.label) + '</span>';
    }).join("");
    host.innerHTML = '<div class="marquee-track">' + items + items + "</div>";
  }

  /* ---------- pointer spotlight on cards (CSS vars, rAF-throttled) ---------- */
  function initSpotlight() {
    if (reduceMotion.matches || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    var pending = null;
    document.addEventListener("pointermove", function (e) {
      var card = e.target.closest && e.target.closest(".card-inner, .explore-card, .creator-card, .legal-card, .slide-card");
      if (!card) return;
      if (pending) return;
      var x = e.clientX, y = e.clientY;
      pending = requestAnimationFrame(function () {
        pending = null;
        var r = card.getBoundingClientRect();
        card.style.setProperty("--mx", ((x - r.left) / r.width * 100).toFixed(1) + "%");
        card.style.setProperty("--my", ((y - r.top) / r.height * 100).toFixed(1) + "%");
      });
    }, { passive: true });
  }


  /* ---------- practice bots ---------- */
  function renderPractice() {
    var P = CFG.practice;
    if (!P) return;
    var bots = P.bots || [], tiers = P.tiers || [], modes = P.modes || [], settings = P.settings || [];
    setText("[data-practice-eyebrow]", P.eyebrow);
    setText("[data-practice-title]", P.title);
    setText("[data-practice-intro]", P.intro);
    setText("[data-bots-title]", P.botsTitle); setText("[data-bots-intro]", P.botsIntro);
    setText("[data-tiers-title]", P.tiersTitle); setText("[data-tiers-intro]", P.tiersIntro);
    setText("[data-modes-title]", P.modesTitle); setText("[data-modes-intro]", P.modesIntro);
    setText("[data-settings-title]", P.settingsTitle); setText("[data-settings-intro]", P.settingsIntro);
    setText("[data-setup-title]", P.setupMenusTitle); setText("[data-setup-intro]", P.setupMenusIntro);
    setText("[data-feature-title]", P.featureTitle); setText("[data-feature-text]", P.featureText);
    setText("[data-picker-title]", P.pickerTitle); setText("[data-picker-intro]", P.pickerIntro);

    var tierStripHTML = '<div class="bot-tier-strip" aria-label="Available difficulty tiers">' + tiers.map(function (t) {
      return '<span class="bot-tier-pill" style="--tier:' + esc(t.color) + '">' + esc(t.name) + '</span>';
    }).join("") + '</div>';

    var bg = $("#bot-grid");
    if (bg) bg.innerHTML = bots.map(function (b, i) {
      return '<li class="bot-card reveal" style="--accent:' + esc(b.accent) + ';--d:' + (i * 45) + 'ms">' +
        '<div class="bot-icon">' + pixelSVG(b.icon, b.name + " icon") + "</div>" +
        "<h3>" + esc(b.name) + "</h3><p>" + esc(b.text) + "</p>" + tierStripHTML + "</li>";
    }).join("");

    var tg = $("#tier-grid");
    if (tg) tg.innerHTML = tiers.map(function (t, i) {
      var lvl = t.level || (i + 1);
      var bars = "";
      for (var k = 1; k <= 4; k++) bars += '<span class="meter-seg' + (k <= lvl ? " is-on" : "") + '"></span>';
      return '<article class="tier-card reveal' + (t.aura ? " has-aura" : "") + '" style="--tier:' + esc(t.color) + ';--d:' + (i * 75) + 'ms">' +
        '<div class="tier-card-top">' +
          '<span class="tier-badge">' + esc(t.name) + '</span>' +
          '<span class="tier-ic" aria-hidden="true">' + (t.icon ? pixelSVG(t.icon) : "") + '</span>' +
        '</div>' +
        '<div class="tier-meter-wrap"><span class="tier-subbadge">' + esc(t.badge || ("Tier " + lvl)) + '</span>' +
          '<div class="tier-meter" role="img" aria-label="Difficulty ' + lvl + ' of 4">' + bars + '</div></div>' +
        '<dl class="tier-traits">' +
          '<div><dt>Reaction speed</dt><dd>' + esc(t.reaction) + "</dd></div>" +
          '<div><dt>Aim</dt><dd>' + esc(t.aim) + "</dd></div>" +
          '<div><dt>Combos</dt><dd>' + esc(t.combo) + "</dd></div>" +
        "</dl></article>";
    }).join("");

    var mg = $("#mode-grid");
    if (mg) mg.innerHTML = modes.map(function (m, i) {
      return '<li class="mode-card reveal" style="--d:' + (i * 60) + 'ms"><h3>' + esc(m.name) + "</h3><p>" + esc(m.text) + "</p></li>";
    }).join("");

    var sg = $("#settings-grid");
    if (sg) sg.innerHTML = settings.map(function (x, i) {
      return '<li class="setting-card reveal" style="--d:' + (i * 50) + 'ms"><h3>' + esc(x.name) + "</h3><p>" + esc(x.text) + "</p></li>";
    }).join("");

    var liveGui = $("#setup-gui-live");
    if (liveGui) {
      var guiDefs = {
        dojo: {
          tab: "Practice Dojo (Bot Types)",
          title: "Practice Dojo",
          titleColor: "#b42020",
          defaultSlot: 10,
          items: {
            10: { img: "assets/mc/end_crystal.png", name: "Crystal PvP", color: "#ff55ff", lore: ["End crystal & anchor combat", "Click to configure bot"] },
            12: { img: "assets/mc/mace.png", name: "Mace Smash", color: "#55ffff", lore: ["Wind charge & breach timing", "Click to configure bot"] },
            14: { img: "assets/mc/diamond_sword.png", name: "Sword Duel", color: "#ffaa00", lore: ["Pure 1.9+ attack cooldown duels", "Click to configure bot"] },
            16: { img: "assets/mc/diamond_axe.png", name: "Axe & Shield", color: "#55ff55", lore: ["Shield disable & crit punishes", "Click to configure bot"] },
            28: { img: "assets/mc/shield.png", name: "Box Fight", color: "#ff5555", lore: ["Tight build-PvP pressure", "Click to configure bot"] },
            30: { img: "assets/mc/netherite_chestplate.png", name: "Bridge", color: "#ffff55", lore: ["Knockback & lane control", "Click to configure bot"] },
            32: { img: "assets/mc/bow.png", name: "UHC / Aim Battle", color: "#55ffff", lore: ["Bow aim & projectile dodge", "Click to configure bot"] },
            34: { img: "assets/mc/iron_sword.png", name: "Practice Dojo", color: "#ffffff", lore: ["Open flat sparring ground", "Click to configure bot"] },
            49: { img: "assets/mc/arrow.png", name: "Back to Hub", color: "#55ffff", lore: ["Return to main menu"] }
          }
        },
        setup: {
          tab: "Bot Setup (Tier, Stance & Settings)",
          title: "Bot Setup - Crystal PvP",
          titleColor: "#00738a",
          defaultSlot: 12,
          items: {
            10: { img: "assets/mc/armor_stand.png", name: "Stance: FIGHT", color: "#55ffff", lore: ["Cycle: STAND_STILL / FOLLOW / SHIELD / FIGHT", "Click to cycle"] },
            12: { img: "assets/mc/golden_helmet.png", name: "Tier: GOD", color: "#ff55ff", lore: ["Cycle: EASY / MEDIUM / HARD / GOD", "Near-instant reactions & tight combos", "Click to cycle"] },
            14: { img: "assets/mc/head_steve.png", name: "Bot Count: 1", color: "#ffaa00", lore: ["Spawn 1 to 4 training bots", "Click to cycle"] },
            16: { img: "assets/mc/lime_dye.png", name: "Strafe: ON", color: "#55ff55", lore: ["Circle & A/D strafe movement"] },
            28: { img: "assets/mc/lime_dye.png", name: "W-Tap: ON", color: "#55ff55", lore: ["Sprint-reset knockback hits"] },
            30: { img: "assets/mc/comparator.png", name: "Save Preset: ON", color: "#ffff55", lore: ["Last-used choices always restore automatically"] },
            33: { img: "assets/mc/emerald.png", name: "START FIGHT", color: "#55ff55", lore: ["Launch Crystal PvP vs 1x GOD bot", "Smart pathing: anti-stuck obstacle navigation"] },
            49: { img: "assets/mc/arrow.png", name: "Change Mode", color: "#55ffff", lore: ["Return to Practice Dojo"] }
          }
        }
      };
      var activeKey = "dojo";
      var activeSlot = 10;
      function drawGui() {
        var g = guiDefs[activeKey];
        var sel = g.items[activeSlot] || g.items[g.defaultSlot];
        var tabs = '<div class="mc-gui-tabs" role="tablist" aria-label="In-game menu views">' +
          Object.keys(guiDefs).map(function (k) {
            return '<button type="button" class="picker-btn" role="tab" data-gui-tab="' + k + '" aria-selected="' + (k === activeKey) + '" aria-pressed="' + (k === activeKey) + '">' + esc(guiDefs[k].tab) + '</button>';
          }).join("") + '</div>';
        var slotsHTML = "";
        for (var i = 0; i < 54; i++) {
          var it = g.items[i];
          if (it) {
            slotsHTML += '<button type="button" class="mc-slot has-item' + (i === activeSlot ? " is-selected" : "") + '" data-gui-slot="' + i + '" aria-label="' + esc(it.name) + ' (Slot ' + i + ')"><img class="mc-item" src="' + esc(it.img) + '" alt="" width="32" height="32"></button>';
          } else {
            slotsHTML += '<span class="mc-slot" aria-hidden="true"></span>';
          }
        }
        var tt = sel ? '<div class="mc-tooltip" role="status" aria-live="polite"><div class="mc-tt-title" style="color:' + esc(sel.color) + '">' + esc(sel.name) + ' <span class="mc-tt-slot">(Slot ' + activeSlot + ')</span></div>' +
          sel.lore.map(function (l) { return '<div class="mc-tt-lore">' + esc(l) + '</div>'; }).join("") + '</div>' : "";
        liveGui.innerHTML = tabs + '<div class="mc-chest-wrap"><div class="mc-chest">' +
          '<div class="mc-chest-title" style="color:' + esc(g.titleColor) + '">' + esc(g.title) + '</div>' +
          '<div class="mc-chest-grid">' + slotsHTML + '</div></div>' + tt + '</div>';
      }
      liveGui.addEventListener("click", function (e) {
        var tb = e.target.closest("[data-gui-tab]");
        if (tb) { activeKey = tb.getAttribute("data-gui-tab"); activeSlot = guiDefs[activeKey].defaultSlot; drawGui(); return; }
        var sl = e.target.closest("[data-gui-slot]");
        if (sl) { activeSlot = Number(sl.getAttribute("data-gui-slot")); drawGui(); }
      });
      drawGui();
    }

    var gal = $("#setup-gallery");
    if (gal && P.setupMenus) {
      gal.innerHTML = P.setupMenus.map(function (m, i) {
        return '<figure class="setup-card reveal" style="--d:' + (i * 60) + 'ms">' +
          '<button type="button" class="setup-thumb-btn" data-lightbox-src="' + esc(m.img) + '" data-lightbox-title="' + esc(m.title) + '" data-lightbox-caption="' + esc(m.caption) + '" aria-label="Enlarge ' + esc(m.title) + '">' +
            '<img class="setup-img" src="' + esc(m.img) + '" alt="' + esc(m.alt) + '" loading="lazy" decoding="async">' +
            '<span class="setup-zoom">Click to enlarge</span>' +
          '</button>' +
          '<figcaption><h3>' + esc(m.title) + '</h3><p>' + esc(m.caption) + '</p></figcaption></figure>';
      }).join("");

      var lb = $("#gui-lightbox");
      if (lb) {
        var lbImg = $("#gui-lightbox-img");
        var lbTitle = $("#gui-lightbox-title");
        var lbCap = $("#gui-lightbox-caption");
        function closeLb() { lb.hidden = true; document.body.style.overflow = ""; }
        gal.addEventListener("click", function (e) {
          var btn = e.target.closest("[data-lightbox-src]");
          if (!btn) return;
          lbImg.src = btn.getAttribute("data-lightbox-src");
          lbImg.alt = btn.getAttribute("data-lightbox-title");
          lbTitle.textContent = btn.getAttribute("data-lightbox-title");
          lbCap.textContent = btn.getAttribute("data-lightbox-caption");
          lb.hidden = false;
          document.body.style.overflow = "hidden";
          var closeBtn = $(".lightbox-close", lb);
          if (closeBtn) closeBtn.focus();
        });
        lb.addEventListener("click", function (e) { if (e.target === lb || e.target.closest(".lightbox-close")) closeLb(); });
        document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !lb.hidden) closeLb(); });
      }
    }

    var pk = $("#practice-picker");
    if (pk && bots.length && tiers.length && modes.length) {
      var state = { bot: bots[0].id, tier: tiers[3] ? tiers[3].id : tiers[0].id, mode: modes[3] ? modes[3].id : modes[0].id };
      function row(label, key, list) {
        return '<div class="picker-group"><span class="picker-label">' + esc(label) + '</span><div class="picker-btns">' + list.map(function (x) {
          return '<button type="button" class="picker-btn" data-key="' + key + '" data-id="' + esc(x.id) + '" aria-pressed="' + (state[key] === x.id) + '"' + (x.color ? ' style="--tier:' + esc(x.color) + '"' : "") + ">" + esc(x.name) + "</button>";
        }).join("") + "</div></div>";
      }
      pk.innerHTML = '<div class="picker-controls">' + row("Bot", "bot", bots) + row("Tier", "tier", tiers) + row("Mode", "mode", modes) + '</div><div class="picker-preview" id="picker-preview"></div>';
      function draw() {
        var b = bots.filter(function (x) { return x.id === state.bot; })[0];
        var t = tiers.filter(function (x) { return x.id === state.tier; })[0];
        var m = modes.filter(function (x) { return x.id === state.mode; })[0];
        var pv = $("#picker-preview");
        pv.style.setProperty("--tier", t.color);
        pv.style.setProperty("--accent", b.accent);
        pv.classList.toggle("has-aura", !!t.aura);
        pv.innerHTML = '<div class="preview-icon">' + pixelSVG(b.icon) + '</div>' +
          '<p class="tier-label">' + esc(t.name) + " · " + esc(m.name) + "</p>" +
          '<h3 class="preview-title">' + esc(b.name) + " bot</h3>" +
          '<p class="preview-text">' + esc(b.text) + "</p>" +
          '<dl class="tier-traits"><div><dt>Mode</dt><dd>' + esc(m.text) + '</dd></div><div><dt>Reaction</dt><dd>' + esc(t.reaction) + '</dd></div><div><dt>Aim</dt><dd>' + esc(t.aim) + '</dd></div><div><dt>Combos</dt><dd>' + esc(t.combo) + '</dd></div></dl>';
        $$(".picker-btn", pk).forEach(function (btn) { btn.setAttribute("aria-pressed", String(state[btn.getAttribute("data-key")] === btn.getAttribute("data-id"))); });
      }
      pk.addEventListener("click", function (e) {
        var btn = e.target.closest(".picker-btn");
        if (!btn) return;
        state[btn.getAttribute("data-key")] = btn.getAttribute("data-id");
        draw();
      });
      draw();
    }

    var teaser = $("#practice-teaser");
    if (teaser) {
      teaser.innerHTML = '<div class="teaser-copy"><p class="eyebrow">' + esc(P.eyebrow || "") + '</p><h2 class="section-title" id="practice-teaser-title">' + esc(P.teaserTitle || "Practice Bots") + '</h2><p class="section-intro">' + esc(P.teaserText || "") + "</p>" +
        '<div class="teaser-tiers">' + tierStripHTML + '</div>' +
        '<p class="teaser-feature">' + esc(P.featureText || "") + "</p>" +
        '<div class="teaser-actions"><a class="btn btn-primary" href="practice.html">' + esc(P.teaserCta || "Practice Bots") + '</a><a class="btn btn-ghost" href="practice.html#setup-menus">See in-game menus</a></div></div>' +
        '<div class="teaser-visual"><a class="teaser-gui-link" href="practice.html#setup-menus"><img class="teaser-gui-img" src="assets/setup/01-bot-type-picker.png" alt="Fave Network in-game Practice Dojo chest menu" width="760" height="728"></a></div>';
    }
  }

  function renderCosmeticGallery() {
    var items = (CFG.cosmetics && CFG.cosmetics.gallery) || [];
    if (!items.length) return;
    var homeHost = $("#home-cosmetics-grid");
    if (homeHost) {
      homeHost.innerHTML = items.slice(0, 4).map(function (c, i) {
        return '<a class="cos-showcase-card reveal" href="cosmetics.html" style="--d:' + (i * 60) + 'ms">' +
          '<div class="cos-showcase-img-wrap"><img class="cos-showcase-img" src="' + esc(c.img) + '" alt="' + esc(c.name) + ' cosmetic preview on Minecraft skin" loading="lazy" decoding="async"></div>' +
          '<div class="cos-showcase-meta"><span class="micro-badge">' + esc(c.tag) + '</span><h3>' + esc(c.name) + '</h3></div></a>';
      }).join("");
    }
    var pageHost = $("#cos-gallery-grid");
    if (pageHost) {
      pageHost.innerHTML = items.map(function (c, i) {
        return '<button type="button" class="cos-showcase-card reveal" data-pick-cos="' + esc(c.id) + '" style="--d:' + (i * 50) + 'ms">' +
          '<div class="cos-showcase-img-wrap"><img class="cos-showcase-img" src="' + esc(c.img) + '" alt="' + esc(c.name) + ' 3D skin preview" loading="lazy" decoding="async"></div>' +
          '<div class="cos-showcase-meta"><span class="micro-badge">' + esc(c.tag) + '</span><h3>' + esc(c.name) + '</h3></div></button>';
      }).join("");
      pageHost.addEventListener("click", function (e) {
        var btn = e.target.closest("[data-pick-cos]");
        if (!btn) return;
        var id = btn.getAttribute("data-pick-cos");
        var opt = document.querySelector('.cos-option[data-id="' + id + '"]');
        if (opt) { opt.click(); var st = $(".cos-layout"); if (st) st.scrollIntoView({ behavior: reduceMotion.matches ? "auto" : "smooth", block: "start" }); }
      });
    }
  }

  /* ---------- reference-inspired motion ---------- */
  // Pointer tilt (adapted from flxme): cards tilt slightly toward the pointer. Hover devices only.
  function initTilt() {
    if (reduceMotion.matches || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    var sel = ".bot-card, .explore-card, .creator-card, .tier-card:not(.has-aura)";
    var pending = null;
    document.addEventListener("pointermove", function (e) {
      var card = e.target.closest && e.target.closest(sel);
      if (!card || pending) return;
      var x = e.clientX, y = e.clientY;
      pending = requestAnimationFrame(function () {
        pending = null;
        var r = card.getBoundingClientRect();
        var px = (x - r.left) / r.width - 0.5, py = (y - r.top) / r.height - 0.5;
        card.style.setProperty("--ry", (px * 8).toFixed(2) + "deg");
        card.style.setProperty("--rx", (-py * 8).toFixed(2) + "deg");
        card.classList.add("is-tilting");
      });
    }, { passive: true });
    document.addEventListener("pointerout", function (e) {
      var card = e.target.closest && e.target.closest(sel);
      if (card && !card.contains(e.relatedTarget)) card.classList.remove("is-tilting");
    }, { passive: true });
  }

  // Scroll parallax on hero orbit icons (rAF-throttled, paused when the hero is off-screen).
  function initParallax() {
    var hero = $(".hero");
    var orbit = $("#hero-orbit");
    if (!hero || !orbit || reduceMotion.matches) return;
    var visible = true, ticking = false;
    function update() {
      ticking = false;
      if (!visible) return;
      orbit.style.transform = "translate3d(0," + (window.scrollY * 0.18).toFixed(1) + "px,0)";
    }
    window.addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    if ("IntersectionObserver" in window) new IntersectionObserver(function (en) { visible = en[0].isIntersecting; if (visible) update(); }).observe(hero);
  }

  /* ---------- legal placeholders ---------- */
  function renderLegal() {
    var L = CFG.legal || {};
    $$("[data-legal]").forEach(function (el) {
      var key = el.getAttribute("data-legal");
      var v = L[key];
      if (v == null) return;
      el.textContent = v;
      if (/PLACEHOLDER/.test(v)) el.classList.add("placeholder");
    });
    var s = CFG.server || {};
    setText("[data-discord-text]", s.discordUrl || "");
  }

  /* ---------- FAQ accordion ---------- */
  function initFAQ() {
    $$(".faq-q").forEach(function (btn, i) {
      var panel = document.getElementById(btn.getAttribute("aria-controls"));
      if (!panel) return;
      btn.addEventListener("click", function () {
        var open = btn.getAttribute("aria-expanded") === "true";
        btn.setAttribute("aria-expanded", String(!open));
        panel.hidden = open;
      });
    });
  }

  /* ---------- footer + copy IP ---------- */
  var toastTimer;
  function toast(msg) {
    var t = $("#toast");
    if (!t) return;
    t.textContent = msg;
    t.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove("is-visible"); }, 2200);
  }
  function copyText(str) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(str);
    return new Promise(function (resolve, reject) {
      var ta = document.createElement("textarea");
      ta.value = str; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy") ? resolve() : reject(); } catch (e) { reject(e); }
      document.body.removeChild(ta);
    });
  }
  function isPlaceholder(url) { return /YOUR-|example(\/|$|\.)|PLACEHOLDER/i.test(url || ""); }
  function renderFooter() {
    var host = $("#footer");
    if (!host) return;
    var f = CFG.footer || {};
    var s = CFG.server || {};
    var socials = (CFG.socials || []).filter(function (x) {
      if (!x.url) return false;
      if (CFG.hidePlaceholderLinks && isPlaceholder(x.url)) return false;
      return ["discord", "youtube", "tiktok"].indexOf(x.id) !== -1;
    });
    var pages = (CFG.nav || []).map(function (n) { return '<li><a href="' + esc(n.href) + '">' + esc(n.label) + "</a></li>"; }).join("");
    var legalLinks = [["privacy.html", "Privacy"], ["terms.html", "Terms"], ["refunds.html", "Refunds"], ["faq.html", "FAQ"]].map(function (l) {
      return '<li><a href="' + l[0] + '">' + l[1] + "</a></li>";
    }).join("");
    host.innerHTML = '<div class="container footer-inner">' +
      '<div class="footer-cta"><h2>' + esc(f.heading || "") + "</h2><p>" + esc(f.text || "") + "</p>" +
        '<div class="footer-actions">' +
          '<a class="btn btn-discord" href="' + esc(s.discordUrl || "#") + '" target="_blank" rel="noopener noreferrer">' + esc(f.discordLabel || "Join our Discord") + "</a>" +
          '<span class="ip-pill"><code>' + esc(s.ip || "") + '</code><button type="button" class="copy-btn" data-copy-ip>' + esc(f.copyLabel || "Copy IP") + "</button></span>" +
        "</div></div>" +
      '<div class="footer-cols"><nav aria-label="Footer pages"><ul class="footer-links">' + pages + "</ul></nav>" +
        '<nav aria-label="Legal and help"><ul class="footer-links">' + legalLinks + "</ul></nav></div>" +
      '<div class="footer-bottom">' +
        '<span class="footer-brand"><img class="brand-logo brand-logo-sm" src="' + esc((CFG.brand && CFG.brand.logo) || "assets/brand/fave-logo-512.png") + '" alt="' + esc((CFG.brand && CFG.brand.logoAlt) || "Fave Network logo") + '" width="32" height="32">' + esc((f.copyright || "© {year} Fave Network").replace("{year}", new Date().getFullYear())) + "</span>" +
        '<ul class="socials" aria-label="Social links">' + socials.map(function (x) {
          return '<li><a href="' + esc(x.url) + '" target="_blank" rel="noopener noreferrer">' + esc(x.label) + "</a></li>";
        }).join("") + "</ul>" +
        (f.legal ? '<p class="legal">' + esc(f.legal) + "</p>" : "") +
      "</div></div>";
  }
  document.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-copy-ip]");
    if (!btn) return;
    var ip = (CFG.server || {}).ip || "";
    copyText(ip).then(function () { toast(((CFG.footer || {}).copiedLabel || "Copied!") + " " + ip); }, function () { toast(ip); });
  });

  /* ---------- scroll reveal ---------- */
  function initReveal() {
    var els = $$(".reveal");
    if (reduceMotion.matches || !("IntersectionObserver" in window)) {
      els.forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    els.forEach(function (el) { io.observe(el); });
  }

  function boot() {
    loadCurrency();
    renderHeader();
    mountIcons();
    renderServer();
    renderOrbit();
    initSlider();
    renderRanks();
    renderPatrons();
    renderStore();
    renderCM();
    renderLeaderboard();
    renderExplore();
    renderCreators();
    renderPractice(); renderCosmeticGallery();
    initTilt();
    initParallax();
    renderMarquee();
    initSpotlight();
    renderLegal();
    initFAQ();
    renderFooter();
    buildCurrencyToggles();
    setCurrency(currency);
    initParticles();
    // Status is handled by js/status.js.
    initReveal();
  }

  window.FaveSite = { pixelSVG: pixelSVG, esc: esc };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
