/* ==========================================================
   careers.js: Page 03 (Career Paths)
   Builds the career cards and adds search, filter and sort.
   Loads AFTER script.js (which handles the menu and theme toggle).
   ========================================================== */

document.addEventListener("DOMContentLoaded", () => {

  /* Show a return link when a logged-in student arrives from the dashboard */
  const backLink = document.getElementById("backToDash");
  if (backLink) {
    try {
      const me = JSON.parse(localStorage.getItem("skillpath-sample-profile") || "null");
      if (me && (me.fullName || me.email)) backLink.hidden = false;
    } catch (e) {}
  }

  /* ---- Career data: comes from data/career-data.js (shared by every page) ----
     The card text, skills and tools are the Career Paths wording (pageText.careersCard). */
  const careers = SkillPathData.listCareers().map(c => ({
    id: c.id, title: c.title, category: c.category, icon: c.icon,
    description: c.pageText.careersCard.summary,
    skills: c.pageText.careersCard.skills,
    tools: c.pageText.careersCard.tools
  }));

  /* ---- Element references ---- */
  const grid = document.getElementById("careerGrid");
  const searchInput = document.getElementById("careerSearch");
  const categorySelect = document.getElementById("categoryFilter");
  const sortSelect = document.getElementById("sortSelect");
  const resetBtn = document.getElementById("resetBtn");
  const statusEl = document.getElementById("resultStatus");
  const emptyEl = document.getElementById("emptyState");

  /* ---- Helpers ---- */
  // Cards are built from the data above, so text is escaped before it is inserted.
  function esc(text) {
    const d = document.createElement("div");
    d.textContent = text;
    return d.innerHTML;
  }

  function pills(list, cls) {
    return list.map(item => `<li class="cp-pill ${cls}">${esc(item)}</li>`).join("");
  }

  function detailsUrl(career) {
    return "career-details.html?career=" + encodeURIComponent(career.id);
  }

  function cardHTML(c) {
    return `
      <article class="cp-card cp-in" tabindex="0" data-id="${c.id}" aria-label="${esc(c.title)}">
        <div class="cp-card-head">
          <div class="cp-icon" aria-hidden="true">${c.icon}</div>
          <div>
            <p class="cp-category">${esc(c.category)}</p>
            <h3>${esc(c.title)}</h3>
          </div>
        </div>
        <p class="cp-desc">${esc(c.description)}</p>
        <div>
          <p class="cp-label">Required technical skills</p>
          <ul class="cp-pills" style="list-style:none;padding:0;margin:0">${pills(c.skills, "skill")}</ul>
        </div>
        <div>
          <p class="cp-label">Tools &amp; technologies</p>
          <ul class="cp-pills" style="list-style:none;padding:0;margin:0">${pills(c.tools, "tool")}</ul>
        </div>
        <span class="cp-spacer"></span>
        <a href="${detailsUrl(c)}" class="btn btn-primary">View Details</a>
      </article>`;
  }

  /* ---- Filter + sort + render ---- */
  function getVisibleCareers() {
    const query = searchInput.value.trim().toLowerCase();
    const category = categorySelect.value;

    let list = careers.filter(c =>
      c.title.toLowerCase().includes(query) &&
      (category === "all" || c.category === category)
    );

    switch (sortSelect.value) {
      case "az":       list.sort((a, b) => a.title.localeCompare(b.title)); break;
      case "za":       list.sort((a, b) => b.title.localeCompare(a.title)); break;
      case "skills":   list.sort((a, b) => b.skills.length - a.skills.length || a.title.localeCompare(b.title)); break;
      case "category": list.sort((a, b) => a.category.localeCompare(b.category) || a.title.localeCompare(b.title)); break;
      default:         break; // keep the original order
    }
    return list;
  }

  function render() {
    const list = getVisibleCareers();
    grid.innerHTML = list.map(cardHTML).join("");
    emptyEl.hidden = list.length > 0;
    statusEl.textContent = `Showing ${list.length} of ${careers.length} careers`;
  }

  /* ---- Events ---- */
  searchInput.addEventListener("input", render);
  categorySelect.addEventListener("change", render);
  sortSelect.addEventListener("change", render);

  resetBtn.addEventListener("click", () => {
    searchInput.value = "";
    categorySelect.value = "all";
    sortSelect.value = "default";
    render();
    searchInput.focus();
  });

  // Interactive cards: clicking anywhere on a card (or pressing Enter on it) opens its details page.
  grid.addEventListener("click", e => {
    if (e.target.closest("a")) return; // the View Details link works on its own
    const card = e.target.closest(".cp-card");
    if (card) window.location.href = "career-details.html?career=" + encodeURIComponent(card.dataset.id);
  });

  grid.addEventListener("keydown", e => {
    if (e.key === "Enter" && e.target.classList.contains("cp-card")) {
      window.location.href = "career-details.html?career=" + encodeURIComponent(e.target.dataset.id);
    }
  });

  render();
});
