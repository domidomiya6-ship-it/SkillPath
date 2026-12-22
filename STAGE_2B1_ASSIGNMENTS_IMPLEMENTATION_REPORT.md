# SkillPath – Stage 2B-1 Implementation Report

## Scope completed
Implemented the separate Assignments feature for the first two approved careers only:
- QA / Software Tester
- Software Developer

Each career has 10 distinct activities: two under each of the five required methods:
1. Self-Assessment
2. Practical Skill Challenges
3. Real-World Situational Tasks
4. Previous Experience and Projects
5. Interest and Work-Preference Discovery

Every activity includes a purpose, supplied materials/scenario, tools, beginner-friendly instructions, an expected deliverable, at least four self-check criteria, sample guidance, and a reflection prompt. Confidence ratings and interest/work-preference ratings are kept separate from demonstrated-evidence rubrics. Interest and confidence are not converted into technical skill scores.

## Evaluation and saving
- Rubric choices are a provisional self-check using 0 / 1 / 2 for each criterion. The page calculates a sample percentage and Beginner / Basic / Intermediate / Advanced band only after the student reviews criteria.
- The page clearly states that results are not professionally validated scores and that SkillPath does not automatically grade answers or use AI to mark work.
- Responses, reflections, ratings, rubric choices, sample-guidance state and completion are stored in the new localStorage key `skillpath-assignments-stage2b1-v1`, grouped by career and task ID.
- This does not replace or modify existing roadmap, Study Plan or legacy progress keys. The currently selected roadmap career is also remembered under a new key, `skillpath-selected-career`, so the Assignments page can open the corresponding supported career.
- A task cannot be marked complete until its response and reflection are present and all relevant ratings or rubric criteria have been reviewed.

## Navigation
- Added Assignments to the shared student sidebar.
- Added Assignments to the dashboard sidebar and quick actions.
- Added a link back to the selected career's Learn Roadmap.
- The page explicitly states that this Stage 2B-1 build supports only QA and Software Developer; the other six careers are not represented by copied or placeholder assignments.

## Files created
- `assignments.html`
- `assignments.css`
- `assignments.js`
- `data/assignments-core.js`
- `data/assignments-content.js`
- `tools/check-assignments.js`
- `STAGE_2B1_ASSIGNMENTS_IMPLEMENTATION_REPORT.md`

## Existing files modified
- `student-shell.js` – shared student navigation link.
- `dashboard.js` – dashboard navigation and quick action.
- `roadmap.js` – saves the currently selected career under a new key for assignment navigation; existing roadmap keys and logic are unchanged.

## Tests performed
- `node --check` passed for the new scripts and modified JavaScript files.
- `node tools/check-assignments.js` passed: two careers, 10 activities per career, two activities per method, required task fields, rubric presence, unique IDs, distinct titles and sample score calculation.
- `node tools/check-data.js` passed: 617 checks, 0 failed. Existing Stage 2A-1 placeholder warnings remain and are not errors.
- `node tools/check-learn.js` passed: 8 careers, 88 lessons, 709 checks, 0 failed.
- `node tools/check-roadmap.js` passed: 368 checks, 0 failed.
- `node tools/check-career-roadmaps.js` passed: 906 checks, 0 failed.
- Static inspection confirmed the Assignments page loads the shared student shell, assignment core, assignment content and page script; navigation references the new page.
- Responsive CSS includes desktop, tablet (900px) and phone (560px) layouts.

## Testing limitations
- Playwright is not installed in the environment, so interactive browser automation and viewport screenshots could not be completed.
- A headless Chromium dump attempt did not complete in this environment. Therefore, live browser interaction, visual appearance at 360px / 768px / 1280px, and cross-browser behaviour still require manual browser verification.
- The website is a static frontend preview using browser localStorage; no server-side account persistence or backend grading is implemented.

## Stage boundary
Only Stage 2B-1 was implemented. No assignments were added for the other six careers. Stage 2B-2 has not been started. The existing Learn Roadmap content, Study Plan, and their progress storage keys were preserved.
