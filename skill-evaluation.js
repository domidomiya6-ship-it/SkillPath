/* SkillPath – Skill Evaluation rules (Stage C). Plain JavaScript, no libraries.

   This file only DECIDES labels from the student's own saved work. It shows nothing on the page.
   It can run in the browser and in Node (see tools/check-evaluation.js).

   The four labels (from the SkillPath design):
     Demonstrated      - the student showed it through an activity or evidence
     Developing        - some understanding or some work, but more practice is needed
     Needs Practice    - the student needs more learning (only from wrong Knowledge Check answers)
     Not Yet Assessed  - not enough activities done to say anything

   IMPORTANT RULES
   - Skipping an activity, or choosing "I am not sure", NEVER produces "Needs Practice".
   - Interest is NOT a skill and never gets a label.
   - These are provisional, self-reported results. They are not validated scores. */
(function (root) {
  var MIN_NOTE_CHARS = 40;          // a completed activity needs at least this much written work to count as "Demonstrated"
  var MIN_QUESTIONS_FOR_DEMONSTRATED = 2;   // one question is too few to say "Demonstrated"

  var LABELS = { D: "Demonstrated", V: "Developing", N: "Needs Practice", X: "Not Yet Assessed" };

  /* Which Knowledge Check areas belong to which career (areas are the 4th item of each question). */
  var CAREER_AREAS = {
    "software-developer":    ["Programming", "Development Tools", "Database"],
    "full-stack-developer":  ["HTML", "CSS", "Programming", "Database"],
    "qa-software-tester":    ["Software Testing", "Programming"],
    "ui-ux-designer":        ["UI/UX", "HTML", "CSS"],
    "data-analyst":          ["Database"],
    "cybersecurity-analyst": ["Cybersecurity", "Networking"],
    "network-engineer":      ["Networking"],
    "devops-engineer":       ["Development Tools", "Networking", "Programming"]
  };
  /* The three methods that show what a student has DONE. */
  var PRACTICAL_METHODS = ["practical", "situation", "experience"];

  /* ---- Knowledge Check, by area ---- */
  function knowledgeByArea(questions, answers) {
    var areas = {};
    questions.forEach(function (q, i) {
      var a = areas[q[3]] = areas[q[3]] || { area: q[3], total: 0, answered: 0, correct: 0 };
      a.total++;
      if (answers && answers[i] !== undefined && answers[i] !== null) {
        a.answered++;
        if (answers[i] === q[2]) a.correct++;
      }
    });
    return areas;
  }

  /* ---- Knowledge label for one career ---- */
  function knowledgeForCareer(careerId, areaMap) {
    var answered = 0, correct = 0;
    (CAREER_AREAS[careerId] || []).forEach(function (name) {
      var a = areaMap[name];
      if (a) { answered += a.answered; correct += a.correct; }
    });
    var label;
    if (!answered) label = LABELS.X;
    else if (correct === answered && answered >= MIN_QUESTIONS_FOR_DEMONSTRATED) label = LABELS.D;
    else if (correct / answered >= 0.5) label = LABELS.V;
    else label = LABELS.N;
    return { label: label, answered: answered, correct: correct };
  }

  /* ---- Status of ONE activity (never "Needs Practice") ---- */
  function activityStatus(entry) {
    var note = entry && entry.note ? String(entry.note).trim() : "";
    var done = !!(entry && entry.done);
    if (done && note.length >= MIN_NOTE_CHARS) return LABELS.D;
    if (done || note.length) return LABELS.V;
    return LABELS.X;
  }

  /* ---- Practical evidence label for one career ---- */
  function practicalForCareer(careerWork) {
    var statuses = PRACTICAL_METHODS.map(function (m) { return activityStatus(careerWork && careerWork[m]); });
    var demonstrated = statuses.filter(function (s) { return s === LABELS.D; }).length;
    var started = statuses.filter(function (s) { return s !== LABELS.X; }).length;
    var label = demonstrated === PRACTICAL_METHODS.length ? LABELS.D : started ? LABELS.V : LABELS.X;
    return { label: label, demonstrated: demonstrated, started: started, total: PRACTICAL_METHODS.length, statuses: statuses };
  }

  /* ---- Reflection and interest (information only, never scored) ---- */
  function interestInfo(careerId, careerWork, guidedAnswers, guided) {
    var pointing = 0;
    if (guided && guidedAnswers) {
      guided.questions.forEach(function (q) {
        var picked = Array.isArray(guidedAnswers[q.id]) ? guidedAnswers[q.id] : [];
        q.options.forEach(function (o) { if (picked.indexOf(o.id) >= 0 && o.careers.indexOf(careerId) >= 0) pointing++; });
      });
    }
    function words(s) { return s === LABELS.X ? "Not started" : s === LABELS.D ? "Completed" : "Started"; }
    return {
      guidedAnswers: pointing,
      selfAssessment: words(activityStatus(careerWork && careerWork.self)),
      interestActivity: words(activityStatus(careerWork && careerWork.interest))
    };
  }

  /* ---- A short, kind next step ---- */
  function nextStep(k, p) {
    var noKnowledge = k.label === LABELS.X, noPractice = p.label === LABELS.X;
    if (noKnowledge && noPractice) return "Nothing assessed yet. Try this career's activities when you are curious.";
    if (noKnowledge) return "Answer the IT Knowledge Check to see which concepts you recognise.";
    if (noPractice) return "Try this career's practical, situation and experience activities.";
    if (p.label === LABELS.D && k.label === LABELS.D) return "Strong evidence so far. Explore this career's roadmap and assignments.";
    if (p.label === LABELS.D) return "You have shown practical work. Strengthen the concepts in the Learn Roadmap.";
    if (k.label === LABELS.D) return "You know the concepts. Complete more practical activities to show what you can do.";
    return "Keep practising. Finish the activities and review the Learn Roadmap.";
  }

  /* ---- Everything together ---- */
  function evaluateAll(input) {
    var areaMap = knowledgeByArea(input.questions || [], input.knowledgeAnswers || {});
    var careers = {};
    input.careerIds.forEach(function (id) {
      var work = (input.careerStore && input.careerStore[id]) || {};
      var k = knowledgeForCareer(id, areaMap);
      var p = practicalForCareer(work);
      careers[id] = { knowledge: k, practical: p, interest: interestInfo(id, work, input.guidedAnswers, input.guided), next: nextStep(k, p) };
    });
    return { areas: areaMap, careers: careers };
  }

  var api = { LABELS: LABELS, CAREER_AREAS: CAREER_AREAS, PRACTICAL_METHODS: PRACTICAL_METHODS, MIN_NOTE_CHARS: MIN_NOTE_CHARS,
    knowledgeByArea: knowledgeByArea, knowledgeForCareer: knowledgeForCareer, activityStatus: activityStatus,
    practicalForCareer: practicalForCareer, interestInfo: interestInfo, evaluateAll: evaluateAll };
  if (typeof module !== "undefined" && module.exports) module.exports = api; else root.SkillPathEvaluation = api;
})(typeof window !== "undefined" ? window : this);
