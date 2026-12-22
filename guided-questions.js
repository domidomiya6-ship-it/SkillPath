/* SkillPath – Initial Guided Questions script (vanilla JavaScript, no libraries)

   - Shows five simple questions (data/guided-questions.js). Students can choose "I am not sure".
   - Saves the answers in this browser (localStorage). Nothing is sent to a server.
   - Suggests up to three careers to TRY FIRST, with the reason for each.
   - A suggestion only guides the student. All eight careers always stay available.
   - Uses window.SkillPathDiscover (made by discover-six-methods.js) to open a career. */
document.addEventListener("DOMContentLoaded", () => {
  const G = window.SkillPathGuided;
  const CONTENT = window.SkillPathAssignmentContent;
  const box = document.getElementById("d6GuidedQuestions");
  const out = document.getElementById("d6GuidedResult");
  if (!G || !CONTENT || !box || !out) return;

  const KEY = "skillpath-guided-answers-v1";          // { g1: ["create","design"], g2: [...], ... }
  const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  let answers = {};
  try { answers = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { answers = {}; }
  if (typeof answers !== "object" || Array.isArray(answers)) answers = {};
  const save = () => {
    try { localStorage.setItem(KEY, JSON.stringify(answers)); } catch (e) { /* ignore */ }
    window.dispatchEvent(new Event("skillpath:progress"));   // tells the evaluation section to refresh
  };
  const chosen = qid => Array.isArray(answers[qid]) ? answers[qid] : [];

  /* ---------- Build the questions ---------- */
  box.innerHTML = G.questions.map((q, i) => `
    <fieldset class="d6-q">
      <legend><span class="d6-q-num">${i + 1}</span>${esc(q.text)}</legend>
      <p class="d6-q-hint">Select one or more answers.</p>
      <div class="d6-q-options">${q.options.map(o => `
        <label class="d6-q-option"><input type="checkbox" data-q="${q.id}" value="${o.id}" ${chosen(q.id).includes(o.id) ? "checked" : ""}><span>${esc(o.label)}</span></label>`).join("")}
      </div>
    </fieldset>`).join("");

  /* ---------- The rule: answers -> suggested careers ---------- */
  function suggest() {
    const points = {}, reasons = {};
    let answered = 0;
    G.questions.forEach(q => {
      const picked = chosen(q.id);
      if (picked.length) answered++;
      q.options.filter(o => picked.includes(o.id)).forEach(o => {
        o.careers.forEach(c => {
          points[c] = (points[c] || 0) + 1;
          (reasons[c] = reasons[c] || []).push(o.label);
        });
      });
    });
    const ranked = G.careerOrder.filter(c => points[c] > 0)
      .sort((a, b) => points[b] - points[a] || G.careerOrder.indexOf(a) - G.careerOrder.indexOf(b))
      .slice(0, 3);
    return { answered, ranked, points, reasons };
  }

  /* ---------- Show the suggestions ---------- */
  function renderResult() {
    const r = suggest();
    let ids = r.ranked, intro, fallback = false;
    if (!r.answered) {
      out.innerHTML = `<p class="d6-g-empty">Answer a few questions above to see careers you could try first. You can also skip this step and choose a career yourself.</p>`;
      window.SkillPathDiscover && window.SkillPathDiscover.setSuggested([]);
      return;
    }
    if (!ids.length) {
      ids = G.beginnerTrio; fallback = true;
      intro = "You are still exploring, and that is completely fine. Here are three beginner-friendly careers to try first. Trying them will help you discover what you enjoy.";
    } else {
      intro = "Based on your answers, these careers are a good place to start. Try them first, then explore any other career you are curious about.";
    }
    out.innerHTML = `<h3>Careers to try first</h3><p class="d6-g-intro">${esc(intro)}</p>
      <div class="d6-g-cards">${ids.map(id => {
        const c = CONTENT.careers[id];
        const why = fallback ? "Beginner-friendly activities that many students try first."
          : "You chose: " + r.reasons[id].slice(0, 3).map(t => "“" + t + "”").join(", ") + ".";
        return `<article class="d6-g-card"><div class="d6-g-card-top"><span class="d6-g-icon">${esc(c.icon)}</span><strong>${esc(c.title)}</strong></div><p>${esc(why)}</p><button type="button" class="d6-g-btn" data-try="${esc(id)}">Try ${esc(c.title)} activities &rarr;</button></article>`;
      }).join("")}</div>
      <p class="d6-g-warn">These are only starting suggestions. They do not prove that you have, or do not have, any skill. You can explore all eight careers, whether they are suggested or not. <a class="link" href="recommendations.html">See your suggestions and evidence in My Career Matches &rarr;</a></p>`;
    out.querySelectorAll("[data-try]").forEach(b => b.addEventListener("click", () => {
      if (window.SkillPathDiscover) window.SkillPathDiscover.chooseCareer(b.dataset.try, true);
    }));
    window.SkillPathDiscover && window.SkillPathDiscover.setSuggested(ids);
  }

  /* ---------- Events ---------- */
  box.addEventListener("change", e => {
    const input = e.target.closest("input[data-q]");
    if (!input) return;
    const q = G.questions.find(x => x.id === input.dataset.q);
    const opt = q.options.find(o => o.id === input.value);
    let picked = chosen(q.id).filter(x => x !== input.value);
    if (input.checked) {
      // "I am not sure" / "I have not tried any" cannot be mixed with the other answers.
      picked = opt.exclusive ? [input.value] : picked.filter(id => !q.options.find(o => o.id === id).exclusive).concat(input.value);
    }
    answers[q.id] = picked;
    box.querySelectorAll(`input[data-q="${q.id}"]`).forEach(el => { el.checked = picked.includes(el.value); });
    save();
    renderResult();
  });
  const clear = document.getElementById("d6GuidedClear");
  if (clear) clear.addEventListener("click", () => {
    answers = {}; save();
    box.querySelectorAll("input[data-q]").forEach(el => { el.checked = false; });
    renderResult();
  });
  renderResult();
});
