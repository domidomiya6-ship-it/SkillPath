/* SkillPath – Home page script (vanilla JavaScript, no libraries) */
document.addEventListener("DOMContentLoaded", () => {

  /* ---- 1. Mobile menu ---- */
  const toggle = document.getElementById("menuToggle");
  const links = document.getElementById("navLinks");

  function setMenu(open) {
    links.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }
  toggle.addEventListener("click", () => setMenu(!links.classList.contains("open")));
  // Close the menu after choosing a link, or when Escape is pressed
  links.querySelectorAll("a").forEach(a => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });

  /* ---- 2. Smooth scrolling for in-page links (#about, #careers ...) ---- */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener("click", e => {
      const target = document.querySelector(a.getAttribute("href"));
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  /* ---- 3. Subtle scroll animation (cards and steps fade in once) ---- */
  const items = document.querySelectorAll(".card, .steps li");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    items.forEach(el => { el.classList.add("reveal"); observer.observe(el); });
  }

  /* ---- 4. Back-to-top button ---- */
  const toTop = document.getElementById("toTop");
  window.addEventListener("scroll", () => {
    toTop.classList.toggle("show", window.scrollY > 500);
  }, { passive: true });
  toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  /* ---- 5. Footer year ---- */
  document.getElementById("year").textContent = new Date().getFullYear();

  /* ---- 6. Light / dark mode toggle (choice is saved in the browser) ---- */
  const themeBtn = document.getElementById("themeToggle");

  function updateThemeButton() {
    const dark = document.documentElement.getAttribute("data-theme") === "dark";
    themeBtn.textContent = dark ? "\u2600\uFE0F" : "\uD83C\uDF19";
    themeBtn.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
  }

  themeBtn.addEventListener("click", () => {
    const dark = document.documentElement.getAttribute("data-theme") === "dark";
    const next = dark ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try { localStorage.setItem("skillpath-theme", next); } catch (e) {}
    updateThemeButton();
  });

  updateThemeButton();
});
