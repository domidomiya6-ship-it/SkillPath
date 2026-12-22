/* SkillPath – Learn Roadmap content check (Stage 2A-2). NOT part of the website.
   Run from the project folder:  node tools/check-learn.js
   Checks that all eight careers have complete, different Basic Concepts and AI Integration lessons. */
const fs = require("fs"), path = require("path"), vm = require("vm");
const root = path.join(__dirname, "..");
const ctx = {}; vm.createContext(ctx);
for (const f of ["data/shared-data.js", "data/career-data.js", "data/learn-content.js"]) vm.runInContext(fs.readFileSync(path.join(root, f), "utf8"), ctx, { filename: f });
const D = ctx.SkillPathData, L = vm.runInContext("SkillPathLearn", ctx), T = vm.runInContext("SkillPathLearnTools", ctx);

let pass = 0, fail = 0;
const check = (ok, msg) => { ok ? pass++ : (fail++, console.log("FAIL  " + msg)); };
const text = v => typeof v === "string" && v.trim().length >= 20;
const short = v => typeof v === "string" && v.trim().length > 0;
const ids = Object.keys(D.careers);

check(Object.keys(L).join() === ids.join(), "learn content must exist for exactly the 8 careers, in career order");
check(T.get("not-a-career") === null && T.get("constructor") === null, "SkillPathLearnTools.get must return null for unknown ids");

const seen = {};   // text -> career, to detect copied text across careers
const dup = (career, label, value) => {
  const k = String(value).trim().toLowerCase();
  if (seen[k] && seen[k] !== career) check(false, `${career}: ${label} is copied from ${seen[k]}: "${value.slice(0, 60)}"`);
  else { pass++; seen[k] = career; }
};

for (const id of ids) {
  const c = L[id], w = `career ${id}`;
  check(c && c.basics.length === 6 && c.ai.length === 5, `${w}: needs 6 basic lessons and 5 AI lessons`);
  const basicIds = c.basics.map(b => b.id);
  check(basicIds.join() === "b1,b2,b3,b4,b5,b6" && c.ai.map(a => a.id).join() === "a1,a2,a3,a4,a5", `${w}: lesson ids must be b1-b6 and a1-a5`);
  c.basics.forEach(b => {
    const n = `${w} ${b.id}`;
    check(short(b.t) && text(b.explain) && text(b.ex) && text(b.why) && text(b.tryIt), `${n}: needs title, explanation, example, why it matters and a try-it activity`);
    check(Array.isArray(b.terms) && b.terms.length >= 2 && b.terms.every(t => t.length === 2 && short(t[0]) && short(t[1])), `${n}: needs at least 2 key terms [term, meaning]`);
    ["t", "explain", "ex", "tryIt"].forEach(f => dup(id, `${n} ${f}`, b[f]));
  });
  c.ai.forEach(a => {
    const n = `${w} ${a.id}`;
    check(short(a.t) && text(a.how) && text(a.prompt) && text(a.good) && text(a.limits) && text(a.first), `${n}: needs title, how AI helps, prompt, good result, limits and do-it-yourself-first`);
    check(Array.isArray(a.from) && a.from.length >= 1 && a.from.every(f => basicIds.includes(f)), `${n}: "from" must name existing basic concepts`);
    check(Array.isArray(a.tools) && a.tools.length >= 2 && a.tools.every(t => t.length === 2 && short(t[0]) && short(t[1])), `${n}: needs at least 2 tools [name, purpose]`);
    check(/\b(never|do not|don't|not|verify|check|review|unreviewed|confirm|recalculate|calculate|measure|always|keep|compare|anonymise|follow|test|remove|read|scan)/i.test(a.limits), `${n}: limits must give responsible-use advice`);
    ["t", "how", "prompt", "limits", "first"].forEach(f => dup(id, `${n} ${f}`, a[f]));
  });
  const covered = new Set(c.ai.flatMap(a => a.from));
  check(basicIds.every(b => covered.has(b)), `${w}: every basic concept must be covered by at least one AI lesson`);
  check(c.ai.every(a => a.from.length >= 1), `${w}: every AI lesson must link to a basic concept`);
  // soft gate logic
  const first = c.ai[0];
  check(T.gate(id, first, []).ready === false && T.gate(id, first, first.from).ready === true, `${w}: soft gate must be open only when linked concepts are learned`);
  check(T.progress(id, ["b1", "a1"]).basics === 1 && T.progress(id, ["b1", "a1"]).ai === 1, `${w}: progress counts must be correct`);
}

// Study plan keys are untouched and separate from the learn key
check(T.storageKey("data-analyst") === "skillpath-learn-data-analyst", "learn storage key format");
check(T.storageKey("data-analyst") !== "skillpath-roadmap-data-analyst", "learn key must differ from the Study plan key");

// Each career's lessons really are about that career (keyword spot-check)
const KW = { "software-developer": /function|code|git/i, "full-stack-developer": /api|front end|database/i, "qa-software-tester": /test case|defect|bug/i,
  "ui-ux-designer": /user|wireframe|persona/i, "data-analyst": /data|sql|chart/i, "cybersecurity-analyst": /threat|log|security/i,
  "network-engineer": /ip address|subnet|router|dns/i, "devops-engineer": /pipeline|docker|container|linux/i };
ids.forEach(id => check(KW[id].test(JSON.stringify(L[id])), `career ${id}: content must mention its own topics`));
// ... and does not repeat another career's lesson titles
const titles = ids.flatMap(id => L[id].basics.concat(L[id].ai).map(l => l.t));
check(new Set(titles).size === titles.length, "all 88 lesson titles must be different");

console.log(`\n${ids.length} careers, ${titles.length} lessons. ${pass} checks passed, ${fail} failed.`);
console.log(fail ? "RESULT: FAIL" : "RESULT: PASS");
process.exitCode = fail ? 1 : 0;
