/* SkillPath – Practice Projects Stage D2, Group 1.
   24 career-specific mini-projects: Software Developer, Full Stack Developer, UI/UX Designer.
   Two tasks per level for each career. Separate from Find My Skills discovery activities.
   Draft learning material: review technical accuracy with the student and lecturer. */
(function (w) {
  var group = {
  "careers": {
    "software-developer": {
      "title": "Software Developer",
      "icon": "💻",
      "tasks": [
        {
          "id": "software-developer-d2-01",
          "level": "beginner",
          "title": "Plan a study-time calculator",
          "minutes": 60,
          "purpose": "Turn an everyday need into clear program logic.",
          "scenario": "A student enters five daily study-hour values. The program calculates the total and daily average.",
          "materials": [
            "The scenario and instructions on this page",
            "A document or notes file to record your work"
          ],
          "tools": [
            "Pseudocode; optional Java or Python"
          ],
          "steps": [
            "List inputs and outputs",
            "write pseudocode",
            "decide how to handle negative values",
            "trace the values 2, 1, 0, 3, 4."
          ],
          "produce": "An algorithm, validation rules and a worked trace.",
          "rubric": [
            {
              "c": "I completed the main task requested.",
              "two": "The deliverable covers the full task and includes the requested parts."
            },
            {
              "c": "My solution is clear and organised.",
              "two": "Another student can follow the work without guessing what I meant."
            },
            {
              "c": "I considered errors, edge cases or user needs.",
              "two": "I included relevant checks or design considerations, not only the ideal case."
            },
            {
              "c": "I explained and reviewed my result.",
              "two": "I included evidence, an example or a short explanation of decisions and limitations."
            }
          ],
          "sample": [
            "Keep the work small and focused on the scenario. Show the steps you actually completed, rather than claiming features you did not build.",
            "If you make an assumption, write it down. A clear limitation is better than presenting an untested feature as complete."
          ],
          "reflection": "What part of planning needed the most careful thought?"
        },
        {
          "id": "software-developer-d2-02",
          "level": "beginner",
          "title": "Create a personal task-list program",
          "minutes": 60,
          "purpose": "Practise variables, collections and basic operations.",
          "scenario": "A student needs a small task list that can add a task, display tasks and mark one completed.",
          "materials": [
            "The scenario and instructions on this page",
            "A document or notes file to record your work"
          ],
          "tools": [
            "Text editor or beginner IDE"
          ],
          "steps": [
            "Define the data stored for each task",
            "write add/display/complete logic",
            "test with three tasks",
            "show one completed task."
          ],
          "produce": "Pseudocode or a small program with an example run.",
          "rubric": [
            {
              "c": "I completed the main task requested.",
              "two": "The deliverable covers the full task and includes the requested parts."
            },
            {
              "c": "My solution is clear and organised.",
              "two": "Another student can follow the work without guessing what I meant."
            },
            {
              "c": "I considered errors, edge cases or user needs.",
              "two": "I included relevant checks or design considerations, not only the ideal case."
            },
            {
              "c": "I explained and reviewed my result.",
              "two": "I included evidence, an example or a short explanation of decisions and limitations."
            }
          ],
          "sample": [
            "Keep the work small and focused on the scenario. Show the steps you actually completed, rather than claiming features you did not build.",
            "If you make an assumption, write it down. A clear limitation is better than presenting an untested feature as complete."
          ],
          "reflection": "How did storing a completion status help organise the tasks?"
        },
        {
          "id": "software-developer-d2-03",
          "level": "basic",
          "title": "Build a marks and grade calculator",
          "minutes": 60,
          "purpose": "Apply conditions, arithmetic and input validation.",
          "scenario": "A lecturer enters three marks from 0 to 100. The program calculates the average and grade using a documented grading scale.",
          "materials": [
            "The scenario and instructions on this page",
            "A document or notes file to record your work"
          ],
          "tools": [
            "Java/Python IDE"
          ],
          "steps": [
            "Define non-overlapping grade ranges",
            "validate marks",
            "calculate the average",
            "test normal, boundary and invalid values."
          ],
          "produce": "A calculator or pseudocode, grading table and test examples.",
          "rubric": [
            {
              "c": "I completed the main task requested.",
              "two": "The deliverable covers the full task and includes the requested parts."
            },
            {
              "c": "My solution is clear and organised.",
              "two": "Another student can follow the work without guessing what I meant."
            },
            {
              "c": "I considered errors, edge cases or user needs.",
              "two": "I included relevant checks or design considerations, not only the ideal case."
            },
            {
              "c": "I explained and reviewed my result.",
              "two": "I included evidence, an example or a short explanation of decisions and limitations."
            }
          ],
          "sample": [
            "Keep the work small and focused on the scenario. Show the steps you actually completed, rather than claiming features you did not build.",
            "If you make an assumption, write it down. A clear limitation is better than presenting an untested feature as complete."
          ],
          "reflection": "Which boundary value helped you find a weakness?"
        },
        {
          "id": "software-developer-d2-04",
          "level": "basic",
          "title": "Store and search a small book list",
          "minutes": 60,
          "purpose": "Practise collections, loops and string searching.",
          "scenario": "A class library stores book titles and lets a student search without case-sensitive differences.",
          "materials": [
            "The scenario and instructions on this page",
            "A document or notes file to record your work"
          ],
          "tools": [
            "Java/Python IDE or pseudocode"
          ],
          "steps": [
            "Create six titles",
            "write a case-insensitive search",
            "handle a missing title",
            "trace one found and one missing search."
          ],
          "produce": "A small program or algorithm and two search examples.",
          "rubric": [
            {
              "c": "I completed the main task requested.",
              "two": "The deliverable covers the full task and includes the requested parts."
            },
            {
              "c": "My solution is clear and organised.",
              "two": "Another student can follow the work without guessing what I meant."
            },
            {
              "c": "I considered errors, edge cases or user needs.",
              "two": "I included relevant checks or design considerations, not only the ideal case."
            },
            {
              "c": "I explained and reviewed my result.",
              "two": "I included evidence, an example or a short explanation of decisions and limitations."
            }
          ],
          "sample": [
            "Keep the work small and focused on the scenario. Show the steps you actually completed, rather than claiming features you did not build.",
            "If you make an assumption, write it down. A clear limitation is better than presenting an untested feature as complete."
          ],
          "reflection": "What would change if there were thousands of titles?"
        },
        {
          "id": "software-developer-d2-05",
          "level": "intermediate",
          "title": "Design a reusable student record class",
          "minutes": 75,
          "purpose": "Model related data and behaviour using object-oriented programming.",
          "scenario": "A student app stores ID, name and three module marks, then calculates an average and displays a summary.",
          "materials": [
            "The scenario and instructions on this page",
            "A document or notes file to record your work"
          ],
          "tools": [
            "Java IDE or another OOP language"
          ],
          "steps": [
            "Identify class fields",
            "define constructor and methods",
            "create two objects",
            "explain how invalid marks are prevented."
          ],
          "produce": "Class code or class diagram, two objects and sample output.",
          "rubric": [
            {
              "c": "I completed the main task requested.",
              "two": "The deliverable covers the full task and includes the requested parts."
            },
            {
              "c": "My solution is clear and organised.",
              "two": "Another student can follow the work without guessing what I meant."
            },
            {
              "c": "I considered errors, edge cases or user needs.",
              "two": "I included relevant checks or design considerations, not only the ideal case."
            },
            {
              "c": "I explained and reviewed my result.",
              "two": "I included evidence, an example or a short explanation of decisions and limitations."
            }
          ],
          "sample": [
            "Keep the work small and focused on the scenario. Show the steps you actually completed, rather than claiming features you did not build.",
            "If you make an assumption, write it down. A clear limitation is better than presenting an untested feature as complete."
          ],
          "reflection": "How did a class help organise related data?"
        },
        {
          "id": "software-developer-d2-06",
          "level": "intermediate",
          "title": "Read data from a file and summarise it",
          "minutes": 75,
          "purpose": "Practise file input, validation and data processing.",
          "scenario": "A text file contains one daily expense per line. Calculate the total and largest expense.",
          "materials": [
            "The scenario and instructions on this page",
            "A document or notes file to record your work"
          ],
          "tools": [
            "Java/Python IDE and text file"
          ],
          "steps": [
            "Create five numeric values",
            "read each line",
            "handle non-numeric input",
            "calculate total and maximum."
          ],
          "produce": "Program, sample input file and output evidence.",
          "rubric": [
            {
              "c": "I completed the main task requested.",
              "two": "The deliverable covers the full task and includes the requested parts."
            },
            {
              "c": "My solution is clear and organised.",
              "two": "Another student can follow the work without guessing what I meant."
            },
            {
              "c": "I considered errors, edge cases or user needs.",
              "two": "I included relevant checks or design considerations, not only the ideal case."
            },
            {
              "c": "I explained and reviewed my result.",
              "two": "I included evidence, an example or a short explanation of decisions and limitations."
            }
          ],
          "sample": [
            "Keep the work small and focused on the scenario. Show the steps you actually completed, rather than claiming features you did not build.",
            "If you make an assumption, write it down. A clear limitation is better than presenting an untested feature as complete."
          ],
          "reflection": "What should happen when one line is invalid?"
        },
        {
          "id": "software-developer-d2-07",
          "level": "advanced",
          "title": "Build a small REST-style task API",
          "minutes": 75,
          "purpose": "Connect program logic to an HTTP service and structured data.",
          "scenario": "A task service allows clients to list tasks, add a task and retrieve one task by ID.",
          "materials": [
            "The scenario and instructions on this page",
            "A document or notes file to record your work"
          ],
          "tools": [
            "Node.js/Express or Java framework; API client"
          ],
          "steps": [
            "Define Task fields and endpoints",
            "design JSON",
            "implement or mock the routes",
            "test valid data, invalid data and unknown IDs."
          ],
          "produce": "Endpoint table, request/response examples, implementation or runnable mock.",
          "rubric": [
            {
              "c": "I completed the main task requested.",
              "two": "The deliverable covers the full task and includes the requested parts."
            },
            {
              "c": "My solution is clear and organised.",
              "two": "Another student can follow the work without guessing what I meant."
            },
            {
              "c": "I considered errors, edge cases or user needs.",
              "two": "I included relevant checks or design considerations, not only the ideal case."
            },
            {
              "c": "I explained and reviewed my result.",
              "two": "I included evidence, an example or a short explanation of decisions and limitations."
            }
          ],
          "sample": [
            "Keep the work small and focused on the scenario. Show the steps you actually completed, rather than claiming features you did not build.",
            "If you make an assumption, write it down. A clear limitation is better than presenting an untested feature as complete."
          ],
          "reflection": "Which API decision would you revisit if another app used it?"
        },
        {
          "id": "software-developer-d2-08",
          "level": "advanced",
          "title": "Refactor and test a small program",
          "minutes": 75,
          "purpose": "Improve code structure while protecting existing behaviour.",
          "scenario": "A working marks calculator has repeated grade logic and unclear variable names. Improve it without changing results.",
          "materials": [
            "The scenario and instructions on this page",
            "A document or notes file to record your work"
          ],
          "tools": [
            "IDE and simple test framework or manual test table"
          ],
          "steps": [
            "Identify duplication",
            "extract clear methods",
            "rename unclear variables",
            "rerun the same boundary tests before and after."
          ],
          "produce": "Before/after code, refactoring notes and test results.",
          "rubric": [
            {
              "c": "I completed the main task requested.",
              "two": "The deliverable covers the full task and includes the requested parts."
            },
            {
              "c": "My solution is clear and organised.",
              "two": "Another student can follow the work without guessing what I meant."
            },
            {
              "c": "I considered errors, edge cases or user needs.",
              "two": "I included relevant checks or design considerations, not only the ideal case."
            },
            {
              "c": "I explained and reviewed my result.",
              "two": "I included evidence, an example or a short explanation of decisions and limitations."
            }
          ],
          "sample": [
            "Keep the work small and focused on the scenario. Show the steps you actually completed, rather than claiming features you did not build.",
            "If you make an assumption, write it down. A clear limitation is better than presenting an untested feature as complete."
          ],
          "reflection": "How did tests make you more confident changing code?"
        }
      ]
    },
    "full-stack-developer": {
      "title": "Full Stack Developer",
      "icon": "🌐",
      "tasks": [
        {
          "id": "full-stack-developer-d2-01",
          "level": "beginner",
          "title": "Sketch a student event registration page",
          "minutes": 60,
          "purpose": "Understand how a browser form collects information.",
          "scenario": "A university club needs a page with name, email and event choice, plus clear required-field guidance.",
          "materials": [
            "The scenario and instructions on this page",
            "A document or notes file to record your work"
          ],
          "tools": [
            "Paper, Figma or text editor"
          ],
          "steps": [
            "Draw the layout",
            "label each field",
            "place the Register button",
            "describe what happens when required information is missing."
          ],
          "produce": "A labelled wireframe or simple HTML form and behaviour notes.",
          "rubric": [
            {
              "c": "I completed the main task requested.",
              "two": "The deliverable covers the full task and includes the requested parts."
            },
            {
              "c": "My solution is clear and organised.",
              "two": "Another student can follow the work without guessing what I meant."
            },
            {
              "c": "I considered errors, edge cases or user needs.",
              "two": "I included relevant checks or design considerations, not only the ideal case."
            },
            {
              "c": "I explained and reviewed my result.",
              "two": "I included evidence, an example or a short explanation of decisions and limitations."
            }
          ],
          "sample": [
            "Keep the work small and focused on the scenario. Show the steps you actually completed, rather than claiming features you did not build.",
            "If you make an assumption, write it down. A clear limitation is better than presenting an untested feature as complete."
          ],
          "reflection": "What makes the form understandable to a first-time visitor?"
        },
        {
          "id": "full-stack-developer-d2-02",
          "level": "beginner",
          "title": "Create a responsive profile card",
          "minutes": 60,
          "purpose": "Practise HTML structure and responsive presentation.",
          "scenario": "Create a fictional student profile card with name, course, introduction and contact link for phone and desktop.",
          "materials": [
            "The scenario and instructions on this page",
            "A document or notes file to record your work"
          ],
          "tools": [
            "VS Code and browser"
          ],
          "steps": [
            "Write the profile content",
            "create semantic HTML",
            "add CSS spacing and typography",
            "resize and adjust for narrow screens."
          ],
          "produce": "HTML/CSS files or preview with phone and desktop screenshots.",
          "rubric": [
            {
              "c": "I completed the main task requested.",
              "two": "The deliverable covers the full task and includes the requested parts."
            },
            {
              "c": "My solution is clear and organised.",
              "two": "Another student can follow the work without guessing what I meant."
            },
            {
              "c": "I considered errors, edge cases or user needs.",
              "two": "I included relevant checks or design considerations, not only the ideal case."
            },
            {
              "c": "I explained and reviewed my result.",
              "two": "I included evidence, an example or a short explanation of decisions and limitations."
            }
          ],
          "sample": [
            "Keep the work small and focused on the scenario. Show the steps you actually completed, rather than claiming features you did not build.",
            "If you make an assumption, write it down. A clear limitation is better than presenting an untested feature as complete."
          ],
          "reflection": "Which change most improved the small-screen layout?"
        },
        {
          "id": "full-stack-developer-d2-03",
          "level": "basic",
          "title": "Connect a form to a backend route",
          "minutes": 60,
          "purpose": "Understand the browser-to-server request and response.",
          "scenario": "A registration form sends name and email to a server that validates fields and returns success or error.",
          "materials": [
            "The scenario and instructions on this page",
            "A document or notes file to record your work"
          ],
          "tools": [
            "HTML/CSS/JavaScript; Node.js/Express or pseudocode"
          ],
          "steps": [
            "Create the form",
            "define a POST /register route",
            "validate fields on the server",
            "return clear success and error responses."
          ],
          "produce": "Form, backend route or route pseudocode, and response examples.",
          "rubric": [
            {
              "c": "I completed the main task requested.",
              "two": "The deliverable covers the full task and includes the requested parts."
            },
            {
              "c": "My solution is clear and organised.",
              "two": "Another student can follow the work without guessing what I meant."
            },
            {
              "c": "I considered errors, edge cases or user needs.",
              "two": "I included relevant checks or design considerations, not only the ideal case."
            },
            {
              "c": "I explained and reviewed my result.",
              "two": "I included evidence, an example or a short explanation of decisions and limitations."
            }
          ],
          "sample": [
            "Keep the work small and focused on the scenario. Show the steps you actually completed, rather than claiming features you did not build.",
            "If you make an assumption, write it down. A clear limitation is better than presenting an untested feature as complete."
          ],
          "reflection": "Why is server-side validation needed if the browser checks fields?"
        },
        {
          "id": "full-stack-developer-d2-04",
          "level": "basic",
          "title": "Design a database table for registrations",
          "minutes": 60,
          "purpose": "Store application data in a structured, reliable form.",
          "scenario": "The event system stores each registration with ID, student name, email and selected event.",
          "materials": [
            "The scenario and instructions on this page",
            "A document or notes file to record your work"
          ],
          "tools": [
            "MySQL/MariaDB or SQL editor"
          ],
          "steps": [
            "Choose fields and data types",
            "choose a primary key",
            "identify required/unique rules",
            "write SQL or a table design."
          ],
          "produce": "SQL CREATE TABLE statement or documented table design.",
          "rubric": [
            {
              "c": "I completed the main task requested.",
              "two": "The deliverable covers the full task and includes the requested parts."
            },
            {
              "c": "My solution is clear and organised.",
              "two": "Another student can follow the work without guessing what I meant."
            },
            {
              "c": "I considered errors, edge cases or user needs.",
              "two": "I included relevant checks or design considerations, not only the ideal case."
            },
            {
              "c": "I explained and reviewed my result.",
              "two": "I included evidence, an example or a short explanation of decisions and limitations."
            }
          ],
          "sample": [
            "Keep the work small and focused on the scenario. Show the steps you actually completed, rather than claiming features you did not build.",
            "If you make an assumption, write it down. A clear limitation is better than presenting an untested feature as complete."
          ],
          "reflection": "Why is a unique ID useful when two students share a name?"
        },
        {
          "id": "full-stack-developer-d2-05",
          "level": "intermediate",
          "title": "Build a full-stack event registration flow",
          "minutes": 75,
          "purpose": "Combine browser interface, server route and database operation.",
          "scenario": "A student submits an event registration. Validate, save it and show confirmation.",
          "materials": [
            "The scenario and instructions on this page",
            "A document or notes file to record your work"
          ],
          "tools": [
            "HTML/CSS/JS, Node.js/Express, MySQL/MariaDB"
          ],
          "steps": [
            "Create form",
            "validate in server route",
            "insert with parameterised SQL",
            "display success and handle errors."
          ],
          "produce": "Working mini-app or prototype, screenshots and data-flow explanation.",
          "rubric": [
            {
              "c": "I completed the main task requested.",
              "two": "The deliverable covers the full task and includes the requested parts."
            },
            {
              "c": "My solution is clear and organised.",
              "two": "Another student can follow the work without guessing what I meant."
            },
            {
              "c": "I considered errors, edge cases or user needs.",
              "two": "I included relevant checks or design considerations, not only the ideal case."
            },
            {
              "c": "I explained and reviewed my result.",
              "two": "I included evidence, an example or a short explanation of decisions and limitations."
            }
          ],
          "sample": [
            "Keep the work small and focused on the scenario. Show the steps you actually completed, rather than claiming features you did not build.",
            "If you make an assumption, write it down. A clear limitation is better than presenting an untested feature as complete."
          ],
          "reflection": "Which layer was hardest to connect: browser, server or database?"
        },
        {
          "id": "full-stack-developer-d2-06",
          "level": "intermediate",
          "title": "Add login sessions to a demo application",
          "minutes": 75,
          "purpose": "Understand authentication and protected routes.",
          "scenario": "A fictional demo user logs in to an event portal and views a protected dashboard.",
          "materials": [
            "The scenario and instructions on this page",
            "A document or notes file to record your work"
          ],
          "tools": [
            "Node.js/Express or another server framework"
          ],
          "steps": [
            "Create a demo login form",
            "use password-hash concepts",
            "create a session after successful login",
            "test wrong credentials and logout."
          ],
          "produce": "Demo or flow diagram, route list and test table. Use fictional credentials only.",
          "rubric": [
            {
              "c": "I completed the main task requested.",
              "two": "The deliverable covers the full task and includes the requested parts."
            },
            {
              "c": "My solution is clear and organised.",
              "two": "Another student can follow the work without guessing what I meant."
            },
            {
              "c": "I considered errors, edge cases or user needs.",
              "two": "I included relevant checks or design considerations, not only the ideal case."
            },
            {
              "c": "I explained and reviewed my result.",
              "two": "I included evidence, an example or a short explanation of decisions and limitations."
            }
          ],
          "sample": [
            "Keep the work small and focused on the scenario. Show the steps you actually completed, rather than claiming features you did not build.",
            "If you make an assumption, write it down. A clear limitation is better than presenting an untested feature as complete."
          ],
          "reflection": "Why must protected routes check the session on every request?"
        },
        {
          "id": "full-stack-developer-d2-07",
          "level": "advanced",
          "title": "Build a REST API with database-backed CRUD",
          "minutes": 75,
          "purpose": "Develop a backend API for persistent records.",
          "scenario": "An event application manages event records in a relational database.",
          "materials": [
            "The scenario and instructions on this page",
            "A document or notes file to record your work"
          ],
          "tools": [
            "Node.js/Express, MySQL/MariaDB, Postman"
          ],
          "steps": [
            "Design Event table",
            "define GET/POST/PUT or PATCH/DELETE endpoints",
            "implement parameterised queries",
            "test success and error cases."
          ],
          "produce": "Endpoint table, SQL schema, implementation/prototype and request tests.",
          "rubric": [
            {
              "c": "I completed the main task requested.",
              "two": "The deliverable covers the full task and includes the requested parts."
            },
            {
              "c": "My solution is clear and organised.",
              "two": "Another student can follow the work without guessing what I meant."
            },
            {
              "c": "I considered errors, edge cases or user needs.",
              "two": "I included relevant checks or design considerations, not only the ideal case."
            },
            {
              "c": "I explained and reviewed my result.",
              "two": "I included evidence, an example or a short explanation of decisions and limitations."
            }
          ],
          "sample": [
            "Keep the work small and focused on the scenario. Show the steps you actually completed, rather than claiming features you did not build.",
            "If you make an assumption, write it down. A clear limitation is better than presenting an untested feature as complete."
          ],
          "reflection": "How could you prevent users overwriting each other's updates?"
        },
        {
          "id": "full-stack-developer-d2-08",
          "level": "advanced",
          "title": "Deploy and document a small full-stack app",
          "minutes": 75,
          "purpose": "Prepare an application for another person to run and evaluate.",
          "scenario": "Your event registration app works locally. A lecturer needs setup instructions and a reviewable version.",
          "materials": [
            "The scenario and instructions on this page",
            "A document or notes file to record your work"
          ],
          "tools": [
            "Git/GitHub and hosting or local deployment environment"
          ],
          "steps": [
            "Remove secrets from source control",
            "document environment variables and database setup",
            "prepare deployment or packaged run steps",
            "smoke-test and record limits."
          ],
          "produce": "Repository or deployment link, README and deployment test report.",
          "rubric": [
            {
              "c": "I completed the main task requested.",
              "two": "The deliverable covers the full task and includes the requested parts."
            },
            {
              "c": "My solution is clear and organised.",
              "two": "Another student can follow the work without guessing what I meant."
            },
            {
              "c": "I considered errors, edge cases or user needs.",
              "two": "I included relevant checks or design considerations, not only the ideal case."
            },
            {
              "c": "I explained and reviewed my result.",
              "two": "I included evidence, an example or a short explanation of decisions and limitations."
            }
          ],
          "sample": [
            "Keep the work small and focused on the scenario. Show the steps you actually completed, rather than claiming features you did not build.",
            "If you make an assumption, write it down. A clear limitation is better than presenting an untested feature as complete."
          ],
          "reflection": "What differs between 'works on my computer' and ready for others?"
        }
      ]
    },
    "ui-ux-designer": {
      "title": "UI/UX Designer",
      "icon": "🎨",
      "tasks": [
        {
          "id": "ui-ux-designer-d2-01",
          "level": "beginner",
          "title": "Map the steps to borrow a library book",
          "minutes": 60,
          "purpose": "Understand a user's goal before designing screens.",
          "scenario": "A first-year student wants to search for a book, check availability and borrow it using the university library website.",
          "materials": [
            "The scenario and instructions on this page",
            "A document or notes file to record your work"
          ],
          "tools": [
            "Paper or document editor"
          ],
          "steps": [
            "Write the user's goal",
            "list journey steps",
            "identify two confusing points",
            "suggest an improvement for each."
          ],
          "produce": "User journey map with steps, difficulties and improvements.",
          "rubric": [
            {
              "c": "I completed the main task requested.",
              "two": "The deliverable covers the full task and includes the requested parts."
            },
            {
              "c": "My solution is clear and organised.",
              "two": "Another student can follow the work without guessing what I meant."
            },
            {
              "c": "I considered errors, edge cases or user needs.",
              "two": "I included relevant checks or design considerations, not only the ideal case."
            },
            {
              "c": "I explained and reviewed my result.",
              "two": "I included evidence, an example or a short explanation of decisions and limitations."
            }
          ],
          "sample": [
            "Keep the work small and focused on the scenario. Show the steps you actually completed, rather than claiming features you did not build.",
            "If you make an assumption, write it down. A clear limitation is better than presenting an untested feature as complete."
          ],
          "reflection": "Which step may confuse a new student most, and why?"
        },
        {
          "id": "ui-ux-designer-d2-02",
          "level": "beginner",
          "title": "Create a clear sign-up wireframe",
          "minutes": 60,
          "purpose": "Practise organising information on a screen.",
          "scenario": "A student club needs a sign-up screen with name, email, course and submit action.",
          "materials": [
            "The scenario and instructions on this page",
            "A document or notes file to record your work"
          ],
          "tools": [
            "Paper and pen or Figma"
          ],
          "steps": [
            "Identify required and optional fields",
            "sketch layout",
            "add clear labels",
            "ask one person to explain what they would do."
          ],
          "produce": "Low-fidelity wireframe and brief feedback note.",
          "rubric": [
            {
              "c": "I completed the main task requested.",
              "two": "The deliverable covers the full task and includes the requested parts."
            },
            {
              "c": "My solution is clear and organised.",
              "two": "Another student can follow the work without guessing what I meant."
            },
            {
              "c": "I considered errors, edge cases or user needs.",
              "two": "I included relevant checks or design considerations, not only the ideal case."
            },
            {
              "c": "I explained and reviewed my result.",
              "two": "I included evidence, an example or a short explanation of decisions and limitations."
            }
          ],
          "sample": [
            "Keep the work small and focused on the scenario. Show the steps you actually completed, rather than claiming features you did not build.",
            "If you make an assumption, write it down. A clear limitation is better than presenting an untested feature as complete."
          ],
          "reflection": "What did the other person misunderstand?"
        },
        {
          "id": "ui-ux-designer-d2-03",
          "level": "basic",
          "title": "Improve a confusing course registration screen",
          "minutes": 60,
          "purpose": "Apply usability principles to improve a form.",
          "scenario": "A screen has crowded text, unclear required fields, a hidden error and two equally prominent buttons.",
          "materials": [
            "The scenario and instructions on this page",
            "A document or notes file to record your work"
          ],
          "tools": [
            "Figma or paper"
          ],
          "steps": [
            "List four usability problems",
            "explain user impact",
            "sketch improved layout",
            "write a helpful validation message."
          ],
          "produce": "Before/after wireframes and problem-to-improvement table.",
          "rubric": [
            {
              "c": "I completed the main task requested.",
              "two": "The deliverable covers the full task and includes the requested parts."
            },
            {
              "c": "My solution is clear and organised.",
              "two": "Another student can follow the work without guessing what I meant."
            },
            {
              "c": "I considered errors, edge cases or user needs.",
              "two": "I included relevant checks or design considerations, not only the ideal case."
            },
            {
              "c": "I explained and reviewed my result.",
              "two": "I included evidence, an example or a short explanation of decisions and limitations."
            }
          ],
          "sample": [
            "Keep the work small and focused on the scenario. Show the steps you actually completed, rather than claiming features you did not build.",
            "If you make an assumption, write it down. A clear limitation is better than presenting an untested feature as complete."
          ],
          "reflection": "Which change would most reduce user mistakes?"
        },
        {
          "id": "ui-ux-designer-d2-04",
          "level": "basic",
          "title": "Create a consistent colour and type style guide",
          "minutes": 60,
          "purpose": "Build a readable, reusable visual style.",
          "scenario": "A student dashboard uses unrelated colours and font sizes. Create a style guide for its pages.",
          "materials": [
            "The scenario and instructions on this page",
            "A document or notes file to record your work"
          ],
          "tools": [
            "Figma and contrast checker"
          ],
          "steps": [
            "Choose purposeful colours",
            "define heading/body sizes",
            "check contrast",
            "create button, heading and card examples."
          ],
          "produce": "One-page style guide with colour values, typography scale and components.",
          "rubric": [
            {
              "c": "I completed the main task requested.",
              "two": "The deliverable covers the full task and includes the requested parts."
            },
            {
              "c": "My solution is clear and organised.",
              "two": "Another student can follow the work without guessing what I meant."
            },
            {
              "c": "I considered errors, edge cases or user needs.",
              "two": "I included relevant checks or design considerations, not only the ideal case."
            },
            {
              "c": "I explained and reviewed my result.",
              "two": "I included evidence, an example or a short explanation of decisions and limitations."
            }
          ],
          "sample": [
            "Keep the work small and focused on the scenario. Show the steps you actually completed, rather than claiming features you did not build.",
            "If you make an assumption, write it down. A clear limitation is better than presenting an untested feature as complete."
          ],
          "reflection": "How did contrast checking affect your choices?"
        },
        {
          "id": "ui-ux-designer-d2-05",
          "level": "intermediate",
          "title": "Prototype a mobile course search flow",
          "minutes": 75,
          "purpose": "Create and test an interactive prototype.",
          "scenario": "A student on a phone searches for a course, filters by semester and opens details.",
          "materials": [
            "The scenario and instructions on this page",
            "A document or notes file to record your work"
          ],
          "tools": [
            "Figma prototype"
          ],
          "steps": [
            "Create search/results/filter/details screens",
            "connect prototype controls",
            "give a task to a participant",
            "record hesitation without helping."
          ],
          "produce": "Clickable prototype, task scenario and usability observation report.",
          "rubric": [
            {
              "c": "I completed the main task requested.",
              "two": "The deliverable covers the full task and includes the requested parts."
            },
            {
              "c": "My solution is clear and organised.",
              "two": "Another student can follow the work without guessing what I meant."
            },
            {
              "c": "I considered errors, edge cases or user needs.",
              "two": "I included relevant checks or design considerations, not only the ideal case."
            },
            {
              "c": "I explained and reviewed my result.",
              "two": "I included evidence, an example or a short explanation of decisions and limitations."
            }
          ],
          "sample": [
            "Keep the work small and focused on the scenario. Show the steps you actually completed, rather than claiming features you did not build.",
            "If you make an assumption, write it down. A clear limitation is better than presenting an untested feature as complete."
          ],
          "reflection": "What did the participant do differently than you expected?"
        },
        {
          "id": "ui-ux-designer-d2-06",
          "level": "intermediate",
          "title": "Design accessible form feedback states",
          "minutes": 75,
          "purpose": "Create feedback that helps users understand and recover.",
          "scenario": "A scholarship form needs empty-field, invalid-email, success and server-error states.",
          "materials": [
            "The scenario and instructions on this page",
            "A document or notes file to record your work"
          ],
          "tools": [
            "Figma, keyboard and contrast checker"
          ],
          "steps": [
            "Define each message",
            "design default and error states",
            "use text and non-colour cues",
            "check keyboard focus and persistent labels."
          ],
          "produce": "Set of form-state screens and accessibility checklist.",
          "rubric": [
            {
              "c": "I completed the main task requested.",
              "two": "The deliverable covers the full task and includes the requested parts."
            },
            {
              "c": "My solution is clear and organised.",
              "two": "Another student can follow the work without guessing what I meant."
            },
            {
              "c": "I considered errors, edge cases or user needs.",
              "two": "I included relevant checks or design considerations, not only the ideal case."
            },
            {
              "c": "I explained and reviewed my result.",
              "two": "I included evidence, an example or a short explanation of decisions and limitations."
            }
          ],
          "sample": [
            "Keep the work small and focused on the scenario. Show the steps you actually completed, rather than claiming features you did not build.",
            "If you make an assumption, write it down. A clear limitation is better than presenting an untested feature as complete."
          ],
          "reflection": "Which state is easiest to overlook, and how did you address it?"
        },
        {
          "id": "ui-ux-designer-d2-07",
          "level": "advanced",
          "title": "Run a usability test and prioritise redesigns",
          "minutes": 75,
          "purpose": "Use observed evidence to select important design improvements.",
          "scenario": "A student portal prototype is tested on three tasks. Identify the most important usability issues.",
          "materials": [
            "The scenario and instructions on this page",
            "A document or notes file to record your work"
          ],
          "tools": [
            "Figma and spreadsheet/document"
          ],
          "steps": [
            "Write tasks and success conditions",
            "observe two participants if available",
            "record facts not assumptions",
            "rank issues by impact and frequency."
          ],
          "produce": "Test plan, anonymised observation table, priority list and revised screen.",
          "rubric": [
            {
              "c": "I completed the main task requested.",
              "two": "The deliverable covers the full task and includes the requested parts."
            },
            {
              "c": "My solution is clear and organised.",
              "two": "Another student can follow the work without guessing what I meant."
            },
            {
              "c": "I considered errors, edge cases or user needs.",
              "two": "I included relevant checks or design considerations, not only the ideal case."
            },
            {
              "c": "I explained and reviewed my result.",
              "two": "I included evidence, an example or a short explanation of decisions and limitations."
            }
          ],
          "sample": [
            "Keep the work small and focused on the scenario. Show the steps you actually completed, rather than claiming features you did not build.",
            "If you make an assumption, write it down. A clear limitation is better than presenting an untested feature as complete."
          ],
          "reflection": "How did evidence change your initial assumptions?"
        },
        {
          "id": "ui-ux-designer-d2-08",
          "level": "advanced",
          "title": "Build a reusable component library",
          "minutes": 75,
          "purpose": "Create reusable components and rules for consistent design.",
          "scenario": "A portal has buttons, inputs, cards and navigation items with inconsistent styles across pages.",
          "materials": [
            "The scenario and instructions on this page",
            "A document or notes file to record your work"
          ],
          "tools": [
            "Figma components and variants"
          ],
          "steps": [
            "Identify repeated components",
            "create base components",
            "document variants and states",
            "apply them to two screens."
          ],
          "produce": "Figma component library, usage notes and two screens using components.",
          "rubric": [
            {
              "c": "I completed the main task requested.",
              "two": "The deliverable covers the full task and includes the requested parts."
            },
            {
              "c": "My solution is clear and organised.",
              "two": "Another student can follow the work without guessing what I meant."
            },
            {
              "c": "I considered errors, edge cases or user needs.",
              "two": "I included relevant checks or design considerations, not only the ideal case."
            },
            {
              "c": "I explained and reviewed my result.",
              "two": "I included evidence, an example or a short explanation of decisions and limitations."
            }
          ],
          "sample": [
            "Keep the work small and focused on the scenario. Show the steps you actually completed, rather than claiming features you did not build.",
            "If you make an assumption, write it down. A clear limitation is better than presenting an untested feature as complete."
          ],
          "reflection": "How do reusable components help a team maintain consistency?"
        }
      ]
    }
  }
};
  w.SkillPathDeepAssignments = w.SkillPathDeepAssignments || { levels: [], careers: {} };
  Object.keys(group.careers).forEach(function (id) {
    w.SkillPathDeepAssignments.careers[id] = group.careers[id];
  });
})(typeof window !== "undefined" ? window : globalThis);
