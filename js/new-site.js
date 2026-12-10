(function () {
  var NEW_SITE = "https://launcher.eaglercraft.win/";
  var CLIENTS = {
    "eagler-files/1.12/main": ["eaglercraft-1.12", "Eaglercraft 1.12.2", "js"],
    "eagler-files/1.2.2/main": ["alpha-1.2.6", "Alpha 1.2.6"],
    "eagler-files/1.2.6/main": ["alpha-1.2.6", "Alpha 1.2.6"],
    "eagler-files/1.5.2/main": ["eaglercraft-1.5.2", "Eaglercraft 1.5.2"],
    "eagler-files/1.5.2/precisionbeta.html": ["precision-beta", "Precision Beta"],
    "eagler-files/1.5.2/precisionbeta2": ["precision-beta-2", "Precision Beta 2"],
    "eagler-files/1.6.4/main": ["eaglercraft-1.6.4", "Eaglercraft 1.6.4"],
    "eagler-files/1.7.3/main": ["beta-1.7.3", "Beta 1.7.3"],
    "eagler-files/1.8/astraclient": ["astra-client", "Astra Client", "js"],
    "eagler-files/1.8/main": ["eaglercraftx-1.8", "EaglercraftX 1.8", "js"],
    "eagler-files/1.8/resent4.0": ["resent", "Resent Client", "js"],
    "eagler-files/1.8/shadow_client_en_us.html": ["shadow-client", "Shadow Client 4.0"],
    "eagler-files/b1.3/main": ["beta-1.3", "Beta 1.3"],
    "eagler-files/infdev/infdev-20100630-1.html": ["infdev-20100630", "Infdev 20100630"],
    "eagler-files/modded/1.8/eaglerforge": ["eaglerforge", "EaglerForge"],
    "eagler-files/modded/1.8/eaglymc": ["eaglymc", "EaglyMC", "js"],
    "eagler-files/modded/1.8/ef_u48_v2.7_minify.html": ["eaglerforge-u48", "EaglerForge (u48 v2.7)"],
    "eagler-files/modded/1.8/prism-client.html": ["prism-client", "Prism Client"],
    "eagler-files/modded/1.8/starlike": ["starlike", "Starlike Client", "js"],
    "eagler-files/modded/wasm/1.8/eaglymc": ["eaglymc", "EaglyMC", "wasm"],
    "eagler-files/wasm/1.12/main": ["eaglercraft-1.12", "Eaglercraft 1.12.2", "wasm"],
    "eagler-files/wasm/1.8/astraclient": ["astra-client", "Astra Client", "wasm"],
    "eagler-files/wasm/1.8/main": ["eaglercraftx-1.8", "EaglercraftX 1.8", "wasm"]
  };
  var KEY = "xl-new-site-notice-2fix";
  try { if (localStorage.getItem(KEY) === "hide") return; } catch (e) { /* storage blocked: shown each load */ }
  var path;
  try { path = decodeURIComponent(location.pathname); } catch (e) { return; }
  path = path.replace(/^\/+|\/+$/g, "").toLowerCase().replace(/(^|\/)index\.html$/, "");
  var hit = Object.prototype.hasOwnProperty.call(CLIENTS, path) ? CLIENTS[path] : null;
  if (!hit) return;
  var link = NEW_SITE + "?client=" + encodeURIComponent(hit[0]) + (hit[2] ? "&build=" + hit[2] : "") + "&utm_source=old-site";
  var W = {
    en: { t: "Try the new Eaglercraft Launcher", c: "{name} is on our new launcher, with many more clients in one place.", w: "Worlds saved on this page stay here: you can always come back.", ok: "Okay, take me there", later: "Not now", never: "Don't show again" },
    es: { t: "Prueba el nuevo Eaglercraft Launcher", c: "{name} está en nuestro nuevo launcher, con muchos más clientes en un solo lugar.", w: "Los mundos guardados en esta página se quedan aquí: siempre puedes volver.", ok: "Vale, llévame", later: "Ahora no", never: "No volver a mostrar" },
    pt: { t: "Experimente o novo Eaglercraft Launcher", c: "{name} está no nosso novo launcher, com muitos outros clientes em um só lugar.", w: "Os mundos salvos nesta página ficam aqui: você sempre pode voltar.", ok: "Ok, me leve lá", later: "Agora não", never: "Não mostrar de novo" },
    fr: { t: "Essayez le nouvel Eaglercraft Launcher", c: "{name} est sur notre nouveau launcher, avec bien d'autres clients au même endroit.", w: "Les mondes sauvegardés sur cette page restent ici : vous pouvez toujours revenir.", ok: "D'accord, j'y vais", later: "Pas maintenant", never: "Ne plus afficher" }
  };
  var lang = String((navigator.languages && navigator.languages[0]) || navigator.language || "en").slice(0, 2).toLowerCase();
  var w = W[lang] || W.en;
  function show() {
    if (document.getElementById("xl-new-site-notice")) return;
    var host = document.createElement("div");
    host.id = "xl-new-site-notice";
    // some clients restyle everything on the page as they load (the WASM ones set position and z-index on each element):
    // !important, and put back by keep() whenever it's changed
    var HOST_STYLE = "position:fixed !important;top:0 !important;left:0 !important;right:0 !important;bottom:0 !important;" +
      "z-index:2147483647 !important;display:block !important;visibility:visible !important;opacity:1 !important;" +
      "pointer-events:auto !important;transform:none !important;filter:none !important;margin:0 !important;";
    host.style.cssText = HOST_STYLE;
    var root = host.attachShadow ? host.attachShadow({ mode: "closed" }) : host;      // the page's styles can't reach it
    var css = document.createElement("style");
    css.textContent = ".bg{position:fixed;top:0;left:0;right:0;bottom:0;background:rgba(0,0,0,.55);display:flex;align-items:center;justify-content:center;padding:16px;font:15px/1.45 system-ui,-apple-system,'Segoe UI',Roboto,sans-serif}" +
      ".box{max-width:420px;width:100%;box-sizing:border-box;background:#1e1e1e;color:#eee;border:2px solid #555;box-shadow:0 10px 40px rgba(0,0,0,.6);padding:20px 20px 16px}" +
      "h2{margin:0 0 8px;font-size:18px;color:#ffd54a}p{margin:0 0 10px}.w{font-size:13px;color:#aaa}" +
      ".row{display:flex;flex-wrap:wrap;gap:8px;margin-top:14px;align-items:center}" +
      "button{font:inherit;cursor:pointer;border:0;padding:9px 14px}button:focus-visible{outline:2px solid #fff;outline-offset:2px}" +
      ".ok{background:#3c8527;color:#fff;font-weight:600}.ok:hover{background:#4a9e31}" +
      ".later{background:#3a3a3a;color:#eee}.later:hover{background:#474747}" +
      ".never{background:none;color:#aaa;text-decoration:underline;padding:9px 4px;margin-left:auto}";
    var bg = document.createElement("div"); bg.className = "bg";
    var box = document.createElement("div"); box.className = "box";
    box.setAttribute("role", "dialog"); box.setAttribute("aria-modal", "true"); box.setAttribute("aria-labelledby", "xlns-t");
    var h = document.createElement("h2"); h.id = "xlns-t"; h.textContent = w.t;
    var p = document.createElement("p"); p.textContent = w.c.replace("{name}", hit[1]);
    var note = document.createElement("p"); note.className = "w"; note.textContent = w.w;
    var row = document.createElement("div"); row.className = "row";
    function btn(cls, text, fn) {
      var b = document.createElement("button"); b.type = "button"; b.className = cls; b.textContent = text;
      b.addEventListener("click", function (e) { e.stopPropagation(); fn(); });
      row.appendChild(b); return b;
    }
    var open = true, watcher = null, timer = 0;
    var KEY_EVENTS = ["keydown", "keyup", "keypress"];
    function close() {
      open = false;
      KEY_EVENTS.forEach(function (t) { window.removeEventListener(t, onKey, true); });
      document.removeEventListener("pointerlockchange", unlock, true);
      document.removeEventListener("fullscreenchange", keep, true);
      if (watcher) watcher.disconnect();
      clearInterval(timer);
      if (host.parentNode) host.parentNode.removeChild(host);
    }
    // the game under it gets no keys or clicks while it's open; Esc = Not now
    function onKey(e) {
      if (!open) return;
      e.stopImmediatePropagation();
      if (e.type === "keydown" && e.key === "Escape") { e.preventDefault(); close(); return; }
      if (e.type === "keydown" && e.key === "Tab") return;          // moves between the buttons
      if (e.type === "keydown" && (e.key === "Enter" || e.key === " ") && e.composedPath && e.composedPath()[0] && e.composedPath()[0].tagName === "BUTTON") return;
      e.preventDefault();
    }
    // the game grabbing the mouse while it's open: let go, so the buttons can be pressed
    function unlock() { if (open && document.pointerLockElement) { try { document.exitPointerLock(); } catch (e) { /* none */ } } }
    // stays on top whatever the game does as it loads: put back if the page clears its body, moved last if something is
    // added after it, and into the full-screen element if the game goes full screen (anything outside it is hidden then)
    function keep() {
      if (!open) return;
      var parent = document.fullscreenElement || document.webkitFullscreenElement || document.body || document.documentElement;
      if (parent.tagName === "CANVAS" || parent.tagName === "VIDEO") parent = document.body || document.documentElement;
      if (host.parentNode !== parent || parent.lastElementChild !== host) parent.appendChild(host);
      if (host.getAttribute("style") !== HOST_STYLE) host.setAttribute("style", HOST_STYLE);
      if (host.hidden) host.hidden = false;
      if (host.className) host.className = "";
    }
    var ok = btn("ok", w.ok, function () { location.href = link; });
    btn("later", w.later, close);
    btn("never", w.never, function () { try { localStorage.setItem(KEY, "hide"); } catch (e) { /* closes anyway */ } close(); });
    ["mousedown", "mouseup", "click", "pointerdown", "pointerup", "touchstart", "touchend", "touchmove", "wheel", "contextmenu"].forEach(function (t) {
      host.addEventListener(t, function (e) { e.stopPropagation(); });
    });
    KEY_EVENTS.forEach(function (t) { window.addEventListener(t, onKey, true); });      // window, capturing: before the game's own
    document.addEventListener("pointerlockchange", unlock, true);
    document.addEventListener("fullscreenchange", keep, true);
    box.appendChild(h); box.appendChild(p); box.appendChild(note); box.appendChild(row); bg.appendChild(box);
    root.appendChild(css); root.appendChild(bg);
    (document.body || document.documentElement).appendChild(host);
    unlock();
    if (window.MutationObserver) {
      watcher = new MutationObserver(keep);
      watcher.observe(document.documentElement, { childList: true, subtree: true });
      watcher.observe(host, { attributes: true });          // its own style, hidden or class changed
    }
    timer = setInterval(keep, 1000);          // and a slow check, for a page that swaps <body> itself
    ok.focus();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", show); else show();
})();
