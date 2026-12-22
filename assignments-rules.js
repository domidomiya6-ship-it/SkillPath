/* SkillPath – Career Assignments rules (Stage D1). Plain JavaScript. No page code, so Node can test it.
   A task counts as completed only when the student has really done the work:
     - written a deliverable of at least MIN_DELIVERABLE characters,
     - scored all four self-check criteria (0, 1 or 2),
     - written a reflection of at least MIN_REFLECTION characters,
     - and ticked "Mark as completed".
   Sample guidance can be opened only after an attempt (a deliverable of MIN_DELIVERABLE characters).
   The self-check is the student's own opinion. Nobody verifies it, so it is evidence, not a verified grade. */
(function (root) {
  var R = { MIN_DELIVERABLE: 40, MIN_REFLECTION: 20, CRITERIA: 4, MAX_SCORE: 8 };
  var len = function (s) { return String(s == null ? "" : s).trim().length; };

  R.attempted = function (s) { return !!s && len(s.deliverable) >= R.MIN_DELIVERABLE; };
  R.scored = function (s) {
    return !!s && Array.isArray(s.scores) && s.scores.length === R.CRITERIA &&
      s.scores.every(function (v) { return v === 0 || v === 1 || v === 2; });
  };
  R.score = function (s) {
    if (!R.scored(s)) return null;
    return s.scores.reduce(function (a, b) { return a + b; }, 0);
  };
  R.ready = function (s) { return R.attempted(s) && R.scored(s) && len(s.reflection) >= R.MIN_REFLECTION; };
  R.isDone = function (s) { return !!s && s.done === true && R.ready(s); };
  /* What is still missing before the task can be completed (plain words for the student). */
  R.missing = function (s) {
    s = s || {};
    var m = [];
    if (!R.attempted(s)) m.push("write your work (at least " + R.MIN_DELIVERABLE + " characters)");
    if (!R.scored(s)) m.push("score all four self-check criteria");
    if (len(s.reflection) < R.MIN_REFLECTION) m.push("write a short reflection (at least " + R.MIN_REFLECTION + " characters)");
    return m;
  };
  R.status = function (s) {
    if (R.isDone(s)) return "Completed";
    if (s && (len(s.deliverable) || len(s.reflection) || (s.scores || []).some(function (v) { return v !== null && v !== undefined; }))) return "In progress";
    return "Not started";
  };
  /* Counts for one list of tasks: { done, total } */
  R.progress = function (tasks, store) {
    var done = tasks.filter(function (t) { return R.isDone(store && store[t.id]); }).length;
    return { done: done, total: tasks.length };
  };

  if (typeof module !== "undefined" && module.exports) module.exports = R;
  root.SkillPathTaskRules = R;
})(typeof window !== "undefined" ? window : globalThis);
