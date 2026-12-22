/* Run:  node tools/check-assignments.js
   Checks the Practice Projects task data and completion rules (Stage D1). No browser needed. */
const path = require("path");
const root = path.join(__dirname, "..");
const D = require(path.join(root, "data/assignments-deep-qa.js"));
require(path.join(root, "data/assignments-deep-d2-group1.js"));
require(path.join(root, "data/assignments-deep-d2-group2-3.js"));
const R = require(path.join(root, "assignments-rules.js"));
let pass = 0, fail = 0;
const t = (name, cond) => { cond ? pass++ : (fail++, console.log("FAIL:", name)); };

const levelIds = D.levels.map(l => l.id);
t("four levels in order", levelIds.join() === "beginner,basic,intermediate,advanced");

Object.keys(D.careers).forEach(cid => {
  const tasks = D.careers[cid].tasks;
  t(cid + ": 8 tasks", tasks.length === 8);
  t(cid + ": unique task ids", new Set(tasks.map(x => x.id)).size === tasks.length);
  t(cid + ": unique titles", new Set(tasks.map(x => x.title)).size === tasks.length);
  levelIds.forEach(l => t(cid + ": 2 tasks at " + l, tasks.filter(x => x.level === l).length === 2));
  tasks.forEach(x => {
    const n = cid + "/" + x.id;
    ["purpose", "scenario", "produce", "reflection"].forEach(f => t(n + " has " + f, typeof x[f] === "string" && x[f].length > 20));
    ["materials", "tools", "steps", "sample"].forEach(f => t(n + " has " + f, Array.isArray(x[f]) && x[f].length >= 1));
    t(n + " has 3 to 6 steps", x.steps.length >= 3 && x.steps.length <= 6);
    t(n + " has exactly 4 rubric criteria", Array.isArray(x.rubric) && x.rubric.length === 4 && x.rubric.every(r => r.c && r.two));
    t(n + " minutes 45 to 90", x.minutes >= 45 && x.minutes <= 90);
    t(n + " level is valid", levelIds.includes(x.level));
    // The five discovery methods must not be reused here.
    t(n + " does not reuse a discovery method name", !/^(practical|situation|experience|interest|knowledge)\b/i.test(x.title));
  });
});
// All currently delivered career sets must have unique task titles.
const allTitles = [].concat(...Object.values(D.careers).map(c => c.tasks.map(x => x.title)));
t("no repeated titles across careers", new Set(allTitles).size === allTitles.length);

// ---- Completion rules ----
const long = "x".repeat(R.MIN_DELIVERABLE), refl = "y".repeat(R.MIN_REFLECTION);
const full = (o) => Object.assign({ deliverable: long, reflection: refl, scores: [2, 1, 0, 2], done: true }, o);
t("empty task is Not started", R.status({}) === "Not started" && R.status(undefined) === "Not started");
t("short work is not an attempt", !R.attempted({ deliverable: "x".repeat(R.MIN_DELIVERABLE - 1) }));
t("long enough work is an attempt", R.attempted({ deliverable: long }));
t("spaces do not count as work", !R.attempted({ deliverable: " ".repeat(200) }));
t("unscored is not scored", !R.scored({ scores: [2, 2, null, 2] }));
t("bad score value rejected", !R.scored({ scores: [2, 2, 3, 2] }));
t("score adds up", R.score(full()) === 5);
t("a score of 0 is allowed and still completes", R.isDone(full({ scores: [0, 0, 0, 0] })) && R.score(full({ scores: [0, 0, 0, 0] })) === 0);
t("complete needs work", !R.isDone(full({ deliverable: "" })));
t("complete needs all scores", !R.isDone(full({ scores: [2, 2, 2, null] })));
t("complete needs reflection", !R.isDone(full({ reflection: "short" })));
t("complete needs the tick", !R.isDone(full({ done: false })));
t("all parts present completes", R.isDone(full()) && R.status(full()) === "Completed");
t("a completed task un-completes if the work is deleted", !R.isDone(full({ deliverable: "" })));
t("missing list names every gap", R.missing({}).length === 3 && R.missing(full()).length === 0);
t("partial work is In progress", R.status({ deliverable: "some" }) === "In progress");
t("progress counts only real completions", R.progress([{ id: "a" }, { id: "b" }], { a: full(), b: full({ done: false }) }).done === 1);

console.log(fail ? `${fail} FAILED, ${pass} passed` : `All ${pass} assignment checks passed`);
process.exit(fail ? 1 : 0);
