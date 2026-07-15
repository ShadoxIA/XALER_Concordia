(function () {
  "use strict";

  var data = window.__BRAND__ || {};
  var reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

  var $ = function (sel, scope) { return (scope || document).querySelector(sel); };
  var $$ = function (sel, scope) { return Array.prototype.slice.call((scope || document).querySelectorAll(sel)); };

  function safe(fn, name) {
    try { fn(); } catch (e) { console.warn("[" + name + "] failed:", e); }
  }

  // ------------------------------------------------------------------
  // Splash — double safety net (CSS animation handles the 4.5s fallback)
  // ------------------------------------------------------------------
  function initSplash() {
    var splash = $("[data-splash]");
    if (!splash) return;
    var hide = function () { splash.classList.add("is-out"); };
    if (document.readyState === "complete") {
      setTimeout(hide, 500);
    } else {
      window.addEventListener("load", function () { setTimeout(hide, 350); });
    }
    setTimeout(hide, 3500);
  }

  // ------------------------------------------------------------------
  // Nav — scroll state + mobile menu
  // ------------------------------------------------------------------
  function initNav() {
    var nav = $("[data-nav]");
    if (nav) {
      var onScroll = function () {
        if (window.scrollY > 20) nav.classList.add("is-scrolled");
        else nav.classList.remove("is-scrolled");
      };
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
    }

    var menu = $("[data-mobile-menu]");
    var openBtn = $("[data-menu-open]");
    var closeBtn = $("[data-menu-close]");
    if (!menu || !openBtn) return;

    var open = function () {
      menu.classList.add("is-open");
      openBtn.setAttribute("aria-expanded", "true");
      document.body.style.overflow = "hidden";
    };
    var close = function () {
      menu.classList.remove("is-open");
      openBtn.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
    };
    openBtn.addEventListener("click", open);
    if (closeBtn) closeBtn.addEventListener("click", close);
    $$("[data-menu-link]", menu).forEach(function (a) {
      a.addEventListener("click", close);
    });
  }

  // ------------------------------------------------------------------
  // Smooth scroll for in-page anchors (native — no Lenis, see gotcha B.1.4)
  // ------------------------------------------------------------------
  function setupSmoothScroll() {
    document.addEventListener("click", function (e) {
      var a = e.target.closest && e.target.closest('a[href^="#"]');
      if (!a) return;
      var id = a.getAttribute("href");
      if (!id || id === "#") return;
      var el = document.querySelector(id);
      if (!el) return;
      e.preventDefault();
      var navOffset = 80;
      window.scrollTo({
        top: el.getBoundingClientRect().top + window.scrollY - navOffset,
        behavior: reduced ? "auto" : "smooth"
      });
    });
  }

  // ------------------------------------------------------------------
  // Reveal on scroll — low threshold + 6s safety net (gotcha A.8)
  // ------------------------------------------------------------------
  function initReveals() {
    var items = $$(".reveal");
    if (!items.length) return;

    if (!("IntersectionObserver" in window)) {
      items.forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.02, rootMargin: "0px 0px -2% 0px" });

    items.forEach(function (el) { io.observe(el); });

    setTimeout(function () {
      items.forEach(function (el) {
        if (!el.classList.contains("is-visible") && el.getBoundingClientRect().top < window.innerHeight) {
          el.classList.add("is-visible");
        }
      });
    }, 6000);
  }

  // ------------------------------------------------------------------
  // FAQ accordion
  // ------------------------------------------------------------------
  function initFaq() {
    var items = $$("[data-faq]");
    items.forEach(function (item) {
      var btn = $("[data-faq-btn]", item);
      var panel = $("[data-faq-panel]", item);
      if (!btn || !panel) return;
      btn.addEventListener("click", function () {
        var isOpen = item.classList.contains("is-open");
        items.forEach(function (other) {
          other.classList.remove("is-open");
          var otherBtn = $("[data-faq-btn]", other);
          var otherPanel = $("[data-faq-panel]", other);
          if (otherBtn) otherBtn.setAttribute("aria-expanded", "false");
          if (otherPanel) otherPanel.style.maxHeight = null;
        });
        if (!isOpen) {
          item.classList.add("is-open");
          btn.setAttribute("aria-expanded", "true");
          panel.style.maxHeight = panel.scrollHeight + "px";
        }
      });
    });
  }

  // ------------------------------------------------------------------
  // WhatsApp deep links — prefilled messages per CTA context
  // ------------------------------------------------------------------
  function initWhatsapp() {
    var messages = (data && data.whatsappMessages) || {};
    var phone = (data && data.contact && data.contact.whatsapp) || "5493454330995";
    $$("[data-wa]").forEach(function (el) {
      var key = el.getAttribute("data-wa");
      var msg = messages[key] || messages.general || "Hola! Quiero consultar por Xaler.";
      el.setAttribute("href", "https://wa.me/" + phone + "?text=" + encodeURIComponent(msg));
    });
  }

  // ------------------------------------------------------------------
  // Highlight today's row in the hours table
  // ------------------------------------------------------------------
  function initHoursHighlight() {
    var table = $(".hours-table");
    if (!table) return;
    var dayIdx = new Date().getDay(); // 0 = Sunday
    var isOpenDay = dayIdx >= 1 && dayIdx <= 6;
    var rows = $$("tr", table);
    if (!rows.length) return;
    var targetRow = isOpenDay ? rows[0] : rows[1];
    if (targetRow) targetRow.classList.add("is-today");
  }

  // ------------------------------------------------------------------
  // GSAP-dependent polish — hero parallax on media frame (subtle, functional)
  // ------------------------------------------------------------------
  function initHeroParallax() {
    if (!window.gsap) return;
    var frame = $(".hero-media-frame img");
    if (!frame) return;
    gsap.fromTo(frame, { y: -18 }, {
      y: 18,
      ease: "none",
      scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true }
    });
  }

  function boot() {
    safe(initSplash, "initSplash");
    safe(initNav, "initNav");
    safe(setupSmoothScroll, "setupSmoothScroll");
    safe(initReveals, "initReveals");
    safe(initFaq, "initFaq");
    safe(initWhatsapp, "initWhatsapp");
    safe(initHoursHighlight, "initHoursHighlight");

    if (window.gsap && window.ScrollTrigger) {
      try { gsap.registerPlugin(ScrollTrigger); } catch (_) {}
      safe(initHeroParallax, "initHeroParallax");
    }

    document.documentElement.classList.add("is-ready");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
