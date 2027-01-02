/* YD Indian Music Academy: puts the admin panel's contact details, logo, photos, videos and events on every page.
   When nothing has been changed in the admin panel, this script changes nothing. */
(function () {
  "use strict";
  var ORIG = { whatsapp: "9354439057", whatsapp2: "9217141257", mobile: "9354439057", mobile2: "9217141257", landline: "011-45535610", email: "sursadhna9310@gmail.com" };
  var ORIG_LOGO = "/assets/academy-emblem-DrnBnc0T.png";
  var CACHE_KEY = "yd-site-v2";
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

  // ---- Uploaded photos, videos and links, in the part of the website the admin chose ----
  function make(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text) e.textContent = text;
    return e;
  }

  // Where each place is on its page (same ids as PLACES in yd-supabase.js).
  // at: the element the block goes into, or after when "after" is set. first: single items go before the page's own photos.
  var MOUNTS = {
    "home-courses": { at: "#courses .course-grid", after: true },
    "home-community": { at: "#community", wrap: true },
    "home-events": { at: "#events > .wrap" },
    "instructor-gallery": { path: "/guruji", at: "main section .columns-1", first: true },
    "about-story": { path: "/about", at: "main > section:nth-of-type(2) > .section-shell" },
    "education-certificates": { path: "/education", at: "#certification > .section-shell" },
    "studio": { path: "/studio-recording", at: "main > section:nth-of-type(2) > .section-shell" },
  };

  function isTall(m) { return !(m.width && m.height && m.width > m.height); }
  function isInstagram(m) { return m.kind === "link" && m.link.indexOf("https://www.instagram.com/") === 0; }

  function player(m) {
    var ratio = m.width && m.height ? m.width + " / " + m.height : "9 / 16";
    var e;
    if (m.kind === "photo") {
      e = make("img");
      e.alt = m.caption || "Photo from YD Indian Music Academy";
      e.loading = "lazy";
      e.decoding = "async";
      if (m.width && m.height) { e.width = m.width; e.height = m.height; }
      e.src = m.url;
    } else if (m.kind === "video") {
      e = make("video");
      e.controls = true;
      e.playsInline = true;
      e.setAttribute("playsinline", "");
      e.setAttribute("aria-label", m.caption || "Video from YD Indian Music Academy");
      e.style.aspectRatio = ratio;
      if (m.poster) { e.poster = m.poster; e.preload = "none"; e.src = m.url; }
      else { e.preload = "metadata"; e.src = m.url + "#t=0.1"; }
    } else {
      e = make("iframe");
      e.title = m.caption || "Video from YD Indian Music Academy";
      e.loading = "lazy";
      e.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
      e.allowFullscreen = true;
      e.style.aspectRatio = isInstagram(m) ? "300 / 583" : ratio;
      e.src = m.url;
    }
    return e;
  }

  // Instagram tells us how tall its card is.
  window.addEventListener("message", function (ev) {
    if (ev.origin !== "https://www.instagram.com") return;
    var d = ev.data;
    try { if (typeof d === "string") d = JSON.parse(d); } catch (e) { return; }
    var h = d && d.type === "MEASURE" && d.details && Number(d.details.height);
    if (!(h > 100 && h < 3000)) return;
    document.querySelectorAll("[data-yd-live] iframe").forEach(function (f) {
      if (f.contentWindow === ev.source) { f.style.aspectRatio = "auto"; f.style.height = Math.ceil(h) + "px"; }
    });
  });

  function figure(m, cls) {
    var fig = make("figure", cls);
    fig.setAttribute("data-yd-live", "");
    fig.append(player(m));
    if (m.caption) fig.append(make("figcaption", "", m.caption));
    return fig;
  }
  function block(items, cls) {
    var box = make("div", cls || "yd-media");
    box.setAttribute("data-yd-live", "");
    items.forEach(function (m) { box.append(figure(m)); });
    return box;
  }

  var stylesAdded = false;
  function addStyles() {
    if (stylesAdded) return;
    stylesAdded = true;
    var l = make("link");
    l.rel = "stylesheet";
    l.href = "/assets/yd-media.css";
    document.head.append(l);
  }

  // What is already on the page, so nothing is rebuilt (and no playing video stops) unless it changed.
  var placed = new WeakMap();
  function isNew(target, id, items) {
    var now = id + JSON.stringify(items);
    if ((placed.get(target) || id + "[]") === now) return false;
    placed.set(target, now);
    if (items.length) addStyles();
    return true;
  }

  function renderShowcase(items) {
    var gallery = document.querySelector("#performances .gallery");
    var reel = document.querySelector("#performances .reel");
    if (!gallery || !reel || !isNew(reel, "home-showcase", items)) return;
    document.querySelectorAll("#performances [data-yd-live]").forEach(function (e) { e.remove(); });
    var photos = items.filter(function (m) { return m.kind === "photo"; });
    var videos = items.filter(function (m) { return m.kind !== "photo"; });
    if (photos.length) gallery.after(block(photos, "yd-media yd-media--showcase"));
    var first = reel.firstElementChild;
    videos.forEach(function (m) {
      var fig = figure(m, isInstagram(m) ? "is-instagram" : isTall(m) ? "is-portrait" : "is-landscape");
      if (m.kind === "link") fig.classList.add("is-link");
      fig.style.setProperty("--ar", m.width && m.height ? m.width + " / " + m.height : "9 / 16");
      if (!m.caption) fig.append(make("figcaption", "", "New video"));
      reel.insertBefore(fig, first);
    });
    // The row stays snapped to the video it showed before; move it back to the start so new videos are seen first.
    if (videos.length) requestAnimationFrame(function () { reel.scrollLeft = 0; });
  }

  var mediaTimer = 0;
  function renderMedia() {
    if (!data) return;
    var media = data.media || [];
    var here = location.pathname.replace(/\/(index\.html)?$/, "") || "/";
    var wait = false;
    var of = function (id) { return media.filter(function (m) { return (m.place || "home-showcase") === id; }); };
    renderShowcase(of("home-showcase"));
    Object.keys(MOUNTS).forEach(function (id) {
      var at = MOUNTS[id];
      if (at.path && at.path !== here) return;
      var target = document.querySelector(at.at);
      if (!target) return;
      if (!hydrated(target)) { wait = true; return; }
      var items = of(id);
      if (!isNew(target, id, items)) return;
      var old = at.after ? target.nextElementSibling : null;
      if (at.after) { if (old && old.hasAttribute("data-yd-live")) old.remove(); }
      else Array.from(target.children).forEach(function (c) { if (c.hasAttribute("data-yd-live")) c.remove(); });
      if (!items.length) return;
      if (at.first) {
        var model = target.querySelector("figure");
        target.prepend.apply(target, items.map(function (m) { return figure(m, "yd-media__item " + (model ? model.className : "")); }));
      } else {
        var box = block(items);
        if (at.wrap) box.classList.add("wrap");
        if (at.after) target.after(box);
        else target.append(box);
      }
    });
    clearTimeout(mediaTimer);
    if (wait) mediaTimer = setTimeout(renderMedia, 200);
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

  // Only one video plays at a time
  document.addEventListener("play", function (e) {
    if (!e.target.closest || !e.target.closest(".reel, [data-yd-live]")) return;
    document.querySelectorAll(".reel video, [data-yd-live] video").forEach(function (v) { if (v !== e.target) v.pause(); });
  }, true);

  var lastJson = "";
  function apply(d) {
    var json = JSON.stringify(d);
    if (json === lastJson) return;
    lastJson = json;
    data = d;
    patch(document.body);
    patchIcons(d.settings || {});
    renderMedia();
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
      nodes = nodes.filter(function (n) { return n.isConnected && !n.closest("[data-yd-live]"); });
      nodes.forEach(patch);
      if (nodes.length) renderMedia(); // another page may have opened without a full reload
      retryPending();
    });
  }).observe(document.body, { childList: true, subtree: true });

  // Last known values first (no flash of old details on return visits), then the latest from the server.
  try {
    var cached = JSON.parse(localStorage.getItem(CACHE_KEY) || "null");
    if (cached && cached.settings) apply(cached);
  } catch (e) {}
  import("/assets/yd-supabase.js")
    .then(function (m) { return m.getSite(); })
    .then(function (d) {
      apply(d);
      try { localStorage.setItem(CACHE_KEY, JSON.stringify(d)); } catch (e) {}
    })
    .catch(function () {});
})();
