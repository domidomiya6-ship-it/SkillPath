/* SkillPath – QA staged Learn Roadmap validation. Run: node tools/check-roadmap.js */
const fs = require("fs"), path = require("path"), vm = require("vm");
const root = path.join(__dirname, "..");
const ctx = {}; vm.createContext(ctx);
for (const f of ["data/shared-data.js", "data/career-data.js", "data/learn-content.js", "data/learn-roadmap.js", "data/qa-expanded.js"])
  vm.runInContext(fs.readFileSync(path.join(root, f), "utf8"), ctx);
const V2 = ctx.SkillPathRoadmapV2, MAP = ctx.SkillPathLegacyMap, RT = ctx.SkillPathRoadmapTools, OLD = ctx.SkillPathLearn;
let pass = 0, fail = 0; const ok = (c, m) => { c ? pass++ : (fail++, console.log("FAIL  " + m)); };
const text = v => typeof v === "string" && v.trim().length >= 20;
const short = v => typeof v === "string" && v.trim().length > 0;
const words = s => s.trim().split(/\s+/).length;
const ids = Object.keys(V2);
ok(ids.length === 1 && ids[0] === "qa-software-tester", "only QA uses staged roadmap in this delivery");
for (const id of ids) {
  const r = V2[id], all = RT.topics(id), topicIds = all.map(t => t.id);
  ok(!!ctx.SkillPathData.careers[id], id + ": is a real career");
  ok(r.stages.length === 8, id + ": has eight learning stages");
  ok(new Set(topicIds).size === topicIds.length, id + ": topic ids are unique");
  all.forEach((t, index) => {
    const n = id + " " + t.id;
    ok(short(t.t) && ["Beginner", "Intermediate", "Advanced"].includes(t.level) && Number.isFinite(t.hours) && t.hours > 0 && text(t.activity), n + ": title, level, hours and activity");
    ok(Array.isArray(t.resources) && t.resources.length >= 2 && t.resources.every(x => short(x[0]) && /^https:\/\//.test(x[1])), n + ": at least two HTTPS resources");
    if (t.kind === "basic") {
      ok(text(t.objective) && text(t.explain) && text(t.ex) && text(t.why) && Array.isArray(t.terms) && t.terms.length >= 2, n + ": complete beginner lesson fields");
      ok(Array.isArray(t.prereq) && t.prereq.every(p => topicIds.indexOf(p) >= 0 && topicIds.indexOf(p) < index), n + ": prerequisites exist and come earlier");
      ok(words(t.explain) >= 30, n + ": explanation is not a stub");
    } else {
      ok(t.kind === "ai" && text(t.how) && text(t.prompt) && text(t.good) && text(t.limits) && text(t.first) && text(t.verify) && t.tools.length >= 2, n + ": complete AI lesson fields");
      ok(t.from.length >= 1 && t.from.every(p => { const x = RT.topic(id, p); return x && x.kind === "basic" && topicIds.indexOf(p) < index; }), n + ": AI topic links to earlier basic topics");
      ok(/\b(never|do not|verify|check|recalculate|compare|read|review|confirm)/i.test(t.limits), n + ": responsible-use advice");
    }
  });
  r.stages.forEach(s => {
    const sum = s.topics.reduce((n, t) => n + t.hours, 0);
    ok(sum === s.hours, s.name + ": stage hours equal topic-hour total (" + sum + ")");
  });
  const basic = all.filter(t => t.kind === "basic"), ai = all.filter(t => t.kind === "ai");
  const covered = new Set(ai.flatMap(t => t.from));
  ok(covered.size / basic.length >= 0.35, id + ": AI integration meaningfully covers relevant basic topics");
  ok(r.stages.slice(1).every(s => s.project && text(s.project.objective) && s.project.steps.length >= 3 && s.project.deliverables.length >= 2 && s.project.criteria.length >= 2), id + ": stage projects include steps, deliverables and evaluation criteria");
  const m = MAP[id], old = OLD[id], oldIds = old.basics.concat(old.ai).map(l => l.id);
  ok(oldIds.every(o => m[o]), id + ": every old lesson has a migration decision");
  ok(Object.values(m).every(([to]) => topicIds.includes(to)), id + ": migration targets exist");
  ok(new Set(Object.values(m).map(x => x[0])).size === Object.keys(m).length, id + ": no two old lessons map to one new topic");
  ok(Object.entries(m).every(([o, [to]]) => (o[0] === "b") === (RT.topic(id, to).kind === "basic")), id + ": basic and AI progress map to matching lesson types");
  const migrated = RT.migrate(id, ["b1", "b4", "a5", "unknown"]);
  ok(migrated.done.includes("s1b1") && migrated.review.includes("s3b1") && migrated.review.includes("s4a1"), id + ": migration preserves matches and marks expanded topics for review");
  ok(RT.topic(id, "s4b1").t === "Introduction to test automation" && RT.topic(id, "s4a1").t === "AI-assisted Java automation scripts", id + ": legacy staged topic IDs retain their original meaning");
  const prior = RT.migrateStagedProgress({ v: 2, done: ["s1b1", "s4a1", "not-a-topic"], review: ["s3b1"] });
  ok(prior.done.includes("s1b1") && !prior.done.includes("s4a1") && prior.review.includes("s4a1") && prior.review.includes("s3b1"), id + ": previous staged progress is preserved and changed Java automation lesson moves to review");
  const current = RT.migrateStagedProgress({ v: 3, done: ["s4a1"], review: [] });
  ok(current.done.includes("s4a1") && current.review.length === 0, id + ": current-version progress is not changed during migration");
  ok(RT.progress(id, migrated.done).done === migrated.done.length, id + ": only confirmed completed topics count toward progress");
  ok(basic.length >= 45 && ai.length >= 8, id + ": sufficient beginner and AI lesson coverage");
  ok(all.filter(t => t.code).length >= 14, id + ": Java and automation lessons include code examples");
  ok(ctx.SkillPathQALearningOptions && ctx.SkillPathQALearningOptions.length === 4, id + ": optional free learning and certificate resources are defined");
  ok(ctx.SkillPathData.buildRoadmap(id).reduce((n, stage) => n + stage.topics.length, 0) === 18, id + ": original Study Plan remains at 18 topics");
}
ok(RT.storageKey("qa-software-tester") !== RT.legacyKey("qa-software-tester") && RT.storageKey("x") !== "skillpath-roadmap-x", "Learn Roadmap storage remains separate from legacy Learn and Study Plan keys");
console.log(`${pass} checks passed, ${fail} failed.\nRESULT: ${fail ? "FAIL" : "PASS"}`);
process.exit(fail ? 1 : 0);
