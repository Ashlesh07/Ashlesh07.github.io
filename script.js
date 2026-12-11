/* ============================================================
   Ashlesh Gavas — Portfolio interactions
   1. Live clock (IST)   2. Copy link   3. Mobile nav
   4. Appear-on-scroll (Framer-style spring fade)
   ============================================================ */

(function () {
  "use strict";

  /* ---------- 1. Live clock ---------- */
  var clock = document.getElementById("clock");
  function tick() {
    if (!clock) return;
    try {
      clock.textContent = new Intl.DateTimeFormat("en-US", {
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
        timeZone: "Asia/Kolkata"
      }).format(new Date());
    } catch (e) {
      clock.textContent = new Date().toLocaleTimeString([], {
        hour: "numeric",
        minute: "2-digit"
      });
    }
  }
  tick();
  setInterval(tick, 10000);

  /* ---------- 2. Copy link ---------- */
  var copyBtn = document.getElementById("copyBtn");
  var copyLabel = document.getElementById("copyLabel");
  if (copyBtn) {
    copyBtn.addEventListener("click", function () {
      var url = location.href;
      var done = function () {
        copyLabel.textContent = "Copied!";
        setTimeout(function () {
          copyLabel.textContent = "Copy link";
        }, 1600);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(done, done);
      } else {
        var ta = document.createElement("textarea");
        ta.value = url;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand("copy"); } catch (e) {}
        document.body.removeChild(ta);
        done();
      }
    });
  }

  /* ---------- 3. Mobile nav ---------- */
  var menuBtn = document.getElementById("menuBtn");
  var sidebar = document.getElementById("sidebar");
  if (menuBtn && sidebar) {
    menuBtn.addEventListener("click", function () {
      var open = sidebar.classList.toggle("is-open");
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    // close after navigating (single-page anchors)
    sidebar.addEventListener("click", function (e) {
      if (e.target.closest("a") && sidebar.classList.contains("is-open")) {
        sidebar.classList.remove("is-open");
        menuBtn.setAttribute("aria-expanded", "false");
      }
    });
    // reset when resizing past the mobile breakpoint
    window.addEventListener("resize", function () {
      if (window.innerWidth > 809.98 && sidebar.classList.contains("is-open")) {
        sidebar.classList.remove("is-open");
        menuBtn.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* ---------- 4. Autoplay videos (muted) ---------- */
  document.querySelectorAll("video[autoplay]").forEach(function (v) {
    v.muted = true;
    v.defaultMuted = true;
    var p = v.play();
    if (p && p.catch) p.catch(function () {});
  });

  /* ---------- 5. Copy to clipboard (data-copy) ---------- */
  function copyText(value) {
    return new Promise(function (resolve, reject) {
      var fallback = function () {
        try {
          var ta = document.createElement("textarea");
          ta.value = value;
          ta.style.position = "fixed";
          ta.style.opacity = "0";
          document.body.appendChild(ta);
          ta.select();
          var ok = document.execCommand("copy");
          document.body.removeChild(ta);
          ok ? resolve() : reject(new Error("copy rejected"));
        } catch (e) {
          reject(e);
        }
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(value).then(resolve, fallback);
      } else {
        fallback();
      }
    });
  }

  document.querySelectorAll("[data-copy]").forEach(function (el) {
    el.addEventListener("click", function (e) {
      e.preventDefault();
      var value = el.getAttribute("data-copy");
      var label =
        el.querySelector("[data-copy-label]") ||
        el.querySelector("span:not([class])") ||
        null;
      var original = label ? label.textContent : null;
      var flash = function (text) {
        if (!label) return;
        label.textContent = text;
        clearTimeout(el._copyTimer);
        el._copyTimer = setTimeout(function () {
          label.textContent = original;
        }, 1600);
      };
      copyText(value).then(
        function () { flash("Copied!"); },
        function () { flash("Copy failed"); }
      );
    });
  });

  /* ---------- 6. Appear on scroll ---------- */
  var reveals = document.querySelectorAll(".reveal");
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reduced || !("IntersectionObserver" in window)) {
    reveals.forEach(function (el) { el.classList.add("is-in"); });
  } else {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0 }
    );
    reveals.forEach(function (el) { io.observe(el); });
  }
})();
