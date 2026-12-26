/* YD Indian Music Academy — admin panel */
(function () {
  "use strict";

  var ORIGINAL_LOGO = "/assets/academy-emblem-DrnBnc0T.png";
  var STATUSES = [
    ["new", "New"],
    ["contacted", "Contacted"],
    ["trial", "Trial booked"],
    ["enrolled", "Enrolled"],
    ["closed", "Closed"],
  ];
  var STATUS_LABEL = Object.fromEntries(STATUSES);
  var state = { leads: [], media: [], events: [], settings: {}, storage: "none", blob: false, filter: "", logo: "" };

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

  function api(action, body) {
    var opts = body === undefined
      ? { credentials: "same-origin" }
      : { method: "POST", credentials: "same-origin", headers: { "content-type": "application/json" }, body: JSON.stringify(body) };
    return fetch("/api/admin?action=" + action, opts).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (data) {
        if (r.status === 401 && action !== "login") { showLogin(); throw new Error("Please sign in again."); }
        if (!r.ok) {
          var err = new Error(data.error || "error");
          err.data = data;
          err.status = r.status;
          throw err;
        }
        return data;
      });
    });
  }

  function friendly(e) {
    var code = e && e.message;
    if (code === "storage-missing") return "The database is not connected yet, so this can't be saved.";
    if (code === "Failed to fetch") return "No internet connection. Please try again.";
    return code && code.length > 20 ? code : "Something went wrong. Please try again.";
  }

  // ---------- Sign in ----------
  function showLogin(msg) {
    $("#app").hidden = true;
    $("#login").hidden = false;
    var err = $("#login-error");
    err.hidden = !msg;
    err.textContent = msg || "";
    $("#login-form").password.focus();
  }

  $("#login-form").addEventListener("submit", function (e) {
    e.preventDefault();
    var f = e.currentTarget;
    var btn = f.querySelector("button");
    btn.disabled = true;
    api("login", { password: f.password.value })
      .then(function () { f.reset(); start(); })
      .catch(function (err) {
        var m = { "wrong-password": "That password is not right.", "too-many": "Too many tries. Please wait 15 minutes.", "no-password": "The admin password has not been set up on Vercel yet." }[err.message];
        showLogin(m || friendly(err));
      })
      .finally(function () { btn.disabled = false; });
  });

  $("#logout").addEventListener("click", function () {
    api("logout", {}).finally(function () { showLogin(); });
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
  function load() {
    return api("data").then(function (d) {
      state.leads = d.leads || [];
      state.media = d.media || [];
      state.events = d.events || [];
      state.settings = d.settings || {};
      state.storage = d.storage;
      state.blob = d.blob;
      renderSetup();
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
    load().catch(function (e) { toast(friendly(e), true); });
  }

  function renderSetup() {
    var note = $("#setup-note");
    var msg = "";
    if (state.storage === "none") msg = "The database is not connected yet. Enquiries, settings and events can't be saved until it is added in Vercel (Storage → Upstash Redis).";
    else if (!state.blob) msg = "File storage is not connected yet, so photos, videos and logos can't be uploaded until it is added in Vercel (Storage → Blob).";
    else if (state.storage === "local") msg = "Test mode on this computer: nothing here changes the live website.";
    note.hidden = !msg;
    note.textContent = msg;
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
      api("lead-delete", { id: lead.id }).then(function () {
        state.leads = state.leads.filter(function (l) { return l.id !== lead.id; });
        renderLeads();
        toast("Enquiry deleted");
      }).catch(function (e) { toast(friendly(e), true); });
    });
    li.append(el("details", { open: !!lead.notes }, el("summary", null, lead.notes ? "Notes" : "Add notes"),
      el("div", { className: "lead__notes" }, notes, el("div", { className: "row-actions" }, save, del))));
    if (lead.page) li.append(el("p", { className: "muted small" }, "Sent from " + lead.page));
    return li;
  }

  function saveLead(lead, changes) {
    api("lead-update", Object.assign({ id: lead.id }, changes)).then(function (d) {
      Object.assign(lead, d.lead);
      renderLeads();
      toast("Saved");
    }).catch(function (e) { toast(friendly(e), true); });
  }

  $("#leads-search").addEventListener("input", renderLeads);
  $("#leads-type").addEventListener("change", renderLeads);
  $("#leads-refresh").addEventListener("click", function () {
    load().then(function () { toast("Up to date"); }).catch(function (e) { toast(friendly(e), true); });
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
  var blobClient = null;
  function uploadFile(blob, name, type, onProgress) {
    if (state.storage === "local") {
      return fetch("/api/upload", { method: "POST", credentials: "same-origin", headers: { "content-type": type }, body: blob })
        .then(function (r) { return r.json().then(function (d) { if (!r.ok) throw new Error(d.error || "upload failed"); onProgress(100); return d.url; }); });
    }
    if (!state.blob) return Promise.reject(new Error("File storage is not connected yet."));
    blobClient = blobClient || import("/admin/vendor/blob-client.js");
    return blobClient.then(function (m) {
      return m.upload(name, blob, {
        access: "public",
        handleUploadUrl: "/api/upload",
        contentType: type,
        multipart: blob.size > 8 * 1024 * 1024,
        onUploadProgress: function (p) { onProgress(p.percentage); },
      });
    }).then(function (r) { return r.url; });
  }

  function safeName(file, ext) {
    var base = (file.name || "file").replace(/\.[^.]+$/, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60) || "file";
    return base + "." + ext;
  }

  function canvasBlob(canvas, type, quality) {
    return new Promise(function (resolve, reject) {
      canvas.toBlob(function (b) { b ? resolve(b) : reject(new Error("Could not prepare the image.")); }, type, quality);
    });
  }

  // Makes phone photos smaller before upload (max 1600px), keeping their orientation.
  function preparePhoto(file, maxSide, type) {
    return createImageBitmap(file).catch(function () {
      throw new Error("This photo format can't be read. Please use JPG or PNG.");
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

  function addFiles(files) {
    Array.prototype.forEach.call(files, function (file) {
      var bar = el("progress", { max: 100, value: 0 });
      var label = el("span", null, file.name);
      var row = el("li", null, label, bar);
      $("#uploads").prepend(row);
      var progress = function (p) { bar.value = p; };
      var isVideo = /^video\//.test(file.type);
      var isPhoto = /^image\/(jpeg|png|webp)$/.test(file.type);
      var job;
      if (isPhoto) {
        job = preparePhoto(file, 1600, "image/jpeg").then(function (p) {
          return uploadFile(p.blob, "media/" + safeName(file, "jpg"), "image/jpeg", progress).then(function (url) {
            return { kind: "photo", url: url, width: p.width, height: p.height };
          });
        });
      } else if (isVideo) {
        if (file.size > 300 * 1024 * 1024) job = Promise.reject(new Error("This video is larger than 300 MB. Please send a shorter or smaller video."));
        else job = videoInfo(file).then(function (info) {
          var posterUp = info.poster ? uploadFile(info.poster, "media/" + safeName(file, "jpg"), "image/jpeg", function () {}) : Promise.resolve("");
          return posterUp.then(function (poster) {
            var ext = { "video/mp4": "mp4", "video/quicktime": "mov", "video/webm": "webm" }[file.type] || "mp4";
            return uploadFile(file, "media/" + safeName(file, ext), file.type, progress).then(function (url) {
              if (!info.width) label.append(" — note: this browser couldn't preview the video, so it may not play on every phone. MP4 is safest.");
              return { kind: "video", url: url, poster: poster, width: info.width, height: info.height };
            });
          });
        });
      } else job = Promise.reject(new Error("Only photos (JPG, PNG) and videos (MP4, MOV) can be uploaded."));

      job.then(function (item) { return api("media-add", item); })
        .then(function (d) {
          state.media = d.media;
          renderMedia();
          bar.remove();
          label.textContent = "✓ " + file.name + " — added to the website";
          setTimeout(function () { row.remove(); }, 6000);
        })
        .catch(function (e) {
          bar.remove();
          label.className = "is-error";
          label.textContent = "✗ " + file.name + ": " + friendly(e);
        });
    });
  }

  var input = $("#media-input");
  input.addEventListener("change", function () { addFiles(input.files); input.value = ""; });
  var drop = $("#drop");
  ["dragenter", "dragover"].forEach(function (ev) { drop.addEventListener(ev, function (e) { e.preventDefault(); drop.classList.add("is-over"); }); });
  ["dragleave", "drop"].forEach(function (ev) { drop.addEventListener(ev, function () { drop.classList.remove("is-over"); }); });
  drop.addEventListener("drop", function (e) { e.preventDefault(); addFiles(e.dataTransfer.files); });

  // ---------- Media list ----------
  function saveMedia(msg) {
    return api("media-save", { items: state.media.map(function (m) { return { id: m.id, caption: m.caption }; }) })
      .then(function (d) { state.media = d.media; renderMedia(); toast(msg || "Saved"); })
      .catch(function (e) { toast(friendly(e), true); });
  }

  function renderMedia() {
    var list = $("#media-list");
    list.textContent = "";
    $("#media-empty").hidden = state.media.length > 0;
    state.media.forEach(function (m, i) {
      var thumb = m.kind === "video"
        ? el("video", { src: m.url, poster: m.poster || "", controls: true, playsInline: true, preload: "none" })
        : el("img", { src: m.url, alt: m.caption || "Uploaded photo", loading: "lazy" });
      var caption = el("input", { value: m.caption || "", placeholder: m.kind === "video" ? "Caption, e.g. Annual day 2026" : "Caption (optional)", maxLength: 120, "aria-label": "Caption" });
      caption.addEventListener("change", function () { m.caption = caption.value; saveMedia("Caption saved"); });
      var up = el("button", { type: "button", className: "btn btn--small", "aria-label": "Move earlier", disabled: i === 0 }, "↑");
      var down = el("button", { type: "button", className: "btn btn--small", "aria-label": "Move later", disabled: i === state.media.length - 1 }, "↓");
      var del = el("button", { type: "button", className: "btn btn--small btn--danger" }, "Delete");
      up.addEventListener("click", function () { move(i, -1); });
      down.addEventListener("click", function () { move(i, 1); });
      del.addEventListener("click", function () {
        if (!confirm("Remove this " + (m.kind === "video" ? "video" : "photo") + " from the website?")) return;
        api("media-delete", { id: m.id }).then(function (d) { state.media = d.media; renderMedia(); toast("Removed from the website"); })
          .catch(function (e) { toast(friendly(e), true); });
      });
      list.append(el("li", { className: "card" },
        el("div", { className: "media__thumb" }, thumb, el("span", { className: "media__kind" }, m.kind === "video" ? "Video" : "Photo")),
        el("div", { className: "media__body" }, caption, el("div", { className: "media__buttons" }, up, down, del))));
    });
  }
  function move(i, d) {
    var j = i + d;
    if (j < 0 || j >= state.media.length) return;
    var t = state.media[i];
    state.media[i] = state.media[j];
    state.media[j] = t;
    renderMedia();
    saveMedia("Order saved");
  }

  // ---------- Contact details & logo ----------
  function renderSettings() {
    var f = $("#settings-form");
    ["whatsapp", "whatsapp2", "mobile", "mobile2", "landline", "email"].forEach(function (k) { f[k].value = state.settings[k] || ""; });
    state.logo = state.settings.logo || "";
    $("#logo-preview").src = state.logo || ORIGINAL_LOGO;
  }

  $("#logo-input").addEventListener("change", function (e) {
    var file = e.target.files[0];
    e.target.value = "";
    if (!file) return;
    toast("Uploading logo…");
    preparePhoto(file, 600, "image/png")
      .then(function (p) { return uploadFile(p.blob, "logo/" + safeName(file, "png"), "image/png", function () {}); })
      .then(function (url) { state.logo = url; $("#logo-preview").src = url; toast("Logo ready. Press Save changes to put it on the website."); })
      .catch(function (err) { toast(friendly(err), true); });
  });
  $("#logo-reset").addEventListener("click", function () {
    state.logo = "";
    $("#logo-preview").src = ORIGINAL_LOGO;
    toast("Press Save changes to go back to the original logo.");
  });

  var FIELD_NAMES = { whatsapp: "main WhatsApp number", whatsapp2: "second WhatsApp number", mobile: "main mobile", mobile2: "second mobile", landline: "telephone", email: "email", logo: "logo" };
  $("#settings-form").addEventListener("submit", function (e) {
    e.preventDefault();
    var f = e.currentTarget;
    var body = { logo: state.logo };
    ["whatsapp", "whatsapp2", "mobile", "mobile2", "landline", "email"].forEach(function (k) { body[k] = f[k].value; });
    var err = $("#settings-error");
    err.hidden = true;
    api("settings", body).then(function (d) {
      state.settings = d.settings;
      renderSettings();
      toast("Saved. The website updates within a minute.");
    }).catch(function (x) {
      if (x.data && x.data.fields) {
        err.textContent = "Please check the " + x.data.fields.map(function (k) { return FIELD_NAMES[k] || k; }).join(", ") + ". Mobile numbers need 10 digits.";
        err.hidden = false;
      } else toast(friendly(x), true);
    });
  });

  // ---------- Events ----------
  function renderEvents() {
    var list = $("#events-list");
    list.textContent = "";
    if (!state.events.length) list.append(el("li", { className: "muted" }, "No events yet. Press “Add event” to add the first one."));
    state.events.forEach(function (ev, i) {
      var field = function (key, label, placeholder, wide) {
        var inp = el("input", { value: ev[key] || "", placeholder: placeholder, maxLength: key === "details" ? 200 : 100 });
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
    api("events-save", { events: state.events }).then(function (d) {
      state.events = d.events;
      renderEvents();
      toast("Events saved. The website updates within a minute.");
    }).catch(function (e) { toast(friendly(e), true); });
  });

  // Keep enquiries fresh when coming back to the tab
  document.addEventListener("visibilitychange", function () {
    if (!document.hidden && !$("#app").hidden) load().catch(function () {});
  });

  // ---------- Start ----------
  fetch("/api/admin?action=me", { credentials: "same-origin" })
    .then(function (r) { return r.json(); })
    .then(function (me) {
      if (me.admin) start();
      else showLogin(me.passwordSet ? "" : "The admin password has not been set up on Vercel yet.");
    })
    .catch(function () { showLogin("The admin panel can't reach the server. Please check your internet connection."); });
})();
