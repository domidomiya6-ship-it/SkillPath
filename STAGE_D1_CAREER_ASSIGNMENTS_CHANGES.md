# SkillPath – Stage D1: Career Assignments rebuilt (QA / Software Tester set)

## The problem this fixes
Discover My Skills and Career Assignments both read data/assignments-content.js, so both pages showed the same five
discovery methods for every career. Now the five methods appear ONLY on Discover My Skills.

## What changed for the student
- Career Assignments no longer shows the five methods, the Q&A card or "six methods" wording.
- It now shows level-based mini-projects: Beginner, Basic, Intermediate, Advanced (2 tasks each, 45 to 90 minutes).
- QA / Software Tester has all 8 tasks. The other seven careers stay open and show an honest note: "tasks coming in Stage D2".
- Each task has: purpose, scenario, materials, tools, steps, what to produce, a box for the student's work,
  four self-check statements scored 0, 1 or 2, sample guidance, and a reflection.
- Sample guidance can only be opened AFTER an attempt (at least 40 characters of work).
- A task counts as Completed only when: work (40+ characters) + all four scores + reflection (20+ characters) + the tick.
  A self-score of 0 is allowed. Deleting the work later removes "Completed".
- Clearer names (change them in student-shell.js and the page titles if you prefer others):
  "Discover My Skills" -> "Find My Skills" (step 1) and "Career Assignments" / "Skill Discovery Activities" -> "Practice Projects" (step 3).
  Updated in the sidebar, page titles, dashboard step and dashboard link text.
- Both pages now start with a box, "What you will find on this page": Best for, What is inside, How long, What you get,
  plus a link to the other page, so students see the difference before they start.
- Top bar on this page now says "My Profile" instead of "Sample Student" (the rest is Stage I).

## Clearer layout (added after your request)
- Sidebar is grouped into the three stages of the journey: Stage 1 Find my skills, Stage 2 Choose my career, Stage 3 Build my career.
- "My Career Matches" has a small "sample data" note, because that page still uses sample numbers (real evidence comes in Stage F).
- Dashboard step names now match: Find My Skills, Choose My Career, Build My Career.
- Inside Find My Skills the two sections are now "PART A" and "PART B", so they are not confused with "STAGE 1".
- The top bar on student pages says "My Profile" instead of "Sample Student" (profile.html fills its own name from the profile data; Stage I).
- careers.html (Explore All Careers) has no student sidebar. It was like that before and is not changed.

## Files
New (3):     data/assignments-deep-qa.js (task content), assignments-rules.js (completion rules, testable in Node),
             tools/browser-test-assignments.js
Replaced (2): assignments.js, tools/check-assignments.js (old one crashed)
Changed (20, mostly one-line name changes): assignments.html, assignments.css (new .ca-* rules APPENDED; .as-* rules untouched because Discover uses them),
             student-shell.js (grouped menu) + student-shell.css (heading and note styles), top-bar name on 7 more pages, discover-skills.html (title, heading, info box), skill-discovery-session.html (heading),
             dashboard.html and dashboard.js (names only)
Not changed: Discover My Skills, guided questions, Knowledge Check, skill-evaluation, recommendations, skill gap, results,
             roadmap, dashboard, profile, all data files.

## Storage
New keys: skillpath-career-tasks-v1, skillpath-career-tasks-last-v1.
Old key skillpath-assignments-simple-v2 is left in the browser and is not read or deleted.
data/assignments-qa.js is no longer loaded by Assignments. It is still loaded by roadmap.html, so it stays.

## Tested (headless Chromium, 375 / 768 / 1280 px)
- tools/check-assignments.js: 130 checks passed (8 tasks, 2 per level, 4 rubric items, unique titles, completion rules)
- tools/browser-test-assignments.js: 97 checks passed (no five-method cards on Assignments, Discover still has its activities,
  sample-guidance rule, completion rule, saving after reload, other careers open, dark theme, keyboard focus, no console errors)
- tools/check-evaluation.js 29/29, check-data, check-roadmap, check-learn, check-career-roadmaps all pass
- Discover regression: five methods + Knowledge Check, 5 guided questions, 8 careers, evaluation section all still work

## Not tested / limits
- Older tools/browser-test.js crashes and tools/browser-test-qa.js has 4 failures ("flat 6+5 intact" etc.).
  I ran both on your ORIGINAL Stage C zip and they fail the same way, so they were already out of date. Not changed.
- Real phones, Safari, Firefox and screen readers are not tested.
- The task content is my DRAFT. It needs your check for technical accuracy, then your lecturer's.
  Tasks 2 and 6 need a web form you are allowed to test: please choose the practice site yourself.
- Self-scores and work are not verified by anyone. They are evidence, not verified grades.
- Assignment work does not feed the Skill Evaluation yet (planned for Stages F and G).
- Held back: the My Background step (draft not included; comes after D1).
