/*!
 * Fave Network — cosmetic preview tool (cosmetics.html).
 * Loads a player's skin and overlays config-driven cosmetics.
 * Uses the vendored skinview3d (MIT, js/vendor/) for the 3D view and falls
 * back to a 2D front/back render if WebGL or the library is unavailable.
 */
(function () {
  "use strict";
  var CFG = (window.FAVE_CONFIG || {}).cosmetics || {};
  var items = CFG.items || [];
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var stage = document.getElementById("cos-stage");
  var canvas = document.getElementById("skin-canvas");
  var fallback = document.getElementById("skin-fallback");
  var loading = document.getElementById("cos-loading");
  var statusEl = document.getElementById("cos-status");
  var form = document.getElementById("cos-form");
  var nameInput = document.getElementById("cos-name");
  var optionsHost = document.getElementById("cos-options");
  if (!stage || !form) return;

  var c = CFG;
  var eyebrow = document.querySelector("[data-cos-eyebrow]");
  if (eyebrow) eyebrow.textContent = c.eyebrow || "";
  var t = document.querySelector("[data-cos-title]"); if (t) t.textContent = c.title || "";
  var intro = document.querySelector("[data-cos-intro]"); if (intro) intro.textContent = c.intro || "";
  var badge = document.querySelector("[data-cos-badge]"); if (badge) badge.textContent = c.badge || "";

  var baseSkin = null;      // HTMLCanvasElement 64x64 of the current skin
  var currentItem = items[0] || { id: "none", kind: "none" };
  var viewer = null;
  var use3D = false;
  var autoRotate = !reduceMotion;
  var requestId = 0;

  function setStatus(msg, kind) {
    statusEl.textContent = msg;
    statusEl.classList.toggle("is-error", kind === "error");
    statusEl.classList.toggle("is-ok", kind === "ok");
  }
  function setLoading(on) { loading.classList.toggle("is-on", !!on); }

  /* ---------- image helpers ---------- */
  function loadImage(src, crossOrigin) {
    return new Promise(function (resolve, reject) {
      var img = new Image();
      if (crossOrigin) img.crossOrigin = "anonymous";
      img.onload = function () { resolve(img); };
      img.onerror = function () { reject(new Error("image failed: " + src)); };
      img.src = src;
    });
  }
  function fetchJSON(url) {
    var ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
    var timer = ctrl ? setTimeout(function () { ctrl.abort(); }, 10000) : null;
    return fetch(url, ctrl ? { signal: ctrl.signal } : undefined).then(function (r) {
      if (timer) clearTimeout(timer);
      if (r.status === 404 || r.status === 400) { var e = new Error("notfound"); e.notFound = true; throw e; }
      if (!r.ok) throw new Error("http " + r.status);
      return r.json();
    }, function (err) { if (timer) clearTimeout(timer); throw err; });
  }
  // Normalise any skin (64x64 or legacy 64x32) to a 64x64 canvas.
  function toCanvas64(img) {
    var cv = document.createElement("canvas");
    cv.width = 64; cv.height = 64;
    var ctx = cv.getContext("2d");
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(img, 0, 0);
    if (img.height === 32) {
      // Legacy skins: mirror right limbs into the left limb areas.
      function mirror(sx, sy, w, h, dx, dy) {
        for (var y = 0; y < h; y++) for (var x = 0; x < w; x++) {
          ctx.drawImage(cv, sx + x, sy + y, 1, 1, dx + (w - 1 - x), dy + y, 1, 1);
        }
      }
      // copy from original image positions (canvas already has them)
      var src = document.createElement("canvas"); src.width = 64; src.height = 64;
      src.getContext("2d").drawImage(img, 0, 0);
      function mir(sx, sy, w, h, dx, dy) {
        for (var y = 0; y < h; y++) for (var x = 0; x < w; x++) ctx.drawImage(src, sx + x, sy + y, 1, 1, dx + (w - 1 - x), dy + y, 1, 1);
      }
      // left leg from right leg (0,16)
      mir(4, 20, 4, 12, 20, 52); mir(8, 20, 4, 12, 24, 52); mir(0, 20, 4, 12, 28, 52); mir(12, 20, 4, 12, 16, 52);
      mir(4, 16, 4, 4, 20, 48); mir(8, 16, 4, 4, 24, 48);
      // left arm from right arm (40,16)
      mir(44, 20, 4, 12, 36, 52); mir(48, 20, 4, 12, 40, 52); mir(40, 20, 4, 12, 44, 52); mir(52, 20, 4, 12, 32, 52);
      mir(44, 16, 4, 4, 36, 48); mir(48, 16, 4, 4, 40, 48);
    }
    return cv;
  }

  /* ---------- cosmetic textures (pixel art drawn on canvas) ---------- */
  function px(ctx, x, y, w, h, color) { ctx.fillStyle = color; ctx.fillRect(x, y, w, h); }

  // Paint a hat onto the head overlay area (outer layer) of a 64x64 skin.
  function paintHat(ctx, hat) {
    // clear outer head layer first so hair doesn't poke through the hat
    ctx.clearRect(32, 0, 32, 16);
    var faces = { top: [40, 0], bottom: [48, 0], right: [32, 8], front: [40, 8], left: [48, 8], back: [56, 8] };
    function face(name, fn) { var f = faces[name]; ctx.save(); ctx.translate(f[0], f[1]); fn(); ctx.restore(); }
    var sides = ["front", "back", "left", "right"];
    if (hat === "santa") {
      face("top", function () { px(ctx, 0, 0, 8, 8, "#c8202a"); px(ctx, 2, 2, 3, 3, "#e23a42"); });
      // Only the upper part of the head overlay is painted, so the face stays visible
      // and the hat sits on the head instead of covering it like a box.
      sides.forEach(function (s) { face(s, function () {
        px(ctx, 0, 0, 8, 4, "#d72631"); px(ctx, 1, 1, 2, 2, "#ef4650");
        px(ctx, 0, 4, 8, 2, "#f4f6fb"); px(ctx, 0, 4, 8, 1, "#ffffff"); px(ctx, 0, 5, 8, 1, "#d5dbe8");
      }); });
      face("front", function () { px(ctx, 6, 1, 2, 2, "#ffffff"); }); // pom-pom hint
    } else if (hat === "party") {
      var cols = ["#ff5fa2", "#ffd23f", "#4dc3ff", "#7be07b"];
      face("top", function () { for (var y = 0; y < 8; y++) for (var x = 0; x < 8; x++) px(ctx, x, y, 1, 1, cols[(x + y) % 4]); });
      sides.forEach(function (s) { face(s, function () {
        for (var y = 0; y < 8; y++) for (var x = 0; x < 8; x++) {
          // cone: narrow at top
          var half = Math.floor(y / 2) + 1;
          if (Math.abs(x - 3.5) <= half - 0.5) px(ctx, x, y, 1, 1, (Math.floor((x + y) / 2) % 2) ? cols[(y) % 4] : cols[(y + 2) % 4]);
        }
        px(ctx, 3, 0, 2, 1, "#ffffff");
      }); });
    } else if (hat === "crown") {
      face("top", function () { px(ctx, 1, 1, 6, 6, "#f2c230"); px(ctx, 3, 3, 2, 2, "#d99a12"); });
      sides.forEach(function (s) { face(s, function () {
        px(ctx, 0, 4, 8, 4, "#f2c230"); px(ctx, 0, 7, 8, 1, "#c8901a");
        px(ctx, 0, 2, 2, 2, "#f2c230"); px(ctx, 3, 1, 2, 3, "#f2c230"); px(ctx, 6, 2, 2, 2, "#f2c230");
        px(ctx, 1, 5, 1, 1, "#e23a42"); px(ctx, 4, 5, 1, 1, "#3f7fe0"); px(ctx, 6, 5, 1, 1, "#2fae5c");
        px(ctx, 3, 2, 1, 1, "#fff3b0");
      }); });
    } else if (hat === "halo") {
      face("top", function () {
        px(ctx, 1, 0, 6, 1, "#ffe27a"); px(ctx, 1, 7, 6, 1, "#ffe27a");
        px(ctx, 0, 1, 1, 6, "#ffe27a"); px(ctx, 7, 1, 1, 6, "#ffe27a");
        px(ctx, 2, 1, 4, 1, "#fff6c8"); px(ctx, 1, 2, 1, 4, "#fff6c8");
      });
      face("front", function () { px(ctx, 1, 0, 6, 1, "#ffe27a"); });
      face("back", function () { px(ctx, 1, 0, 6, 1, "#f2c230"); });
    }
  }

  // Cape texture 64x32. Wings are drawn on the cape's outer face.
  function makeCape(kind) {
    var cv = document.createElement("canvas");
    cv.width = 64; cv.height = 32;
    var ctx = cv.getContext("2d");
    if (kind === "wings") {
      // transparent cape with feathered wings spreading from the centre
      var W = "#f7f9ff", S = "#c9d4ea", E = "#8d9dc2", G = "#ffe27a";
      var wing = [
        "..........",
        ".......EE.",
        ".....EEWW.",
        "...EEWWWS.",
        ".EEWWWWSS.",
        "EWWWWWSS..",
        ".EWWWWSS..",
        "..EWWWSS..",
        "...EWWSS..",
        "....EWSS..",
        ".....ES...",
        "......E..."
      ];
      // outer face of cape is at (1,1) size 10x16
      for (var y = 0; y < wing.length; y++) {
        for (var x = 0; x < 10; x++) {
          var ch = wing[y].charAt(x);
          if (ch === ".") continue;
          var col = ch === "W" ? W : ch === "S" ? S : E;
          px(ctx, 1 + x, 1 + y, 1, 1, col);          // left half (viewer's left)
          px(ctx, 11 + (9 - x), 1 + y, 1, 1, col);   // mirrored right half at (11,1)
        }
      }
      px(ctx, 10, 2, 2, 3, G);
    } else {
      // royal cape: deep violet with gold trim and emblem
      ctx.fillStyle = "#4b2a8a"; ctx.fillRect(0, 0, 64, 32);
      px(ctx, 1, 1, 10, 16, "#5b34a6");
      px(ctx, 1, 1, 10, 1, "#f2c230"); px(ctx, 1, 16, 10, 1, "#f2c230");
      px(ctx, 1, 1, 1, 16, "#f2c230"); px(ctx, 10, 1, 1, 16, "#f2c230");
      px(ctx, 5, 6, 2, 2, "#ffe27a"); px(ctx, 4, 8, 4, 1, "#ffe27a"); px(ctx, 5, 9, 2, 2, "#ffe27a");
      px(ctx, 12, 1, 10, 16, "#3d2270");
    }
    return cv;
  }

  function composedSkin() {
    var cv = document.createElement("canvas");
    cv.width = 64; cv.height = 64;
    var ctx = cv.getContext("2d");
    ctx.drawImage(baseSkin, 0, 0);
    if (currentItem.kind === "hat") paintHat(ctx, currentItem.hat);

    return cv;
  }

  /* ---------- 3D viewer ---------- */
  function init3D() {
    if (!window.skinview3d || !window.skinview3d.SkinViewer) return false;
    try {
      var rect = stage.getBoundingClientRect();
      viewer = new skinview3d.SkinViewer({
        canvas: canvas,
        width: Math.max(240, Math.round(rect.width)),
        height: Math.max(300, Math.round(rect.height)),
        skin: c.defaultSkin || "assets/skins/steve.png"
      });
      viewer.controls.enableZoom = true;
      viewer.controls.enablePan = false;
      viewer.autoRotate = autoRotate;
      viewer.autoRotateSpeed = 0.6;
      if (window.skinview3d.IdleAnimation) viewer.animation = new skinview3d.IdleAnimation();
      window.addEventListener("resize", function () {
        var r = stage.getBoundingClientRect();
        viewer.setSize(Math.max(240, Math.round(r.width)), Math.max(300, Math.round(r.height)));
      });
      return true;
    } catch (e) {
      viewer = null;
      return false;
    }
  }

  /* ---------- 2D fallback ---------- */
  function draw2D() {
    var skin = composedSkin();
    var scale = 10;
    var gap = 3;
    fallback.width = (16 + gap + 16) * scale;
    fallback.height = 32 * scale + (currentItem.kind === "hat" ? 0 : 0);
    fallback.style.width = "auto";
    fallback.style.height = "100%";
    var ctx = fallback.getContext("2d");
    ctx.imageSmoothingEnabled = false;
    ctx.clearRect(0, 0, fallback.width, fallback.height);
    function part(sx, sy, w, h, dx, dy) { ctx.drawImage(skin, sx, sy, w, h, dx * scale, dy * scale, w * scale, h * scale); }
    // FRONT at x offset 0: head, body, arms, legs + overlays
    var ox = 4;
    function front(off) {
      part(8, 8, 8, 8, off + 4, 0); part(40, 8, 8, 8, off + 4, 0);
      part(20, 20, 8, 12, off + 4, 8); part(20, 36, 8, 12, off + 4, 8);
      part(44, 20, 4, 12, off, 8); part(44, 36, 4, 12, off, 8);
      part(36, 52, 4, 12, off + 12, 8); part(52, 52, 4, 12, off + 12, 8);
      part(4, 20, 4, 12, off + 4, 20); part(4, 36, 4, 12, off + 4, 20);
      part(20, 52, 4, 12, off + 8, 20); part(4, 52, 4, 12, off + 8, 20);
    }
    function back(off) {
      part(24, 8, 8, 8, off + 4, 0); part(56, 8, 8, 8, off + 4, 0);
      part(32, 20, 8, 12, off + 4, 8); part(32, 36, 8, 12, off + 4, 8);
      part(52, 20, 4, 12, off, 8); part(52, 36, 4, 12, off, 8);
      part(44, 52, 4, 12, off + 12, 8);
      part(12, 20, 4, 12, off + 4, 20); part(12, 36, 4, 12, off + 4, 20);
      part(28, 52, 4, 12, off + 8, 20);
    }
    if (currentItem.kind === "cape") {
      var cape = makeCape(currentItem.cape);
      var bx = ox + 16 + gap;
      if (currentItem.cape === "wings") {
        ctx.drawImage(cape, 1, 1, 20, 16, (bx - 2) * scale, 6 * scale, 20 * scale, 16 * scale);
      } else {
        ctx.drawImage(cape, 1, 1, 10, 16, (bx + 3) * scale, 8 * scale, 10 * scale, 16 * scale);
      }
    }
    front(ox);
    back(ox + 16 + gap);
  }

  function applyCosmetic() {
    if (!baseSkin) return;
    var skin = composedSkin();
    if (use3D && viewer) {
      try {
        viewer.loadSkin(skin);
        if (currentItem.kind === "cape") {
          viewer.loadCape(makeCape(currentItem.cape), { backEquipment: "cape" });
        } else {
          viewer.resetCape();
        }
        return;
      } catch (e) {
        use3D = false;
        canvas.hidden = true;
        fallback.hidden = false;
      }
    }
    draw2D();
  }

  /* ---------- option buttons ---------- */
  function drawThumb(cv, item) {
    cv.width = 16; cv.height = 16;
    var ctx = cv.getContext("2d");
    ctx.imageSmoothingEnabled = false;
    if (item.kind === "none") {
      ctx.strokeStyle = "#9aa6bd"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(8, 8, 5, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(4.5, 11.5); ctx.lineTo(11.5, 4.5); ctx.stroke();
      return;
    }
    if (item.kind === "hat") {
      var tmp = document.createElement("canvas"); tmp.width = 64; tmp.height = 64;
      var tc = tmp.getContext("2d");
      paintHat(tc, item.hat);
      ctx.drawImage(tmp, 40, 8, 8, 8, 4, 4, 8, 8);
      if (item.hat === "halo") { ctx.drawImage(tmp, 40, 0, 8, 8, 4, 4, 8, 8); }
      return;
    }
    var cape = makeCape(item.cape);
    if (item.cape === "wings") ctx.drawImage(cape, 1, 1, 20, 12, 0, 2, 16, 10);
    else ctx.drawImage(cape, 1, 1, 10, 16, 3, 0, 10, 16);
  }
  function renderOptions() {
    optionsHost.innerHTML = "";
    items.forEach(function (item) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "cos-option";
      b.setAttribute("aria-pressed", String(item.id === currentItem.id));
      b.dataset.id = item.id;
      var cv = document.createElement("canvas");
      cv.setAttribute("aria-hidden", "true");
      drawThumb(cv, item);
      var label = document.createElement("span");
      label.textContent = item.name;
      b.appendChild(cv); b.appendChild(label);
      b.addEventListener("click", function () {
        currentItem = item;
        Array.prototype.forEach.call(optionsHost.children, function (x) { x.setAttribute("aria-pressed", String(x === b)); });
        applyCosmetic();
      });
      optionsHost.appendChild(b);
    });
  }

  /* ---------- skin lookup ---------- */
  function edition() {
    var r = form.querySelector('input[name="edition"]:checked');
    return r ? r.value : "java";
  }
  function validJavaName(n) { return /^[A-Za-z0-9_]{1,16}$/.test(n); }

  function loadDefault(msg, kind) {
    return loadImage(c.defaultSkin || "assets/skins/steve.png", false).then(function (img) {
      baseSkin = toCanvas64(img);
      applyCosmetic();
      if (msg) setStatus(msg, kind);
    });
  }

  function trySkinUrls(urls) {
    var i = 0;
    function next() {
      if (i >= urls.length) return Promise.reject(new Error("no skin source"));
      var u = urls[i++];
      return loadImage(u, true).then(toCanvas64, next);
    }
    return next();
  }

  function lookupJava(name) {
    var url = (c.javaLookupUrl || "https://playerdb.co/api/player/minecraft/{name}").replace("{name}", encodeURIComponent(name));
    return fetchJSON(url).then(function (d) {
      var p = d && d.data && d.data.player;
      if (!p || !p.raw_id) { var e = new Error("notfound"); e.notFound = true; throw e; }
      var urls = (c.javaSkinUrls || ["https://mc-heads.net/skin/{name}"]).map(function (u) {
        return u.replace("{name}", encodeURIComponent(p.username || name)).replace("{uuid}", p.raw_id);
      });
      return trySkinUrls(urls).then(function (cv) { return { canvas: cv, name: p.username || name }; });
    });
  }

  function lookupBedrock(name) {
    var xurl = (c.bedrockXuidUrl || "https://api.geysermc.org/v2/xbox/xuid/{name}").replace("{name}", encodeURIComponent(name));
    return fetchJSON(xurl).then(function (d) {
      var xuid = d && (d.xuid || d.id);
      if (!xuid) { var e = new Error("notfound"); e.notFound = true; throw e; }
      var surl = (c.bedrockSkinUrl || "https://api.geysermc.org/v2/skin/{xuid}").replace("{xuid}", encodeURIComponent(xuid));
      return fetchJSON(surl).then(function (s) {
        if (!s || !s.value) throw new Error("no skin");
        var tex = JSON.parse(atob(s.value));
        var skinUrl = tex && tex.textures && tex.textures.SKIN && tex.textures.SKIN.url;
        if (!skinUrl) throw new Error("no skin");
        skinUrl = skinUrl.replace(/^http:/, "https:");
        // textures.minecraft.net sends CORS headers; fall back to mc-heads by Java name is not valid for Bedrock.
        return loadImage(skinUrl, true).then(toCanvas64);
      });
    }).then(function (cv) { return { canvas: cv, name: name }; });
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var name = nameInput.value.trim().replace(/^\./, "");
    var ed = edition();
    if (!name) { setStatus("Type a Minecraft username first.", "error"); nameInput.focus(); return; }
    if (ed === "java" && !validJavaName(name)) {
      setStatus("Java usernames use 1–16 letters, numbers or underscores. Showing the default Steve skin.", "error");
      loadDefault();
      return;
    }
    var id = ++requestId;
    setLoading(true);
    setStatus("Looking up " + name + "…");
    var p = ed === "bedrock" ? lookupBedrock(name) : lookupJava(name);
    p.then(function (res) {
      if (id !== requestId) return;
      baseSkin = res.canvas;
      applyCosmetic();
      setStatus("Showing " + res.name + "'s skin" + (ed === "bedrock" ? " (Bedrock)" : "") + ". Pick a cosmetic to try it on.", "ok");
    }).catch(function (err) {
      if (id !== requestId) return;
      var msg;
      if (err && err.notFound) msg = "We couldn't find a " + (ed === "bedrock" ? "Bedrock" : "Minecraft") + " player called \"" + name + "\". Showing the default Steve skin instead.";
      else if (ed === "bedrock") msg = "The Bedrock (Geyser) lookup isn't responding right now. Showing the default Steve skin — try the Java option if this player has a Java account.";
      else msg = "We couldn't load that skin (the skin service may be unavailable or blocked). Showing the default Steve skin instead.";
      return loadDefault(msg, "error");
    }).then(function () { if (id === requestId) setLoading(false); });
  });

  var rotateBtn = document.getElementById("cos-rotate");
  var resetBtn = document.getElementById("cos-reset");
  function syncRotate() {
    rotateBtn.setAttribute("aria-pressed", String(autoRotate));
    rotateBtn.textContent = "Auto-rotate: " + (autoRotate ? "on" : "off");
  }
  rotateBtn.addEventListener("click", function () {
    autoRotate = !autoRotate;
    if (viewer) viewer.autoRotate = autoRotate;
    syncRotate();
  });
  resetBtn.addEventListener("click", function () {
    if (viewer && viewer.resetCameraPose) viewer.resetCameraPose();
    else if (viewer) { viewer.playerWrapper.rotation.y = 0; }
  });
  syncRotate();

  // boot
  use3D = init3D();
  if (!use3D) { canvas.hidden = true; fallback.hidden = false; rotateBtn.hidden = true; }
  renderOptions();
  loadDefault();
})();
