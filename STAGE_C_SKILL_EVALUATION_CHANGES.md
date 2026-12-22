# SkillPath – Stage C: Skill Evaluation (built on Stages A and B)

## What changed for the student
- New section on Discover My Skills: "What your work shows so far". One row per career (all eight), with:
  - Knowledge (Q&A): from the IT Knowledge Check answers that belong to that career's areas.
  - Practical evidence: from the Practical, Real-World Situation and Experience activities the student saved for that career.
  - Interest and reflection: information only (guided answers pointing to the career, self-assessment and interest activity status). No label, never a score.
  - A short, kind "Next step".
- "Knowledge Check by area" (collapsed) shows the result for each area (HTML, CSS, Programming, Database, ...).
- The section updates live when notes, ticks or guided answers change, and when the student returns from the Q&A page.

## The rules (all in skill-evaluation.js, constants at the top)
Labels: Demonstrated / Developing / Needs Practice / Not Yet Assessed.
- An activity is Demonstrated when it is ticked completed AND has at least 40 characters of written work;
  Developing when there is some work or a tick; otherwise Not Yet Assessed.
- Practical evidence for a career: Demonstrated when all three practical-type activities are Demonstrated;
  Developing when at least one is started; otherwise Not Yet Assessed.
- Knowledge for a career: Not Yet Assessed when no related question is answered; Demonstrated when all answered
  related questions are correct AND at least 2 were answered; Developing when at least half are correct;
  otherwise Needs Practice.
- Skipping, "I am not sure" or unfinished work can NEVER give "Needs Practice". Only wrong Knowledge Check answers can.
- Practical work alone does not change Knowledge, and Knowledge alone does not change Practical.

## Files
New (5):     skill-evaluation.js (rules), discover-evaluation.js (page view), data/knowledge-questions.js (answer key),
             tools/check-evaluation.js (29 unit checks), this note
Changed (6): discover-skills.html, discover-six-methods.js (sends a refresh event after saving), discover-six-methods.css,
             guided-questions.js (sends the same refresh event), skill-knowledge-check.js and skill-knowledge-check.html
             (the 10 questions moved, unchanged, into data/knowledge-questions.js so the quiz and the evaluation share one answer key)
Not changed: Assignments, roadmap, recommendations, skill-gap, results, dashboard, student-shell.

## Tested
- node tools/check-evaluation.js: 29 passed, 0 failed.
- Existing node checks still pass: check-data (PASS), check-learn (709 checks, 0 failed).
- Playwright / Chromium: 21 of 21 Stage C checks, plus 24 of 24 Stage A and 24 of 24 Stage B checks still pass.
  Covers: new student sees only "Not Yet Assessed"; live updates; per-career separation; the Knowledge Check page still scores
  correctly after its questions moved; wrong answers give Needs Practice for Knowledge only; no overflow at 375/768/1280 px; dark screenshot taken.
- One real bug was found and fixed while testing: guided answers did not refresh the evaluation.

## Honest limits
- Written work is counted by length, not quality. "Demonstrated" means the student recorded evidence, not that anyone verified it.
- Some careers have very few related questions (Network Engineer has 1), so they cannot reach "Demonstrated" for Knowledge yet. A larger question bank is needed.
- The thresholds (40 characters, 2 questions, 50 percent) are my starting values. Please review them with your lecturer.
- Not tested on real phones, other browsers or screen readers.
- Recommendations, Skill Gap and Results still use the old sample numbers. Replacing them with this evidence is Stage D.
