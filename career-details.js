/* SkillPath – Career details page (vanilla JavaScript)
   The page reads ?career=<id> from the URL, e.g. career-details.html?career=data-analyst.
   Career text (in data/career-data.js) is general guide information for the frontend demo. Check resource links before final submission. */

/* Career text and learning resources come from data/shared-data.js and data/career-data.js,
   so every page uses the same career information. */
const CAREERS = SkillPathData.careers;
const RESOURCES = SkillPathData.resources;

/* ---------- Data access: swap this for a fetch() to the back end later ---------- */
function getCareer(id) {
  return Promise.resolve(SkillPathData.getCareer(id));   // later: fetch("/api/careers/" + id).then(r => r.ok ? r.json() : null)
}

document.addEventListener("DOMContentLoaded", () => {
  const $ = id => document.getElementById(id);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const chips = (arr, cls = "") => `<div class="chips">${arr.map(x => `<span class="chip ${cls}">${esc(x)}</span>`).join("")}</div>`;
  const list = (arr, cls) => `<ul class="${cls}">${arr.map(x => `<li>${esc(x)}</li>`).join("")}</ul>`;
  const link = id => CAREERS[id] ? `<a class="chip" href="career-details.html?career=${esc(id)}">${CAREERS[id].icon} ${esc(CAREERS[id].title)}</a>` : "";

  /* Each card: [title, icon, wide?, render(career)] */
  const CARDS = [
    ["Career overview", "📖", true, c => `<p>${esc(c.overview)}</p>`],
    ["Main responsibilities", "✅", false, c => list(c.responsibilities, "ticks")],
    ["Required technical skills", "🛠️", false, c => chips(c.technicalSkills)],
    ["Required soft skills", "🤝", false, c => chips(c.softSkills, "green")],
    ["Important programming languages", "⌨️", false, c => chips(c.languages, "blue")],
    ["Tools and technologies", "🧰", false, c => chips(c.tools, "blue")],
    ["Recommended learning topics", "🎯", false, c => list(c.learningTopics, "topics")],
    ["Career development", "📈", false, c => list(c.careerGrowth, "steps")],
    ["Beginner learning resources", "📚", true, c => `<div class="res-grid">${c.resources.filter(k => RESOURCES[k]).map(k => { const r = RESOURCES[k];
        return `<a class="res" href="${esc(r.url)}" target="_blank" rel="noopener noreferrer"><b>${esc(r.name)}</b><span>${esc(r.description)}</span><small>Open resource &rarr;</small></a>`; }).join("")}</div>`],
    ["Related career paths", "🔗", true, c => `<div class="chips">${c.relatedCareers.map(link).join("")}</div>`]
  ];

  function render(id, c) {
    document.title = `${c.title} | SkillPath`;
    $("crumbName").textContent = c.title;
    $("heroBox").innerHTML = `<div class="hero-row"><span class="hero-icon" aria-hidden="true">${c.icon}</span><div>
      <span class="cat-tag">${esc(c.category)}</span><h1>${esc(c.title)}</h1><p>${esc(c.intro)}</p>
      <div class="hero-actions"><a class="btn btn-primary" href="roadmap.html?career=${esc(id)}">Start Learning</a>
      <a class="btn btn-outline" href="recommendations.html">&larr; Back to My Career Matches</a></div></div></div>`;
    $("detailGrid").innerHTML = CARDS.map(([title, ico, wide, fn]) =>
      `<section class="info-card${wide ? " wide" : ""}"><h2><span class="ico" aria-hidden="true">${ico}</span>${title}</h2>${fn(c)}</section>`).join("");
  }

  function showMissing() {
    document.title = "Career not found | SkillPath";
    $("crumbName").textContent = "Not found";
    $("heroBox").innerHTML = "";
    $("detailGrid").hidden = true;
    $("allCareers").innerHTML = Object.keys(CAREERS).map(link).join("");
    $("notFound").hidden = false;
  }

  const id = new URLSearchParams(location.search).get("career") || "";
  getCareer(id).then(c => (c ? render(id, c) : showMissing())).catch(showMissing);
});
