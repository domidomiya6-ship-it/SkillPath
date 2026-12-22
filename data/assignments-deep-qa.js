/* SkillPath – Career Assignments, QA / Software Tester set (Stage D1)
   Eight mini-projects, two per level. These are NOT the five discovery methods and are not shown on Discover My Skills.
   Each task has: purpose, scenario, materials, tools, steps, what to produce, four self-check criteria (scored 0, 1 or 2),
   sample guidance (shown only after an attempt) and a reflection prompt.
   DRAFT: the content must be checked for technical accuracy by the student, then the lecturer.
   Other careers are added in Stage D2 with the same shape. */
(function (w) {
  var levels = [
    { id: "beginner", title: "Beginner", blurb: "Learn to read, question and explore before you test." },
    { id: "basic", title: "Basic", blurb: "Write clear test cases and bug reports." },
    { id: "intermediate", title: "Intermediate", blurb: "Design tests with simple techniques and look inside the browser." },
    { id: "advanced", title: "Advanced", blurb: "Run a test cycle and automate a check." }
  ];

  var qa = [
    { id: "qa-b1", level: "beginner", title: "Find the unclear parts of a requirement", minutes: 45,
      purpose: "Testers prevent bugs early by spotting requirements that two people could understand differently.",
      scenario: "A university library wants a book reservation feature. The requirement says: \"Students can reserve books. A reservation lasts a few days. Popular books should be handled fairly. Students should not reserve too many books.\"",
      materials: ["The requirement text above", "A notebook or a document"],
      tools: ["Any text editor, Google Docs or Word"],
      steps: ["Read the requirement twice and underline every phrase that is vague.", "For each vague phrase, write one question you would ask the person who wrote it.", "Rewrite at least three of the phrases as testable statements that use numbers or clear conditions.", "Check each rewrite: could two testers agree on pass or fail?"],
      produce: "A three-column table: vague phrase, your question, testable rewrite (at least four rows).",
      rubric: [
        { c: "I found at least four vague phrases.", two: "Four or more phrases, such as \"a few days\", \"fairly\", \"too many\", \"popular\"." },
        { c: "Every phrase has a clear question.", two: "Each question could be answered with a number or a rule." },
        { c: "My rewrites are testable.", two: "At least three rewrites contain a number or condition, so pass or fail is clear." },
        { c: "My writing is clear.", two: "Someone who has not seen the original could understand each row." }],
      sample: ["\"A few days\" could become: \"A reservation is held for 3 days. After 3 days it is released to the next student.\"", "\"Too many\" could become: \"A student can have at most 5 active reservations. The 6th is rejected with a message.\"", "\"Fairly\" could become: \"If a book is already reserved, students join a waiting list in the order they asked.\"", "Your numbers may be different. What matters is that the statement can be tested."],
      reflection: "Which phrase was hardest to make testable, and why?" },

    { id: "qa-b2", level: "beginner", title: "Explore a web form and record what you see", minutes: 45,
      purpose: "Exploratory testing means learning the product while testing it. It builds the habit of noticing and recording.",
      scenario: "Pick one simple web form you are allowed to use, such as a sign-up or login form on a practice site your lecturer approves, or a form from your own university project. Spend 30 minutes exploring it with this goal (a \"charter\"): \"Explore the form to find anything that is unclear, broken or surprising.\"",
      materials: ["One web form you are allowed to test", "A timer"],
      tools: ["A web browser", "A text editor or spreadsheet for notes"],
      steps: ["Write your charter at the top of your notes, with the date and the browser you use.", "Try the form with normal data, then with empty fields, very long text and unusual characters.", "Write a short note every time you do something and see the result.", "Sort your notes into three groups: works as expected, I am not sure, possible bug."],
      produce: "Your session notes: the charter, at least ten observations, and the three groups.",
      rubric: [
        { c: "My charter states a clear goal.", two: "One sentence says what I explored and what I looked for." },
        { c: "I recorded at least ten observations.", two: "Ten or more notes that say what I did and what happened." },
        { c: "I tried more than normal data.", two: "I tried empty, too long and unusual input, and noted the results." },
        { c: "I sorted my notes honestly.", two: "Each note is in one of the three groups, and doubts are marked as doubts." }],
      sample: ["A good note names the action and the result: \"Left email empty, clicked Submit. Page stayed, no message shown. Possible bug.\"", "\"I am not sure\" is a valid group. Not every surprise is a bug, and a tester says so.", "You do not need to find a bug. Honest notes from a careful session are the evidence."],
      reflection: "What did you notice that you would not have noticed as a normal user?" },

    { id: "qa-ba1", level: "basic", title: "Write test cases for a login form", minutes: 60,
      purpose: "A test case lets anyone repeat a check and get the same answer.",
      scenario: "A login form has these rules: the email is required and must look like an email address; the password is required and must be 8 to 20 characters; after 5 failed attempts the account is locked for 15 minutes.",
      materials: ["The rules above"],
      tools: ["A spreadsheet (Google Sheets or Excel)"],
      steps: ["Create columns: ID, title, steps, test data, expected result, priority.", "Write at least ten test cases, including at least three negative cases (input that should be rejected).", "Include at least two boundary cases for the password length.", "Give each test case a priority (High, Medium or Low) and check that every expected result can be seen on screen."],
      produce: "A test case table with at least ten rows.",
      rubric: [
        { c: "I wrote at least ten test cases.", two: "Ten or more rows with all six columns filled in." },
        { c: "I included negative cases.", two: "At least three cases where the form should reject the input." },
        { c: "I tested the password boundaries.", two: "I used lengths at the edges, such as 7, 8, 20 and 21 characters." },
        { c: "My expected results are specific.", two: "Each says exactly what should appear, not just \"it works\"." }],
      sample: ["Boundary cases for 8 to 20 characters: 7 characters is rejected, 8 is accepted, 20 is accepted, 21 is rejected.", "Negative case: valid email with an empty password. Expected: the form is not submitted and a message says the password is required.", "Lock rule: five wrong passwords in a row. Expected: the sixth attempt shows that the account is locked for 15 minutes.", "A priority of High usually goes to the main login flow and the lock rule."],
      reflection: "Which rule was easiest to miss when you wrote your test cases?" },

    { id: "qa-ba2", level: "basic", title: "Write a clear bug report", minutes: 45,
      purpose: "A bug report is useful only if a developer can repeat the problem without asking you questions.",
      scenario: "A tester wrote this bug report: \"Checkout does not work. Please fix.\" The real problem was found on the checkout page of an online shop: when the quantity is changed to 0, the Pay button still works and the total shows Rs. -500.",
      materials: ["The scenario above"],
      tools: ["A text editor or spreadsheet"],
      steps: ["Write why the original report is not useful (at least two reasons).", "Rewrite it with these fields: title, environment, steps to reproduce, expected result, actual result, severity.", "Choose a severity (Critical, High, Medium or Low) and explain your choice in one sentence.", "Add a line saying what evidence you would attach, for example a screenshot."],
      produce: "The rewritten bug report and your two reasons why the original was weak.",
      rubric: [
        { c: "I explained what was weak in the original.", two: "At least two reasons, such as no steps, no expected result, no details of where." },
        { c: "My steps can be followed exactly.", two: "Numbered steps that start from a clear place, such as opening the checkout page." },
        { c: "Expected and actual results are separate.", two: "Expected: quantity 0 is rejected. Actual: payment is allowed and the total is negative." },
        { c: "I chose a severity and gave a reason.", two: "The reason is about the effect on users or the business." }],
      sample: ["A strong title is short and specific: \"Checkout allows quantity 0 and shows a negative total (Rs. -500)\".", "Severity: High or Critical is reasonable because money is involved. Say why, for example: a customer could be charged a wrong amount.", "Steps: 1. Add any item to the cart. 2. Open Checkout. 3. Change the quantity to 0. 4. Observe the total and the Pay button.", "Do not guess the cause in the report. Describe what you saw."],
      reflection: "What would a developer have to ask you if you had sent only the original report?" },

    { id: "qa-i1", level: "intermediate", title: "Design tests with equivalence partitions and boundaries", minutes: 60,
      purpose: "You cannot test every input. Partitions and boundary values give strong coverage with few tests.",
      scenario: "A cinema ticket page uses age to choose the price: ages 0 to 4 are free; 5 to 17 pay 50%; 18 to 59 pay the full price; 60 to 120 pay 70% (a 30% discount). Ages below 0 or above 120 are invalid.",
      materials: ["The pricing rules above"],
      tools: ["A spreadsheet or document"],
      steps: ["List the partitions (groups of ages that should behave the same), including the invalid ones.", "For each partition, choose one typical value.", "For each edge between partitions, choose the boundary values on both sides.", "For every chosen value, write the expected result."],
      produce: "A table with: partition, test value, expected result.",
      rubric: [
        { c: "My partitions cover every age.", two: "Valid groups and both invalid groups (below 0, above 120) are included." },
        { c: "I chose boundary values.", two: "Values on both sides of each edge, such as 4 and 5, 17 and 18, 59 and 60." },
        { c: "I tested the outer limits.", two: "I tested -1, 0, 120 and 121." },
        { c: "Every expected result is correct.", two: "Each one matches the pricing rules, and invalid ages are rejected." }],
      sample: ["Boundary values: -1 (invalid), 0 (free), 4 (free), 5 (50%), 17 (50%), 18 (full), 59 (full), 60 (30% discount), 120 (30% discount), 121 (invalid).", "Typical values: 2, 10, 30, 80.", "Notice how few tests cover the whole range. That is the purpose of the technique."],
      reflection: "Why are bugs more likely at the edges than in the middle of a group?" },

    { id: "qa-i2", level: "intermediate", title: "Look inside the browser with DevTools", minutes: 60,
      purpose: "Testers use browser developer tools to see what the page sends and receives, and to find errors users cannot see.",
      scenario: "Choose a web page with a form that you are allowed to test (a practice site approved by your lecturer or your own project). Open the browser developer tools (usually the F12 key) and watch the Network and Console tabs while you use the form.",
      materials: ["A web page with a form that you may test"],
      tools: ["Google Chrome, Edge or Firefox with developer tools", "A text editor or spreadsheet"],
      steps: ["Open the Network tab, then submit the form once with valid data and once with invalid data.", "For each submission, record the request address, the method (GET or POST) and the status code.", "Open the Console tab and note any red errors or warnings that appear while you work.", "Write three observations, for example about status codes, error messages or anything that surprised you."],
      produce: "A table of at least five actions (action, request, method, status code, console message) and three written observations.",
      rubric: [
        { c: "I recorded at least five actions.", two: "Five or more rows with the request, method and status code." },
        { c: "I compared valid and invalid input.", two: "I can say what changed between the two." },
        { c: "I checked the Console.", two: "I noted errors or warnings, or wrote that there were none." },
        { c: "My observations are accurate and my own.", two: "Three observations that match what I actually saw." }],
      sample: ["Status codes starting with 2 (for example 200) usually mean success. Codes starting with 4 (for example 404) usually mean a problem with the request. Codes starting with 5 usually mean a problem on the server.", "If a site shows no console errors, write that. An honest \"none\" is better than inventing one.", "Do not test pages you do not have permission to test."],
      reflection: "What can you learn from the Network tab that you cannot see on the page itself?" },

    { id: "qa-a1", level: "advanced", title: "Run a test cycle and report the result", minutes: 90,
      purpose: "A tester must turn test results into a clear decision for the team: is this ready to release?",
      scenario: "Use the ten or more test cases from the login-form task (or a set of your own), and a small web form you are allowed to test. The team's release rule is: at least 90% of tests pass, and there are no open High or Critical bugs.",
      materials: ["Your test cases", "A web form you may test"],
      tools: ["A spreadsheet", "A web browser"],
      steps: ["Run each test case and mark it Pass, Fail or Blocked. Note what you saw when it failed.", "Write a bug report line for each failure (title, steps, severity).", "Calculate the pass rate: passed tests divided by tests run, as a percentage.", "Write a one-page summary: what you tested, the pass rate, open bugs by severity, and a Go or No-Go recommendation with a reason."],
      produce: "An execution table (test, result, notes) and a one-page test summary with your recommendation.",
      rubric: [
        { c: "I ran every test and recorded the result.", two: "Each test is marked Pass, Fail or Blocked with notes for failures." },
        { c: "My pass rate is calculated correctly.", two: "I showed the numbers, for example 9 of 10 passed = 90%." },
        { c: "My recommendation follows the rule.", two: "Go or No-Go matches the 90% rule and the open High or Critical bugs." },
        { c: "My summary is honest and clear.", two: "It reports failures and limits, and a manager could act on it." }],
      sample: ["Pass rate = passed tests / tests run x 100. If 8 of 10 pass, the rate is 80%, which is below 90%, so the recommendation would be No-Go.", "If every test passes, say what you did not test (for example other browsers). A summary that names its limits is more trustworthy.", "Report real results only. A \"Blocked\" test is not a pass."],
      reflection: "What was the hardest part of making a recommendation from your results?" },

    { id: "qa-a2", level: "advanced", title: "Automate checks and find a hidden bug", minutes: 75,
      purpose: "Automated checks repeat the same tests quickly. Writing them also trains you to think precisely about expected results.",
      scenario: "A developer wrote the discount function below. The rule is: ages 0 to 4 get 100% off; 5 to 17 get 50% off; 18 to 59 get 0% off; 60 to 120 get 30% off; ages outside 0 to 120 are invalid (the function returns null). There is one bug in it.",
      code: "function discountPercent(age) {\n  if (age < 0 || age > 120) return null;\n  if (age < 5) return 100;\n  if (age < 18) return 50;\n  if (age < 60) return 0;\n  if (age > 60) return 30;\n}",
      materials: ["The function above"],
      tools: ["Node.js, or the browser Console (F12)"],
      steps: ["Copy the function into a file or the Console.", "Write at least six checks, for example: if (discountPercent(4) !== 100) console.log(\"FAIL: age 4\"); and include the boundary ages.", "Run them and note which one fails.", "Explain the bug in one or two sentences and write the corrected line."],
      produce: "Your check code, the output you got, the bug you found and the corrected line.",
      rubric: [
        { c: "I wrote at least six checks.", two: "Six or more checks, each with an age and an expected value." },
        { c: "My checks include boundaries.", two: "Ages such as 4, 5, 17, 18, 59, 60 and an invalid age." },
        { c: "I found and explained the bug.", two: "I said which age fails and why, in my own words." },
        { c: "I wrote a correct fix and re-ran my checks.", two: "The corrected line makes all checks pass." }],
      sample: ["Checks at the boundaries (4, 5, 17, 18, 59, 60) find the problem. Age 60 should give 30 but the function returns undefined.", "Reason: the last condition uses \"age > 60\", so exactly 60 matches no rule. The corrected line is: if (age >= 60) return 30;", "Re-run all your checks after the fix to confirm nothing else broke. This is called regression testing."],
      reflection: "How would automated checks like these help when the code changes many times?" }
  ];

  w.SkillPathDeepAssignments = {
    levels: levels,
    careers: { "qa-software-tester": { tasks: qa } }
  };
})(typeof window !== "undefined" ? window : globalThis);
if (typeof module !== "undefined" && module.exports) module.exports = globalThis.SkillPathDeepAssignments;
