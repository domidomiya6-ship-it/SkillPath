/* SkillPath – browser test for the staged QA Learn Roadmap. NOT part of the website. Serve the project (python3 -m http.server 8123), then: node tools/browser-test-qa.js */
const { chromium } = require("playwright");
const B="http://localhost:8123/roadmap.html"; let pass=0,fail=0; const ok=(c,m)=>{c?pass++:(fail++,console.log("FAIL  "+m))};
(async()=>{
 const br=await chromium.launch(); const errs=[];
 const open_=async(p,id)=>{await p.evaluate(i=>{document.getElementById("l-"+i).open=true},id)};
 const mk=async(vw=1280,vh=900)=>{const c=await br.newContext({viewport:{width:vw,height:vh}});const p=await c.newPage();p.on("pageerror",e=>errs.push(e.message));p.on("console",m=>m.type()==="error"&&errs.push(m.text()));return [c,p]};
 let [c,p]=await mk();
 await p.goto(B+"?career=qa-software-tester");
 ok(await p.$eval("#tab-learn",e=>e.getAttribute("aria-selected"))==="true","default tab is Learn Roadmap");
 ok(await p.$eval("#panel-plan",e=>e.hidden),"study plan hidden by default");
 ok((await p.$$(".learn-stages .stage")).length===8,"8 stages");
 ok((await p.$$(".learn-stages .lesson")).length===68,"68 topics");
 ok((await p.$$(".lesson.ai")).length===13,"13 AI topics");
 ok((await p.$$eval(".lesson .prereq",e=>e.length))===68,"prerequisite line on every topic");
 ok((await p.$$eval(".lesson .res-row a",e=>e.length))>=136,"resources present");
 ok((await p.$$eval(".lesson .callout.try",e=>e.length))===68,"activities present on all topics");
 ok((await p.$$(".stage-project")).length===7,"seven practical project briefs");
 ok((await p.$$(".lesson .code-example")).length>=14,"Java and automation code examples are included");
 ok((await p.$$(".qa-options-grid article")).length===4,"free learning and certificate options are shown");
 ok((await p.$eval(".roadmap-choice",e=>e.textContent)).includes("Study Plan"),"difference between Learn Roadmap and Study Plan is explained");
 // gate
 await open_(p,"s2b2"); ok((await p.$eval('[data-gate="s2b2"]',e=>e.className)).includes("todo"),"gate todo before prereq");
  await open_(p,"s2b1"); await p.click('[data-slearn="s2b1"]'); await open_(p,"s1b1"); await p.click('[data-slearn="s1b1"]');
 ok((await p.$eval('[data-gate="s2b2"]',e=>e.className)).includes("ok"),"gate ok after prereq learned");
 ok((await p.$eval("[data-sprog]",e=>e.textContent)).startsWith("2 of 68"),"progress 2 of 68: "+await p.$eval("[data-sprog]",e=>e.textContent));
 let s=JSON.parse(await p.evaluate(()=>localStorage.getItem("skillpath-learn2-qa-software-tester")));
 ok(s.done.includes("s2b1"),"saved to new key");
 await p.reload(); ok((await p.$eval("[data-sprog]",e=>e.textContent)).startsWith("2 of 68"),"progress persists");
 // study plan unchanged
 await p.click("#tab-plan"); ok((await p.$$(".topic")).length===18,"study plan 18 topics");
 await p.click('[data-topic="0-0"]'); ok((await p.$eval("#overallPct",e=>e.textContent))!=="0%","plan tick works");
 ok(!(await p.evaluate(()=>localStorage.getItem("skillpath-roadmap-qa-software-tester"))).includes("s2b1"),"plan key separate");
 ok(p.url().includes("tab=plan"),"url has tab=plan");
 await c.close();
 // Upgrade previously saved staged-v2 progress without losing ticks; the old Cypress-oriented AI automation tick moves to review.
 [c,p]=await mk(); await p.goto(B+"?career=qa-software-tester");
 await p.evaluate(()=>localStorage.setItem("skillpath-learn2-qa-software-tester",JSON.stringify({v:2,done:["s1b1","s4a1"],review:[]})));
 await p.reload();
 s=JSON.parse(await p.evaluate(()=>localStorage.getItem("skillpath-learn2-qa-software-tester")));
 ok(s.v===3 && s.done.includes("s1b1") && !s.done.includes("s4a1") && s.review.includes("s4a1"),"v2 progress upgrades safely and marks changed Java automation lesson for review");
 ok((await p.$eval("[data-sprog]",e=>e.textContent)).startsWith("1 of 68"),"review-only old automation tick is not counted");
 await c.close();
 // ?tab=plan direct
 [c,p]=await mk(); await p.goto(B+"?career=qa-software-tester&tab=plan");
 ok(!(await p.$eval("#panel-plan",e=>e.hidden)),"?tab=plan opens plan"); await c.close();
 // migration: seed old key
 [c,p]=await mk(); await p.goto(B+"?career=data-analyst");
 await p.evaluate(()=>localStorage.setItem("skillpath-learn-qa-software-tester",JSON.stringify(["b1","b3","a3","a5","zzz"])));
 await p.goto(B+"?career=qa-software-tester");
 s=JSON.parse(await p.evaluate(()=>localStorage.getItem("skillpath-learn2-qa-software-tester")));
 ok(JSON.stringify(s.done.sort())===JSON.stringify(["s1b1","s2b2","s2a2"].sort()),"migrated done: "+s.done);
 ok(JSON.stringify(s.review)===JSON.stringify(["s4a1"]),"migrated review: "+s.review);
 ok((await p.$eval("[data-sprog]",e=>e.textContent)).startsWith("3 of 68"),"review not counted");
 ok(!(await p.$eval("[data-snotice]",e=>e.hidden)),"review notice visible");
 ok((await p.$eval('[data-badge="s4a1"]',e=>e.textContent))==="Review","review badge");
 ok(JSON.stringify(JSON.parse(await p.evaluate(()=>localStorage.getItem("skillpath-learn-qa-software-tester"))))===JSON.stringify(["b1","b3","a3","a5","zzz"]),"old key untouched");
 await open_(p,"s4a1"); await p.click('[data-confirm="s4a1"]');
 ok((await p.$eval("[data-sprog]",e=>e.textContent)).startsWith("4 of 68"),"confirm counts");
 ok(await p.$eval("[data-snotice]",e=>e.hidden),"notice hides");
 // no re-migration after undo
 await open_(p,"s1b1"); await p.click('[data-slearn="s1b1"]'); await p.reload();
 ok((await p.$eval("[data-sprog]",e=>e.textContent)).startsWith("3 of 68"),"no re-migration after undo");
 // old careers use flat
 await p.goto(B+"?career=data-analyst");
 ok(!(await p.$eval("#learn-flat",e=>e.hidden))&&(await p.$eval("#learn-staged",e=>e.hidden)),"other career uses flat view");
 ok((await p.$$("#panel-basics .lesson")).length===6&&(await p.$$("#panel-ai .lesson")).length===5,"flat 6+5 intact");
 await p.goto(B+"?career=data-analyst&tab=ai"); ok(!(await p.$eval("#panel-ai",e=>e.hidden)),"legacy ?tab=ai ok");
 // switch careers in selector keeps tab & content
 await p.goto(B+"?career=qa-software-tester"); await p.selectOption("#careerSelect","cybersecurity-analyst");
 ok(!(await p.$eval("#learn-flat",e=>e.hidden)),"switch to flat career"); await p.selectOption("#careerSelect","qa-software-tester");
 ok((await p.$$(".learn-stages .stage")).length===8,"switch back to QA staged");
 // keyboard
 await p.focus("#tab-learn"); await p.keyboard.press("ArrowRight"); ok(await p.$eval("#tab-plan",e=>e.getAttribute("aria-selected"))==="true","arrow key tabs");
 await c.close();
 // responsive
 for(const [w,h] of [[375,800],[768,900],[1280,900]]){ [c,p]=await mk(w,h); await p.goto(B+"?career=qa-software-tester"); await open_(p,"s1b1"); await open_(p,"s1a1");
  ok(await p.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+1),`no horizontal overflow @${w}`);
  await p.screenshot({path:`shots/qa-${w}.png`});
  if(w===375){await p.evaluate(()=>document.documentElement.setAttribute("data-theme","dark")); await p.screenshot({path:`shots/qa-375-dark.png`});}
  await c.close(); }
 ok(errs.length===0,"no console errors: "+errs.join("|"));
 console.log(`pass ${pass} fail ${fail}`); await br.close();
})();
