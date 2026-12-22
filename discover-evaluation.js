/* SkillPath – "What your work shows so far" section on Discover My Skills (vanilla JavaScript).
   It reads the student's saved work, asks skill-evaluation.js for the labels, and draws them.
   Nothing here decides a label: the rules live in skill-evaluation.js. */
document.addEventListener("DOMContentLoaded", () => {
  const E = window.SkillPathEvaluation, CONTENT = window.SkillPathAssignmentContent;
  const Q = window.SkillPathKnowledgeQuestions, G = window.SkillPathGuided;
  const list = document.getElementById("d6Eval"), areasBox = document.getElementById("d6EvalAreas");
  if (!E || !CONTENT || !Q || !list) return;

  const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const read = (key, fallback) => { try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch (e) { return fallback; } };
  const cls = label => ({ "Demonstrated": "ev-d", "Developing": "ev-v", "Needs Practice": "ev-n", "Not Yet Assessed": "ev-x" }[label] || "ev-x");
  const chip = label => `<span class="d6-ev ${cls(label)}">${esc(label)}</span>`;

  function draw() {
    const ids = Object.keys(CONTENT.careers);
    const knowledgeAnswers = read("skillpath-it-knowledge-check-v1", {});
    const result = E.evaluateAll({
      careerIds: ids, questions: Q, knowledgeAnswers,
      careerStore: read("skillpath-discover-careers-v1", {}),
      guidedAnswers: read("skillpath-guided-answers-v1", {}), guided: G
    });

    list.innerHTML = ids.map(id => {
      const c = CONTENT.careers[id], r = result.careers[id];
      const kNote = r.knowledge.answered ? `${r.knowledge.correct} of ${r.knowledge.answered} related questions correct` : "No related questions answered yet";
      const pNote = `${r.practical.demonstrated} of ${r.practical.total} practical activities completed with written work`;
      const iBits = [];
      if (r.interest.guidedAnswers) iBits.push(`Guided answers pointing here: ${r.interest.guidedAnswers}`);
      iBits.push(`Self-assessment: ${r.interest.selfAssessment.toLowerCase()}`, `Interest activity: ${r.interest.interestActivity.toLowerCase()}`);
      return `<article class="d6-ev-row">
        <h3>${esc(c.icon)} ${esc(c.title)}</h3>
        <div class="d6-ev-cell"><span class="d6-ev-head">Knowledge (Q&amp;A)</span>${chip(r.knowledge.label)}<small>${esc(kNote)}</small></div>
        <div class="d6-ev-cell"><span class="d6-ev-head">Practical evidence</span>${chip(r.practical.label)}<small>${esc(pNote)}</small></div>
        <div class="d6-ev-cell"><span class="d6-ev-head">Interest and reflection</span><small class="d6-ev-plain">${esc(iBits.join(" · "))}</small></div>
        <p class="d6-ev-next"><strong>Next step:</strong> ${esc(r.next)}</p>
      </article>`;
    }).join("");

    const answeredAny = Object.keys(knowledgeAnswers).length > 0;
    areasBox.innerHTML = `<ul class="d6-area-list">` + Object.values(result.areas).map(a => {
      const text = !a.answered ? "Not yet answered" : `${a.correct} of ${a.answered} correct`;
      const label = !a.answered ? "Not Yet Assessed" : a.correct === a.answered ? "Demonstrated" : a.correct ? "Developing" : "Needs Practice";
      return `<li><span>${esc(a.area)}</span><span>${chip(label)} <small>${esc(text)}</small></span></li>`;
    }).join("") + `</ul>` + (answeredAny ? "" : `<p class="d6-eval-warn">Take the IT Knowledge Check above to fill this in.</p>`);
  }

  window.addEventListener("skillpath:progress", draw);   // notes or ticks changed
  window.addEventListener("pageshow", draw);             // coming back from the Q&A page
  draw();
});
