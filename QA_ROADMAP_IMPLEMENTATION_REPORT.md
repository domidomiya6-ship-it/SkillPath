# SkillPath QA Learn Roadmap – implementation report

## Scope
- Expanded only the QA / Software Tester Learn Roadmap.
- Kept the other seven career roadmaps and Assignments unchanged.
- Kept the Study Plan data and its 18 topics unchanged.
- Kept the original uploaded ZIP untouched.

## What was added
- Eight learning stages: foundations; manual test design; execution and defect management; web fundamentals; SQL; API testing with Postman; Java foundations; automation with Selenium, TestNG and Maven.
- 68 topics total: 55 Basic Concepts and 13 connected AI Integration lessons.
- 149 estimated learning hours; each stage total equals the sum of its topic hours.
- Seven project briefs with steps, deliverables and evaluation criteria.
- Fourteen Java / automation code examples.
- Topic objectives, explanations, key terms, examples, reasons, activities, prerequisites and learning resources.
- AI prompts, tools, expected useful results, verification guidance, limitations and do-it-yourself-first activities.
- Optional free learning/certificate resources with caveats about provider-issued certificates and changing eligibility.

## Progress preservation
- The original 19 staged QA topic IDs are retained with their original meanings.
- The old flat Learn Roadmap IDs still have explicit migration mappings.
- The original legacy key is read but never overwritten.
- Progress saved by the earlier staged sample (v2) is upgraded to v3. The old Cypress-oriented AI automation tick is moved to review because the expanded lesson now teaches Java + Selenium; it is not counted until the student confirms review.

## Files changed
- `roadmap.html` – loads the QA expansion data file.
- `roadmap.js` – renders objectives, code examples, AI verification guidance, project briefs and learning-resource options; upgrades staged progress v2 to v3.
- `roadmap.css` – styles the new content blocks.
- `data/qa-expanded.js` – new QA-only roadmap content.
- `tools/check-roadmap.js` – stronger content, mapping, prerequisites, hour and coverage checks.
- `tools/browser-test-qa.js` – updated QA browser test for the expanded roadmap.
- `tools/browser-test.js` – removed an always-true mobile scrolling assertion.

## Validation performed
- QA roadmap content checks: 368 passed, 0 failed.
- Existing Learn content checks: 709 passed, 0 failed.
- Existing data checks: 617 passed, 0 failed.
- JavaScript syntax checks passed for the changed scripts.
- Verified all stage-hour totals match topic-hour sums.
- Verified the Study Plan still contains 18 topics.
- Verified there are no remaining `|| true` assertions in the test tools.
- Compared the working copy with the uploaded archive: only the files listed above plus the new QA data file differ.

## Limitations
- Playwright is not installed in this environment, so the updated browser automation suite could not be executed here. It is included for execution in an environment with Playwright installed.
- A full visual browser check could not be completed in this environment. Please open the project locally and inspect desktop and mobile layouts.
- Resource URLs are structurally checked as HTTPS links but were not all live-tested from this environment.
- The roadmap is educational draft content and should be reviewed by the lecturer before being presented as a validated curriculum.
