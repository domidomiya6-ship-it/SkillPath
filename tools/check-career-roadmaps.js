/* Validate the seven added staged roadmaps without changing the approved QA data. */
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..');
const ctx = { window: {} }; vm.createContext(ctx);
for (const f of ['data/shared-data.js','data/career-data.js','data/learn-content.js','data/learn-roadmap.js','data/qa-expanded.js','data/career-roadmaps.js'])
  vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), ctx, { filename: f });
const R = ctx.SkillPathRoadmapV2, T = ctx.SkillPathRoadmapTools, D = ctx.SkillPathData;
const targetHours = {'software-developer':104,'full-stack-developer':120,'ui-ux-designer':104,'data-analyst':112,'cybersecurity-analyst':120,'network-engineer':104,'devops-engineer':120};
const careers = ['software-developer','full-stack-developer','ui-ux-designer','data-analyst','cybersecurity-analyst','network-engineer','devops-engineer'];
let pass=0, fail=0; const check=(ok,msg)=>ok?pass++:(fail++,console.log('FAIL '+msg));
for (const id of careers) {
  const r=T.get(id); check(!!r, id+': roadmap exists');
  check(r && r.stages.length===8, id+': eight stages');
  const all=T.topics(id), basics=all.filter(x=>x.kind==='basic'), ai=all.filter(x=>x.kind==='ai');
  check(basics.length===24 && ai.length===16, id+': 24 basic and 16 AI lessons');
  check(r.stages.every(s=>s.hours>0 && Math.abs(s.topics.reduce((n,t)=>n+t.hours,0)-s.hours)<0.001), id+': stage and topic hours match');
  check(Math.abs(all.reduce((n,t)=>n+t.hours,0)-targetHours[id])<0.001, id+': total roadmap hours equal 64');
  check(r.stages.filter(s=>s.project).length===4, id+': four practical project checkpoints');
  for(const t of basics){
    check(t.objective && t.explain.length>100 && t.terms.length>=3 && t.ex.length>30 && t.why.length>30 && t.activity.length>60 && t.tools.length>=3, id+'/'+t.id+': complete beginner lesson and tools');
    check(Array.isArray(t.resources)&&t.resources.length>=2&&t.resources.every(x=>/^https:\/\//.test(x[1])), id+'/'+t.id+': learning resources');
    check(t.prereq.every(p=>!!T.topic(id,p)), id+'/'+t.id+': valid prerequisites');
  }
  for(const t of ai){
    check(t.from.length===3&&t.from.every(p=>T.topic(id,p)?.kind==='basic'), id+'/'+t.id+': AI linked to three basic concepts');
    check(t.how.length>100&&t.prompt.length>80&&t.good.length>40&&t.verify.length>40&&t.limits.length>80&&t.first.length>40&&t.activity.length>50, id+'/'+t.id+': complete AI learning workflow');
    check(t.tools.length>=3, id+'/'+t.id+': career-specific AI and verification tools');
  }
  check(ctx.window.SkillPathCareerLearningOptions[id].length>=5, id+': learning and certificate options');
  const migrated=T.migrate(id,['b1','b2','b3','b4','b5','b6','a1','a2','a3','a4','a5']);
  check(migrated.done.length===0&&migrated.review.length===11, id+': old progress is preserved for review');
  check(D.buildRoadmap(id).reduce((n,s)=>n+s.topics.length,0)===18, id+': original Study Plan remains 18 topics');
}
check(T.get('qa-software-tester').stages.length===8, 'approved QA roadmap remains present');
check(T.topics('qa-software-tester').length>=40, 'approved QA topic content remains present');
check(Object.keys(R).length===8, 'exactly eight career roadmaps');
console.log(`${pass} checks passed, ${fail} failed.\nRESULT: ${fail?'FAIL':'PASS'}`);
process.exit(fail?1:0);
