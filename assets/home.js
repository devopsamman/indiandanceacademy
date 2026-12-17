/* YD Indian Music Academy: home page behaviour */
(function () {
  var root = document.documentElement;

  // Header turns solid once the page scrolls
  var header = document.querySelector(".site-header");
  function onScroll() { header.classList.toggle("is-scrolled", window.scrollY > 40); }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  // Full-screen menu
  var menuBtn = document.querySelector(".menu-btn");
  var menu = document.getElementById("site-menu");
  var menuClose = menu.querySelector(".menu__close");
  function openMenu() {
    menu.hidden = false;
    requestAnimationFrame(function () { menu.classList.add("is-open"); });
    menuBtn.setAttribute("aria-expanded", "true");
    root.style.overflow = "hidden";
    menuClose.focus();
  }
  function closeMenu(returnFocus) {
    menu.classList.remove("is-open");
    menuBtn.setAttribute("aria-expanded", "false");
    root.style.overflow = "";
    setTimeout(function () { menu.hidden = true; }, 250);
    if (returnFocus) menuBtn.focus();
  }
  menuBtn.addEventListener("click", openMenu);
  menuClose.addEventListener("click", function () { closeMenu(true); });
  menu.addEventListener("click", function (e) { if (e.target.closest("a")) closeMenu(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !menu.hidden) closeMenu(true); });

  // Background music (off until the visitor turns it on)
  var soundBtn = document.querySelector(".sound-toggle");
  var audio = null;
  function setSound(on) {
    soundBtn.setAttribute("aria-pressed", on ? "true" : "false");
    soundBtn.querySelector(".label").textContent = on ? "Sound on" : "Sound off";
    soundBtn.setAttribute("aria-label", on ? "Turn background music off" : "Turn background music on");
  }
  soundBtn.addEventListener("click", function () {
    if (!audio) { audio = new Audio("/media/academy-ambience.mp3"); audio.loop = true; audio.volume = 0.35; }
    if (audio.paused) {
      setSound(true);
      var p = audio.play();
      if (p && p.catch) p.catch(function () { setSound(false); });
    } else { audio.pause(); setSound(false); }
  });

  // Performance videos: one at a time, and they pause the background music
  var videos = Array.prototype.slice.call(document.querySelectorAll(".reel video"));
  videos.forEach(function (v) {
    v.addEventListener("play", function () {
      videos.forEach(function (o) { if (o !== v) o.pause(); });
      if (audio && !audio.paused) { audio.pause(); setSound(false); }
    });
  });

  // Film-strip arrows
  var reel = document.querySelector(".reel");
  document.querySelectorAll("[data-reel]").forEach(function (b) {
    b.addEventListener("click", function () {
      reel.scrollBy({ left: (b.getAttribute("data-reel") === "next" ? 1 : -1) * reel.clientWidth * 0.8, behavior: "smooth" });
    });
  });
})();
