/* SkillPath – Global Animation & Micro-Interaction Controller (all 19 pages)
   Vanilla JS, zero dependencies, respects prefers-reduced-motion. */
(function () {
  "use strict";

  if (typeof window === "undefined" || typeof document === "undefined") return;
  if (window.__skillpathAnimationsLoaded) return;
  window.__skillpathAnimationsLoaded = true;

  const REDUCED = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (REDUCED) return;

  const REVEAL_SELECTORS = [
    ".card",
    ".steps li",
    ".panel",
    ".flow-step",
    ".flow-next",
    ".career-card",
    ".rec-card",
    ".stat-card",
    ".stage-card",
    ".task-card",
    ".method-card",
    ".ds-card",
    ".info-card",
    ".profile-card",
    ".help-card",
    ".faq-item",
    ".story-quote",
    ".journey-progress",
    ".jp-grid > li",
    ".journey-step",
    ".cp-card",
    ".as-progress",
    ".ca-task",
    ".tile",
    ".stage",
    ".stage-project",
    ".theme-card",
    ".contact-card"
  ].join(",");

  document.documentElement.classList.add("sp-anim-ready");

  /* ---- 1. Top reading scroll progress bar + sticky header elevation ---- */
  function initScrollEffects() {
    const bar = document.createElement("div");
    bar.className = "sp-scroll-progress";
    bar.setAttribute("aria-hidden", "true");
    document.body.appendChild(bar);

    let ticking = false;
    function update() {
      ticking = false;
      const doc = document.documentElement;
      const max = Math.max(1, doc.scrollHeight - window.innerHeight);
      const ratio = Math.min(1, Math.max(0, window.scrollY / max));
      bar.style.transform = `scaleX(${doc.scrollHeight > window.innerHeight + 60 ? ratio : 0})`;
      const scrolled = window.scrollY > 12;
      document.querySelectorAll(".navbar, .topbar").forEach(el => {
        el.classList.toggle("sp-scrolled", scrolled);
      });
    }

    window.addEventListener("scroll", () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    }, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    update();
  }

  /* ---- 2. Staggered Scroll Reveal (handles initial + dynamically rendered DOM) ---- */
  const seen = new WeakSet();
  let io = null;

  function revealNow(el) {
    el.classList.add("sp-in");
    if (io) io.unobserve(el);
  }

  function observeElements(root) {
    const scope = root && root.querySelectorAll ? root : document;
    const nodes = scope.querySelectorAll(REVEAL_SELECTORS);
    const parentCounts = new Map();

    nodes.forEach(el => {
      if (seen.has(el)) return;
      if (el.closest(".lang-switcher")) return;
      seen.add(el);

      const parent = el.parentElement || document.body;
      const idx = parentCounts.get(parent) || 0;
      parentCounts.set(parent, idx + 1);

      el.classList.add("sp-reveal");
      el.style.setProperty("--sp-delay", `${Math.min(idx, 6) * 55}ms`);

      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.96 && rect.bottom > 0) {
        window.requestAnimationFrame(() => revealNow(el));
      } else if (io) {
        io.observe(el);
      } else {
        revealNow(el);
      }
    });
  }

  function initScrollReveal() {
    if ("IntersectionObserver" in window) {
      io = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) revealNow(entry.target);
        });
      }, { threshold: 0.08, rootMargin: "0px 0px -24px 0px" });
    }

    observeElements(document);

    // Watch for dynamically rendered cards (career lists, roadmap stages, tasks, evaluations)
    if ("MutationObserver" in window && document.body) {
      let mutTimer = null;
      const mo = new MutationObserver(() => {
        clearTimeout(mutTimer);
        mutTimer = setTimeout(() => observeElements(document), 90);
      });
      mo.observe(document.body, { childList: true, subtree: true });
    }

    // Safety net: ensure nothing stays hidden after scroll settle on short/unusual viewports
    window.addEventListener("load", () => {
      setTimeout(() => {
        document.querySelectorAll(".sp-reveal:not(.sp-in)").forEach(el => {
          const r = el.getBoundingClientRect();
          if (r.top < window.innerHeight + 120) revealNow(el);
        });
      }, 450);
    });
  }

  /* ---- 3. Button click ripple feedback ---- */
  function initRipples() {
    document.addEventListener("pointerdown", e => {
      const target = e.target && e.target.closest ? e.target.closest(".btn-primary, .btn-light, .flow-primary, .journey-primary, .to-top") : null;
      if (!target) return;
      const rect = target.getBoundingClientRect();
      const dot = document.createElement("span");
      dot.className = "sp-ripple-dot";
      dot.style.left = `${e.clientX - rect.left}px`;
      dot.style.top = `${e.clientY - rect.top}px`;
      target.appendChild(dot);
      setTimeout(() => dot.remove(), 600);
    }, { passive: true });
  }

  /* ---- 4. Theme toggle pop + language switch gentle crossfade ---- */
  function initControlPolish() {
    document.addEventListener("click", e => {
      const btn = e.target && e.target.closest ? e.target.closest("#themeToggle, .theme-toggle") : null;
      if (!btn) return;
      btn.classList.remove("sp-pop");
      void btn.offsetWidth;
      btn.classList.add("sp-pop");
    });

    window.addEventListener("skillpath:langchange", () => {
      document.documentElement.classList.remove("sp-lang-swap");
      void document.documentElement.offsetWidth;
      document.documentElement.classList.add("sp-lang-swap");
      setTimeout(() => document.documentElement.classList.remove("sp-lang-swap"), 340);
    });
  }

  /* ---- 5. Subtle count-up for standalone pure-numeric stat badges ---- */
  function initCounters() {
    const candidates = document.querySelectorAll(".stat-value, .stat-num, .kpi-value");
    candidates.forEach(el => {
      const raw = (el.textContent || "").trim();
      const match = raw.match(/^(\d{1,4})(%?)$/);
      if (!match) return;
      const end = Number(match[1]);
      const suffix = match[2];
      if (!Number.isFinite(end) || end === 0) return;

      const startTime = performance.now();
      const duration = 680;
      function frame(now) {
        const p = Math.min(1, (now - startTime) / duration);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = `${Math.round(end * eased)}${suffix}`;
        if (p < 1) window.requestAnimationFrame(frame);
        else el.textContent = raw;
      }
      window.requestAnimationFrame(frame);
    });
  }

  function boot() {
    initScrollEffects();
    initScrollReveal();
    initRipples();
    initControlPolish();
    initCounters();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
