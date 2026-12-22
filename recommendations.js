/* SkillPath – My Career Matches (vanilla JavaScript, no libraries)

   No invented match scores or percentages. This page reads ONLY the current user's own saved work
   (synced with the user's account via sync.js / localStorage) and shows, for all eight careers:
   - Part A – Start Here (Optional) starting suggestions with the exact answers behind them
   - Completed knowledge questions and area-by-area factual results
   - Practical activities status and written-work status (from skill-evaluation.js)
   - Interest and reflection evidence (explicitly unscored, for exploration only)
   - Clear separation between explored careers, knowledge-checked-only careers, and not-yet-assessed careers
   Every career is always shown by default and always remains open to explore. */
document.addEventListener("DOMContentLoaded", () => {
  const CONTENT = window.SkillPathAssignmentContent;
  const G = window.SkillPathGuided;
  const Q = window.SkillPathKnowledgeQuestions;
  const E = window.SkillPathEvaluation;
  const list = document.getElementById("careerList");
  if (!CONTENT || !G || !Q || !E || !list) {
    if (list) list.innerHTML = '<li class="reco-card is-unassessed"><p>The career data could not be loaded. Please refresh the page.</p></li>';
    return;
  }

  const $ = id => document.getElementById(id);
  const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const isObj = v => v !== null && typeof v === "object" && !Array.isArray(v);
  const readObj = key => {
    try {
      const parsed = JSON.parse(localStorage.getItem(key));
      return isObj(parsed) ? parsed : {};
    } catch (e) {
      return {};
    }
  };
  const clip = (text, max) => {
    const clean = String(text || "").trim().replace(/\s+/g, " ");
    return clean.length > max ? clean.slice(0, max - 1) + "\u2026" : clean;
  };

  const ids = Object.keys(CONTENT.careers);
  const methods = (CONTENT.methods || []).filter(m => m.id !== "qa");
  const methodIndexById = {};
  methods.forEach((m, idx) => { methodIndexById[m.id] = idx; });

  const chipClass = l => ({
    "Demonstrated": "ev-d",
    "Developing": "ev-v",
    "Needs Practice": "ev-n",
    "Not Yet Assessed": "ev-x"
  }[l] || "ev-x");
  const chip = l => `<span class="rc-chip ${chipClass(l)}">${esc(l)}</span>`;

  let filter = "all";

  function methodState(entry) {
    const note = entry && typeof entry.note === "string" ? entry.note.trim() : "";
    const done = !!(entry && entry.done);
    const label = E.activityStatus(entry);
    let detail = "Not started";
    if (done && note.length >= E.MIN_NOTE_CHARS) detail = "Completed with written notes";
    else if (done && note.length) detail = `Completed (short note saved \u2014 add more detail for stronger evidence)`;
    else if (done) detail = "Marked completed (no written notes saved yet)";
    else if (note.length) detail = "Notes saved (not marked completed yet)";
    return { done, note, label, detail, started: done || note.length > 0 };
  }

  function gather() {
    const guidedAnswers = readObj("skillpath-guided-answers-v1");
    const careerStore = readObj("skillpath-discover-careers-v1");
    const knowledgeAnswers = readObj("skillpath-it-knowledge-check-v1");
    const result = E.evaluateAll({
      careerIds: ids,
      questions: Q,
      knowledgeAnswers,
      careerStore,
      guidedAnswers,
      guided: G
    });

    // Reasons from Part A – Start Here (Optional)
    const points = {};
    const reasons = {};
    const reasonDetails = {};
    let answered = 0;

    G.questions.forEach(q => {
      const picked = Array.isArray(guidedAnswers[q.id]) ? guidedAnswers[q.id] : [];
      const validPicked = q.options.filter(o => picked.includes(o.id));
      if (validPicked.length) answered++;
      validPicked.forEach(o => {
        (o.careers || []).forEach(c => {
          if (!CONTENT.careers[c]) return;
          points[c] = (points[c] || 0) + 1;
          (reasons[c] = reasons[c] || []).push(o.label);
          (reasonDetails[c] = reasonDetails[c] || []).push({
            questionId: q.id,
            questionText: q.text,
            optionLabel: o.label
          });
        });
      });
    });

    // Index answered Knowledge Check questions by area (only valid question indexes & numeric choices)
    const answeredByArea = {};
    let totalKnowledgeAnswered = 0;
    Q.forEach((q, idx) => {
      const choice = knowledgeAnswers[idx];
      const isValid = typeof choice === "number" && Number.isInteger(choice) && choice >= 0 && choice < q[1].length;
      if (!isValid) return;
      totalKnowledgeAnswered++;
      const area = q[3];
      (answeredByArea[area] = answeredByArea[area] || []).push({
        index: idx,
        question: q[0],
        chosenText: q[1][choice],
        correct: choice === q[2],
        area
      });
    });

    // Per-career exploration & assessment status
    const status = {};
    ids.forEach(id => {
      const w = isObj(careerStore[id]) ? careerStore[id] : {};
      const r = result.careers[id];
      const methodStates = {};
      let startedMethods = 0;
      let completedMethods = 0;
      methods.forEach(m => {
        const st = methodState(w[m.id]);
        methodStates[m.id] = st;
        if (st.started) startedMethods++;
        if (st.done) completedMethods++;
      });

      const hasActivityWork = startedMethods > 0;
      const hasKnowledge = r.knowledge.answered > 0;
      let statusKey = "unassessed";
      let statusLabel = "Not yet assessed";
      if (hasActivityWork) {
        statusKey = "explored";
        statusLabel = "Explored";
      } else if (hasKnowledge) {
        statusKey = "knowledge";
        statusLabel = "Knowledge checked only";
      }

      const areas = E.CAREER_AREAS[id] || [];
      const completedQuestions = [];
      areas.forEach(area => {
        (answeredByArea[area] || []).forEach(item => completedQuestions.push(item));
      });

      const practicalStarted = E.PRACTICAL_METHODS.filter(m => methodStates[m] && methodStates[m].started).length;

      status[id] = {
        key: statusKey,
        label: statusLabel,
        hasActivityWork,
        hasKnowledge,
        startedMethods,
        completedMethods,
        practicalStarted,
        methodStates,
        areas,
        completedQuestions
      };
    });

    const top = G.careerOrder
      .filter(c => CONTENT.careers[c] && points[c] > 0)
      .sort((a, b) => points[b] - points[a] || G.careerOrder.indexOf(a) - G.careerOrder.indexOf(b))
      .slice(0, 3);

    const beginnerTrio = (G.beginnerTrio || []).filter(c => CONTENT.careers[c]);

    return {
      result,
      points,
      reasons,
      reasonDetails,
      answered,
      totalKnowledgeAnswered,
      status,
      top,
      beginnerTrio
    };
  }

  function renderSummary(d) {
    const exploredCount = ids.filter(id => d.status[id].key === "explored").length;
    const knowledgeOnlyCount = ids.filter(id => d.status[id].key === "knowledge").length;
    const unassessedCount = ids.filter(id => d.status[id].key === "unassessed").length;
    const sub = $("heroSub");
    if (exploredCount) {
      sub.textContent = `You have explored ${exploredCount} of ${ids.length} careers with saved activities so far.`;
    } else if (d.totalKnowledgeAnswered) {
      sub.textContent = "You have completed some IT Knowledge Check questions. Try a career's activities to build practical evidence.";
    } else {
      sub.textContent = "You have not tried any career activities yet. That is completely fine \u2014 every career is open to explore.";
    }

    const summary = $("evidenceSummary");
    if (!summary) return;
    const items = [
      ["Part A starter questions", `${d.answered} of ${G.questions.length} answered`],
      ["IT Knowledge Check", `${d.totalKnowledgeAnswered} of ${Q.length} answered`],
      ["Explored careers", `${exploredCount} of ${ids.length}`],
      ["Not yet assessed", `${unassessedCount} of ${ids.length}`]
    ];
    if (knowledgeOnlyCount) {
      items.push(["Knowledge checked only", `${knowledgeOnlyCount} of ${ids.length}`]);
    }
    summary.innerHTML = items.map(([label, val]) => `<li><span>${esc(label)}</span><strong>${esc(val)}</strong></li>`).join("");
  }

  function renderTop(d) {
    const box = $("tryFirst");
    if (!d.answered) {
      box.innerHTML = `<p>Answer the optional starter questions in <a class="link" href="discover-skills.html">Part A &ndash; Start Here (Find My Skills)</a> to see careers you could try first, or pick any career below to start exploring.</p>`;
      return;
    }
    if (!d.top.length) {
      const picks = d.beginnerTrio.map(id => {
        const c = CONTENT.careers[id];
        return `<li class="is-fallback">
          <div class="pick-body">
            <b>${esc(c.icon)} ${esc(c.title)}</b>
            <small>Beginner-friendly starting suggestion (not based on evidence of suitability).</small>
            <div class="pick-links">
              <a href="discover-skills.html?career=${encodeURIComponent(id)}">Try activities</a>
              <a href="#career-${encodeURIComponent(id)}" data-jump="${encodeURIComponent(id)}">View card</a>
            </div>
          </div>
        </li>`;
      }).join("");
      box.innerHTML = `<h3 class="mini-title">Beginner-friendly careers to try first</h3>
        <p class="try-note">Your Part A answers did not point to a specific career yet (for example, choosing &ldquo;I am not sure&rdquo;), and that is completely fine. You can try one of these common starting points or any other career below.</p>
        <ol class="top-picks">${picks}</ol>`;
      return;
    }

    box.innerHTML = `<h3 class="mini-title">Suggested careers to try first (from your Part A answers)</h3>
      <p class="try-note">These suggestions come directly from your saved Part A answers. They are starting ideas, not final decisions or scores.</p>
      <ol class="top-picks">${d.top.map(id => {
        const c = CONTENT.careers[id];
        const whyList = (d.reasons[id] || []).map(t => "&ldquo;" + esc(t) + "&rdquo;").join(", ");
        const st = d.status[id];
        return `<li>
          <div class="pick-body">
            <b>${esc(c.icon)} ${esc(c.title)}</b>
            <small>You chose: ${whyList}</small>
            <div class="pick-links">
              <a href="discover-skills.html?career=${encodeURIComponent(id)}">${st.hasActivityWork ? "Continue activities" : "Try activities"}</a>
              <a href="#career-${encodeURIComponent(id)}" data-jump="${encodeURIComponent(id)}">View evidence</a>
            </div>
          </div>
        </li>`;
      }).join("")}</ol>`;
  }

  function renderWhy(id, d) {
    const pickedReasons = d.reasons[id] || [];
    if (pickedReasons.length) {
      return `<p class="why"><b>Why it may suit you:</b> From Part A, you chose ${pickedReasons.map(t => "&ldquo;" + esc(t) + "&rdquo;").join(", ")}.</p>`;
    }
    if (!d.answered) {
      return `<p class="why"><b>Why it may suit you:</b> You have not answered <a class="link" href="discover-skills.html">Part A &ndash; Start Here</a> yet. Try those optional questions or explore this career directly &mdash; it remains completely open.</p>`;
    }
    return `<p class="why"><b>Why it may suit you:</b> None of your Part A answers pointed here yet. Missing evidence does not mean this career is unsuitable &mdash; you can still explore it anytime.</p>`;
  }

  function renderKnowledgeDetails(st, r, d) {
    const areaRows = st.areas.map(areaName => {
      const a = d.result.areas[areaName];
      if (!a || !a.answered) {
        return `<li><span>${esc(areaName)}</span><span class="ev-meta">Not answered yet</span></li>`;
      }
      return `<li><span>${esc(areaName)}</span><span class="ev-meta">${a.correct} of ${a.answered} answered correct (${a.total} total in check)</span></li>`;
    }).join("");

    let qBlock = `<p class="ev-empty">No related Knowledge Check questions answered yet. <a class="link" href="skill-knowledge-check.html">Take the IT Knowledge Check</a> to check which concepts you recognise.</p>`;
    if (st.completedQuestions.length) {
      qBlock = `<ul class="ev-sublist">${st.completedQuestions.map(item => `
        <li>
          <span class="ev-q-state ${item.correct ? "is-ok" : "is-review"}">${item.correct ? "Correct" : "Review"}</span>
          <div class="ev-q-text">
            <strong>${esc(item.question)}</strong>
            <small>${esc(item.area)} &middot; Your answer: ${esc(item.chosenText)}</small>
          </div>
        </li>`).join("")}</ul>`;
    }
    return `<div class="ev-group">
      <h4>Completed knowledge questions (${r.knowledge.answered} answered)</h4>
      <ul class="ev-area-mini">${areaRows}</ul>
      ${qBlock}
    </div>`;
  }

  function renderPracticalDetails(id, st) {
    const career = CONTENT.careers[id];
    const items = E.PRACTICAL_METHODS.map(mid => {
      const m = methods.find(x => x.id === mid);
      const actIdx = methodIndexById[mid];
      const actTitle = career.activities && career.activities[actIdx] ? career.activities[actIdx][0] : m.title;
      const ms = st.methodStates[mid];
      const preview = ms.note ? `<small class="ev-note-preview">Saved note: &ldquo;${esc(clip(ms.note, 110))}&rdquo;</small>` : "";
      return `<li>
        <div class="ev-row-head"><span><strong>${esc(m ? m.title : mid)}</strong> &mdash; ${esc(actTitle)}</span>${chip(ms.label)}</div>
        <small>${esc(ms.detail)}</small>
        ${preview}
      </li>`;
    }).join("");
    return `<div class="ev-group">
      <h4>Practical activities</h4>
      <ul class="ev-activity-list">${items}</ul>
    </div>`;
  }

  function renderInterestDetails(id, d, st) {
    const career = CONTENT.careers[id];
    const guidedDetails = d.reasonDetails[id] || [];
    const guidedHtml = guidedDetails.length
      ? `<ul class="ev-guided-list">${guidedDetails.map(g => `<li><small>${esc(g.questionText)}</small><strong>&ldquo;${esc(g.optionLabel)}&rdquo;</strong></li>`).join("")}</ul>`
      : `<p class="ev-empty">No Part A answers pointed to this career yet.</p>`;

    const reflectionItems = ["self", "interest"].map(mid => {
      const m = methods.find(x => x.id === mid);
      const actIdx = methodIndexById[mid];
      const actTitle = career.activities && career.activities[actIdx] ? career.activities[actIdx][0] : (m ? m.title : mid);
      const ms = st.methodStates[mid];
      const statusText = ms.label === "Not Yet Assessed" ? "Not started" : ms.label === "Demonstrated" ? "Completed" : "Started";
      const preview = ms.note ? `<small class="ev-note-preview">Saved note: &ldquo;${esc(clip(ms.note, 110))}&rdquo;</small>` : "";
      return `<li>
        <div class="ev-row-head"><span><strong>${esc(m ? m.title : mid)}</strong> &mdash; ${esc(actTitle)}</span><span class="ev-meta">${esc(statusText)}</span></div>
        <small>${esc(ms.detail)}</small>
        ${preview}
      </li>`;
    }).join("");

    return `<div class="ev-group">
      <h4>Interest and reflection evidence <span class="ev-unscored">(for exploration only &mdash; not scored)</span></h4>
      ${guidedHtml}
      <ul class="ev-activity-list">${reflectionItems}</ul>
    </div>`;
  }

  function card(id, d) {
    const c = CONTENT.careers[id];
    const r = d.result.careers[id];
    const st = d.status[id];
    const isSuggested = d.top.includes(id);

    const kNote = r.knowledge.answered
      ? `${r.knowledge.correct} of ${r.knowledge.answered} answered correct`
      : "No related questions answered yet";

    let pNote = `${r.practical.demonstrated} of ${r.practical.total} completed with written notes`;
    if (st.practicalStarted > r.practical.demonstrated) {
      pNote += ` (${st.practicalStarted} started)`;
    }

    const iParts = [];
    if (r.interest.guidedAnswers) iParts.push(`${r.interest.guidedAnswers} Part A answer${r.interest.guidedAnswers === 1 ? "" : "s"}`);
    else iParts.push("No Part A answers yet");
    iParts.push(`Self-assessment: ${r.interest.selfAssessment.toLowerCase()}`);
    iParts.push(`Interest activity: ${r.interest.interestActivity.toLowerCase()}`);

    const cardClasses = ["reco-card", `is-${st.key}`];
    if (isSuggested) cardClasses.push("is-suggested");

    const statusSub = st.key === "explored"
      ? `${st.completedMethods} of ${methods.length} completed \u00b7 ${st.startedMethods} started`
      : st.key === "knowledge"
        ? "No career activities tried yet"
        : "Not tried or assessed yet";

    return `<li class="${cardClasses.join(" ")}" id="career-${esc(id)}">
      <div class="rc-head">
        <span class="rc-icon" aria-hidden="true">${esc(c.icon)}</span>
        <div class="rc-title">
          <div class="rc-badges">
            <span class="rc-status-badge status-${st.key}">${esc(st.label)}</span>
            ${isSuggested ? '<span class="rc-status-badge status-suggested">Suggested to try first</span>' : ""}
          </div>
          <h3>${esc(c.title)}</h3>
          <span class="rc-cat">${esc(statusSub)}</span>
        </div>
      </div>
      ${renderWhy(id, d)}
      <div class="rc-evidence">
        <div class="rc-ev-box">
          <span class="rc-ev-label">Knowledge (Q&amp;A)</span>
          ${chip(r.knowledge.label)}
          <small>${esc(kNote)}</small>
        </div>
        <div class="rc-ev-box">
          <span class="rc-ev-label">Practical evidence</span>
          ${chip(r.practical.label)}
          <small>${esc(pNote)}</small>
        </div>
        <div class="rc-ev-box">
          <span class="rc-ev-label">Interest &amp; reflection</span>
          <span class="rc-chip ev-info">Not scored</span>
          <small>${esc(iParts.join(" \u00b7 "))}</small>
        </div>
      </div>
      <details class="ev-details">
        <summary>View your evidence for ${esc(c.title)}</summary>
        <div class="ev-details-body">
          ${renderKnowledgeDetails(st, r, d)}
          ${renderPracticalDetails(id, st)}
          ${renderInterestDetails(id, d, st)}
        </div>
      </details>
      <p class="rc-next"><strong>Next step:</strong> ${esc(r.next)}</p>
      <div class="rc-foot rc-actions">
        <a class="btn btn-primary" href="discover-skills.html?career=${encodeURIComponent(id)}">${st.hasActivityWork ? "Continue activities" : "Try activities"}</a>
        <a class="btn btn-outline" href="career-details.html?career=${encodeURIComponent(id)}">Career details</a>
        <a class="btn btn-outline" href="roadmap.html?career=${encodeURIComponent(id)}">Roadmap</a>
      </div>
    </li>`;
  }

  function buildFilters(d) {
    const counts = {
      all: ids.length,
      suggested: d.top.length,
      explored: ids.filter(id => d.status[id].key === "explored").length,
      knowledge: ids.filter(id => d.status[id].key === "knowledge").length,
      unassessed: ids.filter(id => d.status[id].key === "unassessed").length
    };
    const items = [["all", `All careers (${counts.all})`]];
    if (counts.suggested > 0) items.push(["suggested", `Suggested first (${counts.suggested})`]);
    items.push(["explored", `Explored (${counts.explored})`]);
    if (counts.knowledge > 0) items.push(["knowledge", `Knowledge checked only (${counts.knowledge})`]);
    items.push(["unassessed", `Not yet assessed (${counts.unassessed})`]);

    if (!items.some(([k]) => k === filter)) filter = "all";
    $("filters").innerHTML = items
      .map(([k, label]) => `<button type="button" class="chip" data-f="${k}" aria-pressed="${filter === k}">${esc(label)}</button>`)
      .join("");
  }

  function matchesFilter(id, d) {
    if (filter === "all") return true;
    if (filter === "suggested") return d.top.includes(id);
    return d.status[id].key === filter;
  }

  function draw() {
    const d = gather();
    renderSummary(d);
    renderTop(d);
    buildFilters(d);

    const shown = ids.filter(id => matchesFilter(id, d));
    list.innerHTML = shown.length
      ? shown.map(id => card(id, d)).join("")
      : '<li class="reco-card is-unassessed"><p>No careers in this filter yet. Choose &ldquo;All careers&rdquo; to explore any career.</p></li>';
    $("resultCount").textContent = `Showing ${shown.length} of ${ids.length} careers`;
  }

  $("filters").addEventListener("click", e => {
    const b = e.target.closest("[data-f]");
    if (!b) return;
    filter = b.dataset.f;
    draw();
  });

  $("tryFirst").addEventListener("click", e => {
    const a = e.target.closest("[data-jump]");
    if (!a) return;
    const id = a.dataset.jump;
    if (filter !== "all") {
      filter = "all";
      draw();
    }
    const target = document.getElementById("career-" + id);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      const details = target.querySelector("details.ev-details");
      if (details) details.open = true;
    }
  });

  window.addEventListener("pageshow", draw);
  window.addEventListener("storage", draw);
  window.addEventListener("skillpath:progress", draw);
  draw();
});
