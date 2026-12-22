/* Run:  node tools/check-evaluation.js
   Checks the Skill Evaluation rules with made-up students. No browser needed. */
const fs = require("fs"), path = require("path"), vm = require("vm");
const root = path.join(__dirname, "..");
const E = require(path.join(root, "skill-evaluation.js"));
const ctx = { window: {} }; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(root, "data/knowledge-questions.js"), "utf8"), ctx);
vm.runInContext(fs.readFileSync(path.join(root, "data/guided-questions.js"), "utf8"), ctx);
const Q = ctx.window.SkillPathKnowledgeQuestions, G = ctx.window.SkillPathGuided;
const ids = G.careerOrder; let pass = 0, fail = 0;
const t = (name, cond) => { cond ? pass++ : (fail++, console.log("FAIL:", name)); };
const L = E.LABELS, long = "I wrote a clear answer of well over forty characters here.";
const run = (o) => E.evaluateAll(Object.assign({ careerIds: ids, questions: Q, knowledgeAnswers: {}, careerStore: {}, guidedAnswers: {}, guided: G }, o));
const allRight = {}, allWrong = {};
Q.forEach((q, i) => { allRight[i] = q[2]; allWrong[i] = (q[2] + 1) % q[1].length; });

// every question area is used by at least one career
const used = new Set([].concat(...Object.values(E.CAREER_AREAS)));
t("every knowledge area belongs to a career", Q.every(q => used.has(q[3])));
t("every career has areas", ids.every(id => (E.CAREER_AREAS[id] || []).length));
t("10 questions loaded", Q.length === 10);

// 1. Brand-new student: everything Not Yet Assessed, nothing negative
let r = run({});
t("new student: all knowledge Not Yet Assessed", ids.every(id => r.careers[id].knowledge.label === L.X));
t("new student: all practical Not Yet Assessed", ids.every(id => r.careers[id].practical.label === L.X));
t("new student: no Needs Practice anywhere", ids.every(id => r.careers[id].knowledge.label !== L.N && r.careers[id].practical.label !== L.N));

// 2. Skipped / unfinished activities never give Needs Practice
r = run({ careerStore: { "qa-software-tester": { practical: { note: "", done: false } } } });
t("empty activity entry stays Not Yet Assessed", r.careers["qa-software-tester"].practical.label === L.X);
t("activityStatus: note only = Developing", E.activityStatus({ note: "short", done: false }) === L.V);
t("activityStatus: done + short note = Developing", E.activityStatus({ note: "short", done: true }) === L.V);
t("activityStatus: done + long note = Demonstrated", E.activityStatus({ note: long, done: true }) === L.D);
t("activityStatus: long note but not done = Developing", E.activityStatus({ note: long, done: false }) === L.V);
t("activityStatus: whitespace only = Not Yet Assessed", E.activityStatus({ note: "     ", done: false }) === L.X);

// 3. Practical evidence
const full = { practical: { note: long, done: true }, situation: { note: long, done: true }, experience: { note: long, done: true } };
r = run({ careerStore: { "ui-ux-designer": full, "data-analyst": { practical: { note: long, done: true } } } });
t("three finished activities = Demonstrated", r.careers["ui-ux-designer"].practical.label === L.D);
t("one finished activity = Developing", r.careers["data-analyst"].practical.label === L.V);
t("work in one career does not change another", r.careers["qa-software-tester"].practical.label === L.X);
t("self-assessment/interest alone do not count as practical", run({ careerStore: { "qa-software-tester": { self: { note: long, done: true }, interest: { note: long, done: true } } } }).careers["qa-software-tester"].practical.label === L.X);

// 4. Knowledge Check
r = run({ knowledgeAnswers: allRight });
t("all right: Data Analyst Demonstrated (2 Database questions)", r.careers["data-analyst"].knowledge.label === L.D);
t("all right: QA Demonstrated", r.careers["qa-software-tester"].knowledge.label === L.D);
t("all right: Network Engineer only Developing (1 question)", r.careers["network-engineer"].knowledge.label === L.V);
r = run({ knowledgeAnswers: allWrong });
t("all wrong: Data Analyst Needs Practice", r.careers["data-analyst"].knowledge.label === L.N);
r = run({ knowledgeAnswers: { 3: Q[3][2] } });                 // only one Database question answered, correct
t("one correct answer is not enough for Demonstrated", r.careers["data-analyst"].knowledge.label === L.V && r.careers["data-analyst"].knowledge.answered === 1);
t("unanswered careers stay Not Yet Assessed", r.careers["cybersecurity-analyst"].knowledge.label === L.X);
const areas = E.knowledgeByArea(Q, allRight);
t("area counts: Database has 2 questions, 2 correct", areas["Database"].total === 2 && areas["Database"].correct === 2);

// 5. Interest is information only
r = run({ guidedAnswers: { g4: ["test"], g3: ["broken"] } });
t("interest counts guided answers pointing to QA", r.careers["qa-software-tester"].interest.guidedAnswers === 2);
t("interest has no label field", !("label" in r.careers["qa-software-tester"].interest));
t("'I am not sure' adds nothing", run({ guidedAnswers: { g1: ["unsure"], g5: ["none"] } }).careers["qa-software-tester"].interest.guidedAnswers === 0);

// 6. Next step wording
const nsOk = Object.values(run({}).careers).every(c => typeof c.next === "string" && c.next.length > 10);
t("every career has a next step", nsOk);
t("next step: practical shown, knowledge missing", run({ careerStore: { "ui-ux-designer": full } }).careers["ui-ux-designer"].next.indexOf("Knowledge Check") >= 0);

// 7. Bad data does not crash
t("bad store values do not crash", (() => { try { run({ careerStore: { "qa-software-tester": null }, guidedAnswers: { g1: "oops" }, knowledgeAnswers: null }); return true; } catch (e) { return false; } })());

console.log(`\nSkill evaluation checks: ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
