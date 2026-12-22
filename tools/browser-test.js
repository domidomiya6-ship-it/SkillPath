/* SkillPath – browser test for the Learn Roadmap (Stage 2A-2). NOT part of the website.
   Needs Playwright. Start a server first:  python3 -m http.server 8123   (in the project folder)
   then run:  node tools/browser-test.js   (screenshots go to a "shots" folder next to the project) */
const { chromium } = require("playwright");
const path = require("path"), vm = require("vm"), fs = require("fs");
const root = require("path").join(__dirname, "..");
const ctx = {}; vm.createContext(ctx);
for (const f of ["data/shared-data.js", "data/career-data.js", "data/learn-content.js"]) vm.runInContext(fs.readFileSync(path.join(root, f), "utf8"), ctx);
const D = ctx.SkillPathData, L = vm.runInContext("SkillPathLearn", ctx), ids = Object.keys(D.careers);
const BASE = "http://localhost:8123/roadmap.html";
const STAGED = "qa-software-tester";   // has the staged Learn Roadmap (tested in tools/browser-test-qa.js); the other seven use the flat A/B lessons
let pass = 0, fail = 0;
const ok = (c, m) => { c ? pass++ : (fail++, console.log("FAIL  " + m)); };

(async () => {
  const browser = await chromium.launch();
  const ctx1 = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  const page = await ctx1.newPage();
  const errors = []; page.on("pageerror", e => errors.push(e.message)); page.on("console", m => { if (m.type() === "error") errors.push(m.text()); });

  const titles = sel => page.$$eval(sel, els => els.map(e => e.textContent.trim()));
  const lessonTitles = panel => page.$$eval(`#panel-${panel} .l-title`, els => els.map(e => e.textContent.trim()));

  /* 1. Each career, opened directly by URL, shows its OWN lessons on both tabs */
  for (const id of ids) {
    const c = D.careers[id], t = L[id];
    for (const tab of (id === STAGED ? [] : ["basics", "ai"])) {
      await page.goto(`${BASE}?career=${id}&tab=${tab}`);
      ok((await page.$eval("#careerSelect", s => s.value)) === id, `${id}/${tab}: selector shows the career`);
      ok((await page.$eval(`#panel-${tab}`, p => !p.hidden)), `${id}/${tab}: tab panel visible`);
      const got = await lessonTitles(tab), want = (tab === "basics" ? t.basics : t.ai).map(l => l.t);
      ok(JSON.stringify(got) === JSON.stringify(want), `${id}/${tab}: lesson titles match this career (${got.length})`);
      const heading = await page.$eval(`#panel-${tab} h2`, h => h.textContent);
      ok(heading.includes(c.title), `${id}/${tab}: heading names ${c.title}`);
      // no other career's lesson title appears in this panel
      const otherTitles = ids.filter(o => o !== id).flatMap(o => L[o].basics.concat(L[o].ai).map(l => l.t));
      ok(!got.some(g => otherTitles.includes(g)), `${id}/${tab}: no lesson from another career`);
    }
    // Study plan still intact: 18 topics and the career's own topic titles
    await page.goto(`${BASE}?career=${id}`);
    ok((await page.$$eval(".topic", e => e.length)) === 18, `${id}: Study plan still has 18 topics`);
    const planTitles = await titles(".topic label");
    ok(D.buildRoadmap(id).flatMap(s => s.topics).every(tp => planTitles.includes(tp.title)), `${id}: Study plan topics unchanged`);
  }

  /* 2. Switching careers with the selector on every tab refreshes the content each time */
  for (const tab of ["plan", "learn"]) {
    await page.goto(`${BASE}?career=software-developer&tab=${tab}`);
    for (const id of [...ids, ...ids.slice().reverse()]) {
      await page.selectOption("#careerSelect", id);
      ok((await page.$eval(`#tab-${tab}`, b => b.getAttribute("aria-selected"))) === "true", `switch ${tab}->${id}: tab stays selected`);
      if (tab === "learn") {
        if (id === STAGED) ok(!(await page.$eval("#learn-staged", e => e.hidden)) && (await page.$$(".learn-stages .stage")).length === 4, `switch to ${id}: staged Learn Roadmap shown`);
        else {
          const got = await lessonTitles("basics"), got2 = await lessonTitles("ai");
          ok(JSON.stringify(got) === JSON.stringify(L[id].basics.map(l => l.t)) && JSON.stringify(got2) === JSON.stringify(L[id].ai.map(l => l.t)), `switch to ${id} on learn: correct lessons shown`);
        }
      } else {
        ok((await page.title()).includes(D.careers[id].title), `switch to ${id} on plan: page title updated`);
      }
      ok(page.url().includes("career=" + id), `switch to ${id}: URL carries the career`);
    }
  }

  /* 3. Progress: learned ticks are separate from Study plan ticks, saved per career, survive reload */
  await page.goto(`${BASE}?career=data-analyst&tab=plan`);
  await page.check("#c-0-0");
  const pctBefore = await page.$eval("#overallPct", e => e.textContent);
  await page.click("#tab-learn"); await page.click("#l-b1 summary"); await page.click('[data-learn="b1"]');
  await page.click("#tab-plan");
  ok((await page.$eval("#overallPct", e => e.textContent)) === pctBefore, "learning a lesson does not change Study plan percentage");
  const keys = await page.evaluate(() => Object.keys(localStorage).filter(k => k.startsWith("skillpath-")));
  ok(keys.includes("skillpath-roadmap-data-analyst") && keys.includes("skillpath-learn-data-analyst"), "separate storage keys for Study plan and Learn");
  ok(JSON.parse(await page.evaluate(() => localStorage.getItem("skillpath-roadmap-data-analyst"))).join() === "0-0", "Study plan saved topic id unchanged (0-0)");
  await page.reload();
  ok(await page.$eval("#c-0-0", c => c.checked), "Study plan tick survives reload");
  await page.goto(`${BASE}?career=data-analyst&tab=basics`);
  ok(await page.$eval('[data-badge="b1"]', b => !b.hidden), "learned badge survives reload");
  ok((await page.$eval('[data-prog="basics"]', e => e.textContent)).startsWith("1 of 6"), "basics progress shows 1 of 6");
  await page.selectOption("#careerSelect", "network-engineer");
  ok((await page.$eval('[data-prog="basics"]', e => e.textContent)).startsWith("0 of 6"), "other career has its own empty progress");
  await page.selectOption("#careerSelect", "data-analyst");
  ok((await page.$eval('[data-prog="basics"]', e => e.textContent)).startsWith("1 of 6"), "progress returns when switching back");

  /* 4. Soft gate on AI lessons */
  await page.goto(`${BASE}?career=software-developer&tab=ai`);
  ok((await page.$eval('[data-gate="a2"]', g => g.className)).includes("todo"), "AI lesson shows 'study first' when concepts are not learned");
  ok((await page.$eval('[data-gate="a2"]', g => g.textContent)).includes("not a lock"), "gate says it is not a lock");
  await page.click("#l-a2 summary");
  ok(await page.$eval("#l-a2", d => d.open), "AI lesson can still be opened (soft gate)");
  await page.click('#l-a2 [data-open-basic="b2"]');
  ok(await page.$eval("#tab-learn", b => b.getAttribute("aria-selected") === "true") && await page.$eval("#l-b2", d => d.open), "linked-concept chip jumps to the basic lesson");
  await page.click('#l-b2 [data-learn="b2"]'); await page.click('#l-b3 summary'); await page.click('[data-learn="b3"]');
  ok((await page.$eval('[data-gate="a2"]', g => g.className)).includes("ok"), "gate turns ready when linked concepts are learned");
  // each AI lesson shows all six required parts
  for (const part of ["1. Recap", "2. How AI supports", "3. Example prompt", "4. Tools", "5. Limits", "6. Do it yourself first"]) ok((await page.$eval("#l-a1", d => d.textContent)).includes(part), `AI lesson contains part "${part}"`);
  for (const part of ["What it is", "Key terms", "Simple example", "Why it matters", "Try it yourself"]) ok((await page.$eval("#l-b1", d => d.textContent)).includes(part), `basic lesson contains "${part}"`);

  /* 5. Keyboard: arrow keys move between tabs */
  await page.goto(`${BASE}?career=devops-engineer`);
  await page.focus("#tab-learn"); await page.keyboard.press("ArrowRight");
  ok(await page.$eval("#tab-plan", b => b.getAttribute("aria-selected") === "true"), "ArrowRight selects next tab");
  await page.keyboard.press("Home");
  ok(await page.$eval("#tab-learn", b => b.getAttribute("aria-selected") === "true"), "Home selects first tab");
  ok(await page.$eval("#tab-learn", b => b.getAttribute("aria-selected") === "true"), "Learn Roadmap is the default tab") ;
  await page.goto(`${BASE}?career=devops-engineer`);
  ok(await page.$eval("#panel-plan", p => p.hidden), "roadmap.html opens on Learn Roadmap, Study plan hidden");

  /* 6. Layouts: no sideways scroll; screenshots */
  const sizes = [["mobile", 360, 780], ["tablet", 768, 1024], ["desktop", 1280, 900]];
  for (const [name, w, h] of sizes) {
    const p = await (await browser.newContext({ viewport: { width: w, height: h } })).newPage();
    for (const id of ids) for (const tab of ["plan", "basics", "ai"]) {
      if (id === STAGED && tab !== "plan") continue;
      await p.goto(`${BASE}?career=${id}&tab=${tab}`);
      if (tab !== "plan") await p.$$eval(`#panel-${tab} details`, ds => ds.forEach(d => d.open = true));
      const m = await p.evaluate(() => ({ sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth,
        wide: [...document.querySelectorAll(".l-body *, .tabs-wrap, .learn-head")].filter(e => e.getBoundingClientRect().right > document.documentElement.clientWidth + 1 && !e.closest(".tabs")).length }));
      ok(m.sw <= m.cw && m.wide === 0, `${name} ${id}/${tab}: no horizontal overflow (scroll ${m.sw}/${m.cw}, wide ${m.wide})`);
    }
    // tap sizes on mobile
    if (name === "mobile") {
      await p.goto(`${BASE}?career=software-developer&tab=basics`);
      const small = await p.$$eval(".tab, .lesson summary", els => els.filter(e => e.offsetParent !== null && e.getBoundingClientRect().height < 40).length);
      ok(small === 0, "mobile: tabs and lesson headers are at least 40px tall");
      const tabMetrics = await p.$eval(".tabs", t => ({ scrollWidth: t.scrollWidth, clientWidth: t.clientWidth, overflowX: getComputedStyle(t).overflowX }));
      ok(tabMetrics.overflowX === "auto" || tabMetrics.overflowX === "scroll", "mobile: tab container has horizontal scrolling enabled");
      ok(tabMetrics.scrollWidth >= tabMetrics.clientWidth, "mobile: tab content fits or can scroll within its container");
    }
    for (const [tab, id] of [["basics", "software-developer"], ["ai", "data-analyst"], ["plan", "ui-ux-designer"]]) {
      await p.goto(`${BASE}?career=${id}&tab=${tab}`);
      if (tab !== "plan") { await p.click(`#panel-${tab} details:first-of-type summary`); }
      await p.screenshot({ path: `shots/${name}-${tab}.png`, fullPage: false });
    }
    if (name === "mobile") {
      await p.evaluate(() => { document.documentElement.setAttribute("data-theme", "dark"); });
      await p.goto(`${BASE}?career=cybersecurity-analyst&tab=ai`); await p.evaluate(() => document.documentElement.setAttribute("data-theme", "dark"));
      await p.click("#panel-ai details:first-of-type summary");
      await p.screenshot({ path: "shots/mobile-ai-dark.png" });
    }
    await p.context().close();
  }

  ok(errors.length === 0, "no JavaScript errors in the console" + (errors.length ? ": " + errors.slice(0, 3).join(" | ") : ""));
  await browser.close();
  console.log(`\n${pass} checks passed, ${fail} failed.\nRESULT: ${fail ? "FAIL" : "PASS"}`);
  process.exitCode = fail ? 1 : 0;
})();
