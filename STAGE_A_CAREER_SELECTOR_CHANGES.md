# SkillPath – Stage A: Career selector on Discover My Skills (Option A)

## What changed for the student
- A career selector now sits at the top of Discover My Skills. No career has to be chosen first.
  The page opens on the career you last viewed (or QA / Software Tester the first time).
- All eight careers can be chosen at any time.
- Methods 01-05 show the selected career's activities (read from data/assignments-content.js).
- Method 06, IT Knowledge Check, stays general Question & Answer and is the same for every career.
- Notes and "completed" ticks are saved separately for each career.
- A small "Careers you have tried" row shows which careers you already worked on (done/5) and lets you jump back.

## Files changed (4)
1. discover-skills.html        - added selector, "careers tried" row, dynamic titles, loads data/assignments-content.js
2. discover-six-methods.js     - rewritten: selector, per-career notes/progress, chips
3. discover-six-methods.css    - appended styles for selector and chips (light + dark + mobile)
4. data/discover-activities.js - header comment only; the generic activities are kept but no longer shown; the Knowledge Check text is still used

## Files NOT changed
assignments.html / assignments.js / assignments.css / data/assignments-*.js (only READ by Discover), roadmap, recommendations, skill-gap, results, dashboard, student-shell, skill-knowledge-check, skill-discovery-session.*

## Storage
New keys: skillpath-discover-careers-v1 (per-career notes and ticks), skillpath-discover-last-career-v1 (last career viewed).
Read only: skillpath-selected-career, skillpath-it-knowledge-check-v1.
Old keys skillpath-discovery-notes-v1 / skillpath-discovery-completed-v1 are left in the browser but no longer used,
because those notes belonged to the old generic activities, not to a career.

## Tested (Playwright / Chromium, file:// pages)
24 of 24 checks passed: 8 careers listed; default QA; 5 activity cards + knowledge card; QA vs UI/UX show different
activities; notes and ticks separate per career; survive reload; chips switch career; all 8 careers render; knowledge
progress counts; old keys untouched; no console errors; no horizontal overflow at 375, 768, 1280 px; dark theme screenshot taken.

## Not tested
Real phones/other browsers, Safari, screen readers. Results are not connected to recommendations yet (later stage).
tools/check-assignments.js is an old 2B-1 script and still fails; it was not part of this stage.
