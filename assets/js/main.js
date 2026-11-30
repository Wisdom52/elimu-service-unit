/* Elimu Service Unit — site behaviour */
(function () {
  "use strict";
  var S = window.SITE || {};
  var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };

  /* ---------- Bind contact details from config.js ---------- */
  $$("[data-bind]").forEach(function (el) {
    var key = el.getAttribute("data-bind");
    if (!S[key]) return;
    el.textContent = S[key];
    if (el.tagName === "A") {
      if (key === "phone") el.href = "tel:" + S.phone.replace(/[^\d+]/g, "");
      if (key === "email") el.href = "mailto:" + S.email;
    }
  });
  $$("[data-href]").forEach(function (el) {
    var key = el.getAttribute("data-href");
    if (key === "phone" && S.phone) el.href = "tel:" + S.phone.replace(/[^\d+]/g, "");
    if (key === "email" && S.email) el.href = "mailto:" + S.email;
    if (key === "whatsapp" && S.whatsapp) el.href = "https://wa.me/" + S.whatsapp;
    if (key === "map" && (S.mapQuery || S.location)) el.href = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(S.mapQuery || S.location);
  });
  $$("[data-social]").forEach(function (el) {
    var url = S.socials && S.socials[el.getAttribute("data-social")];
    if (url) el.href = url;
    else if (el.parentNode) el.parentNode.style.display = "none"; // hide icons with no link
  });
  $$("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });

  /* ---------- Mobile nav ---------- */
  var toggle = $(".nav__toggle"), menu = $(".nav__menu");
  if (toggle && menu) {
    toggle.addEventListener("click", function () {
      var open = menu.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open);
    });
    $$("a", menu).forEach(function (a) {
      a.addEventListener("click", function () { menu.classList.remove("is-open"); toggle.setAttribute("aria-expanded", "false"); });
    });
  }

  /* ---------- Hero background slideshow ---------- */
  var slides = $$(".hero__slide");
  if (slides.length > 1) {
    var dotsWrap = $(".hero__dots"), idx = 0, timer;
    var dots = slides.map(function (_, i) {
      var b = document.createElement("button");
      b.type = "button"; b.setAttribute("aria-label", "Show photo " + (i + 1));
      b.addEventListener("click", function () { go(i); restart(); });
      if (dotsWrap) dotsWrap.appendChild(b);
      return b;
    });
    function go(i) {
      slides[idx].classList.remove("is-active"); dots[idx].classList.remove("is-active");
      idx = (i + slides.length) % slides.length;
      slides[idx].classList.add("is-active"); dots[idx].classList.add("is-active");
    }
    function restart() { clearInterval(timer); timer = setInterval(function () { go(idx + 1); }, 6000); }
    dots[0].classList.add("is-active");
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) restart();
  }

  /* ---------- Testimonials slider ---------- */
  $$(".testimonials").forEach(function (wrap) {
    var track = $(".t-track", wrap);
    if (!track) return;
    function step(dir) {
      var card = $(".t-card", track);
      var w = card ? card.getBoundingClientRect().width + 24 : 300;
      var atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 5;
      if (dir > 0 && atEnd) track.scrollTo({ left: 0 });
      else track.scrollBy({ left: dir * w });
    }
    var prev = $("[data-t-prev]", wrap), next = $("[data-t-next]", wrap);
    if (prev) prev.addEventListener("click", function () { step(-1); });
    if (next) next.addEventListener("click", function () { step(1); });
    var auto = setInterval(function () { step(1); }, 7000);
    wrap.addEventListener("pointerenter", function () { clearInterval(auto); });
  });

  /* ---------- Services: package tabs ---------- */
  var tabs = $$(".packages__tabs [role='tab']");
  function openPackage(id, scroll) {
    var found = false;
    tabs.forEach(function (t) {
      var on = t.getAttribute("aria-controls") === "pkg-" + id;
      if (on) found = true;
      t.setAttribute("aria-selected", on);
      t.tabIndex = on ? 0 : -1;
    });
    if (!found) return;
    $$(".package-panel").forEach(function (p) { p.hidden = p.id !== "pkg-" + id; });
    if (scroll) $("#packages").scrollIntoView({ behavior: "smooth", block: "start" });
  }
  if (tabs.length) {
    tabs.forEach(function (t, i) {
      t.addEventListener("click", function () { openPackage(t.getAttribute("aria-controls").replace("pkg-", ""), false); });
      t.addEventListener("keydown", function (e) {
        var n = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
        if (!n) return;
        var nt = tabs[(i + n + tabs.length) % tabs.length]; nt.click(); nt.focus();
      });
    });
    $$("[data-open-package]").forEach(function (el) {
      el.addEventListener("click", function (e) { e.preventDefault(); openPackage(el.getAttribute("data-open-package"), true); });
    });
    var h = location.hash.replace("#", "");
    if (h) setTimeout(function () { openPackage(h, true); }, 50);
  }

  /* ---------- Contact form ---------- */
  var form = $("#contact-form");
  if (form) {
    var params = new URLSearchParams(location.search);
    var svc = params.get("service"), pkg = params.get("package");
    if (svc && form.service) form.service.value = svc;
    if (pkg && form.message && !form.message.value) form.message.value = "Hi, I'm interested in the " + pkg + " package. ";

    var status = $(".form-status", form);
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!form.checkValidity()) { form.reportValidity(); return; }
      var data = new FormData(form);
      if (data.get("_gotcha")) return; // spam honeypot
      status.className = "form-status";

      if (S.formEndpoint) {
        var btn = $("button[type='submit']", form); btn.disabled = true;
        fetch(S.formEndpoint, { method: "POST", body: data, headers: { Accept: "application/json" } })
          .then(function (r) {
            if (!r.ok) throw new Error();
            form.reset();
            status.textContent = "Thank you! Your message has been sent. We'll get back to you shortly.";
            status.className = "form-status is-ok";
          })
          .catch(function () {
            status.textContent = "Sorry, something went wrong. Please email us directly at " + S.email + ".";
            status.className = "form-status is-err";
          })
          .then(function () { btn.disabled = false; });
      } else {
        var body = "Name: " + data.get("name") + "\nEmail: " + data.get("email") + "\nPhone: " + (data.get("phone") || "-") +
          "\nService: " + data.get("service") + "\nBudget: " + (data.get("budget") || "-") + "\n\n" + data.get("message");
        location.href = "mailto:" + S.email + "?subject=" + encodeURIComponent("Quote request: " + data.get("service")) +
          "&body=" + encodeURIComponent(body);
        status.textContent = "Your email app should open with your message ready to send.";
        status.className = "form-status is-ok";
      }
    });
  }

  /* ---------- Reveal on scroll ---------- */
  var revealEls = $$(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); } });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else revealEls.forEach(function (el) { el.classList.add("is-visible"); });
})();
