# Guided route update

Problem: after finishing the Find My Skills activities, students did not know where to go next, and Practice Projects felt separate.

Fix (all in student-shell.js / student-shell.css, so it applies to every student page):
- 4-step "Your route" strip at the top of Find My Skills, IT Knowledge Check, My Career Matches, Learn Roadmap and Practice Projects.
- "What to do next" card at the bottom of each page with one clear button (and a Back button).
- Find My Skills card shows a live checklist: 5 activities (x of 5) + Knowledge Check (n of 10).
- Sidebar items are numbered 1-4; Explore All Careers is marked optional.
- Dashboard button changes to "See my career matches" when Step 1 is finished.
- Knowledge Check result now has a "Back to Find My Skills" button.
To change the order later, edit the FLOW list at the bottom of student-shell.js.
