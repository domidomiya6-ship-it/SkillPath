/* ==========================================================
   SkillPath – career data check (Stage 2A-1)
   NOT part of the website. Run it from the project folder with Node.js:

       node tools/check-data.js

   It loads data/shared-data.js and data/career-data.js and checks that
   all eight career records are complete and that every id they use
   really exists. It prints PASS or FAIL for each check and exits with
   code 1 if anything fails.
   ========================================================== */

const fs = require("fs");
const path = require("path");
const vm = require("vm");

const root = path.join(__dirname, "..");
const context = {};
vm.createContext(context);
for (const file of ["data/shared-data.js", "data/career-data.js"]) {
  vm.runInContext(fs.readFileSync(path.join(root, file), "utf8"), context, { filename: file });
}
const D = context.SkillPathData;

let failures = 0, passes = 0;
const pending = [];
function check(ok, message) {
  if (ok) passes++;
  else { failures++; console.log("FAIL  " + message); }
}
const isText = v => typeof v === "string" && v.trim().length > 0;
const isTextList = v => Array.isArray(v) && v.length > 0 && v.every(isText);

/* ---------- Expected values ---------- */
const EXPECTED_CAREERS = [
  "software-developer", "full-stack-developer", "qa-software-tester", "ui-ux-designer",
  "data-analyst", "cybersecurity-analyst", "network-engineer", "devops-engineer"
];
const CATEGORIES = ["Development", "Quality", "Design", "Data", "Security", "Infrastructure"];
const METHODS = ["selfAssessment", "practicalChallenges", "situationalTasks", "projectEvidence", "interestDiscovery"];
const FIELDS = [
  "id", "title", "category", "icon", "badge", "intro", "overview", "responsibilities",
  "technicalSkills", "softSkills", "languages", "tools", "learningTopics", "careerGrowth",
  "relatedCareers", "resources", "requiredSkills", "careerSpecificSkills", "interests",
  "discovery", "ai", "projects", "roadmap", "pageText"
];

/* ---------- 1. Shared lists ---------- */
check(Array.isArray(D.levels) && D.levels.map(l => l.name).join() === "Beginner,Basic,Intermediate,Advanced",
  "levels must be Beginner, Basic, Intermediate, Advanced in that order");
D.levels.forEach((l, i) => {
  const expectedMin = i === 0 ? 0 : D.levels[i - 1].maxPct + 1;
  check(l.minPct === expectedMin, `level ${l.name}: ranges must follow on with no gap or overlap (min should be ${expectedMin})`);
  check(l.maxPct >= l.minPct, `level ${l.name}: max must be at least min`);
});
check(D.levels[D.levels.length - 1].maxPct === 100, "the last level must end at 100%");
[[0, "Beginner"], [39, "Beginner"], [40, "Basic"], [64, "Basic"], [65, "Intermediate"], [84, "Intermediate"], [85, "Advanced"], [100, "Advanced"]]
  .forEach(([pct, name]) => check(D.levelFor(pct).name === name, `levelFor(${pct}) should be ${name}`));

check(D.discoveryMethods.map(m => m.id).join() === METHODS.join(), "the five discovery methods must be present, in order");
D.discoveryMethods.forEach(m => check(isText(m.name) && isText(m.about), `discovery method ${m.id}: needs a name and description`));

Object.entries(D.skillAreas).forEach(([id, a]) => {
  check(isText(a.name) && isText(a.icon), `skill area ${id}: needs a name and icon`);
  check(a.group === "core" || a.group === "career", `skill area ${id}: group must be "core" or "career"`);
});
Object.entries(D.interestAreas).forEach(([id, a]) => check(isText(a.name) && isText(a.icon), `interest area ${id}: needs a name and icon`));
Object.entries(D.resources).forEach(([key, r]) => {
  check(isText(r.name) && isText(r.description), `resource ${key}: needs a name and description`);
  check(/^https:\/\//.test(r.url), `resource ${key}: url must start with https://`);
});

/* Roadmap stages and core topic ids */
const allCoreIds = [];
D.roadmapStages.forEach((s, si) => {
  check(isText(s.name) && isText(s.goal), `roadmap stage ${si}: needs a name and goal`);
  s.coreTopics.forEach((t, ti) => {
    check(t.id === `${si}-${ti}`, `roadmap stage ${si} topic ${ti}: id must stay "${si}-${ti}" (saved ticks use it), found "${t.id}"`);
    check(Boolean(D.skillAreas[t.area]), `roadmap topic ${t.id}: unknown skill area "${t.area}"`);
    check(isText(t.title) && t.hours > 0, `roadmap topic ${t.id}: needs a title and hours above 0`);
    allCoreIds.push(t.id);
  });
});

/* ---------- 2. The eight careers ---------- */
const ids = Object.keys(D.careers);
check(ids.join() === EXPECTED_CAREERS.join(), `there must be exactly these 8 careers in this order: ${EXPECTED_CAREERS.join(", ")}`);

for (const id of ids) {
  const c = D.careers[id], where = `career ${id}`;
  check(c.id === id, `${where}: id field must match its key`);
  check(JSON.stringify(Object.keys(c)) === JSON.stringify(FIELDS), `${where}: fields must be exactly, in order: ${FIELDS.join(", ")}`);

  ["title", "icon", "badge", "intro", "overview"].forEach(f => check(isText(c[f]), `${where}: ${f} must be filled in`));
  check(CATEGORIES.includes(c.category), `${where}: category "${c.category}" is not one of the Career Paths categories`);
  ["responsibilities", "technicalSkills", "softSkills", "languages", "tools", "learningTopics", "careerGrowth"]
    .forEach(f => check(isTextList(c[f]), `${where}: ${f} must be a list of text`));

  check(c.relatedCareers.length > 0 && c.relatedCareers.every(r => r !== id && D.careers[r]), `${where}: relatedCareers must be other existing career ids`);
  check(c.resources.length > 0 && c.resources.every(k => D.resources[k]), `${where}: every resources key must exist in shared-data.js`);

  // Required skills: one entry per core skill area, each a single percentage
  const core = Object.keys(D.skillAreas).filter(k => D.skillAreas[k].group === "core");
  check(c.requiredSkills.map(r => r.area).join() === core.join(), `${where}: requiredSkills must list each core skill area once, in order`);
  c.requiredSkills.forEach(r => {
    check(Boolean(D.skillAreas[r.area]), `${where}: unknown skill area "${r.area}"`);
    check(Number.isInteger(r.pct) && r.pct >= 0 && r.pct <= 100, `${where}: ${r.area} required pct must be a whole number from 0 to 100`);
    check(Object.keys(r).join() === "area,pct", `${where}: ${r.area} must store only area and pct (the level name is worked out, not stored)`);
  });

  // Career-specific skills (filled in Stage 2A-2)
  check(Array.isArray(c.careerSpecificSkills), `${where}: careerSpecificSkills must be a list`);
  c.careerSpecificSkills.forEach(s => check(D.skillAreas[s.area] && D.skillAreas[s.area].group === "career", `${where}: career-specific skill uses unknown or non-career area "${s.area}"`));
  if (!c.careerSpecificSkills.length) pending.push(`${id}: careerSpecificSkills`);

  // Interests
  check(Boolean(D.interestAreas[c.interests.primary]), `${where}: interests.primary "${c.interests.primary}" is not an interest area id`);
  check(Array.isArray(c.interests.workActivities) && Array.isArray(c.interests.workPreferences), `${where}: interests needs workActivities and workPreferences lists`);
  if (!c.interests.workActivities.length) pending.push(`${id}: interests.workActivities / workPreferences`);

  // Discovery methods: one list per method
  check(JSON.stringify(Object.keys(c.discovery)) === JSON.stringify(METHODS), `${where}: discovery must have one list for each of the five methods`);
  METHODS.forEach(m => check(Array.isArray(c.discovery[m]), `${where}: discovery.${m} must be a list`));
  if (METHODS.every(m => !c.discovery[m].length)) pending.push(`${id}: discovery (all five methods)`);

  // AI, projects
  check(Array.isArray(c.ai.skills) && Array.isArray(c.ai.applications) && c.ai.unlockAfter === "fundamentals", `${where}: ai needs skills, applications and unlockAfter "fundamentals"`);
  if (!c.ai.skills.length) pending.push(`${id}: ai`);
  check(Array.isArray(c.projects), `${where}: projects must be a list`);
  if (!c.projects.length) pending.push(`${id}: projects`);

  // Roadmap
  check(c.roadmap.priorityAreas.length > 0 && c.roadmap.priorityAreas.every(a => D.skillAreas[a]), `${where}: roadmap.priorityAreas must be existing skill area ids`);
  check(c.roadmap.stages.length === D.roadmapStages.length, `${where}: roadmap needs one entry per roadmap stage`);
  c.roadmap.stages.forEach((s, si) => {
    const expected = `${si}-${D.roadmapStages[si].coreTopics.length}`;
    check(s.careerTopic.id === expected, `${where}: stage ${si} career topic id must stay "${expected}", found "${s.careerTopic.id}"`);
    check(isText(s.careerTopic.title) && s.careerTopic.hours > 0, `${where}: stage ${si} career topic needs a title and hours`);
    check(s.resources.length > 0 && s.resources.every(k => D.resources[k]), `${where}: stage ${si} resources must exist in shared-data.js`);
  });
  const roadmap = D.buildRoadmap(id);
  const topicIds = roadmap.flatMap(s => s.topics.map(t => t.id));
  check(new Set(topicIds).size === topicIds.length, `${where}: roadmap topic ids must be unique`);
  check(topicIds.length === 18, `${where}: roadmap should have 18 topics, found ${topicIds.length}`);

  // Page wording kept from before
  const cc = c.pageText.careersCard, rc = c.pageText.recommendationsCard;
  check(isText(cc.summary) && isTextList(cc.skills) && isTextList(cc.tools), `${where}: pageText.careersCard needs summary, skills and tools`);
  check(isText(rc.summary) && isText(rc.tools), `${where}: pageText.recommendationsCard needs summary and tools`);
}

check(D.getCareer("not-a-career") === null && D.getCareer("constructor") === null, "getCareer must return null for unknown ids");

/* ---------- Report ---------- */
console.log(`\n${passes} checks passed, ${failures} failed.`);
if (pending.length) {
  console.log(`\nStill empty, to be written in Stage 2A-2 (${pending.length}, not errors):`);
  pending.forEach(p => console.log("  - " + p));
}
console.log(failures ? "\nRESULT: FAIL" : "\nRESULT: PASS");
process.exitCode = failures ? 1 : 0;
