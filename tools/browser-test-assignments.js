/* SkillPath – browser test for Practice Projects (Stage D1). NOT part of the website.
   Start a server in the project folder:  python3 -m http.server 8123
   then run:  node tools/browser-test-assignments.js */
const { chromium } = require("playwright");
const BASE = "http://localhost:8123/";
let pass = 0, fail = 0;
const ok = (c, m) => { c ? pass++ : (fail++, console.log("FAIL  " + m)); };
const work = "This is my written work for the task, long enough to count as an attempt.";
const refl = "I learned that exact numbers make a requirement testable.";

(async () => {
  const browser = await chromium.launch();
  const errors = [];
  for (const [w, h, name] of [[375, 800, "phone"], [768, 900, "tablet"], [1280, 900, "desktop"]]) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h } });
    const page = await ctx.newPage();
    page.on("pageerror", e => errors.push(name + ": " + e.message));
    page.on("console", m => { if (m.type() === "error") errors.push(name + ": " + m.text()); });

    /* 1. THE MAIN PROBLEM: the five methods must appear on Discover only */
    await page.goto(BASE + "discover-skills.html");
    ok(await page.locator("#d6Methods .as-method-card").count() === 5 || await page.locator("#d6Methods > *").count() >= 5, name + ": Discover still shows its activities");
    ok(await page.locator(".ca-what").count() === 1 && (await page.title()).startsWith("Find My Skills"), name + ": Find My Skills page has its title and box");
    await page.goto(BASE + "assignments.html");
    ok(await page.locator(".as-method-card").count() === 0, name + ": Assignments shows NO five-method cards");
    const body = await page.locator("main").innerText();
    ok(!/assignment method|Skill discovery progress|Q&A|Question and answer/i.test(body), name + ": Assignments has no discovery-method wording");
    ok(await page.locator(".ca-task").count() === 8, name + ": 8 tasks for QA");
    /* D2 Group 1: three additional careers each have their own eight tasks */
    for (const careerId of ["software-developer", "full-stack-developer", "ui-ux-designer"]) {
      await page.selectOption("#asCareer", careerId);
      ok(await page.locator(".ca-task").count() === 8, name + ": " + careerId + " has 8 Practice Projects");
      ok(await page.locator(".ca-level").count() === 4, name + ": " + careerId + " has all 4 levels");
    }
    await page.selectOption("#asCareer", "qa-software-tester");
    ok(await page.locator(".ca-level").count() === 4, name + ": 4 levels");
    ok(await page.locator("a.active", { hasText: "Practice Projects" }).count() >= 1, name + ": sidebar says Practice Projects");
    ok(await page.locator(".side-nav a", { hasText: "Skill Discovery Activities" }).count() === 0, name + ": old sidebar name gone");
    ok(await page.locator(".side-nav a", { hasText: "Career Assignments" }).count() === 0, name + ": old name Career Assignments gone");
    ok(await page.locator(".side-nav a", { hasText: "Find My Skills" }).count() === 1, name + ": sidebar says Find My Skills");
    ok((await page.locator("h1").first().innerText()) === "Practice Projects", name + ": page title is Practice Projects");
    ok(await page.locator(".ca-what .ca-what-grid > div").count() === 4, name + ": what-you-will-find box has 4 parts");
    ok(await page.locator(".ca-what").isVisible(), name + ": what-you-will-find box visible");
    ok(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1), name + ": no sideways scroll");

    if (name === "desktop") {
      const card = page.locator(".ca-task").first();
      /* 2. Sample guidance only after an attempt */
      ok(await card.locator("[data-sample-btn]").isDisabled(), "sample button disabled before an attempt");
      await card.locator("[data-field=deliverable]").fill("too short");
      ok(await card.locator("[data-sample-btn]").isDisabled(), "still disabled with short work");
      await card.locator("[data-field=deliverable]").fill(work);
      ok(await card.locator("[data-sample-btn]").isEnabled(), "enabled after an attempt");
      await card.locator("[data-sample-btn]").click();
      ok(await card.locator("[data-sample]").isVisible(), "sample guidance shown after click");
      /* 3. Completion rules */
      ok(await card.locator("[data-done]").isDisabled(), "cannot complete yet");
      for (let i = 0; i < 4; i++) await card.locator(`[data-crit="${i}"][value="${i % 3}"]`).check({ force: true });
      ok((await card.locator("[data-score]").innerText()).includes("out of 8"), "score total shown");
      ok(await card.locator("[data-done]").isDisabled(), "still needs reflection");
      await card.locator("[data-field=reflection]").fill(refl);
      ok(await card.locator("[data-done]").isEnabled(), "can complete when all parts are done");
      await card.locator("[data-done]").check();
      ok((await card.locator("[data-badge]").innerText()) === "Completed", "badge says Completed");
      ok((await page.locator("#asProgressText").innerText()).startsWith("1 of 8"), "progress 1 of 8");
      /* 4. Saved across reload */
      await page.reload();
      const c2 = page.locator(".ca-task").first();
      ok((await c2.locator("[data-field=deliverable]").inputValue()) === work, "work saved after reload");
      ok((await c2.locator("[data-badge]").innerText()) === "Completed", "completion saved after reload");
      /* 5. Deleting the work un-completes it */
      await c2.locator("[data-field=deliverable]").fill("");
      ok((await c2.locator("[data-badge]").innerText()) !== "Completed", "deleting work removes Completed");
      /* 6. Other careers stay open, honest note, old data untouched */
      await page.selectOption("#asCareer", "data-analyst");
      ok(await page.locator("#caSoon").isVisible() && await page.locator(".ca-task").count() === 0, "other career shows coming-soon note");
      ok(await page.locator("#caSoon").innerText().then(t => t.includes("later update")), "note explains projects will be added later");
      const opts = await page.locator("#asCareer option").count();
      ok(opts === 8, "all eight careers selectable");
      /* 7. Dark theme and keyboard focus */
      await page.selectOption("#asCareer", "qa-software-tester");
      await page.evaluate(() => document.documentElement.setAttribute("data-theme", "dark"));
      const bg = await page.locator(".ca-task").first().evaluate(e => getComputedStyle(e).backgroundColor);
      ok(bg !== "rgb(255, 255, 255)", "dark theme styles tasks");
      await page.keyboard.press("Tab");
      ok(await page.evaluate(() => document.activeElement !== document.body), "keyboard focus moves");
      /* 8. Discover unaffected by Assignments storage */
      await page.goto(BASE + "discover-skills.html");
      ok(await page.locator("#d6Career option").count() === 8, "Discover selector still has 8 careers");
      ok(await page.locator("#d6GuidedQuestions .d6-q").count() === 5, "Stage B guided questions still there");
    }
    await ctx.close();
  }

  /* Sidebar is grouped into three stages on every student page, and the active link is marked */
  {
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
    const page = await ctx.newPage();
    page.on("pageerror", e => errors.push("sidebar: " + e.message));
    const pages = ["dashboard.html", "discover-skills.html", "recommendations.html", "roadmap.html", "assignments.html", "discover-skills.html", "discover-skills.html", "profile.html"];
    for (const f of pages) {
      await page.goto(BASE + f);
      const heads = await page.locator("[data-side-menu=main] .side-heading").allInnerTexts();
      ok(heads.length === 3 && /stage 1/i.test(heads[0]) && /stage 2/i.test(heads[1]) && /stage 3/i.test(heads[2]), f + ": sidebar has the 3 stage headings");
      const links = await page.locator("[data-side-menu=main] a").evaluateAll(as => as.map(a => [...a.childNodes].filter(n => n.nodeType === 3).map(n => n.textContent).join("").trim()));
      ok(links.join("|") === "Dashboard|Find My Skills|My Career Matches|Explore All Careers|Learn Roadmap|Practice Projects", f + ": sidebar links in journey order");
      ok(await page.locator("[data-side-menu=main] .side-tag").count() === 1, f + ": one 'sample data' note");
      if (f !== "profile.html") ok(!(await page.locator(".user-name").first().innerText()).includes("Sample Student"), f + ": top bar does not say Sample Student");
    }
    await page.goto(BASE + "assignments.html");
    ok((await page.locator("[data-side-menu=main] a.active").evaluate(a => [...a.childNodes].filter(n => n.nodeType === 3).map(n => n.textContent).join("").trim())) === "Practice Projects", "active link is Practice Projects");
    await page.goto(BASE + "dashboard.html");
    const dash = await page.locator("main").innerText();
    ok(/Find My Skills/.test(dash) && /Choose My Career/.test(dash) && /Build My Career/.test(dash), "dashboard uses the same 3 stage names");
    ok(!/Discover My Career|Develop My Career/.test(dash), "old dashboard stage names gone");
    await ctx.close();
  }
  ok(errors.length === 0, "no console or page errors" + (errors.length ? ": " + errors.slice(0, 3).join(" | ") : ""));
  await browser.close();
  console.log(fail ? `${fail} FAILED, ${pass} passed` : `All ${pass} browser checks passed`);
  process.exit(fail ? 1 : 0);
})();
