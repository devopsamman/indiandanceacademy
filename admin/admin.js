/* YD Indian Music Academy — admin panel. Everything is kept in Supabase; its access rules decide who may do what. */
import { BUCKET, KEY, PLACES, URL_BASE, embedUrl, fileUrl, readLink } from "/assets/yd-supabase.js";

(function () {

  var ORIGINAL_LOGO = "/assets/academy-emblem-DrnBnc0T.png";
  var STATUSES = [
    ["new", "New"],
    ["contacted", "Contacted"],
    ["trial", "Trial booked"],
    ["enrolled", "Enrolled"],
    ["closed", "Closed"],
  ];
  var STATUS_LABEL = Object.fromEntries(STATUSES);
  var state = { leads: [], media: [], events: [], settings: {}, filter: "", logo: "" };

  var $ = function (sel) { return document.querySelector(sel); };

  // Builds an element: el("p", {className: "x"}, "text", child...). Text is always set as text, never as HTML.
  function el(tag, props) {
    var node = document.createElement(tag);
    if (props) Object.keys(props).forEach(function (k) {
      if (k === "dataset") Object.assign(node.dataset, props[k]);
      else if (k in node) node[k] = props[k];
      else node.setAttribute(k, props[k]);
    });
    for (var i = 2; i < arguments.length; i++) {
      var c = arguments[i];
      if (c == null || c === false) continue;
      node.append(c instanceof Node ? c : String(c));
    }
    return node;
  }

  var toastTimer;
  function toast(msg, isError) {
    var t = $("#toast");
    t.textContent = msg;
    t.classList.toggle("is-error", !!isError);
    t.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.hidden = true; }, isError ? 6000 : 3000);
  }

  // ---------- Talking to Supabase ----------
  var SESSION_KEY = "yd-admin-session";
  function readSession() {
    try { return JSON.parse(localStorage.getItem(SESSION_KEY)); } catch (e) { return null; }
  }
  function keepSession(d) {
    if (!d) return localStorage.removeItem(SESSION_KEY);
    var s = { access: d.access_token, refresh: d.refresh_token, until: Date.now() + d.expires_in * 1000, email: d.user.email };
    localStorage.setItem(SESSION_KEY, JSON.stringify(s));
    return s.access;
  }

  // Sends a request and reads the answer. Errors carry .status and .code (Supabase's own short name for the problem).
  function send(path, opts) {
    return fetch(URL_BASE + path, opts).catch(function () { throw new Error("offline"); }).then(function (r) {
      return r.text().then(function (text) {
        var data = null;
        try { data = text ? JSON.parse(text) : null; } catch (e) {}
        if (r.ok) return data;
        var err = new Error("failed");
        err.status = r.status;
        err.code = (data && (data.error_code || data.code)) || "";
        throw err;
      });
    });
  }
  function auth(path, body) {
    return send("/auth/v1/" + path, { method: "POST", headers: { apikey: KEY, "content-type": "application/json" }, body: JSON.stringify(body) });
  }

  function signedOut(msg) {
    keepSession(null);
    showLogin(msg);
    var err = new Error("signed-out");
    err.shown = true;
    return err;
  }

  // The current access key. It lasts an hour, so it is renewed when it is about to run out.
  // The lock stops two open admin tabs from renewing at the same moment.
  function token() {
    var s = readSession();
    if (!s) return Promise.reject(signedOut());
    if (s.until > Date.now() + 60000) return Promise.resolve(s.access);
    var renew = function () {
      var now = readSession();
      if (!now) throw signedOut();
      if (now.until > Date.now() + 60000) return now.access;
      return auth("token?grant_type=refresh_token", { refresh_token: now.refresh }).then(keepSession, function (e) {
        if (e.status >= 400 && e.status < 500 && e.status !== 429) throw signedOut("Please sign in again.");
        throw e;
      });
    };
    return navigator.locks ? navigator.locks.request("yd-admin-session", renew) : Promise.resolve().then(renew);
  }

  // A request as the signed-in admin: call("GET", "/rest/v1/leads?...").
  function call(method, path, body, prefer, isRetry) {
    return token().then(function (t) {
      var headers = { apikey: KEY, authorization: "Bearer " + t };
      if (body !== undefined) headers["content-type"] = "application/json";
      if (prefer) headers.prefer = prefer;
      return send(path, { method: method, headers: headers, body: body === undefined ? undefined : JSON.stringify(body), cache: "no-store" });
    }).catch(function (e) {
      if (e.status !== 401) throw e;
      if (isRetry) throw signedOut("Please sign in again.");
      var s = readSession();
      if (s) localStorage.setItem(SESSION_KEY, JSON.stringify(Object.assign(s, { until: 0 })));
      return call(method, path, body, prefer, true);
    });
  }
  // Changes one row and gives back the saved version.
  function change(table, id, values, columns) {
    return call("PATCH", "/rest/v1/" + table + "?id=eq." + id + "&select=" + columns, values, "return=representation").then(function (rows) {
      if (!rows.length) throw new Error("gone");
      return rows[0];
    });
  }

  function friendly(e) {
    var m = e && e.message;
    if (m === "offline") return "No internet connection. Please try again.";
    if (m === "gone") return "This was already changed or deleted somewhere else. Press Refresh and try again.";
    return e && e.forPeople ? m : "Something went wrong. Please try again.";
  }
  function problem(msg) {
    var e = new Error(msg);
    e.forPeople = true;
    return e;
  }
  function showError(e) { if (!e.shown) toast(friendly(e), true); }

  // ---------- Sign in ----------
  function showLogin(msg) {
    $("#app").hidden = true;
    $("#login").hidden = false;
    var err = $("#login-error");
    err.hidden = !msg;
    err.textContent = msg || "";
    var f = $("#login-form");
    (f.email.value ? f.password : f.email).focus();
  }

  // Show or hide a password. While it is shown it can also be copied.
  function showPassword(input, show) {
    var b = input.closest(".pw").querySelector(".pw__show");
    input.type = show ? "text" : "password";
    b.textContent = show ? "Hide" : "Show";
    b.setAttribute("aria-label", show ? "Hide password" : "Show password");
  }
  document.querySelectorAll(".pw").forEach(function (box) {
    var input = box.querySelector("input");
    input.autocapitalize = "none";
    input.spellcheck = false;
    box.querySelector(".pw__show").addEventListener("click", function () { showPassword(input, input.type === "password"); });
    // Spaces and line breaks copied along with a password are left out.
    input.addEventListener("paste", function (e) {
      var text = e.clipboardData.getData("text");
      if (e.defaultPrevented || text === text.trim()) return;
      e.preventDefault();
      input.setRangeText(text.trim(), input.selectionStart, input.selectionEnd, "end");
    });
  });

  // Whole lines can be pasted into either box: "ADMIN_EMAIL=…", "Password: …", or the email and password together.
  $("#login-form").addEventListener("paste", function (e) {
    var f = e.currentTarget;
    var lines = e.clipboardData.getData("text").split(/[\r\n]+/).map(function (l) { return l.trim(); }).filter(Boolean);
    var found = {};
    lines.forEach(function (l) {
      var m = l.match(/^(?:admin[_ ]?)?(e-?mail|password)\s*[=:]\s*(.+)$/i);
      if (m) found[/mail/i.test(m[1]) ? "email" : "password"] = m[2].replace(/^(["'])(.*)\1$/, "$2");
    });
    if (!found.email && !found.password && lines.length === 2 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lines[0])) found = { email: lines[0], password: lines[1] };
    if (!found.email && !found.password) return;
    e.preventDefault();
    if (found.email) f.email.value = found.email;
    if (found.password) f.password.value = found.password;
    (f.email.value ? f.password : f.email).focus();
  }, true);

  $("#login-form").addEventListener("submit", function (e) {
    e.preventDefault();
    var f = e.currentTarget;
    showPassword(f.password, false);
    var btn = f.querySelector("button");
    btn.disabled = true;
    auth("token?grant_type=password", { email: f.email.value.trim(), password: f.password.value })
      .then(function (d) { keepSession(d); f.reset(); start(); })
      .catch(function (err) {
        if (err.code === "invalid_credentials" || err.code === "validation_failed") showLogin("That email or password is not right.");
        else if (err.status === 429) showLogin("Too many tries. Please wait 5 minutes.");
        else showLogin(friendly(err));
      })
      .finally(function () { btn.disabled = false; });
  });

  $("#logout").addEventListener("click", function () {
    call("POST", "/auth/v1/logout?scope=local").catch(function () {}).then(function () { signedOut(); });
  });

  // ---------- Tabs ----------
  function openTab(name) {
    document.querySelectorAll(".tabs button").forEach(function (b) {
      if (b.dataset.tab === name) b.setAttribute("aria-current", "page");
      else b.removeAttribute("aria-current");
    });
    document.querySelectorAll(".tab").forEach(function (s) { s.hidden = s.id !== "tab-" + name; });
    try { sessionStorage.setItem("yd-admin-tab", name); } catch (e) {}
  }
  document.querySelectorAll(".tabs button").forEach(function (b) {
    b.addEventListener("click", function () { openTab(b.dataset.tab); });
  });

  // ---------- Load everything ----------
  var LEAD_COLUMNS = "id,type,status,name,contact,email,course,category,rating,message,page,notes,createdAt:created_at";
  // Supabase sends at most 1000 rows at a time.
  function loadLeads(from) {
    return call("GET", "/rest/v1/leads?select=" + LEAD_COLUMNS + "&order=created_at.desc,id&limit=1000&offset=" + from).then(function (rows) {
      if (rows.length < 1000) return rows;
      return loadLeads(from + 1000).then(function (more) { return rows.concat(more); });
    });
  }

  function load() {
    return call("GET", "/rest/v1/admins?select=user_id").then(function (me) {
      if (!me.length) throw signedOut("This login is not an admin of this website.");
      return Promise.all([call("GET", "/rest/v1/rpc/site_data"), loadLeads(0)]);
    }).then(function (r) {
      state.settings = r[0].settings;
      state.media = r[0].media;
      state.events = r[0].events;
      state.leads = r[1];
      renderLeads();
      renderMedia();
      renderSettings();
      renderEvents();
    });
  }

  function start() {
    $("#login").hidden = true;
    $("#app").hidden = false;
    var tab = "leads";
    try { tab = sessionStorage.getItem("yd-admin-tab") || "leads"; } catch (e) {}
    openTab(tab);
    load().catch(showError);
  }

  // ---------- Enquiries (CRM) ----------
  function fmtDate(iso) {
    var d = new Date(iso);
    return isNaN(d) ? "" : d.toLocaleString("en-IN", { day: "numeric", month: "short", year: "numeric", hour: "numeric", minute: "2-digit" });
  }
  function phoneDigits(s) {
    var d = String(s || "").replace(/\D/g, "");
    if (d.length === 10) return "91" + d;
    if (d.length === 12 && d.indexOf("91") === 0) return d;
    return "";
  }
  function emailIn(lead) {
    if (lead.email) return lead.email;
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lead.contact || "") ? lead.contact : "";
  }

  function renderChips() {
    var counts = { "": state.leads.length };
    state.leads.forEach(function (l) { counts[l.status] = (counts[l.status] || 0) + 1; });
    var box = $("#status-chips");
    box.textContent = "";
    [["", "All"]].concat(STATUSES).forEach(function (s) {
      var b = el("button", { type: "button" }, s[1], el("b", null, counts[s[0]] || 0));
      b.setAttribute("aria-pressed", String(state.filter === s[0]));
      b.addEventListener("click", function () { state.filter = s[0]; renderLeads(); });
      box.append(b);
    });
    var n = counts["new"] || 0;
    $("#new-count").hidden = !n;
    $("#new-count").textContent = n;
  }

  function filteredLeads() {
    var q = $("#leads-search").value.trim().toLowerCase();
    var type = $("#leads-type").value;
    return state.leads.filter(function (l) {
      if (state.filter && l.status !== state.filter) return false;
      if (type && l.type !== type) return false;
      if (!q) return true;
      return [l.name, l.contact, l.email, l.course, l.category, l.message, l.notes].join(" ").toLowerCase().indexOf(q) >= 0;
    });
  }

  function renderLeads() {
    renderChips();
    var list = $("#leads-list");
    list.textContent = "";
    var rows = filteredLeads();
    $("#leads-empty").hidden = rows.length > 0;
    rows.forEach(function (lead) { list.append(leadCard(lead)); });
  }

  function leadCard(lead) {
    var isTrial = lead.type === "trial";
    var wa = phoneDigits(lead.contact);
    var mail = emailIn(lead);
    var li = el("li", { className: "card lead" });

    li.append(el("div", { className: "lead__top" },
      el("span", { className: "lead__name" }, lead.name || (isTrial ? "No name" : "Anonymous")),
      el("span", { className: "tag" + (isTrial ? "" : " tag--feedback") }, isTrial ? "Free trial" : "Feedback"),
      lead.status === "new" ? el("span", { className: "tag tag--new" }, "New") : null,
      el("span", { className: "lead__date" }, fmtDate(lead.createdAt))
    ));

    var info = el("p", { className: "lead__info" });
    if (isTrial) info.append(el("span", null, "Course: ", el("strong", null, lead.course || "—")));
    else {
      info.append(el("span", null, "Rating: ", el("span", { className: "stars", "aria-label": lead.rating + " out of 5" }, "★★★★★".slice(0, lead.rating) + "☆☆☆☆☆".slice(lead.rating))));
      if (lead.category) info.append(el("span", null, "Course / category: " + lead.category));
    }
    if (lead.contact) info.append(el("span", null, "Phone or email: " + lead.contact));
    if (lead.email && lead.email !== lead.contact) info.append(el("span", null, "Email: " + lead.email));
    li.append(info);
    if (lead.message) li.append(el("p", { className: "lead__msg" }, lead.message));

    var status = el("select", { "aria-label": "Status" });
    STATUSES.forEach(function (s) { status.append(el("option", { value: s[0], selected: lead.status === s[0] }, s[1])); });
    status.addEventListener("change", function () { saveLead(lead, { status: status.value }); });

    var actions = el("div", { className: "lead__actions" }, status);
    if (wa) {
      actions.append(el("a", { className: "btn btn--small", href: "tel:+" + wa }, "Call"));
      actions.append(el("a", { className: "btn btn--small", href: "https://wa.me/" + wa, target: "_blank", rel: "noopener noreferrer" }, "WhatsApp"));
    }
    if (mail) actions.append(el("a", { className: "btn btn--small", href: "mailto:" + mail }, "Email"));
    li.append(actions);

    var notes = el("textarea", { value: lead.notes || "", placeholder: "Notes, for example: called on Monday, coming for a trial on Saturday", "aria-label": "Notes", maxLength: 2000 });
    var save = el("button", { type: "button", className: "btn btn--small btn--primary" }, "Save notes");
    save.addEventListener("click", function () { saveLead(lead, { notes: notes.value }); });
    var del = el("button", { type: "button", className: "btn btn--small btn--danger" }, "Delete");
    del.addEventListener("click", function () {
      if (!confirm("Delete this enquiry from " + (lead.name || "this person") + "? This can't be undone.")) return;
      call("DELETE", "/rest/v1/leads?id=eq." + lead.id).then(function () {
        state.leads = state.leads.filter(function (l) { return l.id !== lead.id; });
        renderLeads();
        toast("Enquiry deleted");
      }).catch(showError);
    });
    li.append(el("details", { open: !!lead.notes }, el("summary", null, lead.notes ? "Notes" : "Add notes"),
      el("div", { className: "lead__notes" }, notes, el("div", { className: "row-actions" }, save, del))));
    if (lead.page) li.append(el("p", { className: "muted small" }, "Sent from " + lead.page));
    return li;
  }

  function saveLead(lead, changes) {
    change("leads", lead.id, changes, LEAD_COLUMNS).then(function (saved) {
      Object.assign(lead, saved);
      renderLeads();
      toast("Saved");
    }).catch(showError);
  }

  $("#leads-search").addEventListener("input", renderLeads);
  $("#leads-type").addEventListener("change", renderLeads);
  $("#leads-refresh").addEventListener("click", function () {
    load().then(function () { toast("Up to date"); }).catch(showError);
  });

  // Spreadsheet download (opens in Excel or Google Sheets)
  $("#leads-export").addEventListener("click", function () {
    var rows = filteredLeads();
    if (!rows.length) return toast("No enquiries to download.", true);
    var cell = function (v) {
      var s = String(v == null ? "" : v);
      if (/^[=+\-@\t\r]/.test(s)) s = "'" + s; // stops spreadsheets running text as formulas
      return '"' + s.replace(/"/g, '""') + '"';
    };
    var head = ["Date", "Type", "Status", "Name", "Phone or email", "Email", "Course", "Rating", "Category", "Message", "Notes", "Page"];
    var lines = [head.map(cell).join(",")].concat(rows.map(function (l) {
      return [fmtDate(l.createdAt), l.type === "trial" ? "Free trial" : "Feedback", STATUS_LABEL[l.status] || l.status, l.name, l.contact, l.email, l.course, l.rating || "", l.category, l.message, l.notes, l.page].map(cell).join(",");
    }));
    var blob = new Blob(["\ufeff" + lines.join("\r\n")], { type: "text/csv;charset=utf-8" });
    var a = el("a", { href: URL.createObjectURL(blob), download: "yd-enquiries-" + new Date().toISOString().slice(0, 10) + ".csv" });
    document.body.append(a);
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
  });

  // ---------- Uploading files ----------
  var MAX_MB = 50; // the limit of Supabase's free plan (also set on the storage bucket)

  // Sends a file to Supabase Storage and gives back its place there, such as "media/annual-day-x7k2.jpg".
  function uploadFile(blob, path, type, onProgress) {
    return token().then(function (t) {
      return new Promise(function (resolve, reject) {
        var x = new XMLHttpRequest();
        x.open("POST", URL_BASE + "/storage/v1/object/" + BUCKET + "/" + path);
        x.setRequestHeader("apikey", KEY);
        x.setRequestHeader("authorization", "Bearer " + t);
        x.setRequestHeader("content-type", type);
        x.setRequestHeader("cache-control", "max-age=31536000");
        x.upload.onprogress = function (e) { if (e.lengthComputable) onProgress((e.loaded / e.total) * 100); };
        x.onload = function () {
          if (x.status === 200) return resolve(path);
          reject(problem(x.status === 413 || /too large|exceeded/i.test(x.responseText) ? "This file is larger than " + MAX_MB + " MB." : "The upload did not work. Please try again."));
        };
        x.onerror = function () { reject(new Error("offline")); };
        x.send(blob);
      });
    });
  }

  // Deletes uploaded files. The website no longer uses them by then, so a failure here is only noted.
  function removeFiles(paths) {
    paths = paths.filter(Boolean);
    if (!paths.length) return Promise.resolve();
    return call("DELETE", "/storage/v1/object/" + BUCKET, { prefixes: paths }).catch(function (e) { console.error("could not delete files", paths, e); });
  }

  // A tidy file name that is never the same twice.
  function safeName(file, ext) {
    var base = (file.name || "file").replace(/\.[^.]+$/, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60) || "file";
    var id = Array.from(crypto.getRandomValues(new Uint8Array(6)), function (b) { return b.toString(16).padStart(2, "0"); }).join("");
    return base + "-" + id + "." + ext;
  }

  function canvasBlob(canvas, type, quality) {
    return new Promise(function (resolve, reject) {
      canvas.toBlob(function (b) { b ? resolve(b) : reject(problem("Could not prepare the image.")); }, type, quality);
    });
  }

  // Makes phone photos smaller before upload (max 1600px), keeping their orientation.
  function preparePhoto(file, maxSide, type) {
    return createImageBitmap(file).catch(function () {
      throw problem("This photo format can't be read. Please use JPG or PNG.");
    }).then(function (bmp) {
      var scale = Math.min(1, maxSide / Math.max(bmp.width, bmp.height));
      var c = el("canvas", { width: Math.round(bmp.width * scale), height: Math.round(bmp.height * scale) });
      c.getContext("2d").drawImage(bmp, 0, 0, c.width, c.height);
      return canvasBlob(c, type, 0.82).then(function (b) { return { blob: b, width: c.width, height: c.height }; });
    });
  }

  // Reads a video's size and takes a cover picture from it. Resolves with nulls when the browser can't read it.
  function videoInfo(file) {
    return new Promise(function (resolve) {
      var v = el("video", { muted: true, playsInline: true, preload: "auto" });
      var url = URL.createObjectURL(file);
      var done = function (r) { URL.revokeObjectURL(url); resolve(r); };
      var timer = setTimeout(function () { done({ width: 0, height: 0, poster: null }); }, 15000);
      v.onerror = function () { clearTimeout(timer); done({ width: 0, height: 0, poster: null }); };
      v.onloadedmetadata = function () { v.currentTime = Math.min(1, (v.duration || 2) / 3); };
      v.onseeked = function () {
        clearTimeout(timer);
        var scale = Math.min(1, 720 / Math.max(v.videoWidth, v.videoHeight));
        var c = el("canvas", { width: Math.round(v.videoWidth * scale), height: Math.round(v.videoHeight * scale) });
        c.getContext("2d").drawImage(v, 0, 0, c.width, c.height);
        canvasBlob(c, "image/jpeg", 0.8)
          .then(function (b) { done({ width: v.videoWidth, height: v.videoHeight, poster: b }); })
          .catch(function () { done({ width: v.videoWidth, height: v.videoHeight, poster: null }); });
      };
      v.src = url;
    });
  }

  // ---------- Adding photos, videos and links ----------
  // Chosen things wait in "pending" with a preview and a title until "Add to website" is pressed.
  var MEDIA_COLUMNS = "id,kind,place,path,link,poster,width,height,caption,position";
  var pending = [];
  var busy = false;
  var placeSelect = $("#add-place");

  function placeOptions(select) {
    var groups = {};
    PLACES.forEach(function (p) {
      if (!groups[p.page]) select.append((groups[p.page] = el("optgroup", { label: p.page })));
      groups[p.page].append(el("option", { value: p.id }, p.title));
    });
  }
  function placeOf(id) { return PLACES.find(function (p) { return p.id === id; }); }
  function placeLink(p) { return el("a", { href: p.url, target: "_blank", rel: "noopener" }, "See this place"); }

  placeOptions(placeSelect);
  function showPlaceNote() {
    var p = placeOf(placeSelect.value);
    var note = $("#add-place-note");
    note.textContent = "";
    if (p) note.append(p.note + " ", placeLink(p));
  }
  placeSelect.addEventListener("change", function () { showPlaceNote(); $("#add-error").hidden = true; });

  function linkPlayer(link, tall) {
    var f = el("iframe", { src: embedUrl(link), title: "Preview", loading: "lazy", allow: "encrypted-media; picture-in-picture; fullscreen" });
    f.style.aspectRatio = link.indexOf("instagram.com") > 0 ? "300 / 583" : tall ? "9 / 16" : "16 / 9";
    return f;
  }

  function updateSubmit() {
    $("#add-submit").disabled = busy || !pending.length;
    $("#add-submit").textContent = busy ? "Adding…" : pending.length > 1 ? "Add " + pending.length + " to website" : "Add to website";
    $("#add-fields").disabled = busy;
  }

  // item: { kind, file } or { kind: "link", link, from, tall }
  function addPending(item) {
    var thumb = el("div", { className: "pending__thumb" });
    if (item.kind === "link") {
      thumb.append(linkPlayer(item.link, item.tall));
      thumb.firstChild.loading = "eager";
    }
    else {
      item.objectUrl = URL.createObjectURL(item.file);
      thumb.append(item.kind === "photo"
        ? el("img", { src: item.objectUrl, alt: "" })
        : el("video", { src: item.objectUrl + "#t=0.1", muted: true, playsInline: true, controls: true, preload: "metadata" }));
    }
    item.title = el("input", { maxLength: 120, placeholder: "e.g. Annual day 2026" });
    var body = el("div", { className: "pending__body" },
      el("p", { className: "pending__name" }, item.kind === "link" ? item.from + " link" : item.file.name),
      el("label", null, "Title shown on the website (optional)", item.title));
    if (item.kind === "link") {
      if (item.from !== "Instagram") {
        var shape = el("select", null, el("option", { value: "tall" }, "Tall (reel)"), el("option", { value: "wide" }, "Wide"));
        shape.value = item.tall ? "tall" : "wide";
        shape.addEventListener("change", function () {
          item.tall = shape.value === "tall";
          thumb.firstChild.style.aspectRatio = item.tall ? "9 / 16" : "16 / 9";
        });
        body.append(el("label", null, "Shape of the video", shape));
      }
      body.append(el("p", { className: "muted small" }, "Visitors will see what you see in this preview. If it says the video is unavailable or the link may be broken, the post is not public or its owner does not allow it on other websites."));
    }
    item.note = el("p", { className: "error", role: "alert", hidden: true });
    item.bar = el("progress", { max: 100, value: 0, hidden: true });
    var remove = el("button", { type: "button", className: "btn btn--small btn--quiet" }, "Remove");
    remove.addEventListener("click", function () { dropPending(item); });
    body.append(item.note, item.bar, remove);
    item.row = el("li", null, thumb, body);
    pending.push(item);
    $("#pending").append(item.row);
    updateSubmit();
  }
  function dropPending(item) {
    pending = pending.filter(function (o) { return o !== item; });
    item.row.remove();
    if (item.objectUrl) URL.revokeObjectURL(item.objectUrl);
    updateSubmit();
  }

  function addFiles(files) {
    var refused = [];
    Array.prototype.forEach.call(files, function (file) {
      if (/^image\/(jpeg|png|webp)$/.test(file.type)) addPending({ kind: "photo", file: file });
      else if (!/^video\/(mp4|quicktime|webm)$/.test(file.type)) refused.push(file.name + ": only photos (JPG, PNG) and videos (MP4, MOV) can be added.");
      else if (file.size > MAX_MB * 1024 * 1024) refused.push(file.name + " is " + Math.ceil(file.size / 1048576) + " MB. The limit is " + MAX_MB + " MB. Please use a shorter video, or put it on Facebook, Instagram or YouTube and paste the link.");
      else addPending({ kind: "video", file: file });
    });
    showAddError(refused.join(" "));
  }
  function showAddError(msg) {
    $("#add-error").textContent = msg;
    $("#add-error").hidden = !msg;
  }

  var input = $("#media-input");
  input.addEventListener("change", function () { addFiles(input.files); input.value = ""; });
  var drop = $("#drop");
  ["dragenter", "dragover"].forEach(function (ev) { drop.addEventListener(ev, function (e) { e.preventDefault(); drop.classList.add("is-over"); }); });
  ["dragleave", "drop"].forEach(function (ev) { drop.addEventListener(ev, function () { drop.classList.remove("is-over"); }); });
  drop.addEventListener("drop", function (e) { e.preventDefault(); if (!busy) addFiles(e.dataTransfer.files); });

  // ---------- Links ----------
  var NOT_A_VIDEO = "This link is not a video we can show. Open the reel or video on Facebook, Instagram or YouTube, press Share, then Copy link, and paste that here.";
  function addLink() {
    var box = $("#add-link");
    var btn = $("#add-link-btn");
    if (!box.value.trim() || btn.disabled) return;
    showAddError("");
    var found = readLink(box.value);
    if (!found) return showAddError(NOT_A_VIDEO);
    btn.disabled = true;
    btn.textContent = "Checking…";
    // Short share links lead somewhere else: our helper on Supabase finds the real address.
    var job = found.link ? Promise.resolve(found) : call("POST", "/functions/v1/resolve-link", { url: found.lookup }).then(function (d) {
      var real = readLink(d.url);
      if (!real || !real.link) throw problem(NOT_A_VIDEO + " (Only public posts work.)");
      return Object.assign(real, { tall: real.tall || found.tall });
    });
    job.then(function (r) {
      var same = function (o) { return o.link === r.link; };
      if (pending.some(same)) throw problem("You have already added this link below.");
      addPending({ kind: "link", link: r.link, from: r.from, tall: r.tall });
      box.value = "";
    }).catch(function (e) { if (!e.shown) showAddError(friendly(e)); })
      .finally(function () { btn.disabled = false; btn.textContent = "Add link"; });
  }
  $("#add-link-btn").addEventListener("click", addLink);
  $("#add-link").addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); addLink(); } });
  $("#add-link").addEventListener("paste", function () { setTimeout(addLink, 0); }); // the preview appears as soon as a link is pasted

  // Uploads the files of one waiting item and gives back what to save.
  function prepare(item) {
    var progress = function (p) { item.bar.value = p; };
    if (item.kind === "link") return Promise.resolve({ kind: "link", link: item.link, width: item.tall ? 9 : 16, height: item.tall ? 16 : 9 });
    if (item.kind === "photo") {
      return preparePhoto(item.file, 1600, "image/jpeg").then(function (p) {
        return uploadFile(p.blob, "media/" + safeName(item.file, "jpg"), "image/jpeg", progress).then(function (path) {
          return { kind: "photo", path: path, width: p.width, height: p.height };
        });
      });
    }
    return videoInfo(item.file).then(function (info) {
      var posterUp = info.poster ? uploadFile(info.poster, "media/" + safeName(item.file, "jpg"), "image/jpeg", function () {}) : Promise.resolve("");
      return posterUp.then(function (poster) {
        var ext = { "video/mp4": "mp4", "video/quicktime": "mov", "video/webm": "webm" }[item.file.type];
        return uploadFile(item.file, "media/" + safeName(item.file, ext), item.file.type, progress).then(function (path) {
          return { kind: "video", path: path, poster: poster, width: info.width, height: info.height };
        }, function (e) { removeFiles([poster]); throw e; });
      });
    });
  }

  function addOne(item, place) {
    item.note.hidden = true;
    item.bar.hidden = item.kind === "link";
    return prepare(item).then(function (row) {
      row.place = place;
      row.caption = item.title.value.trim();
      return call("POST", "/rest/v1/media?select=" + MEDIA_COLUMNS, row, "return=representation").catch(function (e) {
        removeFiles([row.path, row.poster]);
        throw e;
      });
    }).then(function (rows) {
      state.media.unshift(rows[0]);
      dropPending(item);
      return true;
    }, function (e) {
      item.bar.hidden = true;
      item.note.textContent = friendly(e);
      item.note.hidden = false;
      return false;
    });
  }

  $("#add-form").addEventListener("submit", function (e) {
    e.preventDefault();
    if (busy || !pending.length) return;
    var place = placeOf(placeSelect.value);
    if (!place) {
      showAddError("Please choose where it should show on the website.");
      placeSelect.focus();
      return;
    }
    showAddError("");
    busy = true;
    updateSubmit();
    // One after another, last one first: the newest shows first, so the order chosen here is kept.
    var done = 0;
    pending.slice().reverse().reduce(function (before, item) {
      return before.then(function () { return addOne(item, place.id); }).then(function (ok) { if (ok) done++; });
    }, Promise.resolve()).then(function () {
      busy = false;
      updateSubmit();
      renderMedia();
      if (pending.length) toast(pending.length + " could not be added. Please see the message next to it.", true);
      else toast("Added to " + place.page + " – " + place.title);
    });
  });
  window.addEventListener("beforeunload", function (e) { if (busy) e.preventDefault(); });

  // ---------- What is on the website now, place by place ----------
  function inPlace(id) { return state.media.filter(function (m) { return m.place === id; }); }
  function saveMediaRow(m, values, msg) {
    return change("media", m.id, values, MEDIA_COLUMNS).then(function (saved) {
      Object.assign(m, saved);
      toast(msg);
    });
  }

  function renderMedia() {
    var list = $("#media-list");
    list.textContent = "";
    $("#media-empty").hidden = state.media.length > 0;
    PLACES.forEach(function (p) {
      var items = inPlace(p.id);
      if (!items.length) return;
      var ul = el("ul", { className: "media" });
      items.forEach(function (m, i) { ul.append(mediaCard(m, i, items)); });
      list.append(el("section", { className: "place" },
        el("div", { className: "place__head" }, el("h3", null, p.title), el("p", { className: "muted" }, p.page + " · ", placeLink(p))), ul));
    });
  }

  function mediaCard(m, i, items) {
    var KIND = { photo: "Photo", video: "Video", link: "Link" };
    var thumb = m.kind === "link" ? linkPlayer(m.link, m.height > m.width)
      : m.kind === "video" ? el("video", { src: fileUrl(m.path), poster: fileUrl(m.poster), controls: true, playsInline: true, preload: "none" })
      : el("img", { src: fileUrl(m.path), alt: m.caption || "Uploaded photo", loading: "lazy" });
    var title = el("input", { value: m.caption || "", placeholder: "Title (optional)", maxLength: 120, "aria-label": "Title" });
    title.addEventListener("change", function () { saveMediaRow(m, { caption: title.value.trim() }, "Title saved").catch(showError); });
    var where = el("select", { "aria-label": "Where it shows" });
    placeOptions(where);
    where.value = m.place;
    where.addEventListener("change", function () {
      var to = placeOf(where.value);
      saveMediaRow(m, { place: to.id, position: -Date.now() }, "Moved to " + to.page + " – " + to.title).then(function () {
        sortMedia();
        renderMedia();
      }).catch(function (e) { where.value = m.place; showError(e); });
    });
    var up = el("button", { type: "button", className: "btn btn--small", "aria-label": "Move earlier", disabled: i === 0 }, "↑");
    var down = el("button", { type: "button", className: "btn btn--small", "aria-label": "Move later", disabled: i === items.length - 1 }, "↓");
    var del = el("button", { type: "button", className: "btn btn--small btn--danger" }, "Delete");
    up.addEventListener("click", function () { swap(m, items[i - 1]); });
    down.addEventListener("click", function () { swap(m, items[i + 1]); });
    del.addEventListener("click", function () {
      if (!confirm("Remove this " + KIND[m.kind].toLowerCase() + " from the website?")) return;
      call("DELETE", "/rest/v1/media?id=eq." + m.id).then(function () {
        state.media = state.media.filter(function (o) { return o.id !== m.id; });
        renderMedia();
        toast("Removed from the website");
        return removeFiles([m.path, m.poster]);
      }).catch(showError);
    });
    return el("li", { className: "card" },
      el("div", { className: "media__thumb" + (m.kind === "link" ? " media__thumb--link" : "") }, thumb, el("span", { className: "media__kind" }, KIND[m.kind])),
      el("div", { className: "media__body" }, title, where, el("div", { className: "media__buttons" }, up, down, del)));
  }

  function sortMedia() { state.media.sort(function (a, b) { return a.position - b.position; }); }
  function swap(a, b) {
    var p = a.position;
    a.position = b.position;
    b.position = p;
    sortMedia();
    renderMedia();
    // Both rows are saved in one request, so the order can't end up half changed.
    call("POST", "/rest/v1/media?on_conflict=id", [a, b], "resolution=merge-duplicates,return=minimal")
      .then(function () { toast("Order saved"); })
      .catch(function (e) { showError(e); if (!e.shown) load().catch(function () {}); });
  }

  // ---------- Contact details & logo ----------
  function renderSettings() {
    var f = $("#settings-form");
    ["whatsapp", "whatsapp2", "mobile", "mobile2", "landline", "email"].forEach(function (k) { f[k].value = state.settings[k] || ""; });
    state.logo = state.settings.logo || "";
    $("#logo-preview").src = fileUrl(state.logo) || ORIGINAL_LOGO;
    var email = (readSession() || {}).email || "";
    $("#account-email").textContent = email;
    $("#password-form").username.value = email;
  }

  $("#logo-input").addEventListener("change", function (e) {
    var file = e.target.files[0];
    e.target.value = "";
    if (!file) return;
    toast("Uploading logo…");
    preparePhoto(file, 600, "image/png")
      .then(function (p) { return uploadFile(p.blob, "logo/" + safeName(file, "png"), "image/png", function () {}); })
      .then(function (path) { state.logo = path; $("#logo-preview").src = fileUrl(path); toast("Logo ready. Press Save changes to put it on the website."); })
      .catch(showError);
  });
  $("#logo-reset").addEventListener("click", function () {
    state.logo = "";
    $("#logo-preview").src = ORIGINAL_LOGO;
    toast("Press Save changes to go back to the original logo.");
  });

  var FIELD_NAMES = { whatsapp: "main WhatsApp number", whatsapp2: "second WhatsApp number", mobile: "main mobile", mobile2: "second mobile", landline: "telephone", email: "email" };

  // Indian mobile number -> 10 digits, or null when it is not one.
  function mobile10(v) {
    var d = v.replace(/\D/g, "");
    if (d.length === 12 && d.indexOf("91") === 0) d = d.slice(2);
    if (d.length === 11 && d[0] === "0") d = d.slice(1);
    return /^[6-9]\d{9}$/.test(d) ? d : null;
  }

  $("#settings-form").addEventListener("submit", function (e) {
    e.preventDefault();
    var f = e.currentTarget;
    var body = { logo: state.logo };
    var wrong = [];
    ["whatsapp", "whatsapp2", "mobile", "mobile2"].forEach(function (k) {
      var v = f[k].value.trim();
      body[k] = v || k === "whatsapp" || k === "mobile" ? mobile10(v) : "";
      if (body[k] === null) wrong.push(k);
    });
    body.landline = f.landline.value.trim();
    if (body.landline && !/^[0-9][0-9 -]{6,18}$/.test(body.landline)) wrong.push("landline");
    body.email = f.email.value.trim();
    if (body.email && !/^[^\s@<>"]+@[^\s@<>"]+\.[a-z]{2,}$/i.test(body.email)) wrong.push("email");
    var err = $("#settings-error");
    err.hidden = !wrong.length;
    err.textContent = "Please check the " + wrong.map(function (k) { return FIELD_NAMES[k]; }).join(", ") + ". Mobile numbers need 10 digits.";
    if (wrong.length) return;
    var oldLogo = state.settings.logo;
    change("site_settings", 1, body, "whatsapp,whatsapp2,mobile,mobile2,landline,email,logo").then(function (saved) {
      state.settings = saved;
      renderSettings();
      toast("Saved. The website is updated.");
      if (oldLogo !== saved.logo) return removeFiles([oldLogo]);
    }).catch(showError);
  });

  // ---------- Admin password ----------
  $("#password-form").addEventListener("submit", function (e) {
    e.preventDefault();
    var f = e.currentTarget;
    var err = $("#password-error");
    var fail = function (msg) { err.textContent = msg; err.hidden = !msg; };
    fail("");
    showPassword(f.password, false);
    if (f.password.value.length < 8) return fail("The password needs at least 8 characters.");
    call("PUT", "/auth/v1/user", { password: f.password.value }).then(function () {
      f.reset();
      toast("Password changed");
      return call("POST", "/auth/v1/logout?scope=others").catch(function () {}); // signs out other phones and computers
    }).catch(function (x) {
      if (x.code === "same_password") fail("That is already your password.");
      else if (x.code === "weak_password") fail("That password is too easy to guess. Please choose a longer one.");
      else showError(x);
    });
  });

  // ---------- Events ----------
  function renderEvents() {
    var list = $("#events-list");
    list.textContent = "";
    if (!state.events.length) list.append(el("li", { className: "muted" }, "No events yet. Press “Add event” to add the first one."));
    state.events.forEach(function (ev, i) {
      var field = function (key, label, placeholder, wide) {
        var inp = el("input", { value: ev[key] || "", placeholder: placeholder, maxLength: { title: 100, kind: 40, when: 60, details: 200 }[key] });
        inp.addEventListener("input", function () { ev[key] = inp.value; });
        return el("label", { className: wide ? "is-wide" : "" }, label, inp);
      };
      var up = el("button", { type: "button", className: "btn btn--small", disabled: i === 0, "aria-label": "Move up" }, "↑");
      var down = el("button", { type: "button", className: "btn btn--small", disabled: i === state.events.length - 1, "aria-label": "Move down" }, "↓");
      var del = el("button", { type: "button", className: "btn btn--small btn--danger" }, "Remove");
      up.addEventListener("click", function () { swapEvent(i, -1); });
      down.addEventListener("click", function () { swapEvent(i, 1); });
      del.addEventListener("click", function () { state.events.splice(i, 1); renderEvents(); });
      list.append(el("li", { className: "card event" },
        field("title", "Title", "e.g. Tabla workshop", true),
        field("kind", "Type", "Workshop, Concert, Masterclass…"),
        field("when", "Date & time", "e.g. Sunday 12 January, 11 am"),
        field("details", "Details", "One line about the event (optional)", true),
        el("div", { className: "media__buttons" }, up, down, del)));
    });
  }
  function swapEvent(i, d) {
    var j = i + d;
    var t = state.events[i];
    state.events[i] = state.events[j];
    state.events[j] = t;
    renderEvents();
  }
  $("#event-add").addEventListener("click", function () {
    state.events.push({ kind: "", title: "", details: "", when: "" });
    renderEvents();
    var inputs = $("#events-list").querySelectorAll("li:last-child input");
    if (inputs[0]) inputs[0].focus();
  });
  $("#events-save").addEventListener("click", function () {
    if (state.events.some(function (e) { return !String(e.title || "").trim(); })) return toast("Every event needs a title.", true);
    call("POST", "/rest/v1/rpc/save_events", { list: state.events }).then(function () {
      toast("Events saved. The website is updated.");
    }).catch(showError);
  });

  // Keep enquiries fresh when coming back to the tab
  document.addEventListener("visibilitychange", function () {
    if (document.hidden || $("#app").hidden || $("#leads-list").contains(document.activeElement)) return;
    // Only the enquiries: anything being typed in the other tabs stays as it is.
    loadLeads(0).then(function (rows) { state.leads = rows; renderLeads(); }).catch(function () {});
  });

  // ---------- Start ----------
  if (readSession()) start();
  else showLogin();
})();
