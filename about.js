/* SkillPath – About page script (vanilla JavaScript)
   Shared features (menu, theme toggle, back-to-top) are in script.js */
document.addEventListener("DOMContentLoaded", () => {

  /* ---- 1. Tabs: Skill assessment / Career interest assessment ---- */
  const tabs = Array.from(document.querySelectorAll(".tab"));

  function selectTab(tab) {
    tabs.forEach(t => {
      const active = t === tab;
      t.classList.toggle("active", active);
      t.setAttribute("aria-selected", String(active));
      t.tabIndex = active ? 0 : -1;
      document.getElementById(t.getAttribute("aria-controls")).hidden = !active;
    });
  }

  tabs.forEach((tab, i) => {
    tab.addEventListener("click", () => selectTab(tab));
    // Keyboard support: arrow keys move between tabs
    tab.addEventListener("keydown", e => {
      let next = null;
      if (e.key === "ArrowRight") next = tabs[(i + 1) % tabs.length];
      if (e.key === "ArrowLeft") next = tabs[(i - 1 + tabs.length) % tabs.length];
      if (next) { e.preventDefault(); selectTab(next); next.focus(); }
    });
  });

  /* ---- 2. Accordion: development approach (one panel open at a time) ---- */
  const buttons = document.querySelectorAll(".acc-btn");

  buttons.forEach(btn => {
    btn.addEventListener("click", () => {
      const opening = btn.getAttribute("aria-expanded") !== "true";
      buttons.forEach(b => {
        b.setAttribute("aria-expanded", "false");
        document.getElementById(b.getAttribute("aria-controls")).hidden = true;
      });
      if (opening) {
        btn.setAttribute("aria-expanded", "true");
        document.getElementById(btn.getAttribute("aria-controls")).hidden = false;
      }
    });
  });
});
