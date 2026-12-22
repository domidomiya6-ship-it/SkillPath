/* SkillPath – Personalized learning roadmap (vanilla JavaScript)
   ALL TOPICS, HOURS AND RESOURCES ARE SAMPLE CONTENT for the frontend preview.
   Open with ?career=<id>, e.g. roadmap.html?career=data-analyst
   Learn Roadmap is the default tab. ?tab=plan opens the Study plan; ?tab=basics / ?tab=ai jump to those parts of the flat Learn Roadmap.
   Progress is saved only in this browser (localStorage). The back end will replace that later. */

/* Topics, hours, priority areas and resources come from data/shared-data.js and data/career-data.js.
   SkillPathData.buildRoadmap() keeps the original topic order and ids ("0-0" ... "2-5"),
   so ticks saved in the browser before this change still load. */
const CAREERS = SkillPathData.careers;

/* Tag labels shown on this page (keyed by skill area id; wording unchanged) */
const AREAS = { programming: "Programming", web: "Web Development", database: "Databases", testing: "Software Testing", networking: "Networking", career: "Career-specific" };

/* Pure step: build the roadmap for a career (easy to test, easy to move to the back end) */
function buildRoadmap(id) {
  return SkillPathData.buildRoadmap(id).map(s => ({ ...s, res: s.resources.map(r => [r.name, r.url]) }));
}

document.addEventListener("DOMContentLoaded", () => {
  const $ = id => document.getElementById(id);
  const select = $("careerSelect"), pace = $("paceSelect");
  select.innerHTML = Object.entries(CAREERS).map(([id, c]) => `<option value="${id}">${c.title}</option>`).join("");
  const q = new URLSearchParams(location.search).get("career");
  let savedCareer = "";
  try { savedCareer = localStorage.getItem("skillpath-selected-career") || ""; } catch (e) {}
  select.value = CAREERS[q] ? q : (CAREERS[savedCareer] ? savedCareer : "software-developer");

  let stages = [], done = new Set(), careerId = "", resetArmed = false;
  const key = () => "skillpath-roadmap-" + careerId;
  const load = () => { try { return new Set(JSON.parse(localStorage.getItem(key())) || []); } catch (e) { return new Set(); } };
  const save = () => { try { localStorage.setItem(key(), JSON.stringify([...done])); } catch (e) {} };
  const all = () => stages.flatMap(s => s.topics);
  const weeks = h => Math.ceil(h / Number(pace.value));

  function build() {
    careerId = select.value; stages = buildRoadmap(careerId); done = load();
    try { localStorage.setItem("skillpath-selected-career", careerId); } catch (e) {}
    const c = CAREERS[careerId];
    document.title = `${c.title} Learning Roadmap | SkillPath`;
    $("rmTitle").textContent = `Your roadmap to becoming a ${c.title}`;
    $("rmIntro").textContent = `Work through three stages, from the basics to portfolio-ready skills. Tick each topic when you finish it and your progress updates automatically. Topics marked "Priority" matter most for this career.`;
    $("gapLink").href = "discover-skills.html?career=" + careerId; $("detailLink").href = "career-details.html?career=" + careerId;
    try { history.replaceState(null, "", "?career=" + careerId); } catch (e) {}

    $("timeline").innerHTML = stages.map((s, si) => `<li class="stage" id="stage-${si}"><span class="node" aria-hidden="true">${s.icon}</span>
      <div class="stage-head"><div><h3>Stage ${si + 1}: ${s.name}</h3><p>${s.goal}</p></div>
        <button class="btn btn-outline btn-sm" type="button" data-stage="${si}"></button></div>
      <div class="stage-meta"><span data-meta="${si}"></span><span data-count="${si}"></span></div>
      <div class="bar" data-bar="${si}"><i></i></div>
      <ul class="topics">${s.topics.map(t => `<li class="topic" id="t-${t.id}"><input type="checkbox" id="c-${t.id}" data-topic="${t.id}">
        <label for="c-${t.id}">${t.title}</label><span class="tags">${t.priority ? '<span class="tag pri">Priority</span>' : ""}<span class="tag">${AREAS[t.area]}</span><span class="tag hrs">${t.hours} h</span></span></li>`).join("")}</ul>
      <div class="res-row"><b>Recommended resources:</b>${s.res.map(([n, u]) => `<a href="${u}" target="_blank" rel="noopener noreferrer">${n}</a>`).join("")}</div></li>`).join("");
    refresh();
    renderLearn();
  }

  function refresh() {
    const topics = all(), total = topics.length, n = done.size;
    const pct = Math.round(n / total * 100), hoursAll = topics.reduce((a, t) => a + t.hours, 0);
    const left = topics.filter(t => !done.has(t.id)).reduce((a, t) => a + t.hours, 0);

    $("overallPct").textContent = pct + "%";
    const ob = $("overallBar"); ob.setAttribute("aria-valuenow", pct); ob.firstElementChild.style.width = pct + "%"; ob.classList.toggle("done", pct === 100);
    $("tiles").innerHTML = [[pct + "%", "Roadmap completed"], [`${n} of ${total}`, "Topics completed"], [left + " h", "Learning hours left"], [weeks(left) + " weeks", `Estimated at ${pace.value} h per week`]]
      .map(([v, l]) => `<div class="tile"><b>${v}</b><span>${l}</span></div>`).join("");

    const next = topics.find(t => !done.has(t.id));
    stages.forEach((s, si) => {
      const d = s.topics.filter(t => done.has(t.id)).length, sp = Math.round(d / s.topics.length * 100), complete = d === s.topics.length;
      const st = $("stage-" + si); st.classList.toggle("complete", complete);
      st.querySelector(".node").textContent = complete ? "✓" : s.icon;
      st.querySelector(`[data-meta="${si}"]`).textContent = `About ${s.hours} hours (${weeks(s.hours)} weeks)`;
      st.querySelector(`[data-count="${si}"]`).textContent = `${d} of ${s.topics.length} done (${sp}%)`;
      const b = st.querySelector(`[data-bar="${si}"]`); b.firstElementChild.style.width = sp + "%"; b.classList.toggle("done", complete);
      st.querySelector("[data-stage]").textContent = complete ? "Undo stage" : "Mark stage completed";
      s.topics.forEach(t => { const li = $("t-" + t.id), on = done.has(t.id);
        li.classList.toggle("checked", on); li.classList.toggle("is-next", next === t); $("c-" + t.id).checked = on; });
    });

    if (next) {
      const si = Number(next.id.split("-")[0]);
      $("nextBox").innerHTML = `<div><small id="nextTitle">Next learning topic</small><h2>${next.title}</h2><p>Stage ${si + 1}: ${stages[si].name} &middot; ${AREAS[next.area]} &middot; about ${next.hours} hours</p></div>
        <div class="next-btns"><button class="btn btn-light" type="button" data-done="${next.id}">Mark as completed</button><button class="btn btn-ghost" type="button" data-go="${next.id}">Go to topic</button></div>`;
    } else {
      $("nextBox").innerHTML = `<div><small id="nextTitle">Roadmap complete</small><h2>Congratulations, you finished every topic!</h2><p>Build a portfolio project and check the career details page for next steps.</p></div>
        <div class="next-btns"><a class="btn btn-light" href="career-details.html?career=${careerId}">Career details</a></div>`;
    }
    $("resetBtn").textContent = resetArmed ? "Click again to confirm reset" : "Reset progress";
  }

  function toggle(id, on) { on ? done.add(id) : done.delete(id); save(); refresh(); }


  /* ======================================================================
     Stage 2A-2: Learn Roadmap = A. Basic Concepts + B. AI Integration.
     Lesson text lives in data/learn-content.js. "Learned" ticks are saved under their own key
     (skillpath-learn-<career>) and never touch the Study plan ticks or percentages above.
     ====================================================================== */
  const T = SkillPathLearnTools;
  const esc = v => String(v).replace(/[&<>"]/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[ch]));
  const firstSentence = t => (String(t).match(/^.*?[.!?](\s|$)/) || [t])[0].trim();
  let lessons = null, learned = new Set();
  const lKey = () => T.storageKey(careerId);
  const lLoad = () => { try { return new Set(JSON.parse(localStorage.getItem(lKey())) || []); } catch (e) { return new Set(); } };
  const lSave = () => { try { localStorage.setItem(lKey(), JSON.stringify([...learned])); } catch (e) {} };
  const btn = (id) => `<button class="btn btn-outline btn-sm learn-btn" type="button" data-learn="${id}" aria-pressed="false"></button>`;

  function basicHtml(b, i) {
    return `<details class="lesson" id="l-${b.id}"><summary><span class="l-no">${i + 1}</span><span class="l-title">${esc(b.t)}</span><span class="l-badge" data-badge="${b.id}" hidden>Learned</span></summary>
      <div class="l-body">
        <div class="l-grid">
          <section><h4>What it is</h4><p>${esc(b.explain)}</p></section>
          <section><h4>Key terms</h4><dl class="terms">${b.terms.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join("")}</dl></section>
          <section><h4>Simple example</h4><p>${esc(b.ex)}</p></section>
          <section><h4>Why it matters</h4><p>${esc(b.why)}</p></section>
        </div>
        <div class="callout try"><b>Try it yourself</b><p>${esc(b.tryIt)}</p></div>
        <div class="l-foot">${btn(b.id)}</div>
      </div></details>`;
  }

  function aiHtml(a, i, c) {
    const basics = lessons.basics;
    const linked = a.from.map(id => basics.filter(b => b.id === id)[0]);
    return `<details class="lesson ai" id="l-${a.id}"><summary><span class="l-no">${i + 1}</span><span class="l-title">${esc(a.t)}</span><span class="l-badge" data-badge="${a.id}" hidden>Learned</span></summary>
      <div class="l-body">
        <p class="builds">Builds on: ${linked.map(b => `<button type="button" class="chip" data-open-basic="${b.id}">${esc(b.t)}</button>`).join(" ")}</p>
        <div class="gate" data-gate="${a.id}" role="status"></div>
        <section><h4>1. Recap of the fundamentals</h4><ul class="recap">${linked.map(b => `<li><b>${esc(b.t)}:</b> ${esc(firstSentence(b.explain))} <i>${esc(b.why)}</i></li>`).join("")}</ul></section>
        <section><h4>2. How AI supports this for a ${esc(c.title)}</h4><p>${esc(a.how)}</p></section>
        <section><h4>3. Example prompt and what a good result looks like</h4><pre class="prompt">${esc(a.prompt)}</pre><p><b>A good result:</b> ${esc(a.good)}</p></section>
        <section><h4>4. Tools and what they are used for</h4><ul class="tools">${a.tools.map(([n, u]) => `<li><b>${esc(n)}</b> <span>${esc(u)}</span></li>`).join("")}</ul></section>
        <div class="callout warn"><b>5. Limits and responsible use</b><p>${esc(a.limits)}</p></div>
        <div class="callout try"><b>6. Do it yourself first</b><p>${esc(a.first)}</p></div>
        <div class="l-foot">${btn(a.id)}</div>
      </div></details>`;
  }

  function renderLearn() {
    const staged = RT.has(careerId);
    $("learn-staged").hidden = !staged; $("learn-flat").hidden = staged;
    if (staged) { $("panel-basics").innerHTML = ""; $("panel-ai").innerHTML = ""; renderStaged(); return; }
    $("learn-staged").innerHTML = "";
    const c = CAREERS[careerId]; lessons = T.get(careerId); learned = lLoad();
    $("panel-basics").innerHTML = `<div class="learn-head"><div><h2>A. Basic Concepts for a ${esc(c.title)}</h2>
        <p>Start here. Each lesson explains one idea from the beginning, with a ${esc(c.title)} example and an activity to try. You do not need any earlier knowledge.</p></div>
        <div class="learn-prog"><span data-prog="basics"></span><div class="bar" data-progbar="basics"><i></i></div></div></div>
      <p class="preview-note"><strong>Sample content.</strong> Lessons are general guide content for the preview and should be checked by your lecturer.</p>
      <div class="lessons">${lessons.basics.map(basicHtml).join("")}</div>
      <p class="next-tab">When you have worked through the concepts, continue to <button type="button" class="link-btn" data-tab-go="ai">B. AI Integration</button>.</p>`;
    $("panel-ai").innerHTML = `<div class="learn-head"><div><h2>B. AI Integration for a ${esc(c.title)}</h2>
        <p>See how AI supports the concepts you just learned in this job. Every lesson names the concepts it builds on.</p></div>
        <div class="learn-prog"><span data-prog="ai"></span><div class="bar" data-progbar="ai"><i></i></div></div></div>
      <div class="callout warn rules"><b>Use AI as a helper, not a replacement.</b><p>Learn the fundamentals first, try the task yourself, then use AI to check, explain or speed up your work. You stay responsible for the result. Never paste passwords, private data or confidential work into public AI tools.</p></div>
      <p class="preview-note"><strong>Sample content.</strong> Tool names are examples only. Tools and their features change often.</p>
      <div class="lessons">${lessons.ai.map((a, i) => aiHtml(a, i, c)).join("")}</div>`;
    refreshLearn();
  }

  function refreshLearn() {
    const ids = [...learned], p = T.progress(careerId, ids);
    [["basics", p.basics, p.basicsTotal], ["ai", p.ai, p.aiTotal]].forEach(([k, n, t]) => {
      const pct = Math.round(n / t * 100);
      document.querySelector(`[data-prog="${k}"]`).textContent = `${n} of ${t} lessons learned`;
      const b = document.querySelector(`[data-progbar="${k}"]`); b.firstElementChild.style.width = pct + "%"; b.classList.toggle("done", pct === 100);
      b.setAttribute("role", "progressbar"); b.setAttribute("aria-valuenow", pct); b.setAttribute("aria-valuemin", 0); b.setAttribute("aria-valuemax", 100); b.setAttribute("aria-label", (k === "basics" ? "Basic Concepts" : "AI Integration") + " lessons learned");
    });
    document.querySelectorAll("[data-learn]").forEach(b => { const on = learned.has(b.dataset.learn); b.setAttribute("aria-pressed", on); b.textContent = on ? "Learned ✓ (click to undo)" : "Mark as learned"; });
    document.querySelectorAll("[data-badge]").forEach(b => { b.hidden = !learned.has(b.dataset.badge); });
    lessons.ai.forEach(a => {
      const g = T.gate(careerId, a, ids), box = document.querySelector(`[data-gate="${a.id}"]`);
      box.className = "gate " + (g.ready ? "ok" : "todo");
      box.innerHTML = g.ready ? "✓ You have marked the linked basic concepts as learned. You are ready for this lesson."
        : `Recommended first: study ${g.missing.map(b => `<button type="button" class="chip" data-open-basic="${b.id}">${esc(b.t)}</button>`).join(" ")} in A. Basic Concepts. You can still read this lesson now; it is a suggestion, not a lock.`;
    });
  }

  /* ----- Staged Learn Roadmap (QA first; same structure is used by the other careers later) ----- */
  const RT = SkillPathRoadmapTools;
  let sDone = new Set(), sReview = new Set();
  const sKey = () => RT.storageKey(careerId);
  function sLoad() {
    let raw = null;
    try { raw = JSON.parse(localStorage.getItem(sKey())); } catch (e) {}
    if (raw && Array.isArray(raw.done)) {
      const migrated = RT.migrateStagedProgress(raw);
      sDone = new Set(migrated.done); sReview = new Set(migrated.review);
      sSave(); return;
    }
    /* First visit with the new roadmap: carry old Stage 2A-2 ticks forward (old key is read, never changed) */
    let old = []; try { old = JSON.parse(localStorage.getItem(RT.legacyKey(careerId))) || []; } catch (e) {}
    const m = RT.migrate(careerId, old); sDone = new Set(m.done); sReview = new Set(m.review); sSave();
  }
  const sSave = () => { try { localStorage.setItem(sKey(), JSON.stringify({ v: 3, done: [...sDone], review: [...sReview] })); } catch (e) {} };
  const list = a => a.map(([n, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener noreferrer">${esc(n)}</a>`).join("");
  const chipFor = t => `<button type="button" class="chip" data-open-topic="${t.id}">${esc(t.t)}</button>`;

  function topicHtml(t, i, c) {
    const pre = RT.prereqs(t).map(id => RT.topic(careerId, id));
    const ai = t.kind === "ai";
    const head = `<details class="lesson${ai ? " ai" : ""}" id="l-${t.id}"><summary><span class="l-no">${ai ? "AI" : i + 1}</span><span class="l-title">${esc(t.t)}</span>
      <span class="l-meta">${ai ? "AI Integration" : "Basic Concepts"} &middot; ${esc(t.level)} &middot; ${t.hours} h</span>
      <span class="l-badge" data-badge="${t.id}" hidden></span></summary><div class="l-body">
      <div class="prereq"><b>Prerequisites:</b> ${pre.length ? pre.map(chipFor).join(" ") : "None. You can start here."}</div>
      <div class="gate" data-gate="${t.id}" role="status"></div>`;
    const body = ai ? `
      <section><h4>1. Recap of the fundamentals</h4><ul class="recap">${pre.map(b => `<li><b>${esc(b.t)}:</b> ${esc(firstSentence(b.explain))} <i>${esc(b.why)}</i></li>`).join("")}</ul></section>
      <section><h4>2. How AI supports this for a ${esc(c.title)}</h4><p>${esc(t.how)}</p></section>
      <section><h4>3. Example prompt and expected result</h4><pre class="prompt">${esc(t.prompt)}</pre><p><b>A useful result:</b> ${esc(t.good)}</p></section>
      <section><h4>4. Tools and what they are used for</h4><ul class="tools">${t.tools.map(([n, u]) => `<li><b>${esc(n)}</b> <span>${esc(u)}</span></li>`).join("")}</ul></section>
      <section><h4>5. How to verify AI output</h4><p>${esc(t.verify || "Compare the result with the original requirement, run the suggested check and keep only what you can verify.")}</p></section>
      <div class="callout warn"><b>6. Limits and responsible use</b><p>${esc(t.limits)}</p></div>
      <div class="callout try"><b>7. Do it yourself first</b><p>${esc(t.first)}</p></div>` : `
      <section class="objective"><h4>What you should learn</h4><p>${esc(t.objective || "Understand the concept and apply it in the practical activity below.")}</p></section>
      <div class="l-grid">
        <section><h4>What it is</h4><p>${esc(t.explain)}</p></section>
        <section><h4>Key terms</h4><dl class="terms">${t.terms.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join("")}</dl></section>
        <section><h4>Simple example</h4><p>${esc(t.ex)}</p></section>
        <section><h4>Why it matters</h4><p>${esc(t.why)}</p></section>
      </div>
      ${t.tools && t.tools.length ? `<section><h4>Tools and technologies to practise with</h4><ul class="tools">${t.tools.map(([n, u]) => `<li><b>${esc(n)}</b> <span>${esc(u)}</span></li>`).join("")}</ul></section>` : ""}`;
    return head + body + `
      <div class="callout try"><b>Practical activity</b><p>${esc(t.activity)}</p></div>
      ${t.code ? `<section class="code-section"><h4>Code example</h4><pre class="code-example"><code>${esc(t.code)}</code></pre><p class="code-note">These are focused learning snippets, not always complete class files. Add required imports and place statements inside a class or method where needed. Replace placeholder dependency versions with current stable versions from the official documentation.</p></section>` : ""}
      <div class="res-row"><b>Learning resources:</b>${list(t.resources)}</div>
      <div class="l-foot" data-foot="${t.id}"></div></div></details>`;
  }

  function renderStaged() {
    const c = CAREERS[careerId], r = RT.get(careerId); sLoad();
    $("learn-staged").innerHTML = `
      <div class="learn-head"><div><h2>Learn Roadmap for a ${esc(c.title)}</h2><p>${esc(r.intro)}</p></div>
        <div class="learn-prog"><span data-sprog="all"></span><div class="bar" data-sbar="all"><i></i></div></div></div>
      <section class="roadmap-choice"><div><h3>Which should I use?</h3><p><b>Learn Roadmap</b> teaches each topic with explanations, practical activities, projects and connected AI lessons. <b>Study Plan</b> is the original quick checklist of career topics and resource links; it does not replace the detailed lessons.</p></div><button class="btn btn-outline btn-sm" type="button" data-open-plan>Open Study Plan</button></section>
      <section class="roadmap-method"><h3>How this roadmap is organised</h3><p>${esc(r.method || "Topics move from testing fundamentals to applied QA skills. Prerequisites suggest a useful order but do not lock lessons. AI Integration topics connect to the Basic Concepts they support. This is the QA learning path selected for this career; it does not claim that recommendation scoring or student validation has been completed.")}</p></section>
      <div class="tiles" data-stiles></div>
      <p class="preview-note">${careerId === "qa-software-tester" ? '<strong>Sample content.</strong> Topics, hours and resource links are example guidance for the preview and should be checked by your lecturer. Tool names change often.' : '<strong>Learning note.</strong> Hours are estimates for guided self-study. Check the current documentation and course terms before using a tool or enrolling in a certificate programme.'}</p>
      <div class="callout warn rules"><b>Use AI as a helper, not a replacement.</b><p>Learn the basic concepts first, try the task yourself, then use AI to check, explain or speed up your work. You stay responsible for the result. Never paste passwords, private data or confidential work into public AI tools.</p></div>
      <div class="notice" data-snotice hidden></div>
      <section class="next" data-snext aria-live="polite"></section>
      <ol class="timeline learn-stages">${r.stages.map((s, si) => `<li class="stage" id="ls-${s.id}"><span class="node" aria-hidden="true">${si + 1}</span>
        <div class="stage-head"><div><h3>Stage ${si + 1}: ${esc(s.name)}</h3><p>${esc(s.goal)}</p></div></div>
        <div class="stage-meta"><span>About ${s.hours} hours</span><span data-scount="${s.id}"></span></div>
        <div class="bar" data-sstage="${s.id}"><i></i></div>
        <div class="lessons">${s.topics.map((t, i) => topicHtml(t, i, c)).join("")}</div>
        ${s.project ? `<section class="stage-project"><h4>${esc(s.project.title)}</h4><p>${esc(s.project.objective)}</p><b>Steps</b><ol>${s.project.steps.map(x => `<li>${esc(x)}</li>`).join("")}</ol><b>Deliverables</b><ul>${s.project.deliverables.map(x => `<li>${esc(x)}</li>`).join("")}</ul><b>Evaluation criteria</b><ul>${s.project.criteria.map(x => `<li>${esc(x)}</li>`).join("")}</ul></section>` : ""}</li>`).join("")}</ol>
      <section class="qa-learning-options"><h3>${careerId === "qa-software-tester" ? "Free learning and certificate opportunities" : "Learning resources and certificate opportunities"}</h3><p>${careerId === "qa-software-tester" ? "These are optional learning resources. Check current eligibility, course content and certificate terms before enrolling." : "Free learning resources and paid certificate programmes are labelled separately. Check current eligibility, course content and certificate terms before enrolling."}</p><div class="qa-options-grid">${(careerId === "qa-software-tester" ? SkillPathQALearningOptions : ((SkillPathCareerLearningOptions || {})[careerId] || [])).map(x => `<article><b>${esc(x.name)}</b><span>${esc(x.kind)}</span><p>${esc(x.detail)}</p><a href="${esc(x.url)}" target="_blank" rel="noopener noreferrer">Open resource</a></article>`).join("")}</div></section>`;
    refreshStaged();
  }

  function refreshStaged() {
    const ids = [...sDone], p = RT.progress(careerId, ids), pct = p.total ? Math.round(p.done / p.total * 100) : 0;
    const q = s => document.querySelector(s);
    q("[data-sprog]").textContent = `${p.done} of ${p.total} topics learned (${pct}%)`;
    const ab = q('[data-sbar="all"]'); ab.firstElementChild.style.width = pct + "%"; ab.classList.toggle("done", pct === 100);
    ab.setAttribute("role", "progressbar"); ab.setAttribute("aria-valuenow", pct); ab.setAttribute("aria-valuemin", 0); ab.setAttribute("aria-valuemax", 100); ab.setAttribute("aria-label", "Learn Roadmap topics learned");
    const hoursLeft = RT.topics(careerId).filter(t => !sDone.has(t.id)).reduce((a, t) => a + t.hours, 0);
    q("[data-stiles]").innerHTML = [[`${p.basics} of ${p.basicsTotal}`, "Basic Concepts learned"], [`${p.ai} of ${p.aiTotal}`, "AI Integration learned"], [hoursLeft + " h", "Learning hours left"], [weeks(hoursLeft) + " weeks", `Estimated at ${pace.value} h per week`]]
      .map(([v, l]) => `<div class="tile"><b>${v}</b><span>${l}</span></div>`).join("");
    const rv = [...sReview].filter(id => !sDone.has(id)).map(id => RT.topic(careerId, id)).filter(Boolean), n = q("[data-snotice]");
    n.hidden = !rv.length;
    n.innerHTML = rv.length ? `<b>Studied before, please review.</b> Your earlier progress matched part of ${rv.length === 1 ? "this topic" : "these topics"}, but the topic now covers more: ${rv.map(chipFor).join(" ")}. ${rv.length === 1 ? "It does" : "They do"} not count towards your progress until you confirm.` : "";
    RT.progress(careerId, ids).stages.forEach((s, si) => {
      const sp = Math.round(s.done / s.total * 100), li = $("ls-" + s.id);
      li.classList.toggle("complete", s.done === s.total); li.querySelector(".node").textContent = s.done === s.total ? "✓" : String(si + 1);
      q(`[data-scount="${s.id}"]`).textContent = `${s.done} of ${s.total} learned (${sp}%)`;
      const b = q(`[data-sstage="${s.id}"]`); b.firstElementChild.style.width = sp + "%"; b.classList.toggle("done", sp === 100);
    });
    const nx = RT.next(careerId, ids), box = q("[data-snext]");
    if (nx) { const st = RT.get(careerId).stages.filter(s => s.topics.includes(nx))[0];
      box.innerHTML = `<div><small>Next recommended topic</small><h2>${esc(nx.t)}</h2><p>${esc(st.name)} &middot; ${nx.kind === "ai" ? "AI Integration" : "Basic Concepts"} &middot; about ${nx.hours} hours</p></div>
        <div class="next-btns"><button class="btn btn-light" type="button" data-open-topic="${nx.id}">Open topic</button></div>`;
    } else box.innerHTML = `<div><small>Learn Roadmap complete</small><h2>You have learned every topic.</h2><p>Build a portfolio and check the career details page for next steps.</p></div><div class="next-btns"><a class="btn btn-light" href="career-details.html?career=${careerId}">Career details</a></div>`;
    RT.topics(careerId).forEach(t => {
      const on = sDone.has(t.id), rev = !on && sReview.has(t.id), badge = document.querySelector(`[data-badge="${t.id}"]`);
      badge.hidden = !(on || rev); badge.textContent = on ? "Learned" : "Review"; badge.classList.toggle("review", rev);
      const g = RT.missing(careerId, t, ids), box = document.querySelector(`[data-gate="${t.id}"]`);
      box.className = "gate " + (g.length ? "todo" : "ok");
      box.innerHTML = g.length ? `Recommended first: ${g.map(chipFor).join(" ")}. You can still read this topic now; it is a suggestion, not a lock.` : (RT.prereqs(t).length ? "✓ You have learned the prerequisite topics. You are ready for this topic." : "✓ No prerequisites. A good place to start.");
      const foot = document.querySelector(`[data-foot="${t.id}"]`);
      foot.innerHTML = (rev ? `<span class="rev-note">Studied before, please review.</span><button class="btn btn-light btn-sm" type="button" data-confirm="${t.id}">I have reviewed this</button>` : "") +
        `<button class="btn btn-outline btn-sm learn-btn" type="button" data-slearn="${t.id}" aria-pressed="${on}">${on ? "Learned ✓ (click to undo)" : "Mark as learned"}</button>`;
    });
  }

  function openTopic(id) { setTab("learn"); const d = $("l-" + id); if (d) { d.open = true; d.scrollIntoView({ behavior: "smooth", block: "start" }); d.querySelector("summary").focus({ preventScroll: true }); } }
  $("learn-staged").addEventListener("click", e => {
    const l = e.target.closest("[data-slearn]"), cf = e.target.closest("[data-confirm]"), o = e.target.closest("[data-open-topic]");
    if (l) { const k = l.dataset.slearn; if (sDone.has(k)) sDone.delete(k); else { sDone.add(k); sReview.delete(k); } sSave(); refreshStaged(); }
    if (cf) { sDone.add(cf.dataset.confirm); sReview.delete(cf.dataset.confirm); sSave(); refreshStaged(); }
    if (o) openTopic(o.dataset.openTopic);
  });

  /* Tabs: Learn Roadmap (default) | Study plan. ?tab=basics and ?tab=ai (older links) open Learn Roadmap and jump to that part. */
  const TABS = ["learn", "plan"];
  function setTab(name, focus) {
    TABS.forEach(t => {
      const on = t === name;
      $("tab-" + t).setAttribute("aria-selected", on); $("tab-" + t).tabIndex = on ? 0 : -1; $("panel-" + t).hidden = !on;
    });
    if (focus) $("tab-" + name).focus();
    /* The header statistics belong to the Study plan, so they are shown on that tab only */
    document.querySelector(".rm-hero").classList.toggle("learn-mode", name === "learn");
    $("rmIntro").textContent = name === "learn"
      ? "Learn the basic concepts first, then see how AI supports each one in this career. Use the stages in order, or jump to any topic."
      : "Work through three stages, from the basics to portfolio-ready skills. Tick each topic when you finish it and your progress updates automatically. Topics marked \"Priority\" matter most for this career.";
    try { const u = new URLSearchParams(location.search); u.set("career", careerId); name === "learn" ? u.delete("tab") : u.set("tab", name); history.replaceState(null, "", "?" + u.toString()); } catch (e) {}
  }
  $("learn-staged").addEventListener("click", e => { if (e.target.closest("[data-open-plan]")) setTab("plan"); });
  function openBasic(id) { setTab("learn"); const d = $("l-" + id); if (d) { d.open = true; d.scrollIntoView({ behavior: "smooth", block: "start" }); d.querySelector("summary").focus({ preventScroll: true }); } }
  document.querySelector(".tabs").addEventListener("click", e => { const b = e.target.closest("[data-tab]"); if (b) setTab(b.dataset.tab); });
  document.querySelector(".tabs").addEventListener("keydown", e => {
    const i = TABS.indexOf(document.activeElement.dataset.tab); if (i < 0) return;
    let n = -1; if (e.key === "ArrowRight") n = (i + 1) % 2; else if (e.key === "ArrowLeft") n = (i + 1) % 2; else if (e.key === "Home") n = 0; else if (e.key === "End") n = 1;
    if (n >= 0) { e.preventDefault(); setTab(TABS[n], true); }
  });
  $("learn-flat").addEventListener("click", e => {
    const l = e.target.closest("[data-learn]"), o = e.target.closest("[data-open-basic]"), g = e.target.closest("[data-tab-go]");
    if (l) { const k = l.dataset.learn; learned.has(k) ? learned.delete(k) : learned.add(k); lSave(); refreshLearn(); }
    if (o) openBasic(o.dataset.openBasic);
    if (g) { const part = $("panel-" + g.dataset.tabGo); setTab("learn"); part.scrollIntoView({ behavior: "smooth", block: "start" }); }
  });

  /* Events (one listener each, using event delegation) */
  $("timeline").addEventListener("change", e => { if (e.target.dataset.topic) toggle(e.target.dataset.topic, e.target.checked); });
  $("timeline").addEventListener("click", e => {
    const b = e.target.closest("[data-stage]"); if (!b) return;
    const s = stages[Number(b.dataset.stage)], all_ = s.topics.every(t => done.has(t.id));
    s.topics.forEach(t => (all_ ? done.delete(t.id) : done.add(t.id))); save(); refresh();
  });
  $("nextBox").addEventListener("click", e => {
    const d = e.target.closest("[data-done]"), g = e.target.closest("[data-go]");
    if (d) toggle(d.dataset.done, true);
    if (g) { const li = $("t-" + g.dataset.go); li.scrollIntoView({ behavior: "smooth", block: "center" }); li.classList.remove("flash"); void li.offsetWidth; li.classList.add("flash"); $("c-" + g.dataset.go).focus({ preventScroll: true }); }
  });
  $("resetBtn").addEventListener("click", () => {
    if (!resetArmed) { resetArmed = true; refresh(); setTimeout(() => { resetArmed = false; refresh(); }, 4000); return; }
    resetArmed = false; done = new Set(); save(); refresh();
  });
  select.addEventListener("change", () => { const t = currentTab(); build(); setTab(t); });
  const currentTab = () => TABS.filter(t => $("tab-" + t).getAttribute("aria-selected") === "true")[0];
  pace.addEventListener("change", () => { refresh(); if (RT.has(careerId)) refreshStaged(); });
  const qt = new URLSearchParams(location.search).get("tab");   // read BEFORE build() rewrites the address
  build();
  setTab(qt === "plan" ? "plan" : "learn");
  if (qt === "basics" || qt === "ai") { const part = $("panel-" + qt); if (part && !$("learn-flat").hidden) setTimeout(() => part.scrollIntoView({ block: "start" }), 0); }
});
