/* ==========================================================
   SkillPath – Learn Roadmap v2 content (Stage 2A-2, QA sample)
   Staged roadmap: every career can be described as a list of STAGES. Each stage holds Basic Concepts
   topics (kind "basic") and connected AI Integration topics (kind "ai").
   Only "qa-software-tester" uses this format so far; the other seven careers keep the flat
   lessons in data/learn-content.js until their staged roadmaps are approved.

   Topic fields (all): id, kind, t (title), level, hours, activity (practical task), resources [[name, url]]
   Basic topic:  explain, terms [[term, meaning]], ex (example), why, prereq [topic ids]
   AI topic:     from [basic topic ids = prerequisites], how, prompt, good, tools [[name, use]], limits, first
   Word counts are guidelines, not limits. Resource links are sample suggestions and must be checked.
   ALL TEXT IS SAMPLE GUIDE CONTENT for the frontend preview, not a verified curriculum.
   ========================================================== */
var SkillPathRoadmapV2 = {};

SkillPathRoadmapV2["qa-software-tester"] = {
  intro: "Four stages take you from 'what is testing?' to writing your first automated checks. In each stage you learn the basic ideas first, then see how AI can support them. Every topic lists what to learn before it, an activity to practise, and resources.",
  stages: [
    { id: "s1", name: "Foundations of software testing", goal: "Understand what testing is, where it fits in a software project and which kinds of testing exist.", hours: 14,
      topics: [
        { id: "s1b1", kind: "basic", t: "What testing is and the testing life cycle", level: "Beginner", hours: 3, prereq: [],
          explain: "Software testing checks whether a product does what it should and finds problems before users do. The testing life cycle is the order of work: understand the requirements, plan, design test cases, run them, report defects, and finish with a summary of what was tested and what was found.",
          terms: [["Requirement", "what the software must do"], ["Test case", "steps, data and an expected result"], ["Defect", "a difference between expected and actual behaviour"]],
          ex: "Requirement: 'A user can reset a password by email.' Testing checks that the link arrives, works once and expires after a time limit.",
          why: "Testing without a plan misses important areas and wastes time. The life cycle gives your work an order and leaves evidence of what you checked.",
          activity: "Pick a feature of any app you use. Write its requirement in one sentence and list five things you would check.",
          resources: [["ISTQB glossary of testing terms", "https://glossary.istqb.org/"], ["Guru99: Software testing introduction", "https://www.guru99.com/software-testing-introduction-importance.html"]] },
        { id: "s1b2", kind: "basic", t: "Software development models, Agile and the tester's role", level: "Beginner", hours: 3, prereq: ["s1b1"],
          explain: "Teams build software in a planned way. In the waterfall model each phase finishes before the next starts. In Agile, the team works in short cycles called sprints and delivers small working pieces. A tester joins early, asks questions about the requirements, tests each piece as it appears and shares results with developers every day.",
          terms: [["Sprint", "a short work cycle, often two weeks"], ["User story", "a short description of a feature from the user's view"], ["Acceptance criteria", "conditions a story must meet to be accepted"]],
          ex: "Story: 'As a shopper I can apply a discount code.' Acceptance criteria: a valid code reduces the total; an expired code shows a message.",
          why: "Most companies use Agile. Knowing the vocabulary and your place in the team helps you take part in meetings from your first week.",
          activity: "Read one user story from any public example. Turn each acceptance criterion into one question or one test idea.",
          resources: [["Atlassian: Agile coach", "https://www.atlassian.com/agile"], ["Scrum Guide", "https://scrumguides.org/"]] },
        { id: "s1b3", kind: "basic", t: "Types and levels of testing", level: "Beginner", hours: 3, prereq: ["s1b1"],
          explain: "Levels describe where you test: unit (one small piece), integration (pieces working together), system (the whole product) and acceptance (does it satisfy the customer). Types describe what you check: functional, usability, performance, security and regression. Regression testing repeats earlier tests after a change to make sure nothing else broke.",
          terms: [["Functional testing", "does it do what it should"], ["Regression testing", "did the change break old features"], ["Smoke test", "a quick check that a build is stable enough to test further"]],
          ex: "After a developer fixes a login bug, you retest the bug and also rerun the other login and signup tests (regression).",
          why: "Knowing the types lets you pick the right test for each risk and talk the same language as the team.",
          activity: "For an online food-order app, name one example test for each of: functional, usability, performance and regression.",
          resources: [["Ministry of Testing: learning resources", "https://www.ministryoftesting.com/"], ["Guru99: Types of software testing", "https://www.guru99.com/types-of-software-testing.html"]] },
        { id: "s1a1", kind: "ai", t: "Using AI to analyse requirements and plan tests", level: "Beginner", hours: 2, from: ["s1b1", "s1b2"],
          how: "AI can summarise a long requirement or user story, list unclear points and propose test areas. This helps you plan faster and prepare better questions for the team.",
          prompt: "Here is a user story and its acceptance criteria for password reset. List the unclear points, then list the test areas (functional, security, usability) I should cover.",
          good: "Questions about gaps, such as link expiry or repeated requests, and test areas that you can check against the requirement yourself.",
          tools: [["Chat assistants", "summarise and question requirements"], ["Jira or other test management tools", "hold the real requirements and tests"]],
          limits: "AI does not know your product. It may suggest tests for features that do not exist. Never paste confidential requirements into public tools. Verify every idea against the real requirement.",
          first: "Read the requirement and write your own list of questions before asking AI.",
          activity: "Write your own five questions about one user story first. Then ask AI for its list and mark which questions you missed and which of its questions are irrelevant.",
          resources: [["Ministry of Testing: AI and testing", "https://www.ministryoftesting.com/"], ["Atlassian: User stories", "https://www.atlassian.com/agile/project-management/user-stories"]] }
      ] },
    { id: "s2", name: "Test design techniques", goal: "Design clear, repeatable test cases and choose test inputs with a method instead of guessing.", hours: 16,
      topics: [
        { id: "s2b1", kind: "basic", t: "Writing good test cases", level: "Beginner", hours: 3, prereq: ["s1b1"],
          explain: "A test case has an id, a title, preconditions, numbered steps, test data and an expected result. A good test case is clear, checks one thing and can be repeated by someone else with the same result. Positive tests use valid input; negative tests use invalid input to check that errors are handled.",
          terms: [["Precondition", "what must be true before the test starts"], ["Expected result", "what should happen if the software is correct"], ["Positive / negative test", "valid input versus invalid input"]],
          ex: "TC-01: Login with a valid email and password. Expected: the user reaches the dashboard. TC-02: Login with a wrong password. Expected: an error message and no access.",
          why: "Test cases are the main product of a manual tester and the base for later automation.",
          activity: "Write three test cases for a 'Search' box: one positive, one negative and one with an empty search.",
          resources: [["Guru99: How to write test cases", "https://www.guru99.com/test-case.html"], ["Ministry of Testing: test case articles", "https://www.ministryoftesting.com/"]] },
        { id: "s2b2", kind: "basic", t: "Boundary values and equivalence classes", level: "Beginner", hours: 3, prereq: ["s2b1"],
          explain: "You cannot test every possible input, so you choose smartly. Equivalence classes group inputs that behave the same way, so one value represents the whole group. Boundary value analysis tests the edges of each range, where mistakes are most common: just below, on and just above each limit.",
          terms: [["Equivalence class", "a group of inputs treated the same way"], ["Boundary", "the edge of an allowed range"], ["Off-by-one", "an error exactly at a boundary"]],
          ex: "An age field accepts 18 to 60. The classes are below 18, 18 to 60 and above 60. Test 17, 18, 19, 59, 60 and 61.",
          why: "These techniques give strong coverage with few tests and show employers that you test with a method.",
          activity: "A discount applies to orders from 100 to 499. Write the classes and the boundary values you would test, with the expected result of each.",
          resources: [["Guru99: Boundary value analysis", "https://www.guru99.com/equivalence-partitioning-boundary-value-analysis.html"], ["ISTQB Foundation Level overview", "https://www.istqb.org/certifications/certified-tester-foundation-level"]] },
        { id: "s2b3", kind: "basic", t: "Exploratory testing and test data", level: "Beginner", hours: 3, prereq: ["s2b1"],
          explain: "Exploratory testing means learning the product while you test it. You set a short goal, called a charter, explore for a fixed time and take notes. Good test data supports every kind of test: normal values, empty values, very long text, special characters, and dates in unusual formats.",
          terms: [["Charter", "a short goal for one exploring session"], ["Session notes", "what you tried, saw and wondered"], ["Test data", "the inputs prepared for a test"]],
          ex: "Charter: 'Explore the profile form with unusual names for 20 minutes.' You try an empty name, 300 letters, an apostrophe and an emoji, and note each result.",
          why: "Scripted tests only find what someone thought of in advance. Exploring finds the surprises, and good data makes every test stronger.",
          activity: "Run a 20-minute exploratory session on any sign-up form with a written charter. List the data you tried and anything that looked wrong.",
          resources: [["Ministry of Testing: exploratory testing", "https://www.ministryoftesting.com/"], ["Guru99: Exploratory testing", "https://www.guru99.com/exploratory-testing.html"]] },
        { id: "s2a1", kind: "ai", t: "AI-drafted test cases and test data", level: "Beginner", hours: 2, from: ["s2b1", "s2b3"],
          how: "AI can suggest test cases, edge cases and sample data such as unusual names, long text and invalid dates, and can show you ideas for exploring a feature.",
          prompt: "Suggest 10 test cases for a login page, including negative cases. Show each as: ID, steps, test data, expected result.",
          good: "A varied set with sensible expected results, where you can see which cases are new to you.",
          tools: [["Chat assistants", "brainstorm cases and data"], ["Test data generators", "create realistic fake data"]],
          limits: "AI tests are often generic or duplicated and may have wrong expected results because AI does not see the real application. You decide which to keep. Never use real customer data as test data.",
          first: "Write your own test cases and data first. Use AI to find what you missed, not to replace the work.",
          activity: "Take your three Search box test cases. Ask AI for ten more, then keep only the ones that are correct, relevant and not duplicated. Note why you rejected the others.",
          resources: [["Ministry of Testing: AI and testing", "https://www.ministryoftesting.com/"], ["Mockaroo: fake test data", "https://www.mockaroo.com/"]] },
        { id: "s2a2", kind: "ai", t: "AI for boundary values and coverage checks", level: "Intermediate", hours: 2, from: ["s2b2", "s1b3"],
          how: "AI can check your boundary values for gaps and suggest which test types a feature still lacks, such as usability or security checks.",
          prompt: "A field accepts ages 18 to 60. Here are my test values. Which boundaries or classes did I miss? Which test types besides functional are relevant?",
          good: "A short list of missing values with reasons, which you then verify yourself.",
          tools: [["Chat assistants", "review coverage"], ["Spreadsheets", "keep a coverage table you control"]],
          limits: "AI can miscount boundaries, especially 'less than' versus 'less than or equal'. Recalculate each boundary yourself before you trust it.",
          first: "Work out the boundaries on paper before asking. Then compare and explain any difference.",
          activity: "Use your discount boundary table (100 to 499). Ask AI to review it, recalculate each suggested value by hand and mark it correct or wrong.",
          resources: [["Guru99: Boundary value analysis", "https://www.guru99.com/equivalence-partitioning-boundary-value-analysis.html"], ["Ministry of Testing", "https://www.ministryoftesting.com/"]] }
      ] },
    { id: "s3", name: "Defects, tools and technical basics", goal: "Report defects so that developers can fix them, manage your tests in a tool and check data and APIs behind the screen.", hours: 18,
      topics: [
        { id: "s3b1", kind: "basic", t: "Reporting defects clearly", level: "Beginner", hours: 3, prereq: ["s2b1"],
          explain: "A bug report lets a developer reproduce and fix a problem without asking you questions. It has a clear title, environment, numbered steps, actual result, expected result, severity and evidence such as a screenshot or a short video.",
          terms: [["Severity", "how badly the defect hurts the system"], ["Priority", "how soon it should be fixed"], ["Reproduce", "make the defect happen again from the steps"]],
          ex: "Title: 'Checkout total ignores discount code SAVE10 on Android Chrome', followed by steps, actual versus expected result, and a screenshot.",
          why: "A vague report like 'payment broken' wastes everybody's time. A precise one gets fixed faster and builds trust in your work.",
          activity: "Take a small mistake you found in any app and write a full bug report with all the fields above.",
          resources: [["Guru99: Defect report template", "https://www.guru99.com/defect-management-process.html"], ["Atlassian: Bug tracking", "https://www.atlassian.com/software/jira/guides"]] },
        { id: "s3b2", kind: "basic", t: "Test management and bug tracking tools", level: "Beginner", hours: 3, prereq: ["s3b1", "s1b2"],
          explain: "Teams keep requirements, test cases, test runs and bugs in tools. A bug tracker such as Jira shows each defect's status as it moves from New to Assigned, Fixed, Retested and Closed. Test management tools let you group test cases into a test run and record pass or fail with evidence.",
          terms: [["Test run", "one round of executing a set of test cases"], ["Bug status / workflow", "the stages a defect passes through"], ["Traceability", "linking a test to the requirement it checks"]],
          ex: "You run 20 login tests. 18 pass, 2 fail. For each failure you create a linked bug, and when it is fixed you retest and close it.",
          why: "Almost every QA job uses a tracker daily. Showing you can use one makes you easier to hire.",
          activity: "Create a free Jira or similar account. Create one project, add three bugs from your earlier reports and move one through a full workflow to Closed.",
          resources: [["Atlassian: Jira guides", "https://www.atlassian.com/software/jira/guides"], ["Ministry of Testing", "https://www.ministryoftesting.com/"]] },
        { id: "s3b3", kind: "basic", t: "SQL, APIs and browser tools for testers", level: "Intermediate", hours: 4, prereq: ["s2b1"],
          explain: "Many problems live behind the screen. Basic SQL (SELECT with WHERE) lets you check that data was saved correctly. An API is how the app talks to its server; a tool like Postman lets you send a request and read the status code and the response. Browser developer tools show network calls, errors and page structure.",
          terms: [["SELECT / WHERE", "SQL words for reading and filtering rows"], ["Status code", "a number such as 200 (OK) or 404 (not found) in an API response"], ["Developer tools", "a panel in the browser for inspecting a page"]],
          ex: "After registering, you run SELECT * FROM users WHERE email = 'a@test.com' to confirm exactly one row was saved.",
          why: "Testers who can look at data and API responses find the cause of bugs faster and give developers better evidence.",
          activity: "Practise five SELECT queries on a free online SQL practice site. Then call one public sample API in Postman and write down the status code and one field of the response.",
          resources: [["SQLBolt: interactive SQL lessons", "https://sqlbolt.com/"], ["Postman Learning Center", "https://learning.postman.com/"], ["Chrome DevTools documentation", "https://developer.chrome.com/docs/devtools"]] },
        { id: "s3a1", kind: "ai", t: "AI to polish defect reports", level: "Beginner", hours: 2, from: ["s3b1"],
          how: "AI can improve the wording of a bug report, tighten the title and check that the steps are complete, without inventing facts.",
          prompt: "Improve the clarity of this bug report. Keep every fact exactly as written. Tell me which details (environment, steps, expected result) are missing.",
          good: "A clearer report that still says only what you observed, plus a list of gaps for you to fill.",
          tools: [["Chat assistants", "edit wording"], ["Jira, Bugzilla", "track the real defect"]],
          limits: "AI may add details it assumes, such as a browser or severity you never saw. A false report damages your credibility. Check each line against your evidence and never paste private data.",
          first: "Write the report yourself from your notes and screenshots, then ask AI to review it.",
          activity: "Ask AI to review your earlier bug report. Compare the two versions line by line and delete anything AI added that you did not observe.",
          resources: [["Atlassian: Jira guides", "https://www.atlassian.com/software/jira/guides"], ["Ministry of Testing", "https://www.ministryoftesting.com/"]] },
        { id: "s3a2", kind: "ai", t: "AI help with SQL queries and API checks", level: "Intermediate", hours: 2, from: ["s3b3", "s3b2"],
          how: "AI can explain a query or an API response in plain language, suggest checks for a status code or a JSON field, and help you write a first SELECT query for a data check.",
          prompt: "Explain this API response in simple words. List what I should assert: status code, required fields and one negative case. Do not invent fields that are not in the response.",
          good: "A plain explanation and a short checklist of assertions that match the real response you pasted.",
          tools: [["Chat assistants", "explain responses and queries"], ["Postman (with its assistant features)", "send real requests and write checks"]],
          limits: "AI can write a query that looks right but changes or deletes data, or one that is slow. Only run SELECT queries on a test database, read every line first and never paste real customer data or access keys.",
          first: "Write your own SELECT query and read the response yourself before asking AI to explain or improve it.",
          activity: "Take your Postman response. Write three checks yourself, ask AI for more, and test each one by changing the request so the check should fail.",
          resources: [["Postman Learning Center", "https://learning.postman.com/"], ["SQLBolt: interactive SQL lessons", "https://sqlbolt.com/"]] }
      ] },
    { id: "s4", name: "Test automation and professional practice", goal: "Write your first automated checks, keep your work in Git and present your testing skills in a portfolio.", hours: 20,
      topics: [
        { id: "s4b1", kind: "basic", t: "Introduction to test automation", level: "Intermediate", hours: 4, prereq: ["s2b1", "s1b3"],
          explain: "Automation uses scripts to run tests the same way every time. It suits stable, repeated tests such as regression, and is a poor fit for one-time or highly visual checks. Tools like Selenium and Cypress control a browser; Postman tests APIs. An assertion is the line in a script that compares the actual result with the expected result.",
          terms: [["Automation script", "code that runs a test by itself"], ["Assertion", "a check that a result equals the expected result"], ["Flaky test", "a test that sometimes passes and sometimes fails for no clear reason"]],
          ex: "A script opens the login page, types an email and password, clicks Login and asserts that the dashboard title appears.",
          why: "Teams release often, so repeated checks must run automatically. Testers who understand scripts have many more job options.",
          activity: "From your login test cases, mark the three best to automate and the two that should stay manual. Explain each choice in one sentence.",
          resources: [["Test Automation University", "https://testautomationuniversity.com/"], ["Cypress documentation", "https://docs.cypress.io/"], ["Selenium documentation", "https://www.selenium.dev/documentation/"]] },
        { id: "s4b2", kind: "basic", t: "Git and continuous integration for testers", level: "Intermediate", hours: 3, prereq: ["s4b1"],
          explain: "Git keeps the history of your test scripts. A commit is a saved snapshot with a message, and a branch lets you try changes safely. Continuous integration (CI) runs your automated tests automatically each time code changes, so the team learns about a failure within minutes.",
          terms: [["Commit", "a saved snapshot of changes"], ["Branch", "a separate line of work"], ["CI pipeline", "an automatic sequence that builds the project and runs tests"]],
          ex: "You push a new test to a branch on GitHub. The CI pipeline runs all tests and shows a green tick or a red cross next to your change.",
          why: "Automated tests are only useful when they run regularly, and teams expect testers to keep scripts in version control.",
          activity: "Create a Git repository, commit a README and one test file, make a branch, change the test and merge it. Write down every command you used.",
          resources: [["Pro Git book (free)", "https://git-scm.com/book/en/v2"], ["GitHub Actions documentation", "https://docs.github.com/en/actions"]] },
        { id: "s4b3", kind: "basic", t: "Test reporting and building a testing portfolio", level: "Intermediate", hours: 3, prereq: ["s3b1", "s3b2"],
          explain: "At the end of a test cycle you write a short summary: what was tested, how many tests passed and failed, which defects are still open and what risks remain. A portfolio collects your best work, such as test cases, bug reports and an automation script, so employers can see how you think.",
          terms: [["Test summary report", "a short description of results and risks"], ["Coverage", "how much of the feature the tests checked"], ["Portfolio", "a public collection of your work"]],
          ex: "Summary: 40 tests run, 36 passed, 4 failed. Two high-severity bugs are open. Recommendation: do not release until they are fixed.",
          why: "Managers decide from your summary, and a portfolio is the best proof of skill when you have little work experience.",
          activity: "Create a free GitHub repository with a README. Add your test cases, two bug reports and a one-page summary for a public practice website.",
          resources: [["Ministry of Testing: career resources", "https://www.ministryoftesting.com/"], ["GitHub Docs: About READMEs", "https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes"]] },
        { id: "s4a1", kind: "ai", t: "AI-assisted automation scripts", level: "Intermediate", hours: 3, from: ["s4b1", "s4b2"],
          how: "AI can draft a first automation script, explain selectors and assertions line by line, suggest how to make a flaky test steadier and help you read a failed CI run.",
          prompt: "Write a Cypress test for: open the login page, enter valid credentials, click Login, check the dashboard heading. Explain each line for a beginner.",
          good: "A short script with a line-by-line explanation that you can run and understand.",
          tools: [["Chat assistants", "draft and explain scripts"], ["Cypress / Selenium / Postman", "actually run the tests"], ["GitHub Actions", "run the tests automatically"]],
          limits: "Scripts may use selectors that do not exist on your page, or test the wrong thing and still pass. Run them, break them on purpose and check that they fail. Never put passwords or keys in a script you commit.",
          first: "Describe the automated test in plain steps and decide the assertion before asking AI for code.",
          activity: "Generate a script for your login test, run it on a practice site, then change the expected text so the test must fail. If it still passes, the test is wrong.",
          resources: [["Cypress documentation", "https://docs.cypress.io/"], ["Test Automation University", "https://testautomationuniversity.com/"]] },
        { id: "s4a2", kind: "ai", t: "AI for test summaries and responsible use", level: "Intermediate", hours: 2, from: ["s4b3", "s3b2"],
          how: "AI can turn your raw run results into a readable draft summary, suggest how to organise a portfolio and help you prepare interview answers. You remain responsible for every number and claim.",
          prompt: "Here are my test results (no confidential data). Draft a short summary for a manager: totals, open defects and risks. Use only the numbers I provide.",
          good: "A clear summary that matches your numbers exactly and flags risks you can justify.",
          tools: [["Chat assistants", "draft and edit summaries"], ["Spreadsheets / test management tools", "hold the real results"]],
          limits: "AI can change or invent numbers and sound more certain than the evidence allows. Compare every figure with your tool. Do not claim AI-written work as your own skill in a portfolio or interview, and follow your employer's AI policy.",
          first: "Write your own summary and calculate the totals before asking AI to improve the wording.",
          activity: "Write your summary, ask AI to polish it, then check every number against your results. In your portfolio README, add one line stating how you used AI.",
          resources: [["Ministry of Testing: AI and testing", "https://www.ministryoftesting.com/"], ["GitHub Docs: About READMEs", "https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes"]] }
      ] }
  ]
};

/* Old (Stage 2A-2 flat) lesson ids -> new topic ids, used once to carry saved ticks forward.
   "match"   = same lesson, same scope: migrated as learned.
   "partial" = the new topic goes beyond the old lesson: migrated as "studied before, please review"
               (does not count towards progress until the student confirms it). */
var SkillPathLegacyMap = {
  "qa-software-tester": {
    b1: ["s1b1", "match"], b2: ["s2b1", "match"], b3: ["s2b2", "match"], b4: ["s3b1", "match"], b5: ["s1b3", "match"], b6: ["s4b1", "match"],
    a1: ["s1a1", "match"], a2: ["s2a1", "match"], a3: ["s2a2", "match"], a4: ["s3a1", "match"],
    a5: ["s4a1", "partial"]   /* new topic adds Git and CI to the old automation-script lesson */
  }
};

var SkillPathRoadmapTools = {
  has: function (careerId) { return Object.prototype.hasOwnProperty.call(SkillPathRoadmapV2, careerId); },
  get: function (careerId) { return this.has(careerId) ? SkillPathRoadmapV2[careerId] : null; },
  topics: function (careerId) { var r = this.get(careerId); return r ? r.stages.reduce(function (a, s) { return a.concat(s.topics); }, []) : []; },
  topic: function (careerId, id) { return this.topics(careerId).filter(function (t) { return t.id === id; })[0] || null; },
  /* New storage key. The old key "skillpath-learn-<career>" is read once for migration and never changed. */
  storageKey: function (careerId) { return "skillpath-learn2-" + careerId; },
  legacyKey: function (careerId) { return "skillpath-learn-" + careerId; },
  prereqs: function (t) { return t.kind === "ai" ? t.from : t.prereq; },
  /* Soft gate: which prerequisite topics are not yet learned (review-only topics do NOT count) */
  missing: function (careerId, t, doneIds) {
    var self = this;
    return this.prereqs(t).filter(function (id) { return doneIds.indexOf(id) === -1; }).map(function (id) { return self.topic(careerId, id); });
  },
  /* Counts per stage and overall. Only "done" counts; "review" never does. */
  progress: function (careerId, doneIds) {
    var r = this.get(careerId), all = this.topics(careerId);
    var has = function (t) { return doneIds.indexOf(t.id) !== -1; };
    return {
      done: all.filter(has).length, total: all.length,
      basics: all.filter(function (t) { return t.kind === "basic" && has(t); }).length, basicsTotal: all.filter(function (t) { return t.kind === "basic"; }).length,
      ai: all.filter(function (t) { return t.kind === "ai" && has(t); }).length, aiTotal: all.filter(function (t) { return t.kind === "ai"; }).length,
      stages: r.stages.map(function (s) { return { id: s.id, done: s.topics.filter(has).length, total: s.topics.length }; })
    };
  },
  /* Pure migration: old learned ids -> { done: [...], review: [...] }. Unknown/unmapped ids are ignored. */
  migrate: function (careerId, oldIds) {
    var map = SkillPathLegacyMap[careerId] || {}, out = { done: [], review: [] };
    (oldIds || []).forEach(function (o) {
      var m = Object.prototype.hasOwnProperty.call(map, o) ? map[o] : null;
      if (!m) return;
      (m[1] === "match" ? out.done : out.review).push(m[0]);
    });
    return out;
  },
  /* Order recommended next topic: first topic not done, in roadmap order */
  next: function (careerId, doneIds) {
    return this.topics(careerId).filter(function (t) { return doneIds.indexOf(t.id) === -1; })[0] || null;
  }
};
if (typeof module !== "undefined") module.exports = { SkillPathRoadmapV2: SkillPathRoadmapV2, SkillPathLegacyMap: SkillPathLegacyMap, SkillPathRoadmapTools: SkillPathRoadmapTools };
