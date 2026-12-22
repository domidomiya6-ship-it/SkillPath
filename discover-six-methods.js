/* SkillPath – Discover My Skills page script (vanilla JavaScript, no libraries)

   What this page does (Option A – career selector):
   - The student chooses ANY of the eight IT careers from the selector at the top.
   - The five discovery methods show activities for the selected career.
     (The activities are read from data/assignments-content.js. This file is only READ here.)
   - The sixth method, the IT Knowledge Check, is general Q&A and is the same for every career.
   - Notes and "completed" ticks are saved SEPARATELY for each career.
   - The student never has to commit to one career. They can switch at any time.

   Nothing is sent to a server. Everything stays in this browser (localStorage). */
document.addEventListener("DOMContentLoaded", () => {
  const DATA = window.SkillPathDiscoverActivities;          // the Knowledge Check card text
  const CONTENT = window.SkillPathAssignmentContent;        // the eight careers and their activities
  const $ = id => document.getElementById(id);
  if (!DATA || !CONTENT) {
    const box = $("d6Methods");
    if (box) box.innerHTML = '<p class="d6-qa-note">The career activities could not be loaded. Please refresh the page.</p>';
    return;
  }

  /* Browser storage keys (all new keys are separate from the older Discover keys, which are left untouched). */
  const CAREER_KEY = "skillpath-discover-careers-v1";       // { careerId: { methodId: { note, done } } }
  const LAST_KEY = "skillpath-discover-last-career-v1";     // the career the student looked at last
  const SHARED_KEY = "skillpath-selected-career";           // only READ: set by the roadmap page
  const KNOWLEDGE_KEY = "skillpath-it-knowledge-check-v1";  // answers saved by the Q&A page
  const KNOWLEDGE_NEEDED = 10;                              // answers needed to count the check as completed

  const careerIds = Object.keys(CONTENT.careers);
  const methods = CONTENT.methods.filter(m => m.id !== "qa");   // the five discovery methods
  const TOTAL = methods.length + 1;                             // five methods + the knowledge check

  /* ---------- Safe read / write of browser storage ---------- */
  function read(key, fallback) {
    try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch (e) { return fallback; }
  }
  function write(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* storage full or blocked */ }
  }
  function readText(key) { try { return localStorage.getItem(key) || ""; } catch (e) { return ""; } }
  function writeText(key, value) { try { localStorage.setItem(key, value); } catch (e) { /* ignore */ } }
  // Stops text from being treated as HTML.
  const esc = value => String(value ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ---------- Saved work, kept per career ---------- */
  let store = read(CAREER_KEY, {});
  if (typeof store !== "object" || store === null || Array.isArray(store)) store = {};

  function entry(careerId, methodId) {                      // get (or create in memory) one saved entry
    if (!store[careerId] || typeof store[careerId] !== "object") store[careerId] = {};
    if (!store[careerId][methodId]) store[careerId][methodId] = { note: "", done: false };
    return store[careerId][methodId];
  }
  const saveStore = () => {
    write(CAREER_KEY, store);
    window.dispatchEvent(new Event("skillpath:progress"));   // tells the evaluation section to refresh
  };
  const methodDone = (careerId, methodId) => !!(store[careerId] && store[careerId][methodId] && store[careerId][methodId].done);
  const careerCount = careerId => methods.filter(m => methodDone(careerId, m.id)).length;
  const hasWork = careerId => methods.some(m => {
    const e = store[careerId] && store[careerId][m.id];
    return e && (e.done || (e.note && e.note.trim()));
  });
  const knowledgeDone = () => Object.keys(read(KNOWLEDGE_KEY, {})).length >= KNOWLEDGE_NEEDED;

  /* ---------- Which career is open? ---------- */
  const params = new URLSearchParams(location.search);
  const pick = id => careerIds.includes(id) ? id : "";
  let careerId = pick(params.get("career")) || pick(readText(LAST_KEY)) || pick(readText(SHARED_KEY)) || "qa-software-tester";

  /* ---------- Build the selector ---------- */
  const select = $("d6Career");
  let suggested = [];                                        // careers suggested by the Initial Guided Questions
  function buildOptions() {
    select.innerHTML = "";
    careerIds.forEach(id => {
      const option = document.createElement("option");
      option.value = id;
      option.textContent = `${CONTENT.careers[id].icon} ${CONTENT.careers[id].title}` + (suggested.includes(id) ? "  \u2605 try first" : "");
      select.appendChild(option);
    });
    select.value = careerId;
  }
  buildOptions();

  /* ---------- Build the cards ---------- */
  function methodCard(method, index, career) {
    const activity = career.activities[index];
    if (!activity) return "";
    const e = entry(careerId, method.id);
    return `<article class="as-method-card ${e.done ? "is-done" : ""}" data-method="${esc(method.id)}">
      <div class="as-method-top"><span class="as-method-index">0${index + 1}</span><div class="as-method-title"><h3>${esc(method.title)}</h3><p>${esc(method.short)}</p></div><span class="as-status">${e.done ? "Completed" : "Not started"}</span></div>
      <p class="as-method-note">${esc(method.note)}</p>
      <details class="as-activity" open><summary>Start this activity</summary><div class="as-activity-body">
        <span class="as-activity-label">${esc(career.title.toUpperCase())} · STARTER ACTIVITY</span>
        <h4>${esc(activity[0])}</h4>
        <p>${esc(activity[1])}</p>
        <ol><li>${esc(activity[2])}</li></ol>
        <div class="as-deliverable"><strong>What to produce</strong><span>${esc(activity[3])}</span></div>
        <label class="as-answer-label" for="d6-note-${esc(method.id)}">Your answer / notes <span>(optional to save; useful for your learning)</span></label>
        <textarea id="d6-note-${esc(method.id)}" data-note rows="4" placeholder="Write a few notes about your activity...">${esc(e.note)}</textarea>
        <div class="as-card-actions"><span class="as-save-note">Saved automatically for ${esc(career.title)}</span><label class="as-done-check"><input type="checkbox" data-done ${e.done ? "checked" : ""}> Mark as completed</label></div>
      </div></details>
    </article>`;
  }

  function knowledgeCard(k) {
    const finished = knowledgeDone();
    return `<article class="as-method-card as-qa-card ${finished ? "is-done" : ""}" data-method="knowledge">
      <div class="as-method-top"><span class="as-method-index">0${methods.length + 1}</span><div class="as-method-title"><h3>${esc(k.title)}</h3><p>${esc(k.short)}</p></div><span class="as-status">${finished ? "Completed" : "Not started"}</span></div>
      <p class="as-method-note">${esc(k.note)}</p>
      <a class="d6-qa-link" href="${esc(k.link)}">${esc(k.linkText)} &rarr;</a>
      <p class="d6-qa-note">General IT questions. They are the same for every career, so this card does not change when you change career.</p>
    </article>`;
  }

  function render() {
    const career = CONTENT.careers[careerId];
    $("d6Methods").innerHTML = methods.map((m, i) => methodCard(m, i, career)).join("") + knowledgeCard(DATA.knowledge);
    $("d6ProgressTitle").textContent = `Your discovery activities: ${career.title}`;
    $("d6ProgressSub").textContent = `Five ${career.title} activities + one general IT Knowledge Check`;
    $("d6MethodsTitle").textContent = `${career.icon} ${career.title} activities`;
    bind();
    updateProgress();
    renderExplored();
  }

  /* ---------- Progress bar, statuses and the "careers you have tried" row ---------- */
  function setCardState(card, finished) {
    card.classList.toggle("is-done", finished);
    card.querySelector(".as-status").textContent = finished ? "Completed" : "Not started";
  }

  function updateProgress() {
    const count = careerCount(careerId) + (knowledgeDone() ? 1 : 0);
    $("d6Count").textContent = `${count} of ${TOTAL} completed`;
    $("d6Bar").style.width = (count / TOTAL * 100) + "%";
    const kCard = document.querySelector('[data-method="knowledge"]');   // may have been finished on the other page
    if (kCard) setCardState(kCard, knowledgeDone());
  }

  function renderAnother() {
    const box = $("d6Another");
    if (!box) return;
    const next = careerIds.filter(id => id !== careerId && !hasWork(id));
    box.innerHTML = next.length
      ? next.map(id => `<button type="button" class="d6-chip" data-another="${esc(id)}">${esc(CONTENT.careers[id].icon)} ${esc(CONTENT.careers[id].title)}</button>`).join("")
      : '<p class="d6-qa-note">You have tried every career. Well done! Review "What your work shows so far" above, or open a roadmap.</p>';
    box.querySelectorAll("[data-another]").forEach(btn => btn.addEventListener("click", () => switchCareer(btn.dataset.another, true)));
  }

  function renderExplored() {
    renderAnother();
    const box = $("d6Explored");
    const tried = careerIds.filter(hasWork);
    if (!tried.length) { box.hidden = true; box.innerHTML = ""; return; }
    box.hidden = false;
    box.innerHTML = `<span class="d6-explored-label">Careers you have tried</span>` + tried.map(id =>
      `<button type="button" class="d6-chip ${id === careerId ? "is-current" : ""}" data-career="${esc(id)}" aria-pressed="${id === careerId}">${esc(CONTENT.careers[id].icon)} ${esc(CONTENT.careers[id].title)} <span>${careerCount(id)}/${methods.length}</span></button>`
    ).join("");
    box.querySelectorAll("[data-career]").forEach(btn => btn.addEventListener("click", () => switchCareer(btn.dataset.career)));
  }

  /* ---------- Events ---------- */
  function bind() {
    document.querySelectorAll("#d6Methods [data-method]").forEach(card => {
      const id = card.dataset.method;
      const note = card.querySelector("[data-note]");
      const check = card.querySelector("[data-done]");
      if (note) note.addEventListener("input", () => {        // save notes while typing, for this career only
        entry(careerId, id).note = note.value;
        saveStore();
        renderExplored();
      });
      if (check) check.addEventListener("change", () => {     // mark completed / not completed, for this career only
        entry(careerId, id).done = check.checked;
        saveStore();
        setCardState(card, check.checked);
        updateProgress();
        renderExplored();
      });
    });
  }

  function switchCareer(id, scrollToActivities) {
    if (!careerIds.includes(id)) return;
    careerId = id;
    select.value = id;
    writeText(LAST_KEY, id);
    try { history.replaceState(null, "", `discover-skills.html?career=${encodeURIComponent(id)}`); } catch (e) { /* ignore */ }
    render();
    if (scrollToActivities) {                                // used by the "Try ... activities" buttons
      const target = $("d6MethodsTitle");
      if (target && target.scrollIntoView) target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  select.addEventListener("change", () => switchCareer(select.value));

  // Small public helper for guided-questions.js (the Initial Guided Questions).
  window.SkillPathDiscover = {
    chooseCareer: (id, scroll) => switchCareer(id, scroll),
    setSuggested: ids => { suggested = Array.isArray(ids) ? ids.filter(id => careerIds.includes(id)) : []; buildOptions(); }
  };

  // When the student comes back from the Q&A page, refresh the progress.
  window.addEventListener("pageshow", updateProgress);
  render();
});
