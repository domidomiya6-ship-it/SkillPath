# SkillPath – Seven Career Learn Roadmaps

## Scope delivered

Added staged Learn Roadmaps for:

1. Software Developer
2. Full Stack Developer
3. UI/UX Designer
4. Data Analyst
5. Cybersecurity Analyst
6. Network Engineer
7. DevOps Engineer

The approved QA / Software Tester roadmap was retained. Assignments were not created or modified.

## Learning content

Each added career has eight ordered stages, with 24 Basic Concepts topics and 16 connected AI Integration topics (40 topics per career; 280 topics across the seven careers). Every Basic Concepts topic includes an objective, beginner explanation, terminology, example, reason it matters, practical activity, tools/technologies and resources. Every AI topic includes connected prerequisites, career-specific tool suggestions, a practical prompt, expected result, verification guidance, limitations/responsible use and an activity.

Each roadmap includes four practical project checkpoints. Estimated self-study hours:

| Career | Estimated hours |
|---|---:|
| Software Developer | 104 |
| Full Stack Developer | 120 |
| UI/UX Designer | 104 |
| Data Analyst | 112 |
| Cybersecurity Analyst | 120 |
| Network Engineer | 104 |
| DevOps Engineer | 120 |

Stage totals are calculated from the topic hours and checked by the validation script. These are planning estimates, not guaranteed completion times.

## Progress and preservation

- The original QA roadmap data files were not edited.
- The original Study Plan data and 18-topic checklist were not edited.
- Learn Roadmap and Assignments remain separate; no Assignment files or content were changed.
- Earlier flat Learn Roadmap ticks for the seven careers are mapped to the closest new topic and placed in the review list. They are not automatically counted as completed because the new topics cover broader material. Students can review and confirm them.
- Existing QA staged-progress migration remains in place.

## Files changed

- `data/career-roadmaps.js` – new seven-career curriculum data, AI links, learning options and progress migration map.
- `roadmap.js` – renders the career-specific roadmap method, resources and tools while retaining the QA-specific text and Study Plan logic.
- `roadmap.html` – loads the new career roadmap data after the existing QA roadmap data.
- `tools/check-career-roadmaps.js` – new validation suite.
- `SEVEN_CAREER_ROADMAPS_REPORT.md` – this report.

## Automated checks

- Seven-career roadmap validation: **906 passed, 0 failed**.
- Existing QA staged-roadmap validation: **368 passed, 0 failed**.
- Existing Stage 2A-1 data validation: **617 passed, 0 failed**.
- Existing legacy Learn content validation: **709 passed, 0 failed**.
- JavaScript syntax checks passed for `roadmap.js` and `data/career-roadmaps.js`.

The seven-career validation checks stage counts, topic counts, stage/topic hour totals, lesson fields, tool lists, prerequisite references, AI-to-basic links, project checkpoints, resource URL format, learning-option cards, progress migration and preservation of the original 18-topic Study Plan.

## Manual/browser testing limitations

The existing Playwright browser test could not run because the Playwright package is not installed in this environment. A headless Chromium attempt also failed to finish, so this delivery does **not** claim a completed interactive browser test across all careers or real-device responsive testing. The existing responsive CSS breakpoints were inspected, and all career data and page script references were checked statically. Please perform a final visual check in a normal browser after extracting the ZIP, especially career switching, mobile layout, saved progress and Study Plan navigation.

## Resource checks

Resource URLs are HTTPS and included in the automated format checks. Representative destinations were opened during review: Dev.java, MDN, React, Figma Learn, Nielsen Norman Group, Microsoft Learn Power BI, SQLBolt, NIST, Docker Learn and Kubernetes Basics loaded; GitHub Skills redirected to GitHub Learn. Cisco Networking Academy returned a JavaScript-rendered shell, and Cisco Skills for All could not be retrieved by the web checker, so those two should be opened manually in a normal browser. YouTube learning links are labelled as video resources; check current playlists and language availability before assigning them to students.

## Important project note

This work adds career-specific learning paths. It does not implement or validate the career recommendation scoring model, student validation study or competitor comparison. Those remain separate lecturer acceptance tasks.
