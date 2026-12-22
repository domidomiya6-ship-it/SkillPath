/* SkillPath – shared dashboard shell script (vanilla JavaScript)
   Sidebar menu list, sidebar drawer, light/dark toggle and small helpers.
   Load this BEFORE the page's own script on every dashboard page. */

/* Helper available to page scripts: "Sample Student" -> "SS" */
window.SkillPath = {
  initials(name) {
    return String(name).trim().split(/\s+/).slice(0, 2)
      .map(w => w.charAt(0).toUpperCase()).join("");
  }
};

/* ---------- Sidebar menu: ONE list used by every student page ----------
   To add, rename or reorder a menu item, change it here only.
   Each page marks itself with <body data-page="file-name.html"> so the right link is highlighted.
   [ link, icon, label ] */
const SIDE_MENU = {
  main: [
    [ "dashboard.html", "&#8962;", "Dashboard" ],
    [ "#heading", "", "Stage 1 \u00b7 Discover yourself" ],
    [ "discover-skills.html", "&#10003;", "1 \u00b7 Find My Skills" ],
    [ "#heading", "", "Stage 2 \u00b7 Discover careers" ],
    [ "recommendations.html", "&#9734;", "2 \u00b7 My Career Matches" ],
    [ "careers.html", "&#128218;", "Explore All Careers (optional)" ],
    [ "#heading", "", "Stage 3 \u00b7 Develop yourself" ],
    [ "roadmap.html", "&#10148;", "3 \u00b7 Learn Roadmap" ],
    [ "assignments.html", "&#9998;", "4 \u00b7 Practice Projects" ]
  ],
  account: [
    ["profile.html", "&#128100;", "My Profile"],
    ["settings.html", "&#9881;", "Settings"],
    ["help.html", "?", "Help & Support"],
    ["login.html", "&#8617;", "Logout"]
  ]
};

/* Runs straight away (this script is at the end of <body>), so the menu is drawn before the page is shown */
(function renderSideMenu() {
  const current = document.body.getAttribute("data-page") || location.pathname.split("/").pop();
  document.querySelectorAll("[data-side-menu]").forEach(nav => {
    (SIDE_MENU[nav.getAttribute("data-side-menu")] || []).forEach(([href, icon, label, tag]) => {
      if (href === "#heading") {                  // a group title such as "Stage 1 · Find my skills"
        const h = document.createElement("p");
        h.className = "side-heading";
        h.textContent = label;
        nav.appendChild(h);
        return;
      }
      const a = document.createElement("a");
      a.href = href;
      const ico = document.createElement("span");
      ico.className = "ico";
      ico.setAttribute("aria-hidden", "true");
      ico.innerHTML = icon;                       // icon is a fixed HTML entity from the list above
      a.append(ico, label);                       // label is added as plain text
      if (tag) {                                  // small note, e.g. "sample data" while a page still uses demo numbers
        const t = document.createElement("small");
        t.className = "side-tag";
        t.textContent = tag;
        a.appendChild(t);
      }
      if (href === current) { a.className = "active"; a.setAttribute("aria-current", "page"); }
      nav.appendChild(a);
    });
  });
})();

document.addEventListener("DOMContentLoaded", () => {

  /* ---- 0. Show the student's own name (and saved photo) in the top bar ---- */
  try {
    const me = JSON.parse(localStorage.getItem("skillpath-sample-profile") || "null");
    if (me && me.photo && /^data:image\//.test(me.photo)) {
      document.querySelectorAll(".topbar .mini-avatar").forEach(el => {
        el.style.backgroundImage = `url("${me.photo}")`;
        el.style.backgroundSize = "cover";
        el.style.backgroundPosition = "center";
        el.textContent = "";
      });
    }
    if (me && me.fullName) {
      document.querySelectorAll(".topbar .mini-avatar").forEach(el => { if (!el.style.backgroundImage) el.textContent = window.SkillPath.initials(me.fullName); });
      document.querySelectorAll(".topbar .user-name").forEach(el => { el.textContent = me.fullName.trim().split(/\s+/)[0]; });
    }
  } catch (e) { /* keep the default chip */ }

  /* ---- 1. Sidebar drawer (mobile / tablet) ---- */
  const sidebar = document.getElementById("sidebar");
  const toggle = document.getElementById("sideToggle");
  const scrim = document.getElementById("scrim");

  function setSidebar(open) {
    sidebar.classList.toggle("open", open);
    scrim.classList.toggle("show", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close sidebar" : "Open sidebar");
  }
  toggle.addEventListener("click", () => setSidebar(!sidebar.classList.contains("open")));
  scrim.addEventListener("click", () => setSidebar(false));
  document.addEventListener("keydown", e => { if (e.key === "Escape") setSidebar(false); });

  /* ---- 2. Light / dark mode (same saved choice as the public pages) ---- */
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


/* ================= Guided route: "which page do I go to next?" =================
   Shows a 4-step route at the top of each student page and a "What to do next" card at the bottom.
   To change the order, edit FLOW below only. Everything is read from this browser (localStorage). */
const FLOW = [
  { page: "discover-skills.html",  title: "Find My Skills",     what: "Try the 5 activities for a career, then take the IT Knowledge Check." },
  { page: "recommendations.html",  title: "My Career Matches",  what: "See which careers may suit you, based on your own work." },
  { page: "roadmap.html",          title: "Learn Roadmap",      what: "Choose one career and follow its learning stages." },
  { page: "assignments.html",      title: "Practice Projects",  what: "Build mini-projects to practise and prove the skills." }
];

window.SkillPathFlow = (function () {
  const rd = (k, f) => { try { const v = JSON.parse(localStorage.getItem(k)); return v === null || v === undefined ? f : v; } catch (e) { return f; } };
  const isObj = v => v && typeof v === "object" && !Array.isArray(v);
  function discover() {                         // how far the student is in Step 1
    const store = rd("skillpath-discover-careers-v1", {});
    let best = 0;
    if (isObj(store)) Object.keys(store).forEach(id => {
      const w = store[id]; if (!isObj(w)) return;
      const n = Object.keys(w).filter(m => m !== "qa" && isObj(w[m]) && w[m].done).length;
      if (n > best) best = n;
    });
    const know = rd("skillpath-it-knowledge-check-v1", {});
    const k = isObj(know) ? Object.keys(know).length : 0;
    return { activities: Math.min(best, 5), knowledge: Math.min(k, 10), complete: best >= 5 && k >= 10, started: best > 0 || k > 0 };
  }
  const visited = () => rd("skillpath-flow-visited", {});
  function markVisited(page) { const v = visited(); if (!v[page]) { v[page] = true; try { localStorage.setItem("skillpath-flow-visited", JSON.stringify(v)); } catch (e) {} } }
  function isDone(page) { return page === "discover-skills.html" ? discover().complete : !!visited()[page]; }
  function nextPage(page) {                      // the page to open after this one
    const i = FLOW.findIndex(f => f.page === page);
    return i >= 0 && i < FLOW.length - 1 ? FLOW[i + 1] : null;
  }
  return { FLOW, discover, isDone, markVisited, nextPage };
})();

document.addEventListener("DOMContentLoaded", () => {
  const F = window.SkillPathFlow;
  const page = document.body.getAttribute("data-page");
  const idx = F.FLOW.findIndex(f => f.page === page);
  const main = document.getElementById("main");
  if (idx < 0 || !main) return;
  const isKC = /skill-knowledge-check|skill-discovery-session/.test(location.pathname);
  if (isKC) return;
  const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html !== undefined) e.innerHTML = html; return e; };

  /* ---- Route strip at the top ---- */
  const strip = el("nav", "flow-strip");
  strip.setAttribute("aria-label", "Your SkillPath route");
  function drawStrip() {
    strip.innerHTML = `<p class="flow-strip-title"><strong>Your route</strong> &middot; follow these 4 steps in order. You are on step ${idx + 1}.</p><ol class="flow-steps">` +
      F.FLOW.map((f, i) => {
        const state = i === idx ? "current" : F.isDone(f.page) ? "done" : "todo";
        const mark = state === "done" ? "&#10003;" : i + 1;
        return `<li class="flow-step ${state}"><a href="${f.page}"${state === "current" ? ' aria-current="step"' : ""}><span class="flow-num">${mark}</span><span class="flow-text"><b>${f.title}</b><small>${f.what}</small></span></a></li>`;
      }).join("") + `</ol>`;
  }
  drawStrip();
  main.insertBefore(strip, main.firstChild);
  if (idx > 0) F.markVisited(page);

  /* ---- "What to do next" card at the bottom ---- */
  const card = el("section", "flow-next");
  card.setAttribute("aria-labelledby", "flowNextTitle");
  main.appendChild(card);
  const careerParam = () => { try { const c = localStorage.getItem("skillpath-selected-career"); return c ? "?career=" + encodeURIComponent(c) : ""; } catch (e) { return ""; } };

  function drawNext() {
    drawStrip();
    const next = F.nextPage(page);
    const prev = idx > 0 ? F.FLOW[idx - 1] : null;
    let body = "", cta = "", hint = "";

    if (page === "discover-skills.html") {
      const d = F.discover();
      body = `<p>Before you move on, check that you have done these:</p><ul class="flow-check">
        <li class="${d.activities >= 5 ? "ok" : ""}"><span>${d.activities >= 5 ? "&#10003;" : "&#9675;"}</span> The 5 activities for at least one career <em>(${d.activities} of 5 done)</em></li>
        <li class="${d.knowledge >= 10 ? "ok" : ""}"><span>${d.knowledge >= 10 ? "&#10003;" : "&#9675;"}</span> The IT Knowledge Check <em>(${d.knowledge} of 10 answered)</em></li></ul>`;
      cta = d.complete ? "Step 1 finished. Next: see my career matches &rarr;" : "Skip ahead to my career matches &rarr;";
      hint = d.complete ? "SkillPath will now show which careers may suit you." : "You can skip ahead and come back at any time. Your work is saved.";
    } else if (page === "recommendations.html") {
      body = `<p>Read what your saved work shows for each career. Careers you have not tried yet remain open to explore. Choose <strong>one career</strong> you like, press its <strong>Roadmap</strong> button, or continue below with your last chosen career.</p>`;
      cta = "Next: open the Learn Roadmap &rarr;";
      hint = "Not sure yet? You can go back to Find My Skills and try another career.";
    } else if (page === "roadmap.html") {
      body = `<p>Follow the learning stages for your chosen career. When you want to practise what you learned, build a mini-project.</p>`;
      cta = "Next: do the Practice Projects &rarr;";
      hint = "The Practice Projects open for the same career you chose here.";
    } else {
      body = `<p>You are on the last step. Keep building projects, then repeat the route for another career if you like.</p>`;
    }

    const nextHref = next ? ((next.page === "assignments.html" || next.page === "roadmap.html") ? next.page + careerParam() : next.page) : "";
    card.innerHTML = `<span class="flow-kicker">STEP ${idx + 1} OF ${F.FLOW.length} &middot; WHAT TO DO NEXT</span><h2 id="flowNextTitle">${next ? "Where do I go after this page?" : "You reached the last step"}</h2>${body}
      <div class="flow-actions">${next ? `<a class="flow-primary" href="${nextHref}">${cta}</a>` : `<a class="flow-primary" href="roadmap.html${careerParam()}">Back to my Learn Roadmap</a>`}
      ${prev ? `<a class="flow-secondary" href="${prev.page}">&larr; Back to step ${idx}: ${prev.title}</a>` : ""}</div>${hint ? `<p class="flow-hint">${hint}</p>` : ""}`;
  }
  drawNext();
  window.addEventListener("skillpath:progress", drawNext);
  window.addEventListener("pageshow", drawNext);
  window.addEventListener("storage", drawNext);
  document.addEventListener("change", e => { if (e.target && e.target.id === "careerSelect") setTimeout(drawNext, 50); });
});
