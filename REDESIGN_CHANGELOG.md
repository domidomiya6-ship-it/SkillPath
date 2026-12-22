# SkillPath student journey redesign – v3

## Main design decision
SkillPath now presents skill discovery as the first stage, before career recommendations and career development.

## Updated student journey
1. Dashboard – explains the three stages and directs new students to skill discovery.
2. Discover My Skills – explains the five skill-discovery methods.
3. Skill Discovery Activities – contains the five methods for each of the eight career areas.
4. My Career Matches – existing recommendations page, to review after discovery.
5. Explore All Careers – all eight career paths remain accessible.
6. Learn Roadmap – selected career learning path.

## Changes
- Replaced the crowded sample-statistics dashboard with a simple three-stage journey dashboard.
- Removed fake sample match percentages and unnecessary profile/activity panels from the dashboard landing page.
- Added a Discover My Skills page that explains the five methods: Self-Assessment, Practical Skill Challenges, Real-World Situational Tasks, Previous Experience and Projects, and Interest and Work-Preference Discovery.
- Moved Skill Discovery Activities ahead of career matches in the shared navigation.
- Renamed the Assignments navigation item to Skill Discovery Activities to communicate its role as the first-stage discovery experience.
- Updated assignment-page wording so students understand these activities help identify their starting point, not test or grade them.
- Kept the five methods and existing career-specific activity content for all eight careers.
- Kept existing roadmap, recommendations, assessment and profile pages in the project.
- Added matching light/dark styling for the new journey pages.

## Validation
- All JavaScript files pass `node --check`.
- Assignment content contains 8 careers and exactly 5 methods per career.
- Dashboard and Discover My Skills use the shared navigation and theme toggle.
- This is a frontend demo; recommendation logic and persistence remain subject to the existing project's limitations. No backend was added.
