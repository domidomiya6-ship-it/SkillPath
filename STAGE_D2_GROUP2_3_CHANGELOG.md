# SkillPath – Stage D2 Groups 2 and 3: Practice Projects

## What was added
- Added 32 career-specific mini-projects for the four remaining careers:
  - Data Analyst – 8 projects
  - Cybersecurity Analyst – 8 projects
  - Network Engineer – 8 projects
  - DevOps Engineer – 8 projects
- Each career has 2 Beginner, 2 Basic, 2 Intermediate and 2 Advanced projects.
- Each project includes a purpose, scenario, materials, tools, practical steps, deliverable, four self-check criteria, sample guidance and a reflection question.
- Content is career-specific. Examples include data cleaning and SQL, phishing analysis and incident records, IP planning and VLAN design, and Git/CI/CD/container/deployment workflows.
- Added the new data file to Practice Projects. The five Find My Skills discovery methods and the separate IT Knowledge Check remain separate and unchanged.
- Updated the assignment validation script to check every delivered career set.

## Complete Practice Projects coverage
All eight careers now have 8 projects each (64 total):
- QA / Software Tester – 8 (Stage D1)
- Software Developer – 8 (D2 Group 1)
- Full Stack Developer – 8 (D2 Group 1)
- UI/UX Designer – 8 (D2 Group 1)
- Data Analyst – 8 (D2 Group 2)
- Cybersecurity Analyst – 8 (D2 Group 2)
- Network Engineer – 8 (D2 Group 3)
- DevOps Engineer – 8 (D2 Group 3)

## Files changed
- New: `data/assignments-deep-d2-group2-3.js`
- Changed: `assignments.html` (loads the new career project data)
- Changed: `tools/check-assignments.js` (validates all eight career sets)
- New: `STAGE_D2_GROUP2_3_CHANGELOG.md`

## Checks run
- Practice Projects checks: 907 passed.
- Career roadmap checks: 906 passed.
- Data checks: 617 passed (the existing checker reports its previously documented empty Stage 2A-2 fields separately; result is PASS).
- Skill Evaluation checks: 29 passed.
- Learn Roadmap checks: 709 passed.
- Roadmap checks: 368 passed.
- JavaScript syntax: all `.js` files passed `node --check`.
- Data integration: all eight career IDs loaded and each has exactly 8 projects (64 total).
- ZIP integrity: checked after packaging.

## Not tested
- Browser automation could not run because Playwright is not installed in this environment.
- Real-device, Safari, Firefox and screen-reader testing has not been performed.

## Review note
These are draft educational activities. Please review technical accuracy and difficulty, then ask your lecturer to review them before presenting them as validated assessment material. Self-checks are for student reflection, not verified professional skill scores.
