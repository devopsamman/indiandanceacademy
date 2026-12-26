/* YD Indian Music Academy: puts the admin panel's contact details, logo, photos, videos and events on every page.
   When nothing has been changed in the admin panel, this script changes nothing. */
(function () {
  "use strict";
  var ORIG = { whatsapp: "9354439057", whatsapp2: "9217141257", mobile: "9354439057", mobile2: "9217141257", landline: "011-45535610", email: "sursadhna9310@gmail.com" };
  var ORIG_LOGO = "/assets/academy-emblem-DrnBnc0T.png";
  var CACHE_KEY = "yd-site-v1";
  var OPTIONAL = { whatsapp2: 1, mobile2: 1, landline: 1, email: 1 };
  var started = Date.now();
  // Pages built with React must finish starting up before their text is changed, or React rebuilds the page.
  var isReact = !!document.querySelector('script[src*="/assets/index-"]');

  var origHref = new WeakMap();
  var origText = new WeakMap();
  var origSrc = new WeakMap();
  var pending = new Set();
  var data = null;

  function digits(s) { return String(s || "").replace(/\D/g, ""); }

  function kindOf(href) {
    if (href.indexOf("wa.me/91" + ORIG.whatsapp) >= 0) return "whatsapp";
    if (href.indexOf("wa.me/91" + ORIG.whatsapp2) >= 0) return "whatsapp2";
    if (href.indexOf("tel:+91" + ORIG.mobile) === 0) return "mobile";
    if (href.indexOf("tel:+91" + ORIG.mobile2) === 0) return "mobile2";
    if (href.indexOf("tel:" + digits(ORIG.landline)) === 0) return "landline";
    if (href.indexOf("sursadhna9310") >= 0) return "email";
    return null;
  }

  function newHref(href, kind, s) {
    var v = s[kind];
    if (!v) return href;
    if (kind === "whatsapp" || kind === "whatsapp2") return href.replace("wa.me/91" + ORIG[kind], "wa.me/91" + v);
    if (kind === "mobile" || kind === "mobile2") return href.replace("tel:+91" + ORIG[kind], "tel:+91" + v);
    if (kind === "landline") return "tel:" + digits(v);
    return href.split(encodeURIComponent(ORIG.email)).join(encodeURIComponent(v)).split(ORIG.email).join(v);
  }

  function newText(text, kind, s) {
    return s[kind] ? text.split(ORIG[kind]).join(s[kind]) : text;
  }

  function hydrated(el) {
    if (!isReact || Date.now() - started > 8000 || el.closest("#whatsapp-widget")) return true;
    return Object.keys(el).some(function (k) { return k.indexOf("__reactFiber$") === 0; });
  }

  function setHidden(a, hide) {
    var targets = [a];
    var p = a.parentElement;
    if (p && p.tagName === "LI" && p.children.length === 1) targets.push(p);
    var prev = a.previousElementSibling;
    if (prev && prev.tagName === "BR") targets.push(prev);
    targets.forEach(function (t) { t.style.display = hide ? "none" : ""; });
  }

  function patchLink(a, s) {
    if (!origHref.has(a)) origHref.set(a, a.getAttribute("href") || "");
    var oh = origHref.get(a);
    var kind = kindOf(oh);
    if (!kind) return;
    var want = newHref(oh, kind, s);
    if (a.getAttribute("href") !== want) a.setAttribute("href", want);
    if (OPTIONAL[kind]) setHidden(a, !s[kind]);
    var walker = document.createTreeWalker(a, NodeFilter.SHOW_TEXT);
    for (var n = walker.nextNode(); n; n = walker.nextNode()) {
      if (!origText.has(n)) origText.set(n, n.data);
      var t = newText(origText.get(n), kind, s);
      if (n.data === t) continue;
      if (hydrated(a)) n.data = t;
      else pending.add(a);
    }
  }

  function patchLogo(root, s) {
    root.querySelectorAll("img").forEach(function (img) {
      if (!origSrc.has(img)) origSrc.set(img, img.getAttribute("src") || "");
      var o = origSrc.get(img);
      if (o.indexOf("academy-emblem") < 0) return;
      var want = s.logo || o;
      if (img.getAttribute("src") !== want) img.setAttribute("src", want);
    });
  }

  function patch(root) {
    if (!data) return;
    var s = data.settings || {};
    if (root.nodeType !== 1) return;
    var links = root.tagName === "A" ? [root] : root.querySelectorAll("a[href]");
    Array.prototype.forEach.call(links, function (a) { patchLink(a, s); });
    patchLogo(root.tagName === "IMG" ? root.parentNode || root : root, s);
  }

  function patchIcons(s) {
    document.querySelectorAll('link[rel~="icon"], link[rel="apple-touch-icon"]').forEach(function (l) {
      if (!origSrc.has(l)) origSrc.set(l, l.getAttribute("href") || "");
      var want = s.logo || origSrc.get(l);
      if (l.getAttribute("href") !== want) l.setAttribute("href", want);
    });
  }

  function retryPending() {
    if (!pending.size) return;
    var list = Array.from(pending);
    pending.clear();
    list.forEach(function (a) { if (a.isConnected) patchLink(a, data.settings || {}); });
    if (pending.size) setTimeout(retryPending, 200);
  }

  // ---- Home page: uploaded photos and videos, and events ----
  function make(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text) e.textContent = text;
    return e;
  }

  function renderMedia(media) {
    document.querySelectorAll("[data-yd-live]").forEach(function (e) { e.remove(); });
    var gallery = document.querySelector("#performances .gallery");
    var reel = document.querySelector("#performances .reel");
    if (!gallery || !reel) return;
    var photos = media.filter(function (m) { return m.kind === "photo"; });
    var videos = media.filter(function (m) { return m.kind === "video"; });
    if (photos.length) {
      var box = make("div", "gallery-more");
      box.setAttribute("data-yd-live", "");
      photos.forEach(function (m) {
        var fig = make("figure");
        var img = make("img");
        img.src = m.url;
        img.alt = m.caption || "Photo from YD Indian Music Academy";
        img.loading = "lazy";
        img.decoding = "async";
        if (m.width && m.height) { img.width = m.width; img.height = m.height; }
        fig.append(img);
        if (m.caption) fig.append(make("figcaption", "", m.caption));
        box.append(fig);
      });
      gallery.after(box);
    }
    var first = reel.firstElementChild;
    videos.forEach(function (m) {
      var landscape = m.width && m.height && m.width > m.height;
      var fig = make("figure", landscape ? "is-landscape" : "is-portrait");
      fig.setAttribute("data-yd-live", "");
      fig.style.setProperty("--ar", m.width && m.height ? m.width + " / " + m.height : "9 / 16");
      var v = make("video");
      v.controls = true;
      v.playsInline = true;
      v.setAttribute("playsinline", "");
      if (m.poster) { v.poster = m.poster; v.preload = "none"; v.src = m.url; }
      else { v.preload = "metadata"; v.src = m.url + "#t=0.1"; }
      fig.append(v, make("figcaption", "", m.caption || "New video"));
      reel.insertBefore(fig, first);
    });
    // The row stays snapped to the video it showed before; move it back to the start so new videos are seen first.
    if (videos.length) requestAnimationFrame(function () { reel.scrollLeft = 0; });
  }

  var origEvents = null;
  function renderEvents(events) {
    var list = document.querySelector("#events .programme");
    if (!list) return;
    if (origEvents === null) origEvents = Array.from(list.children);
    list.textContent = "";
    if (!events.length) return origEvents.forEach(function (li) { list.append(li); });
    events.forEach(function (ev) {
      var li = make("li");
      var mid = make("div");
      mid.append(make("h3", "", ev.title));
      if (ev.details) mid.append(make("p", "", ev.details));
      li.append(make("span", "kind", ev.kind || "Event"), mid, make("span", "when", ev.when || "Date to be announced"));
      list.append(li);
    });
  }

  // Only one performance video plays at a time
  document.addEventListener("play", function (e) {
    var reel = e.target.closest && e.target.closest(".reel");
    if (!reel) return;
    reel.querySelectorAll("video").forEach(function (v) { if (v !== e.target) v.pause(); });
  }, true);

  var lastJson = "";
  function apply(d) {
    var json = JSON.stringify(d);
    if (json === lastJson) return;
    lastJson = json;
    data = d;
    patch(document.body);
    patchIcons(d.settings || {});
    renderMedia(d.media || []);
    renderEvents(d.events || []);
    retryPending();
  }

  // Pages built with React add parts later (menus, messages): change those too.
  var queued = [];
  var scheduled = false;
  new MutationObserver(function (records) {
    records.forEach(function (r) { r.addedNodes.forEach(function (n) { if (n.nodeType === 1) queued.push(n); }); });
    if (scheduled || !queued.length) return;
    scheduled = true;
    requestAnimationFrame(function () {
      scheduled = false;
      var nodes = queued;
      queued = [];
      nodes.forEach(function (n) { if (n.isConnected && !n.hasAttribute("data-yd-live")) patch(n); });
      retryPending();
    });
  }).observe(document.body, { childList: true, subtree: true });

  // Last known values first (no flash of old details on return visits), then the latest from the server.
  try {
    var cached = JSON.parse(localStorage.getItem(CACHE_KEY) || "null");
    if (cached && cached.settings) apply(cached);
  } catch (e) {}
  fetch("/api/site", { cache: "no-cache" })
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (d) {
      if (!d || !d.settings) return;
      apply(d);
      try { localStorage.setItem(CACHE_KEY, JSON.stringify(d)); } catch (e) {}
    })
    .catch(function () {});
})();
