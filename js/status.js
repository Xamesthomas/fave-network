/*!
 * Fave Network — live server status.
 * Sources, in order: ?statusMock=1 sample file, status.endpoint, mcsrvstat fallback
 * (only when server.ip is not a placeholder). Otherwise "Status unavailable".
 * Never displays invented numbers.
 */
(function () {
  "use strict";
  var CFG = window.FAVE_CONFIG || {};
  var S = CFG.server || {};
  var ST = S.status || {};
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var mock = /[?&]statusMock=1(&|$)/.test(location.search);

  var state = { kind: "loading", online: null, players: null, max: null, services: null, source: "", sample: false, fetchedAt: 0 };
  var timer = null;
  var lastPlayers = null;

  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function isPlaceholderIp(ip) { return !ip || /example|placeholder|your[-_ ]?ip|invalid/i.test(ip); }

  function fetchT(url, opts) {
    var ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
    var t = ctrl ? setTimeout(function () { ctrl.abort(); }, ST.timeoutMs || 5000) : null;
    var o = opts || {};
    if (ctrl) o.signal = ctrl.signal;
    o.cache = "no-store";
    return fetch(url, o).then(function (r) { if (t) clearTimeout(t); return r; }, function (e) { if (t) clearTimeout(t); throw e; });
  }
  function fetchJSON(url) {
    return fetchT(url).then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); });
  }

  function normalizeEndpoint(d, source, sample) {
    if (!d || typeof d !== "object") throw new Error("bad payload");
    var players = d.players && typeof d.players.online === "number" ? d.players.online : null;
    return {
      kind: d.online === true ? "online" : d.online === false ? "offline" : "unknown",
      online: d.online === true,
      players: players,
      max: d.players && typeof d.players.max === "number" ? d.players.max : null,
      services: Array.isArray(d.services) ? d.services : null,
      source: source, sample: !!sample, fetchedAt: Date.now()
    };
  }
  function normalizeMcsrv(d) {
    if (!d || typeof d !== "object") throw new Error("bad payload");
    return {
      kind: d.online === true ? "online" : "offline",
      online: d.online === true,
      players: d.online && d.players && typeof d.players.online === "number" ? d.players.online : (d.online ? null : 0),
      max: d.players && typeof d.players.max === "number" ? d.players.max : null,
      services: null,
      source: "mcsrvstat", sample: false, fetchedAt: Date.now()
    };
  }

  function load() {
    if (mock && ST.mockUrl) return fetchJSON(ST.mockUrl).then(function (d) { return normalizeEndpoint(d, "mock", true); });
    var first = ST.endpoint ? fetchJSON(ST.endpoint).then(function (d) { return normalizeEndpoint(d, "endpoint", false); }) : Promise.reject(new Error("no endpoint"));
    return first.catch(function () {
      if (ST.fallbackApiUrl && !isPlaceholderIp(S.ip)) {
        return fetchJSON(ST.fallbackApiUrl.replace("{ip}", encodeURIComponent(S.ip))).then(normalizeMcsrv);
      }
      throw new Error("unavailable");
    });
  }

  // Per-service healthUrl checks (only for services without endpoint data).
  function checkHealth(list) {
    return Promise.all(list.map(function (svc) {
      if (!svc.healthUrl) return Promise.resolve(null);
      // A response that is not 2xx means offline. A network, timeout or CORS failure means unknown.
      return fetchT(svc.healthUrl).then(function (r) { return r.ok; }, function () { return null; });
    }));
  }

  var guild = { state: "none", count: null };
  function loadGuild() {
    var id = S.discord && S.discord.guildId;
    if (!id || !/^\d{5,25}$/.test(String(id))) { guild = { state: "none", count: null }; return Promise.resolve(); }
    return fetchJSON("https://discord.com/api/guilds/" + encodeURIComponent(id) + "/widget.json").then(function (d) {
      guild = { state: "ok", count: typeof d.presence_count === "number" ? d.presence_count : null };
    }, function () { guild = { state: "unavailable", count: null }; });
  }

  function animateNumber(el, from, to) {
    if (reduceMotion || from == null || from === to) { el.textContent = String(to); return; }
    var start = performance.now(), dur = 600;
    el.classList.remove("is-bump"); void el.offsetWidth; el.classList.add("is-bump");
    function step(now) {
      var p = Math.min(1, (now - start) / dur);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = String(Math.round(from + (to - from) * eased));
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  function agoText() {
    if (!state.fetchedAt) return "";
    var s = Math.max(0, Math.round((Date.now() - state.fetchedAt) / 1000));
    if (s < 5) return "Updated just now";
    if (s < 60) return "Updated " + s + "s ago";
    return "Updated " + Math.floor(s / 60) + "m ago";
  }

  function playersText() {
    if (state.kind === "online" && state.players != null) return state.players + (state.max != null ? " / " + state.max : "") + " online";
    if (state.kind === "offline") return "Server offline";
    if (state.kind === "loading") return "Checking status…";
    return ST.unavailableLabel || "Status unavailable";
  }

  function render() {
    var cls = state.kind === "online" ? "is-online" : state.kind === "offline" ? "is-offline" : "";
    $$("[data-status-chip]").forEach(function (chip) {
      chip.classList.remove("is-online", "is-offline");
      if (cls) chip.classList.add(cls);
      var t = $("[data-status-chip-text]", chip);
      if (!t) return;
      if (state.kind === "online" && state.players != null) {
        var label = document.createElement("span");
        t.textContent = "";
        var num = document.createElement("span");
        num.className = "status-num";
        t.appendChild(num);
        animateNumber(num, lastPlayers, state.players);
        t.appendChild(document.createTextNode((state.max != null ? " / " + state.max : "") + " online" + (state.sample ? " (sample)" : "")));
      } else {
        t.textContent = playersText();
      }
      chip.setAttribute("title", agoText());
    });
    if (state.kind === "online" && state.players != null) lastPlayers = state.players;

    var big = $("#status-players");
    if (big) {
      if (state.kind === "online" && state.players != null) {
        var prev = big.getAttribute("data-value");
        animateNumber(big, prev == null ? null : Number(prev), state.players);
        big.setAttribute("data-value", String(state.players));
      } else big.textContent = "—";
    }
    var maxEl = $("#status-max");
    if (maxEl) maxEl.textContent = state.max != null && state.kind === "online" ? "/ " + state.max : "";
    var stEl = $("#status-state");
    if (stEl) {
      stEl.classList.remove("is-online", "is-offline");
      if (cls) stEl.classList.add(cls);
      var lab = state.kind === "online" ? "Online" : state.kind === "offline" ? "Offline" : state.kind === "loading" ? "Checking…" : (ST.unavailableLabel || "Status unavailable");
      $("[data-state-text]", stEl).textContent = lab;
    }
    var note = $("#status-updated");
    if (note) note.textContent = state.fetchedAt ? agoText() : (state.kind === "loading" ? "" : "No status data yet");
    var sample = $("#status-sample");
    if (sample) sample.hidden = !state.sample;
    var src = $("#status-source");
    if (src) src.textContent = state.source === "endpoint" ? "Source: status endpoint" : state.source === "mcsrvstat" ? "Source: public server ping" : state.source === "mock" ? "Source: sample file" : "";

    renderServices();
    renderGuild();
  }

  function serviceState(svc, idx, health) {
    if (state.services) {
      var m = state.services.filter(function (x) { return x.id === svc.id; })[0];
      if (m) return { s: m.online === true ? "online" : m.online === false ? "offline" : "unknown", latency: m.latencyMs };
    }
    if (svc.id === "mc" && (state.kind === "online" || state.kind === "offline")) return { s: state.kind };
    if (health && health[idx] === true) return { s: "online" };
    if (health && health[idx] === false) return { s: "offline" };
    return { s: "unknown" };
  }
  var lastHealth = null;
  function renderServices() {
    var host = $("#services-list");
    if (!host) return;
    var list = (ST.services || []).slice();
    if (state.services) {
      state.services.forEach(function (x) { if (!list.some(function (y) { return y.id === x.id; })) list.push({ id: x.id, name: x.name || x.id }); });
    }
    host.innerHTML = list.map(function (svc, i) {
      var r = serviceState(svc, i, lastHealth);
      var label = r.s === "online" ? "Online" : r.s === "offline" ? "Offline" : "Unknown";
      return '<li class="service-row"><span class="service-dot is-' + r.s + '" aria-hidden="true"></span><span class="service-name">' + esc(svc.name || svc.id) + "</span>" +
        (typeof r.latency === "number" ? '<span class="service-latency">' + esc(r.latency) + " ms</span>" : "") +
        '<span class="service-state is-' + r.s + '">' + label + "</span></li>";
    }).join("");
  }
  function renderGuild() {
    var el = $("#discord-widget");
    if (!el) return;
    if (guild.state === "none") { el.hidden = true; return; }
    el.hidden = false;
    el.textContent = guild.state === "ok" && guild.count != null ? guild.count + " members online on Discord" : "Discord member count unavailable";
  }

  function refresh() {
    return load().then(function (res) {
      state = res;
      var list = ST.services || [];
      var needsHealth = !state.services && list.some(function (s) { return s.healthUrl; });
      return (needsHealth ? checkHealth(list).then(function (h) { lastHealth = h; }) : Promise.resolve()).then(function () { lastHealth = needsHealth ? lastHealth : lastHealth; });
    }, function () {
      state = { kind: "unknown", online: null, players: null, max: null, services: null, source: "", sample: false, fetchedAt: 0 };
      var list = ST.services || [];
      if (list.some(function (s) { return s.healthUrl; })) return checkHealth(list).then(function (h) { lastHealth = h; });
    }).then(loadGuild).then(render, render);
  }

  function schedule() {
    clearInterval(timer);
    if (document.hidden) return;
    timer = setInterval(refresh, Math.max(10, ST.refreshSeconds || 30) * 1000);
  }
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) clearInterval(timer);
    else { refresh(); schedule(); }
  });
  window.addEventListener("focus", function () { if (!document.hidden) refresh(); });
  setInterval(function () { var n = $("#status-updated"); if (n && state.fetchedAt) n.textContent = agoText(); }, 1000);

  function mountChip() {
    var nav = $(".site-header .nav");
    if (!nav || $("[data-status-chip]", nav)) return;
    var a = document.createElement("a");
    a.className = "status-chip";
    a.href = "status.html" + (mock ? "?statusMock=1" : "");
    a.setAttribute("data-status-chip", "");
    a.innerHTML = '<span class="status-dot" aria-hidden="true"></span><span data-status-chip-text>Checking status…</span>';
    var toggle = $(".nav-toggle", nav);
    nav.insertBefore(a, toggle || null);
  }

  function boot() {
    mountChip();
    // hero pill on Home mirrors the chip
    $$("[data-status]").forEach(function (p) { p.setAttribute("data-status-chip", ""); var t = $("[data-status-text]", p); if (t) t.setAttribute("data-status-chip-text", ""); });
    render();
    refresh();
    schedule();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
