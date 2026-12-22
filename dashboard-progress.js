/* SkillPath – Dashboard progress strip (vanilla JavaScript).
   Reads the student's saved discovery work from this browser (localStorage) and shows simple counts.
   It never grades anything. If the data is missing, every count simply shows 0. */
document.addEventListener("DOMContentLoaded", () => {
  const C = window.SkillPathAssignmentContent, G = window.SkillPathGuided, Q = window.SkillPathKnowledgeQuestions;
  const $ = id => document.getElementById(id);
  if (!C || !G || !Q || !$("jpStarter")) return;
  const read = (k, f) => { try { const v = JSON.parse(localStorage.getItem(k)); return v === null || v === undefined ? f : v; } catch (e) { return f; } };
  const isObj = v => v && typeof v === "object" && !Array.isArray(v);

  const ids = Object.keys(C.careers);
  const methods = C.methods.filter(m => m.id !== "qa");
  const store = isObj(read("skillpath-discover-careers-v1", {})) ? read("skillpath-discover-careers-v1", {}) : {};
  const guided = isObj(read("skillpath-guided-answers-v1", {})) ? read("skillpath-guided-answers-v1", {}) : {};
  const know = isObj(read("skillpath-it-knowledge-check-v1", {})) ? read("skillpath-it-knowledge-check-v1", {}) : {};

  const starter = G.questions.filter(q => Array.isArray(guided[q.id]) && guided[q.id].length).length;
  let acts = 0, explored = 0;
  ids.forEach(id => {
    const w = isObj(store[id]) ? store[id] : {};
    const done = methods.filter(m => w[m.id] && w[m.id].done).length;
    const worked = methods.some(m => w[m.id] && (w[m.id].done || (w[m.id].note && String(w[m.id].note).trim())));
    acts += done; if (worked) explored++;
  });
  const knowN = Math.min(Object.keys(know).length, Q.length);

  const put = (id, n, total) => { $(id).textContent = n + " of " + total; $(id + "Bar").style.width = Math.round(100 * n / total) + "%"; };
  put("jpStarter", starter, G.questions.length);
  put("jpCareers", explored, ids.length);
  put("jpActs", acts, ids.length * methods.length);
  put("jpKnow", knowN, Q.length);

  const any = starter + explored + acts + knowN > 0;
  $("jpSub").textContent = any ? "Saved in this browser. Nothing here is a grade, and you can explore at your own pace." : "You have not started yet. That is fine. Begin with a few simple questions.";
  if (any) {
    $("jpStart").firstChild.textContent = "Continue skill discovery ";
    $("jpStatus1").textContent = "IN PROGRESS";
  }
  /* Tell the student which step to do now */
  const F = window.SkillPathFlow;
  if (F && F.discover().complete) {
    $("jpStart").firstChild.textContent = "Step 1 finished. See my career matches ";
    $("jpStart").href = "recommendations.html";
    $("jpStatus1").textContent = "DONE";
    const steps = document.querySelectorAll(".journey-step .step-status");
    if (steps[1]) steps[1].textContent = "DO THIS NEXT";
    document.querySelectorAll(".journey-step").forEach((s, i) => s.classList.toggle("current", i === 1));
  }
});
