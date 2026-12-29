/*!
 * Vantage Network — store site behaviour.
 * Reads all content from window.VANTAGE_CONFIG (js/ranks-config.js).
 */
(function () {
  "use strict";

  var CFG = window.VANTAGE_CONFIG || {};
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* ---------- helpers ---------- */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function setText(sel, value) { $$(sel).forEach(function (el) { el.textContent = value == null ? "" : value; }); }
  function fmt(n) { return Number(n).toLocaleString("en-US"); }

  /* ---------- pixel art: 8x8 matrix -> inline SVG ---------- */
  function pixelSVG(iconKey, label) {
    var icon = (CFG.icons || {})[iconKey];
    if (!icon || !icon.matrix) return "";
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
        // merge horizontal runs of the same colour into one rect (fewer nodes, no seams)
        var run = 1;
        while (x + run < row.length && row.charAt(x + run) === ch) run++;
        rects += '<rect x="' + x + '" y="' + y + '" width="' + run + '" height="1" fill="' + esc(pal[ch]) + '"/>';
        x += run;
      }
    }
    var a11y = label ? ' role="img" aria-label="' + esc(label) + '"' : ' aria-hidden="true" focusable="false"';
    return '<svg class="px" viewBox="0 0 ' + w + " " + h + '" shape-rendering="crispEdges"' + a11y + ">" + rects + "</svg>";
  }

  function mountIcons() {
    $$("[data-icon]").forEach(function (el) { el.innerHTML = pixelSVG(el.getAttribute("data-icon")); });
  }

  function perksHTML(perks) {
    return '<ul class="perks">' + (perks || []).map(function (p) { return "<li>" + esc(p) + "</li>"; }).join("") + "</ul>";
  }

  /* ---------- currency ---------- */
  var CUR = CFG.currencies || { default: "USD", list: [{ code: "USD", symbol: "$" }], storageKey: "vantage-currency" };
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
    } catch (e) { /* storage blocked */ }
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

  /* ---------- header / server info ---------- */
  function renderServer() {
    var s = CFG.server || {};
    document.title = s.metaTitle || document.title;
    var md = $('meta[name="description"]');
    if (md && s.metaDescription) md.setAttribute("content", s.metaDescription);
    setText("[data-brand]", s.name || "Vantage");
    setText("[data-wordmark]", s.name || "Vantage");
    setText("[data-hero-eyebrow]", s.heroEyebrow || s.fullName || "");
    setText("[data-hero-tagline]", s.tagline || "");
    setText("[data-hero-sub]", s.heroSub || "");
    setText("[data-ip]", s.ip || "");

    var nav = $("#nav-links");
    nav.innerHTML = (CFG.nav || []).map(function (n) {
      return '<li><a href="' + esc(n.href) + '">' + esc(n.label) + "</a></li>";
    }).join("");

    var toggle = $(".nav-toggle");
    toggle.addEventListener("click", function () {
      var open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      toggle.setAttribute("aria-label", open ? "Open menu" : "Close menu");
      nav.classList.toggle("is-open", !open);
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("is-open")) {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.focus();
      }
    });

    var header = $(".site-header");
    var onScroll = function () { header.classList.toggle("is-scrolled", window.scrollY > 20); };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ---------- hero orbit ---------- */
  function renderOrbit() {
    var host = $("#hero-orbit");
    var ranks = CFG.ranks || [];
    var patrons = CFG.patrons || [];
    var cm = CFG.communityManager || {};
    // Positions are percentages of the hero. Tuned so icons frame the wordmark on desktop and sit in the corners on phones.
    var spots = [
      { key: ranks[0] && ranks[0].icon, glow: "rgba(77,163,255,.45)", d: ["8%", "26%", 92], m: ["11%", "12%", 44] },
      { key: ranks[1] && ranks[1].icon, glow: "rgba(168,107,240,.45)", d: ["91%", "24%", 100], m: ["89%", "12%", 46] },
      { key: ranks[2] && ranks[2].icon, glow: "rgba(255,90,60,.45)", d: ["14%", "70%", 78], m: ["9%", "80%", 40] },
      { key: patrons[0] && patrons[0].icon, glow: "rgba(62,207,106,.4)", d: ["86%", "68%", 74], m: ["91%", "80%", 40] },
      { key: patrons[2] && patrons[2].icon, glow: "rgba(242,184,36,.45)", d: ["78%", "12%", 60], m: null },
      { key: patrons[1] && patrons[1].icon, glow: "rgba(95,211,111,.4)", d: ["22%", "12%", 56], m: null },
      { key: cm.icon, glow: "rgba(255,79,216,.45)", d: ["93%", "47%", 64], m: null }
    ];
    host.innerHTML = spots.filter(function (s) { return s.key; }).map(function (s, i) {
      var dd = s.d, mm = s.m;
      var style = "--dx:" + dd[0] + ";--dy:" + dd[1] + ";--ds:" + dd[2] + "px;" +
        (mm ? "--mx:" + mm[0] + ";--my:" + mm[1] + ";--ms:" + mm[2] + "px;" : "--hide-mobile:1;") +
        "--glow:" + s.glow + ";--dur:" + (6 + (i % 4)) + "s;--delay:-" + (i * 0.9) + "s;--depth:" + (0.4 + (i % 3) * 0.3) + ";";
      return '<div class="orbit-item' + (mm ? "" : " orbit-desktop-only") + '" style="' + style + '">' +
        '<div class="orbit-parallax"><div class="orbit-float"><div class="orbit-chip">' + pixelSVG(s.key) + "</div></div></div></div>";
    }).join("");

    if (reduceMotion.matches || !window.matchMedia("(pointer: fine)").matches) return;
    var hero = $("#hero");
    var layers = $$(".orbit-parallax", host);
    var depths = $$(".orbit-item", host).map(function (el) { return parseFloat(el.style.getPropertyValue("--depth")) || 0.5; });
    var raf = 0, tx = 0, ty = 0;
    hero.addEventListener("pointermove", function (e) {
      var r = hero.getBoundingClientRect();
      tx = (e.clientX - r.left) / r.width - 0.5;
      ty = (e.clientY - r.top) / r.height - 0.5;
      if (!raf) raf = requestAnimationFrame(function () {
        raf = 0;
        layers.forEach(function (l, i) {
          l.style.setProperty("--px", (-tx * 40 * depths[i]).toFixed(1) + "px");
          l.style.setProperty("--py", (-ty * 30 * depths[i]).toFixed(1) + "px");
        });
      });
    }, { passive: true });
  }

  /* ---------- starfield ---------- */
  function initStarfield() {
    var canvas = $("#starfield");
    var hero = $("#hero");
    if (!canvas || !hero) return;
    var ctx = canvas.getContext("2d");
    var stars = [], w = 0, h = 0, dpr = 1;
    var running = false, visible = true, raf = 0, last = 0;

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = hero.clientWidth; h = hero.clientHeight;
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var count = Math.round(Math.min(220, Math.max(60, (w * h) / 7000)));
      stars = [];
      for (var i = 0; i < count; i++) {
        var big = Math.random() < 0.12;
        stars.push({
          x: Math.random() * w, y: Math.random() * h,
          s: big ? 2 : 1,
          a: 0.25 + Math.random() * 0.65,
          tw: Math.random() * Math.PI * 2,
          sp: 0.4 + Math.random() * 1.2,
          vy: 0.004 + Math.random() * 0.012,
          c: Math.random() < 0.15 ? "#bcd6ff" : (Math.random() < 0.08 ? "#f3d9ff" : "#ffffff")
        });
      }
      draw(0);
    }
    function draw(t) {
      ctx.clearRect(0, 0, w, h);
      for (var i = 0; i < stars.length; i++) {
        var st = stars[i];
        var alpha = st.a * (0.65 + 0.35 * Math.sin(st.tw + t * 0.001 * st.sp));
        ctx.globalAlpha = Math.max(0.08, alpha);
        ctx.fillStyle = st.c;
        // snap to whole CSS pixels so stars look like pixels, scaled crisply
        ctx.fillRect(Math.round(st.x), Math.round(st.y), st.s, st.s);
      }
      ctx.globalAlpha = 1;
    }
    function frame(t) {
      if (!running) return;
      var dt = Math.min(50, t - last); last = t;
      for (var i = 0; i < stars.length; i++) {
        stars[i].y += stars[i].vy * dt;
        if (stars[i].y > h) { stars[i].y = -2; stars[i].x = Math.random() * w; }
      }
      draw(t);
      raf = requestAnimationFrame(frame);
    }
    function update() {
      var shouldRun = visible && !document.hidden && !reduceMotion.matches;
      if (shouldRun && !running) { running = true; last = performance.now(); raf = requestAnimationFrame(frame); }
      if (!shouldRun && running) { running = false; cancelAnimationFrame(raf); }
      canvas.style.display = reduceMotion.matches ? "none" : "";
    }
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) { visible = entries[0].isIntersecting; update(); }, { threshold: 0 }).observe(hero);
    }
    document.addEventListener("visibilitychange", update);
    reduceMotion.addEventListener && reduceMotion.addEventListener("change", update);
    var rt;
    window.addEventListener("resize", function () { clearTimeout(rt); rt = setTimeout(resize, 150); });
    resize();
    update();
  }

  /* ---------- live status ---------- */
  function initStatus() {
    var s = CFG.server || {};
    var st = s.status || {};
    var pill = $("#status-pill");
    var text = $("[data-status-text]", pill);

    function show(state, html) { pill.setAttribute("data-state", state); text.innerHTML = html; }

    function fallback() {
      show("unknown", esc(st.unknownLabel || "Status unavailable") + ' · <span class="status-count">—</span>');
    }
    if (!st.enabled || !st.apiUrl) { fallback(); return; }
    var url = st.apiUrl.replace("{ip}", encodeURIComponent(s.ip || ""));

    function check() {
      var ctrl = "AbortController" in window ? new AbortController() : null;
      var timer = ctrl && setTimeout(function () { ctrl.abort(); }, 8000);
      fetch(url, { signal: ctrl ? ctrl.signal : undefined, cache: "no-store" })
        .then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); })
        .then(function (data) {
          if (timer) clearTimeout(timer);
          if (data && data.online) {
            var online = data.players && typeof data.players.online === "number" ? data.players.online : null;
            var max = data.players && typeof data.players.max === "number" ? data.players.max : null;
            var count = online == null ? "—" : fmt(online) + (max ? " / " + fmt(max) : "");
            show("online", esc(st.onlineLabel || "Server online") + ' · <span class="status-count">' + esc(count) + "</span> " + esc(st.playersSuffix || "players online"));
          } else {
            show("offline", esc(st.offlineLabel || "Server offline"));
          }
        })
        .catch(function () { if (timer) clearTimeout(timer); fallback(); });
    }
    check();
    var every = Math.max(30, Number(st.refreshSeconds) || 120) * 1000;
    setInterval(function () { if (!document.hidden) check(); }, every);
  }

  /* ---------- ranks ---------- */
  function renderRanks() {
    var sec = CFG.ranksSection || {};
    setText("[data-ranks-eyebrow]", sec.eyebrow);
    setText("[data-ranks-title]", sec.title);
    setText("[data-ranks-intro]", sec.intro);
    var grid = $("#rank-grid");
    grid.innerHTML = (CFG.ranks || []).map(function (r, i) {
      var priced = r.price != null;
      var foot = priced
        ? '<div class="price-badge"><span class="price-amount" data-price="' + esc(JSON.stringify(r.price)) + '">' + esc(formatPrice(r.price)) + "</span></div>"
        : '<div class="earn-badge">' + esc(r.earnLabel || "Earn it by playing") + "</div>";
      return '<li class="rank-card reveal" style="--accent:' + esc(r.accent) + ";--accent2:" + esc(r.accent2 || r.accent) + ";--d:" + (i * 0.12) + 's">' +
        '<span class="rank-step" aria-hidden="true">' + esc(r.tierLabel || "") + "</span>" +
        '<div class="card-inner">' +
          '<div class="rank-top">' +
            '<div class="icon-stage">' + pixelSVG(r.icon, r.name + " rank icon") + "</div>" +
            '<span class="tier-label">' + esc(r.tierLabel || "") + "</span>" +
          "</div>" +
          '<h3 class="rank-name">' + esc(r.name) + "</h3>" +
          (r.tagline ? '<p class="rank-tagline">' + esc(r.tagline) + "</p>" : "") +
          '<div class="rank-meta"><span class="meta-chip"><span aria-hidden="true">◷</span> Grind time: <b>' + esc(r.grind) + "</b></span></div>" +
          perksHTML(r.perks) +
          '<div class="card-foot">' + foot + "</div>" +
        "</div></li>";
    }).join("");
  }

  /* ---------- patrons ---------- */
  function renderPatrons() {
    var sec = CFG.patronSection || {};
    setText("[data-patron-eyebrow]", sec.eyebrow);
    setText("[data-patron-title]", sec.title);
    setText("[data-patron-intro]", sec.intro);
    setText("[data-patron-note]", sec.note);
    setText("[data-currency-label]", sec.currencyLabel || "Currency");
    var grid = $("#patron-grid");
    grid.innerHTML = (CFG.patrons || []).map(function (p, i) {
      var btn = (sec.buttonLabel || "Become a {name}").replace("{name}", p.name);
      return '<article class="patron-card reveal' + (p.featured ? " is-featured" : "") + '" style="--accent:' + esc(p.accent) + ";--accent2:" + esc(p.accent2 || p.accent) + ";--d:" + (i * 0.12) + 's" aria-labelledby="' + esc(p.id) + '-name">' +
        (p.featured ? '<span class="patron-ribbon">Popular</span>' : "") +
        '<div class="card-inner">' +
          '<div class="icon-stage">' + pixelSVG(p.icon, p.name + " clover icon") + "</div>" +
          '<h3 class="patron-name" id="' + esc(p.id) + '-name">' + esc(p.name) + "</h3>" +
          '<p class="patron-price"><span class="price-amount" data-price="' + esc(JSON.stringify(p.price)) + '">' + esc(formatPrice(p.price)) + '</span><span class="price-code" data-price-code>' + esc(currency) + "</span></p>" +
          perksHTML(p.perks) +
          '<div class="card-foot"><a class="donate-btn" href="' + esc(p.donateUrl || "#") + '" target="_blank" rel="noopener noreferrer">' +
            esc(btn) + ' <span class="arrow" aria-hidden="true">▸</span></a></div>' +
        "</div></article>";
    }).join("");
  }

  /* ---------- community manager ---------- */
  function renderCM() {
    var cm = CFG.communityManager || {};
    var host = $("#cm-showcase");
    host.style.setProperty("--accent", cm.accent || "");
    host.innerHTML =
      '<div class="cm-inner">' +
        '<div class="cm-rays" aria-hidden="true"></div>' +
        '<div class="cm-visual"><div class="cm-frame"><span class="cm-corner-a" aria-hidden="true"></span><span class="cm-corner-b" aria-hidden="true"></span>' +
          pixelSVG(cm.icon, (cm.title || "Community Manager") + " icon") + "</div></div>" +
        '<div class="cm-copy">' +
          '<p class="eyebrow">' + esc(cm.eyebrow) + "</p>" +
          '<h2 class="cm-title" id="cm-title">' + esc(cm.title) + "</h2>" +
          (cm.framing ? '<p class="cm-framing">' + esc(cm.framing) + "</p>" : "") +
          '<p class="cm-desc">' + esc(cm.description) + "</p>" +
          '<dl class="cm-highlights">' + (cm.highlights || []).map(function (h) {
            return '<div class="cm-highlight"><dt>' + esc(h.label) + "</dt><dd>" + esc(h.value) + "</dd></div>";
          }).join("") + "</dl>" +
          perksHTML(cm.perks) +
          ((CFG.server || {}).discordUrl ? '<a class="btn-ghost" href="' + esc(CFG.server.discordUrl) + '" target="_blank" rel="noopener noreferrer">' + esc(cm.ctaLabel || "Join Discord") + ' <span aria-hidden="true">▸</span></a>' : "") +
        "</div>" +
      "</div>";
  }

  /* ---------- leaderboard ---------- */
  var LB = CFG.leaderboard || {};
  var lbData = LB.data || {};
  var lbIsSample = LB.isSample !== false;
  var lbActive = (LB.tabs && LB.tabs[0] && LB.tabs[0].id) || "kills";

  function renderLeaderboardShell() {
    setText("[data-lb-eyebrow]", LB.eyebrow);
    setText("[data-lb-title]", LB.title);
    setText("[data-lb-intro]", LB.intro);
    var panel = $("#lb-panel");
    panel.innerHTML = '<div class="lb-inner">' +
      '<div class="lb-toolbar">' +
        '<div class="tabs" role="tablist" aria-label="Leaderboard category">' +
          (LB.tabs || []).map(function (t, i) {
            return '<button type="button" role="tab" id="tab-' + esc(t.id) + '" aria-controls="lb-content" aria-selected="' + (i === 0) + '" tabindex="' + (i === 0 ? 0 : -1) + '" data-tab="' + esc(t.id) + '">' + esc(t.label) + "</button>";
          }).join("") +
        "</div>" +
        '<span class="sample-badge" id="lb-sample"' + (lbIsSample ? "" : " hidden") + ">" + esc(LB.sampleLabel || "Sample data") + "</span>" +
      "</div>" +
      '<div id="lb-content" role="tabpanel" aria-labelledby="tab-' + esc(lbActive) + '" tabindex="0"></div>' +
    "</div>";

    var tabs = $$("[data-tab]", panel);
    function activate(id, focus) {
      lbActive = id;
      tabs.forEach(function (b) {
        var on = b.getAttribute("data-tab") === id;
        b.setAttribute("aria-selected", String(on));
        b.tabIndex = on ? 0 : -1;
        if (on && focus) b.focus();
      });
      $("#lb-content").setAttribute("aria-labelledby", "tab-" + id);
      renderLeaderboard();
    }
    panel.addEventListener("click", function (e) {
      var b = e.target.closest("[data-tab]");
      if (b) activate(b.getAttribute("data-tab"));
    });
    panel.addEventListener("keydown", function (e) {
      var idx = tabs.indexOf(document.activeElement);
      if (idx < 0) return;
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        e.preventDefault();
        var next = (idx + (e.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length;
        activate(tabs[next].getAttribute("data-tab"), true);
      }
    });
    renderLeaderboard();

    if (LB.liveUrl) {
      fetch(LB.liveUrl, { cache: "no-store" })
        .then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); })
        .then(function (json) {
          if (!json || typeof json !== "object") throw new Error("bad payload");
          lbData = json;
          lbIsSample = false;
          $("#lb-sample").hidden = true;
          renderLeaderboard();
        })
        .catch(function (err) { console.warn("[Vantage] Live leaderboard unavailable, showing configured data.", err); });
    }
  }

  function renderLeaderboard() {
    var host = $("#lb-content");
    if (!host) return;
    var tab = (LB.tabs || []).filter(function (t) { return t.id === lbActive; })[0] || { unit: "" };
    var rows = (lbData[lbActive] || []).slice().sort(function (a, b) { return b.value - a.value; }).slice(0, LB.rows || 8);
    if (!rows.length) { host.innerHTML = '<p class="lb-empty">No entries yet.</p>'; return; }
    var top = rows[0].value || 1;
    var order = [1, 0, 2]; // visual order: 2nd, 1st, 3rd
    var podium = '<div class="podium">' + order.filter(function (i) { return rows[i]; }).map(function (i) {
      var r = rows[i];
      return '<div class="podium-slot p' + (i + 1) + '"><div class="podium-rank" aria-hidden="true">' + (i + 1) + "</div>" +
        '<div class="podium-name">' + esc(r.name) + "</div>" +
        '<div class="podium-value">' + fmt(r.value) + '<span class="podium-unit">' + esc(tab.unit) + "</span></div></div>";
    }).join("") + "</div>";
    var rest = rows.slice(3);
    var table = rest.length ? '<table class="lb-table"><thead><tr><th scope="col">#</th><th scope="col">Player</th><th scope="col" class="lb-bar-col">Relative</th><th scope="col" class="num">' + esc(tab.label || "") + "</th></tr></thead><tbody>" +
      rest.map(function (r, i) {
        var pct = Math.max(4, Math.round((r.value / top) * 100));
        return '<tr><td class="lb-pos">' + String(i + 4).padStart(2, "0") + "</td><td>" + esc(r.name) + '</td><td class="lb-bar-col"><span class="lb-bar" aria-hidden="true"><span style="--w:' + pct + '%"></span></span></td><td class="num">' + fmt(r.value) + "</td></tr>";
      }).join("") + "</tbody></table>" : "";
    host.innerHTML = podium + table;
  }

  /* ---------- footer + copy IP ---------- */
  var toastTimer;
  function toast(msg) {
    var t = $("#toast");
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
  var DISCORD_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M19.5 5.3A17 17 0 0 0 15.4 4l-.2.4a12 12 0 0 1 3.6 1.8 12.6 12.6 0 0 0-10.6 0A12 12 0 0 1 11.8 4L11.6 4a17 17 0 0 0-4.1 1.3C4.9 9.1 4.2 12.8 4.5 16.4a17 17 0 0 0 5.1 2.6l.6-1a10 10 0 0 1-1.7-.8l.4-.3a12 12 0 0 0 10.2 0l.4.3a10 10 0 0 1-1.7.8l.6 1a17 17 0 0 0 5.1-2.6c.4-4.2-.6-7.9-2.5-11.1zM9.7 14.3c-1 0-1.8-.9-1.8-2s.8-2 1.8-2 1.8.9 1.8 2-.8 2-1.8 2zm4.6 0c-1 0-1.8-.9-1.8-2s.8-2 1.8-2 1.8.9 1.8 2-.8 2-1.8 2z"/></svg>';

  function renderFooter() {
    var f = CFG.footer || {};
    var s = CFG.server || {};
    var socials = (CFG.socials || []).filter(function (x) { return x.url; });
    $("#footer-inner").innerHTML =
      '<div class="footer-cta reveal">' +
        '<h2 class="footer-title">' + esc(f.heading) + "</h2>" +
        '<p class="footer-text">' + esc(f.text) + "</p>" +
        '<div class="footer-actions">' +
          (s.discordUrl ? '<a class="btn-discord" href="' + esc(s.discordUrl) + '" target="_blank" rel="noopener noreferrer">' + DISCORD_SVG + esc(f.discordLabel || "Join our Discord") + "</a>" : "") +
          '<button class="ip-chip" type="button" data-copy-ip aria-label="Copy server IP"><span class="ip-label">IP</span><span class="ip-value">' + esc(s.ip) + '</span><span class="ip-copy" aria-hidden="true"><svg viewBox="0 0 16 16" width="14" height="14" shape-rendering="crispEdges"><path fill="currentColor" d="M5 1h9v10h-2V3H5zM2 4h9v11H2zm2 2v7h5V6z"/></svg></span></button>' +
        "</div>" +
      "</div>" +
      '<div class="footer-bottom">' +
        '<span class="footer-brand"><span class="brand-icon" aria-hidden="true">' + pixelSVG("logo") + "</span>" + esc((f.copyright || "© {year}").replace("{year}", new Date().getFullYear())) + "</span>" +
        '<ul class="socials" aria-label="Social links">' + socials.map(function (x) {
          return '<li><a href="' + esc(x.url) + '" target="_blank" rel="noopener noreferrer">' + esc(x.label) + "</a></li>";
        }).join("") + "</ul>" +
        (f.legal ? '<p class="legal">' + esc(f.legal) + "</p>" : "") +
      "</div>";

    document.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-copy-ip]");
      if (!btn) return;
      copyText(s.ip || "").then(function () { toast((f.copiedLabel || "Copied!") + " " + s.ip); }, function () { toast(s.ip); });
    });
  }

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

  /* ---------- boot ---------- */
  function boot() {
    loadCurrency();
    mountIcons();
    renderServer();
    renderOrbit();
    renderRanks();
    renderPatrons();
    renderCM();
    renderLeaderboardShell();
    renderFooter();
    buildCurrencyToggles();
    setCurrency(currency);
    initStarfield();
    initStatus();
    initReveal();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
