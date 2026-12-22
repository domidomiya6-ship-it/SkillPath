# SkillPath – Stage B: Initial Guided Questions (built on Stage A)

## What changed for the student
- New "A few simple questions to start" section at the top of Discover My Skills (optional, Step 1).
- Five simple, non-technical questions, each with "I am not sure" (question 5 also has "I have not tried any of these").
- "I am not sure" / "I have not tried any" cannot be mixed with other answers in the same question.
- Answers save automatically in the browser. "Clear my answers" resets them.
- Up to three "Careers to try first" cards appear, each with the reason (the answers the student chose) and a button that opens that career's activities.
- The career selector marks suggested careers with "★ try first". All eight careers stay available.
- If the student is unsure, has no experience, or chose answers that point to no career, three beginner-friendly careers are suggested
  (Software Developer, QA / Software Tester, Data Analyst) with a kind message. Never "you lack this skill".
- The selector became Step 2.

## The rule (explainable, editable in data/guided-questions.js)
Each answer points to one or more careers. Each chosen answer adds 1 point to those careers. The top three careers by points
are suggested (ties keep the career order of the list). The reason shown is the student's own chosen answers.
"Organising the project" and "Completed a university IT project" point to no career on purpose.
These mappings are my first draft of your table: please review them. They are suggestions only, not proof of skills.

## Files
New (2):     data/guided-questions.js, guided-questions.js
Changed (3): discover-skills.html (new section, 2 script tags), discover-six-methods.js (small helper window.SkillPathDiscover, "try first" label),
             discover-six-methods.css (styles appended)
Plus:        this note. Stage A note is also kept.
Not changed: Assignments, roadmap, recommendations, skill-gap, results, dashboard, student-shell, skill-knowledge-check.

## Storage
New key: skillpath-guided-answers-v1  { g1: ["create","design"], ... }  (ready for the later recommendation stage)

## Tested (Playwright / Chromium, file:// pages)
23 real checks passed plus 1 placeholder check (24 printed): 5 questions; "not sure" on every question; empty state; QA path with reason;
selector marking; exclusivity rules; persistence after reload; Clear; every one of the 8 careers can be suggested;
all-"not sure", "no experience" and unmapped answers give the beginner trio; "Try" button opens the career; never more than 3 cards;
no console errors; no horizontal overflow at 375/768/1280 px; dark theme screenshot taken. All 24 Stage A checks still pass.

## Not tested
Real phones/other browsers/screen readers; whether the mapping suits real students (needs validation with students, Stage F).
Guided answers do not yet affect Recommendations or Skill Gap (planned stage).
