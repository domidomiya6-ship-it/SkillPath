/* SkillPath – Practice Projects page (Stage D1). Vanilla JavaScript, no libraries.

   - Shows level-based mini-projects (Beginner, Basic, Intermediate, Advanced) for the chosen career.
   - Task content: data/assignments-deep-qa.js.  Completion rules: assignments-rules.js.
   - Work is saved in this browser (localStorage). Nothing is sent to a server.
   - This page does NOT show the five discovery methods. They stay on Find My Skills.
   - Careers without tasks yet show an honest future-update note. All eight careers stay open. */
document.addEventListener("DOMContentLoaded", () => {
  const Content = window.SkillPathAssignmentContent;      // career names and icons only
  const Deep = window.SkillPathDeepAssignments;
  const Rules = window.SkillPathTaskRules;
  const $ = id => document.getElementById(id);
  if (!Content || !Deep || !Rules) { $("caLevels").innerHTML = "<p>The assignments could not be loaded. Please refresh the page.</p>"; return; }

  const STORE_KEY = "skillpath-career-tasks-v1";          // { careerId: { taskId: { deliverable, reflection, scores:[..4], showSample, done } } }
  const LAST_KEY = "skillpath-career-tasks-last-v1";
  const SHARED_KEY = "skillpath-selected-career";         // the career chosen elsewhere in SkillPath
  const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const ids = Object.keys(Content.careers);
  const params = new URLSearchParams(location.search);
  const read = k => { try { return localStorage.getItem(k) || ""; } catch (e) { return ""; } };
  let careerId = [params.get("career"), read(LAST_KEY), read(SHARED_KEY)].find(c => ids.includes(c)) || "qa-software-tester";

  let store = {};
  try { store = JSON.parse(localStorage.getItem(STORE_KEY)) || {}; } catch (e) { store = {}; }
  if (typeof store !== "object" || Array.isArray(store)) store = {};
  const save = () => { try { localStorage.setItem(STORE_KEY, JSON.stringify(store)); } catch (e) { /* ignore */ } };
  const careerStore = () => (store[careerId] = store[careerId] && typeof store[careerId] === "object" ? store[careerId] : {});
  const taskState = id => {
    const cs = careerStore();
    const s = cs[id] = cs[id] && typeof cs[id] === "object" ? cs[id] : {};
    if (typeof s.deliverable !== "string") s.deliverable = "";
    if (typeof s.reflection !== "string") s.reflection = "";
    if (!Array.isArray(s.scores) || s.scores.length !== Rules.CRITERIA) s.scores = [null, null, null, null];
    return s;
  };
  const careerTasks = () => ((Deep.careers[careerId] || {}).tasks) || [];

  /* ---------- Build one task card ---------- */
  function taskHTML(t, n) {
    const s = taskState(t.id);
    const list = arr => `<ul>${arr.map(x => `<li>${esc(x)}</li>`).join("")}</ul>`;
    return `<article class="ca-task" data-task="${esc(t.id)}">
      <details ${n === 0 ? "open" : ""}>
        <summary><span class="ca-task-title">${esc(t.title)}</span><span class="ca-task-meta">about ${t.minutes} minutes</span><span class="ca-badge" data-badge></span></summary>
        <div class="ca-task-body">
          <h4>Purpose</h4><p>${esc(t.purpose)}</p>
          <h4>Scenario</h4><p>${esc(t.scenario)}</p>
          ${t.code ? `<pre class="ca-code" tabindex="0"><code>${esc(t.code)}</code></pre>` : ""}
          <div class="ca-two"><div><h4>Materials</h4>${list(t.materials)}</div><div><h4>Tools</h4>${list(t.tools)}</div></div>
          <h4>Steps</h4><ol>${t.steps.map(x => `<li>${esc(x)}</li>`).join("")}</ol>
          <h4>What to produce</h4><p>${esc(t.produce)}</p>
          <label class="ca-label" for="${t.id}-d">Your work (paste or type it here)</label>
          <textarea id="${t.id}-d" data-field="deliverable" rows="7" placeholder="Write or paste what you produced...">${esc(s.deliverable)}</textarea>
          <fieldset class="ca-check"><legend>Self-check: score each statement honestly</legend>
            <p class="ca-hint">0 = not yet &nbsp; 1 = partly &nbsp; 2 = fully. This is your own opinion, so be honest.</p>
            ${t.rubric.map((r, i) => `<div class="ca-crit"><p><strong>${i + 1}. ${esc(r.c)}</strong><br><span>A 2 means: ${esc(r.two)}</span></p><div class="ca-scale" role="radiogroup" aria-label="Score for statement ${i + 1}">${[0, 1, 2].map(v => `<label><input type="radio" name="${t.id}-c${i}" data-crit="${i}" value="${v}" ${s.scores[i] === v ? "checked" : ""}><span>${v}</span></label>`).join("")}</div></div>`).join("")}
            <p class="ca-score" data-score></p>
          </fieldset>
          <div class="ca-sample"><button type="button" class="ca-btn" data-sample-btn aria-expanded="false">Show sample guidance</button><span class="ca-hint" data-sample-hint></span>
            <div class="ca-sample-body" data-sample hidden><strong>Sample guidance (one possible answer, not the only one)</strong>${t.sample.map(x => `<p>${esc(x)}</p>`).join("")}</div></div>
          <label class="ca-label" for="${t.id}-r">Reflection: ${esc(t.reflection)}</label>
          <textarea id="${t.id}-r" data-field="reflection" rows="3" placeholder="Write a few sentences...">${esc(s.reflection)}</textarea>
          <div class="ca-actions"><label class="ca-done"><input type="checkbox" data-done> Mark as completed</label><span class="ca-hint" data-missing></span><span class="ca-saved">Saved automatically in this browser</span></div>
        </div></details></article>`;
  }

  /* ---------- Update one card without redrawing it (keeps the cursor where it is) ---------- */
  function updateCard(card) {
    const s = taskState(card.dataset.task);
    const done = Rules.isDone(s), ready = Rules.ready(s), score = Rules.score(s);
    const badge = card.querySelector("[data-badge]");
    badge.textContent = Rules.status(s);
    badge.className = "ca-badge " + (done ? "is-done" : Rules.status(s) === "In progress" ? "is-progress" : "");
    card.classList.toggle("is-done", done);
    card.querySelector("[data-score]").textContent = score === null ? "Score all four statements to see your self-check total." : `Your self-check: ${score} out of ${Rules.MAX_SCORE}.`;
    const cb = card.querySelector("[data-done]");
    cb.checked = done; cb.disabled = !ready;
    const miss = Rules.missing(s);
    card.querySelector("[data-missing]").textContent = ready ? "" : "To complete: " + miss.join(", ") + ".";
    const att = Rules.attempted(s), btn = card.querySelector("[data-sample-btn]"), body = card.querySelector("[data-sample]");
    btn.disabled = !att && !s.showSample;
    card.querySelector("[data-sample-hint]").textContent = att || s.showSample ? "" : "Try the task first. Sample guidance opens after you write your work.";
    body.hidden = !s.showSample;
    btn.setAttribute("aria-expanded", String(!!s.showSample));
    btn.textContent = s.showSample ? "Hide sample guidance" : "Show sample guidance";
  }

  function updateProgress() {
    const tasks = careerTasks(), p = Rules.progress(tasks, careerStore());
    const pct = p.total ? Math.round(p.done / p.total * 100) : 0;
    $("asProgressText").textContent = p.total ? `${p.done} of ${p.total} tasks completed` : "Projects for this career will be added in a later update";
    $("asProgressPct").textContent = pct + "%";
    $("asProgressBar").setAttribute("aria-valuenow", String(pct));
    $("asProgressBar").querySelector("span").style.width = pct + "%";
    document.querySelectorAll("[data-level-count]").forEach(el => {
      const lt = tasks.filter(t => t.level === el.dataset.levelCount), lp = Rules.progress(lt, careerStore());
      el.textContent = `${lp.done} of ${lp.total} completed`;
    });
  }

  /* ---------- Draw the page for the chosen career ---------- */
  function render() {
    const career = Content.careers[careerId], tasks = careerTasks();
    $("asCareerTitle").textContent = `${career.icon} ${career.title}`;
    $("asRoadmapLink").href = `roadmap.html?career=${encodeURIComponent(careerId)}`;
    $("caSoon").hidden = tasks.length > 0;
    if (!tasks.length) {
      $("caSoon").innerHTML = `<strong>Practice Projects for ${esc(career.title)} are not available yet. They will be added in a later update.</strong><p>You can still explore this career and try its short starter activities on <a href="discover-skills.html">Find My Skills</a>, or open the <a href="roadmap.html?career=${encodeURIComponent(careerId)}">roadmap</a>. Choose another career with available Practice Projects to see how the tasks work.</p>`;
      $("caLevels").innerHTML = ""; updateProgress(); return;
    }
    let n = 0;
    $("caLevels").innerHTML = Deep.levels.map(lv => {
      const lt = tasks.filter(t => t.level === lv.id);
      if (!lt.length) return "";
      return `<section class="ca-level" aria-labelledby="lv-${lv.id}"><div class="ca-level-head"><div><h2 id="lv-${lv.id}">${esc(lv.title)}</h2><p>${esc(lv.blurb)}</p></div><span class="ca-level-count" data-level-count="${lv.id}"></span></div>${lt.map(t => taskHTML(t, n++)).join("")}</section>`;
    }).join("");
    document.querySelectorAll(".ca-task").forEach(updateCard);
    updateProgress();
  }

  /* ---------- Events (one listener each, on the whole list) ---------- */
  const levels = $("caLevels");
  levels.addEventListener("input", e => {
    const card = e.target.closest(".ca-task"), f = e.target.dataset && e.target.dataset.field;
    if (!card || !f) return;
    taskState(card.dataset.task)[f] = e.target.value;
    save(); updateCard(card); updateProgress();
  });
  levels.addEventListener("change", e => {
    const card = e.target.closest(".ca-task");
    if (!card) return;
    const s = taskState(card.dataset.task);
    if (e.target.matches("[data-crit]")) s.scores[Number(e.target.dataset.crit)] = Number(e.target.value);
    else if (e.target.matches("[data-done]")) s.done = e.target.checked && Rules.ready(s);
    else return;
    save(); updateCard(card); updateProgress();
  });
  levels.addEventListener("click", e => {
    const btn = e.target.closest("[data-sample-btn]");
    if (!btn) return;
    const card = btn.closest(".ca-task"), s = taskState(card.dataset.task);
    if (!s.showSample && !Rules.attempted(s)) return;      // sample guidance only after an attempt
    s.showSample = !s.showSample;
    save(); updateCard(card);
  });

  /* ---------- Career selector ---------- */
  const sel = $("asCareer");
  ids.forEach(id => {
    const o = document.createElement("option");
    o.value = id;
    o.textContent = `${Content.careers[id].icon} ${Content.careers[id].title}${(Deep.careers[id] || {}).tasks ? "" : " (projects coming soon)"}`;
    sel.appendChild(o);
  });
  sel.value = careerId;
  sel.addEventListener("change", () => {
    careerId = sel.value;
    try { localStorage.setItem(LAST_KEY, careerId); localStorage.setItem(SHARED_KEY, careerId); } catch (e) { /* ignore */ }
    history.replaceState(null, "", "?career=" + encodeURIComponent(careerId));
    render();
  });
  render();
});
