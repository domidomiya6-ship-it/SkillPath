/* SkillPath – Practice Projects Stage D2, Group 2 and Group 3.
   32 career-specific mini-projects for Data Analyst, Cybersecurity Analyst, Network Engineer and DevOps Engineer.
   Two tasks per level for each career. Separate from Find My Skills discovery methods.
   Draft learning material: review technical accuracy with the student and lecturer. */
(function (w) {
  var group = {
    "careers": {
  "data-analyst": {
    "title": "Data Analyst",
    "icon": "📊",
    "tasks": [
      {
        "id": "data-analyst-d2-01",
        "level": "beginner",
        "title": "Turn a small table into useful answers",
        "minutes": 45,
        "purpose": "Practise reading a small dataset and asking clear questions before making claims.",
        "scenario": "A student club has a table of 10 event registrations with columns: event, faculty, registration date and attendance (Yes/No). You need to tell the organiser what happened.",
        "materials": [
          "The scenario and instructions on this page",
          "A document or spreadsheet to record your work",
          "A small sample dataset or practice environment described in the task"
        ],
        "tools": [
          "Google Sheets or Microsoft Excel",
          "The sample rows in the task scenario"
        ],
        "steps": [
          "Create a table with at least 10 clearly labelled rows using the four fields.",
          "Check for blank cells, inconsistent names and duplicate registrations.",
          "Use COUNTIF or a pivot table to count registrations and attendance by event.",
          "Write three factual observations and one question the data cannot answer."
        ],
        "produce": "A cleaned mini-table, two summary counts and three observations.",
        "rubric": [
          {
            "c": "I completed the main task and included the requested evidence.",
            "two": "My deliverable contains each requested item and clearly shows the work I completed."
          },
          {
            "c": "My work is clear, organised and understandable.",
            "two": "The steps, labels and explanations are organised so another student can follow them."
          },
          {
            "c": "I checked realistic cases, risks or user needs.",
            "two": "I considered relevant edge cases, limitations or safety/privacy needs, not only the ideal situation."
          },
          {
            "c": "I explained my decisions and reviewed the result.",
            "two": "I gave a reason for important choices and identified at least one limitation or improvement."
          }
        ],
        "sample": [
          "Separate registration count from attendance count; they are not the same measure.",
          "If two event names differ only by spelling, standardise them and record the change.",
          "Do not claim why people missed an event unless the data explains why."
        ],
        "reflection": "Which observation was supported by data, and which question needs more data?"
      },
      {
        "id": "data-analyst-d2-02",
        "level": "beginner",
        "title": "Create a simple chart with a message",
        "minutes": 45,
        "purpose": "Choose a chart that communicates a comparison without misleading the reader.",
        "scenario": "A class survey records the number of students who prefer four learning methods: videos 18, reading 12, practical work 25 and group discussion 15.",
        "materials": [
          "The scenario and instructions on this page",
          "A document or spreadsheet to record your work",
          "A small sample dataset or practice environment described in the task"
        ],
        "tools": [
          "Google Sheets or Excel"
        ],
        "steps": [
          "Enter the four categories and counts.",
          "Create a bar or column chart and add a meaningful title and axis labels.",
          "Check that the axis starts and scales fairly and that all categories are visible.",
          "Write a two-sentence message describing the largest and smallest categories."
        ],
        "produce": "A chart image or spreadsheet plus a short evidence-based caption.",
        "rubric": [
          {
            "c": "I completed the main task and included the requested evidence.",
            "two": "My deliverable contains each requested item and clearly shows the work I completed."
          },
          {
            "c": "My work is clear, organised and understandable.",
            "two": "The steps, labels and explanations are organised so another student can follow them."
          },
          {
            "c": "I checked realistic cases, risks or user needs.",
            "two": "I considered relevant edge cases, limitations or safety/privacy needs, not only the ideal situation."
          },
          {
            "c": "I explained my decisions and reviewed the result.",
            "two": "I gave a reason for important choices and identified at least one limitation or improvement."
          }
        ],
        "sample": [
          "A bar chart is suitable for comparing categories.",
          "A title such as “Preferred learning method among 70 students” tells readers what is counted.",
          "Avoid saying that practical work causes better results; the survey only records preferences."
        ],
        "reflection": "How did the chart title or axis affect how easily someone understood the data?"
      },
      {
        "id": "data-analyst-d2-03",
        "level": "basic",
        "title": "Clean a messy student dataset",
        "minutes": 60,
        "purpose": "Apply repeatable data-cleaning steps and keep a record of changes.",
        "scenario": "A student attendance sheet contains extra spaces in names, mixed date formats, blank attendance values and duplicate rows. Use a small practice dataset you create with at least 12 rows.",
        "materials": [
          "The scenario and instructions on this page",
          "A document or spreadsheet to record your work",
          "A small sample dataset or practice environment described in the task"
        ],
        "tools": [
          "Excel or Google Sheets",
          "Optional: Python with pandas"
        ],
        "steps": [
          "Make a copy of the raw data and keep it unchanged.",
          "Identify missing values, duplicates, extra spaces and inconsistent date formats.",
          "Apply documented cleaning steps to a separate working copy.",
          "Compare row counts before and after cleaning and explain every removed or changed value."
        ],
        "produce": "Raw and cleaned tables with a data-cleaning log.",
        "rubric": [
          {
            "c": "I completed the main task and included the requested evidence.",
            "two": "My deliverable contains each requested item and clearly shows the work I completed."
          },
          {
            "c": "My work is clear, organised and understandable.",
            "two": "The steps, labels and explanations are organised so another student can follow them."
          },
          {
            "c": "I checked realistic cases, risks or user needs.",
            "two": "I considered relevant edge cases, limitations or safety/privacy needs, not only the ideal situation."
          },
          {
            "c": "I explained my decisions and reviewed the result.",
            "two": "I gave a reason for important choices and identified at least one limitation or improvement."
          }
        ],
        "sample": [
          "Never overwrite the only copy of the raw data.",
          "A blank attendance value is unknown; do not automatically change it to “Absent”.",
          "Record duplicate removal rules so another analyst can repeat them."
        ],
        "reflection": "Which cleaning decision could change the meaning of the data if handled incorrectly?"
      },
      {
        "id": "data-analyst-d2-04",
        "level": "basic",
        "title": "Write SQL queries for a library report",
        "minutes": 60,
        "purpose": "Use SELECT, WHERE, GROUP BY and ORDER BY to answer business questions.",
        "scenario": "A practice database has Books(book_id, category, title) and Loans(loan_id, book_id, loan_date, returned). The librarian wants to know how many loans each category has.",
        "materials": [
          "The scenario and instructions on this page",
          "A document or spreadsheet to record your work",
          "A small sample dataset or practice environment described in the task"
        ],
        "tools": [
          "MariaDB or MySQL",
          "phpMyAdmin, MySQL Workbench or another SQL client"
        ],
        "steps": [
          "Create or sketch the two tables and identify the primary and foreign keys.",
          "Write a SELECT query joining Books and Loans.",
          "Group the results by category and count loan IDs.",
          "Add a WHERE condition for a chosen date range and sort the largest count first."
        ],
        "produce": "The SQL statements, a small sample result table and an explanation of each clause.",
        "rubric": [
          {
            "c": "I completed the main task and included the requested evidence.",
            "two": "My deliverable contains each requested item and clearly shows the work I completed."
          },
          {
            "c": "My work is clear, organised and understandable.",
            "two": "The steps, labels and explanations are organised so another student can follow them."
          },
          {
            "c": "I checked realistic cases, risks or user needs.",
            "two": "I considered relevant edge cases, limitations or safety/privacy needs, not only the ideal situation."
          },
          {
            "c": "I explained my decisions and reviewed the result.",
            "two": "I gave a reason for important choices and identified at least one limitation or improvement."
          }
        ],
        "sample": [
          "Use COUNT(Loans.loan_id) to count loan records.",
          "Join using the matching book_id fields.",
          "State the date range used; the result changes when the range changes."
        ],
        "reflection": "Which part of the query was most important for answering the librarian’s question?"
      },
      {
        "id": "data-analyst-d2-05",
        "level": "intermediate",
        "title": "Investigate a sales trend over time",
        "minutes": 75,
        "purpose": "Analyse a time series carefully and distinguish a trend from a one-off change.",
        "scenario": "A small shop provides monthly sales totals for 12 months. The owner wants to know whether sales are increasing and which month was highest.",
        "materials": [
          "The scenario and instructions on this page",
          "A document or spreadsheet to record your work",
          "A small sample dataset or practice environment described in the task"
        ],
        "tools": [
          "Excel or Google Sheets",
          "Optional: Python/pandas"
        ],
        "steps": [
          "Create or enter 12 monthly totals and check that every month appears once.",
          "Sort months chronologically and calculate the overall total and average.",
          "Create a line chart and identify the highest and lowest months.",
          "Compare the first six months with the last six months and describe the pattern without claiming a cause."
        ],
        "produce": "A monthly summary, line chart and short trend interpretation.",
        "rubric": [
          {
            "c": "I completed the main task and included the requested evidence.",
            "two": "My deliverable contains each requested item and clearly shows the work I completed."
          },
          {
            "c": "My work is clear, organised and understandable.",
            "two": "The steps, labels and explanations are organised so another student can follow them."
          },
          {
            "c": "I checked realistic cases, risks or user needs.",
            "two": "I considered relevant edge cases, limitations or safety/privacy needs, not only the ideal situation."
          },
          {
            "c": "I explained my decisions and reviewed the result.",
            "two": "I gave a reason for important choices and identified at least one limitation or improvement."
          }
        ],
        "sample": [
          "A line chart makes the time order visible.",
          "Compare like periods and check for missing months before describing a trend.",
          "A rise in sales does not prove why sales rose; more information is needed for causes."
        ],
        "reflection": "What additional information would help explain the trend rather than simply describe it?"
      },
      {
        "id": "data-analyst-d2-06",
        "level": "intermediate",
        "title": "Build a small dashboard for a student society",
        "minutes": 75,
        "purpose": "Combine key measures into a clear dashboard for a specific audience.",
        "scenario": "A society committee wants to monitor event registrations, attendance rate and membership by faculty using a supplied or self-created dataset.",
        "materials": [
          "The scenario and instructions on this page",
          "A document or spreadsheet to record your work",
          "A small sample dataset or practice environment described in the task"
        ],
        "tools": [
          "Excel or Google Sheets",
          "Pivot tables and charts"
        ],
        "steps": [
          "Ask what three decisions the committee needs to make.",
          "Prepare three measures with clear definitions, such as attendance rate = attended / registered.",
          "Create suitable summary charts and place them on one dashboard sheet.",
          "Add date or faculty filters and check that the displayed totals update correctly."
        ],
        "produce": "A one-page dashboard with three measures, charts, definitions and a short user guide.",
        "rubric": [
          {
            "c": "I completed the main task and included the requested evidence.",
            "two": "My deliverable contains each requested item and clearly shows the work I completed."
          },
          {
            "c": "My work is clear, organised and understandable.",
            "two": "The steps, labels and explanations are organised so another student can follow them."
          },
          {
            "c": "I checked realistic cases, risks or user needs.",
            "two": "I considered relevant edge cases, limitations or safety/privacy needs, not only the ideal situation."
          },
          {
            "c": "I explained my decisions and reviewed the result.",
            "two": "I gave a reason for important choices and identified at least one limitation or improvement."
          }
        ],
        "sample": [
          "Show both the numerator and denominator behind a percentage.",
          "Use consistent date ranges across dashboard measures.",
          "Avoid decorative charts that do not answer a committee question."
        ],
        "reflection": "Which dashboard element would the committee use first, and why?"
      },
      {
        "id": "data-analyst-d2-07",
        "level": "advanced",
        "title": "Evaluate data quality and privacy risks",
        "minutes": 75,
        "purpose": "Review whether a dataset is suitable, trustworthy and safe to use.",
        "scenario": "A university team wants to analyse student support requests. The file includes student names, email addresses, request categories and resolution dates.",
        "materials": [
          "The scenario and instructions on this page",
          "A document or spreadsheet to record your work",
          "A small sample dataset or practice environment described in the task"
        ],
        "tools": [
          "Spreadsheet software",
          "A data-quality checklist"
        ],
        "steps": [
          "List the purpose of the analysis and the minimum fields needed.",
          "Identify personal data that is not required for the stated purpose.",
          "Check completeness, consistency, validity, duplicates and accuracy risks.",
          "Propose safe handling, access limits, retention and anonymisation steps."
        ],
        "produce": "A data-quality report and a revised minimum-field dataset design (do not use real personal data).",
        "rubric": [
          {
            "c": "I completed the main task and included the requested evidence.",
            "two": "My deliverable contains each requested item and clearly shows the work I completed."
          },
          {
            "c": "My work is clear, organised and understandable.",
            "two": "The steps, labels and explanations are organised so another student can follow them."
          },
          {
            "c": "I checked realistic cases, risks or user needs.",
            "two": "I considered relevant edge cases, limitations or safety/privacy needs, not only the ideal situation."
          },
          {
            "c": "I explained my decisions and reviewed the result.",
            "two": "I gave a reason for important choices and identified at least one limitation or improvement."
          }
        ],
        "sample": [
          "Use fictional data for this exercise.",
          "Remove direct identifiers when they are not needed; pseudonymised data may still be personal data.",
          "A data-quality score should explain its checks and limitations."
        ],
        "reflection": "How can an analyst make data useful while reducing unnecessary exposure of personal information?"
      },
      {
        "id": "data-analyst-d2-08",
        "level": "advanced",
        "title": "Present an evidence-based recommendation",
        "minutes": 90,
        "purpose": "Turn analysis into a decision-focused report with transparent limitations.",
        "scenario": "A campus canteen has a fictional dataset of daily queue length, transaction count and time period. Management asks whether it should add a second serving counter at lunchtime.",
        "materials": [
          "The scenario and instructions on this page",
          "A document or spreadsheet to record your work",
          "A small sample dataset or practice environment described in the task"
        ],
        "tools": [
          "Excel or Google Sheets",
          "Slides or a short report document"
        ],
        "steps": [
          "Define the decision and the evidence needed to support it.",
          "Summarise queue length and transactions by time period; use averages and a suitable chart.",
          "Compare lunchtime with other periods and identify unusual days or missing observations.",
          "Write a recommendation with supporting numbers, assumptions, risks and what further data should be collected."
        ],
        "produce": "A concise decision report or 3-slide presentation with charts and a recommendation.",
        "rubric": [
          {
            "c": "I completed the main task and included the requested evidence.",
            "two": "My deliverable contains each requested item and clearly shows the work I completed."
          },
          {
            "c": "My work is clear, organised and understandable.",
            "two": "The steps, labels and explanations are organised so another student can follow them."
          },
          {
            "c": "I checked realistic cases, risks or user needs.",
            "two": "I considered relevant edge cases, limitations or safety/privacy needs, not only the ideal situation."
          },
          {
            "c": "I explained my decisions and reviewed the result.",
            "two": "I gave a reason for important choices and identified at least one limitation or improvement."
          }
        ],
        "sample": [
          "A recommendation should point to specific measurements, not just a personal opinion.",
          "Mention sample size and missing data.",
          "If the dataset cannot prove the counter will solve the queue, recommend a pilot and measure its effect."
        ],
        "reflection": "What evidence would make you change your recommendation?"
      }
    ]
  },
  "cybersecurity-analyst": {
    "title": "Cybersecurity Analyst",
    "icon": "🛡️",
    "tasks": [
      {
        "id": "cybersecurity-analyst-d2-01",
        "level": "beginner",
        "title": "Classify everyday information assets",
        "minutes": 45,
        "purpose": "Recognise why different information needs different protection.",
        "scenario": "A small student club stores public event posters, member contact details, account passwords and meeting minutes. The committee asks how to protect each item.",
        "materials": [
          "The scenario and instructions on this page",
          "A document or spreadsheet to record your work",
          "A small sample dataset or practice environment described in the task"
        ],
        "tools": [
          "Document or spreadsheet",
          "The fictional asset list in the scenario"
        ],
        "steps": [
          "List each information asset and who needs to use it.",
          "Classify it as public, internal or confidential and explain the reason.",
          "Identify one suitable protection for each item, such as access control or secure storage.",
          "Identify who should be allowed to access each asset."
        ],
        "produce": "An asset register with owner, classification, access needs and protection.",
        "rubric": [
          {
            "c": "I completed the main task and included the requested evidence.",
            "two": "My deliverable contains each requested item and clearly shows the work I completed."
          },
          {
            "c": "My work is clear, organised and understandable.",
            "two": "The steps, labels and explanations are organised so another student can follow them."
          },
          {
            "c": "I checked realistic cases, risks or user needs.",
            "two": "I considered relevant edge cases, limitations or safety/privacy needs, not only the ideal situation."
          },
          {
            "c": "I explained my decisions and reviewed the result.",
            "two": "I gave a reason for important choices and identified at least one limitation or improvement."
          }
        ],
        "sample": [
          "Passwords should never be stored in a plain text spreadsheet.",
          "Public posters and private contact details should not receive the same access level.",
          "Choose protections based on the impact of unauthorised access or disclosure."
        ],
        "reflection": "Which asset would cause the greatest harm if it became public, and why?"
      },
      {
        "id": "cybersecurity-analyst-d2-02",
        "level": "beginner",
        "title": "Create a strong passphrase and MFA guide",
        "minutes": 45,
        "purpose": "Explain practical account-protection habits for non-technical users.",
        "scenario": "A student society shares accounts between volunteers. You need to prepare a short guide explaining safer account access.",
        "materials": [
          "The scenario and instructions on this page",
          "A document or spreadsheet to record your work",
          "A small sample dataset or practice environment described in the task"
        ],
        "tools": [
          "Text editor or presentation tool",
          "A password manager demonstration, if available"
        ],
        "steps": [
          "Explain why long, unique passwords or passphrases are safer than reusing one password.",
          "Describe how a password manager can help create and store unique credentials.",
          "Explain multi-factor authentication and give two examples of factors.",
          "Write a short response for a user who receives an unexpected sign-in approval request."
        ],
        "produce": "A one-page account safety guide for student volunteers.",
        "rubric": [
          {
            "c": "I completed the main task and included the requested evidence.",
            "two": "My deliverable contains each requested item and clearly shows the work I completed."
          },
          {
            "c": "My work is clear, organised and understandable.",
            "two": "The steps, labels and explanations are organised so another student can follow them."
          },
          {
            "c": "I checked realistic cases, risks or user needs.",
            "two": "I considered relevant edge cases, limitations or safety/privacy needs, not only the ideal situation."
          },
          {
            "c": "I explained my decisions and reviewed the result.",
            "two": "I gave a reason for important choices and identified at least one limitation or improvement."
          }
        ],
        "sample": [
          "Never include a real password or personal account details in your submission.",
          "MFA adds another check; it does not make phishing impossible.",
          "Tell users to deny unexpected prompts and report them through the organisation’s approved channel."
        ],
        "reflection": "Which advice would be easiest for a student to adopt immediately?"
      },
      {
        "id": "cybersecurity-analyst-d2-03",
        "level": "basic",
        "title": "Review a fictional phishing email",
        "minutes": 60,
        "purpose": "Identify common phishing indicators without interacting with unsafe links.",
        "scenario": "You receive a fictional email claiming that your university account will be closed today unless you confirm your password using an unfamiliar link.",
        "materials": [
          "The scenario and instructions on this page",
          "A document or spreadsheet to record your work",
          "A small sample dataset or practice environment described in the task"
        ],
        "tools": [
          "Text editor",
          "A screenshot or copied text of the fictional email supplied by your lecturer"
        ],
        "steps": [
          "Read the message without opening links or attachments.",
          "Mark suspicious sender details, urgency, unexpected requests, spelling or link mismatches.",
          "Separate observable evidence from assumptions about the sender.",
          "Write a safe response: how to verify the message and report it."
        ],
        "produce": "An annotated phishing analysis with indicators, evidence and recommended actions.",
        "rubric": [
          {
            "c": "I completed the main task and included the requested evidence.",
            "two": "My deliverable contains each requested item and clearly shows the work I completed."
          },
          {
            "c": "My work is clear, organised and understandable.",
            "two": "The steps, labels and explanations are organised so another student can follow them."
          },
          {
            "c": "I checked realistic cases, risks or user needs.",
            "two": "I considered relevant edge cases, limitations or safety/privacy needs, not only the ideal situation."
          },
          {
            "c": "I explained my decisions and reviewed the result.",
            "two": "I gave a reason for important choices and identified at least one limitation or improvement."
          }
        ],
        "sample": [
          "Urgency and requests for credentials are warning signs, but one sign alone does not prove fraud.",
          "Verify through a known official website or contact, not the message link.",
          "Do not forward suspicious attachments or test links on a real account."
        ],
        "reflection": "Which indicator was strongest, and what independent check would confirm your concern?"
      },
      {
        "id": "cybersecurity-analyst-d2-04",
        "level": "basic",
        "title": "Prepare a basic incident response record",
        "minutes": 60,
        "purpose": "Record a security incident clearly and preserve useful facts.",
        "scenario": "A staff member reports that an unfamiliar sign-in notification appeared for a club email account. No one knows whether access succeeded.",
        "materials": [
          "The scenario and instructions on this page",
          "A document or spreadsheet to record your work",
          "A small sample dataset or practice environment described in the task"
        ],
        "tools": [
          "Incident report template",
          "Fictional scenario details only"
        ],
        "steps": [
          "Record when the alert was noticed and who reported it.",
          "Separate confirmed facts, unknown details and assumptions.",
          "List immediate safe actions, such as contacting the authorised administrator and following account recovery procedures.",
          "Identify what evidence should be preserved and who should be informed."
        ],
        "produce": "An incident ticket with timeline, impact, actions, evidence and open questions.",
        "rubric": [
          {
            "c": "I completed the main task and included the requested evidence.",
            "two": "My deliverable contains each requested item and clearly shows the work I completed."
          },
          {
            "c": "My work is clear, organised and understandable.",
            "two": "The steps, labels and explanations are organised so another student can follow them."
          },
          {
            "c": "I checked realistic cases, risks or user needs.",
            "two": "I considered relevant edge cases, limitations or safety/privacy needs, not only the ideal situation."
          },
          {
            "c": "I explained my decisions and reviewed the result.",
            "two": "I gave a reason for important choices and identified at least one limitation or improvement."
          }
        ],
        "sample": [
          "Do not claim that an account was compromised if the evidence only shows an alert.",
          "Do not delete logs or investigate beyond your permission.",
          "Follow the organisation’s incident process and escalate promptly."
        ],
        "reflection": "Why is it important to distinguish confirmed facts from assumptions in an incident report?"
      },
      {
        "id": "cybersecurity-analyst-d2-05",
        "level": "intermediate",
        "title": "Map risks for a small web application",
        "minutes": 75,
        "purpose": "Use a simple threat-modelling process to identify assets, threats and controls.",
        "scenario": "A student club website has login, member profiles and an event registration form. Create a threat model for this fictional application.",
        "materials": [
          "The scenario and instructions on this page",
          "A document or spreadsheet to record your work",
          "A small sample dataset or practice environment described in the task"
        ],
        "tools": [
          "Diagram tool or paper",
          "A simple risk table"
        ],
        "steps": [
          "List important assets and trust boundaries.",
          "Identify likely threats such as account takeover, data exposure and spam submissions.",
          "Rate likelihood and impact using a simple low/medium/high scale and explain the ratings.",
          "Suggest proportionate controls and note residual risks."
        ],
        "produce": "A simple data-flow or system diagram and a prioritised risk register.",
        "rubric": [
          {
            "c": "I completed the main task and included the requested evidence.",
            "two": "My deliverable contains each requested item and clearly shows the work I completed."
          },
          {
            "c": "My work is clear, organised and understandable.",
            "two": "The steps, labels and explanations are organised so another student can follow them."
          },
          {
            "c": "I checked realistic cases, risks or user needs.",
            "two": "I considered relevant edge cases, limitations or safety/privacy needs, not only the ideal situation."
          },
          {
            "c": "I explained my decisions and reviewed the result.",
            "two": "I gave a reason for important choices and identified at least one limitation or improvement."
          }
        ],
        "sample": [
          "Threats should be linked to assets and realistic attack paths.",
          "Use risk ratings consistently and explain them.",
          "Controls reduce risk; they do not guarantee that an incident cannot happen."
        ],
        "reflection": "Which risk would you address first, and what evidence supports that priority?"
      },
      {
        "id": "cybersecurity-analyst-d2-06",
        "level": "intermediate",
        "title": "Check a web application security configuration",
        "minutes": 75,
        "purpose": "Recognise common security configuration issues in an authorised practice environment.",
        "scenario": "Your lecturer provides a deliberately vulnerable local training application or a written configuration example. Your job is to review it safely, not to attack a public website.",
        "materials": [
          "The scenario and instructions on this page",
          "A document or spreadsheet to record your work",
          "A small sample dataset or practice environment described in the task"
        ],
        "tools": [
          "Lecturer-approved local lab or supplied configuration snippets",
          "Browser developer tools or text editor"
        ],
        "steps": [
          "Confirm the environment is local or explicitly authorised before testing.",
          "Review the supplied configuration for exposed debug messages, weak cookie flags or unnecessary information disclosure.",
          "Record each finding with evidence and its possible impact.",
          "Recommend a safer setting and explain how to verify it."
        ],
        "produce": "A security review checklist with findings, risk explanations and recommended fixes.",
        "rubric": [
          {
            "c": "I completed the main task and included the requested evidence.",
            "two": "My deliverable contains each requested item and clearly shows the work I completed."
          },
          {
            "c": "My work is clear, organised and understandable.",
            "two": "The steps, labels and explanations are organised so another student can follow them."
          },
          {
            "c": "I checked realistic cases, risks or user needs.",
            "two": "I considered relevant edge cases, limitations or safety/privacy needs, not only the ideal situation."
          },
          {
            "c": "I explained my decisions and reviewed the result.",
            "two": "I gave a reason for important choices and identified at least one limitation or improvement."
          }
        ],
        "sample": [
          "Do not scan or test systems without permission.",
          "A Secure cookie flag protects cookie transmission in supported contexts; HttpOnly helps prevent script access to cookies.",
          "Verify a fix in the same authorised environment and record the result."
        ],
        "reflection": "What permission or scope check must happen before any security test begins?"
      },
      {
        "id": "cybersecurity-analyst-d2-07",
        "level": "advanced",
        "title": "Analyse a fictional authentication log",
        "minutes": 90,
        "purpose": "Use log evidence to identify suspicious patterns and communicate uncertainty.",
        "scenario": "A fictional authentication log contains timestamps, usernames, source addresses, outcomes and device labels. Some accounts show repeated failed logins followed by a success.",
        "materials": [
          "The scenario and instructions on this page",
          "A document or spreadsheet to record your work",
          "A small sample dataset or practice environment described in the task"
        ],
        "tools": [
          "Spreadsheet software",
          "Fictional log file supplied or created for the exercise"
        ],
        "steps": [
          "Preserve a copy of the original log and identify the time zone and fields.",
          "Count failed and successful attempts by account and time window.",
          "Look for unusual patterns such as many failures followed by a success or sign-ins at unexpected times.",
          "Write findings, confidence level, limitations and recommended escalation."
        ],
        "produce": "A small log-analysis table and an incident triage note.",
        "rubric": [
          {
            "c": "I completed the main task and included the requested evidence.",
            "two": "My deliverable contains each requested item and clearly shows the work I completed."
          },
          {
            "c": "My work is clear, organised and understandable.",
            "two": "The steps, labels and explanations are organised so another student can follow them."
          },
          {
            "c": "I checked realistic cases, risks or user needs.",
            "two": "I considered relevant edge cases, limitations or safety/privacy needs, not only the ideal situation."
          },
          {
            "c": "I explained my decisions and reviewed the result.",
            "two": "I gave a reason for important choices and identified at least one limitation or improvement."
          }
        ],
        "sample": [
          "Repeated failures can have several explanations; do not automatically label them an attack.",
          "Correlate timestamps and account context before drawing conclusions.",
          "Do not expose real usernames or IP addresses in a public portfolio; use fictional data."
        ],
        "reflection": "What extra evidence would help distinguish a legitimate user mistake from an attack?"
      },
      {
        "id": "cybersecurity-analyst-d2-08",
        "level": "advanced",
        "title": "Design a security awareness mini-campaign",
        "minutes": 90,
        "purpose": "Translate security risks into practical guidance that people can follow.",
        "scenario": "A department has reported repeated phishing clicks and password reuse. Design a small awareness campaign for students.",
        "materials": [
          "The scenario and instructions on this page",
          "A document or spreadsheet to record your work",
          "A small sample dataset or practice environment described in the task"
        ],
        "tools": [
          "Presentation or design tool",
          "A short poster or email template"
        ],
        "steps": [
          "Choose one audience and one measurable behaviour to improve.",
          "Write three short learning messages using plain language.",
          "Create a poster, email or short presentation with a safe reporting route.",
          "Define how you would evaluate learning without collecting unnecessary personal information."
        ],
        "produce": "A campaign artefact, key messages and a simple evaluation plan.",
        "rubric": [
          {
            "c": "I completed the main task and included the requested evidence.",
            "two": "My deliverable contains each requested item and clearly shows the work I completed."
          },
          {
            "c": "My work is clear, organised and understandable.",
            "two": "The steps, labels and explanations are organised so another student can follow them."
          },
          {
            "c": "I checked realistic cases, risks or user needs.",
            "two": "I considered relevant edge cases, limitations or safety/privacy needs, not only the ideal situation."
          },
          {
            "c": "I explained my decisions and reviewed the result.",
            "two": "I gave a reason for important choices and identified at least one limitation or improvement."
          }
        ],
        "sample": [
          "Use a supportive tone rather than blaming people who make mistakes.",
          "A quiz or anonymous feedback can measure understanding; click tracking needs careful privacy review and approval.",
          "Include a clear reporting route and avoid asking students to send passwords."
        ],
        "reflection": "How would you tell whether the campaign improved behaviour rather than just awareness?"
      }
    ]
  },
  "network-engineer": {
    "title": "Network Engineer",
    "icon": "🌐",
    "tasks": [
      {
        "id": "network-engineer-d2-01",
        "level": "beginner",
        "title": "Draw a small home or lab network",
        "minutes": 45,
        "purpose": "Understand how common network devices connect and what each one does.",
        "scenario": "A small study room has three laptops, one printer, a wireless access point and an internet router. Create a clear network diagram.",
        "materials": [
          "The scenario and instructions on this page",
          "A document or spreadsheet to record your work",
          "A small sample dataset or practice environment described in the task"
        ],
        "tools": [
          "Paper or diagrams.net",
          "The device list in the scenario"
        ],
        "steps": [
          "Place the router, access point, laptops and printer in a logical diagram.",
          "Draw wired and wireless connections using different line styles.",
          "Label which device provides routing, switching or wireless access.",
          "Describe how a laptop reaches a website through the network."
        ],
        "produce": "A labelled network diagram and a short explanation of a data path.",
        "rubric": [
          {
            "c": "I completed the main task and included the requested evidence.",
            "two": "My deliverable contains each requested item and clearly shows the work I completed."
          },
          {
            "c": "My work is clear, organised and understandable.",
            "two": "The steps, labels and explanations are organised so another student can follow them."
          },
          {
            "c": "I checked realistic cases, risks or user needs.",
            "two": "I considered relevant edge cases, limitations or safety/privacy needs, not only the ideal situation."
          },
          {
            "c": "I explained my decisions and reviewed the result.",
            "two": "I gave a reason for important choices and identified at least one limitation or improvement."
          }
        ],
        "sample": [
          "A wireless access point provides Wi-Fi connectivity; a router connects different networks.",
          "A home router may combine several functions in one physical device.",
          "Use a legend so connection types are easy to understand."
        ],
        "reflection": "Which device would you check first if all devices lost internet access?"
      },
      {
        "id": "network-engineer-d2-02",
        "level": "beginner",
        "title": "Plan an IPv4 address range",
        "minutes": 45,
        "purpose": "Practise identifying network and host addresses for a small subnet.",
        "scenario": "A practice lab uses the private network 192.168.10.0/24. You need to allocate addresses for 20 computers, a printer and a router interface.",
        "materials": [
          "The scenario and instructions on this page",
          "A document or spreadsheet to record your work",
          "A small sample dataset or practice environment described in the task"
        ],
        "tools": [
          "Subnet calculator for checking only",
          "Paper or spreadsheet"
        ],
        "steps": [
          "Identify the network address and broadcast address for the /24 range.",
          "Choose non-conflicting host addresses for the router, printer and computers.",
          "Write the subnet mask and usable host range.",
          "Explain why the network and broadcast addresses are not assigned to ordinary hosts."
        ],
        "produce": "An IP allocation table with device, IP address, subnet mask and purpose.",
        "rubric": [
          {
            "c": "I completed the main task and included the requested evidence.",
            "two": "My deliverable contains each requested item and clearly shows the work I completed."
          },
          {
            "c": "My work is clear, organised and understandable.",
            "two": "The steps, labels and explanations are organised so another student can follow them."
          },
          {
            "c": "I checked realistic cases, risks or user needs.",
            "two": "I considered relevant edge cases, limitations or safety/privacy needs, not only the ideal situation."
          },
          {
            "c": "I explained my decisions and reviewed the result.",
            "two": "I gave a reason for important choices and identified at least one limitation or improvement."
          }
        ],
        "sample": [
          "For 192.168.10.0/24, the mask is 255.255.255.0.",
          "Keep a consistent address plan and avoid assigning the same address twice.",
          "A DHCP pool should not overlap with manually assigned addresses unless the network plan accounts for reservations."
        ],
        "reflection": "How does a documented address plan make troubleshooting easier?"
      },
      {
        "id": "network-engineer-d2-03",
        "level": "basic",
        "title": "Use basic network commands to diagnose a connection",
        "minutes": 60,
        "purpose": "Follow a structured process using common diagnostic commands.",
        "scenario": "A laptop can connect to Wi-Fi but cannot open a website. Use a computer you own or a lecturer-approved lab to practise diagnosis.",
        "materials": [
          "The scenario and instructions on this page",
          "A document or spreadsheet to record your work",
          "A small sample dataset or practice environment described in the task"
        ],
        "tools": [
          "Windows Command Prompt or Linux terminal",
          "Commands: ipconfig/ifconfig, ping, tracert/traceroute, nslookup"
        ],
        "steps": [
          "Check the device IP address, subnet mask, default gateway and DNS settings.",
          "Ping the local gateway and record the result.",
          "Use nslookup for a known domain and compare name resolution with a direct connectivity check.",
          "Use traceroute or tracert if appropriate and explain what each result can and cannot prove."
        ],
        "produce": "A troubleshooting worksheet with commands, outputs (redact personal details) and a reasoned conclusion.",
        "rubric": [
          {
            "c": "I completed the main task and included the requested evidence.",
            "two": "My deliverable contains each requested item and clearly shows the work I completed."
          },
          {
            "c": "My work is clear, organised and understandable.",
            "two": "The steps, labels and explanations are organised so another student can follow them."
          },
          {
            "c": "I checked realistic cases, risks or user needs.",
            "two": "I considered relevant edge cases, limitations or safety/privacy needs, not only the ideal situation."
          },
          {
            "c": "I explained my decisions and reviewed the result.",
            "two": "I gave a reason for important choices and identified at least one limitation or improvement."
          }
        ],
        "sample": [
          "A failed ping may be caused by blocked ICMP and does not always mean the host is down.",
          "If DNS lookup fails but an IP connection works, DNS may be the issue.",
          "Do not publish your public IP or private network details unnecessarily."
        ],
        "reflection": "Which test gave the most useful evidence, and what uncertainty remained?"
      },
      {
        "id": "network-engineer-d2-04",
        "level": "basic",
        "title": "Configure a small DHCP and DNS plan",
        "minutes": 60,
        "purpose": "Explain how devices receive addresses and resolve names on a local network.",
        "scenario": "A training network has 25 student devices, one printer and two servers. Design a DHCP range and a simple naming plan.",
        "materials": [
          "The scenario and instructions on this page",
          "A document or spreadsheet to record your work",
          "A small sample dataset or practice environment described in the task"
        ],
        "tools": [
          "Network simulator such as Cisco Packet Tracer, or a written configuration plan",
          "Spreadsheet"
        ],
        "steps": [
          "Choose a private subnet with enough host addresses.",
          "Reserve stable addresses for the printer and servers.",
          "Define a DHCP pool, default gateway, DNS server and lease duration.",
          "Create a small table mapping device names to addresses and test cases for a new client."
        ],
        "produce": "A DHCP/DNS configuration plan and a diagram showing the services.",
        "rubric": [
          {
            "c": "I completed the main task and included the requested evidence.",
            "two": "My deliverable contains each requested item and clearly shows the work I completed."
          },
          {
            "c": "My work is clear, organised and understandable.",
            "two": "The steps, labels and explanations are organised so another student can follow them."
          },
          {
            "c": "I checked realistic cases, risks or user needs.",
            "two": "I considered relevant edge cases, limitations or safety/privacy needs, not only the ideal situation."
          },
          {
            "c": "I explained my decisions and reviewed the result.",
            "two": "I gave a reason for important choices and identified at least one limitation or improvement."
          }
        ],
        "sample": [
          "Keep infrastructure addresses outside the dynamic pool or use documented reservations.",
          "The default gateway and DNS server serve different purposes.",
          "Use meaningful hostnames and avoid duplicate names."
        ],
        "reflection": "What problem could occur if a DHCP pool overlaps with a manually assigned address?"
      },
      {
        "id": "network-engineer-d2-05",
        "level": "intermediate",
        "title": "Segment a small office using VLANs",
        "minutes": 75,
        "purpose": "Design network separation and explain how VLANs reduce unnecessary access.",
        "scenario": "A small office has Admin, Student Support and Guest devices. They share one switch today, and the owner wants guest devices separated from internal systems.",
        "materials": [
          "The scenario and instructions on this page",
          "A document or spreadsheet to record your work",
          "A small sample dataset or practice environment described in the task"
        ],
        "tools": [
          "Cisco Packet Tracer or another network simulator",
          "VLAN planning table"
        ],
        "steps": [
          "List the groups and the systems each group needs to access.",
          "Create a VLAN ID and subnet plan for each group.",
          "Draw switch access ports and any required trunk link.",
          "Describe which inter-VLAN traffic should be allowed and what should be blocked."
        ],
        "produce": "A VLAN topology diagram, address plan and simple traffic-permission matrix.",
        "rubric": [
          {
            "c": "I completed the main task and included the requested evidence.",
            "two": "My deliverable contains each requested item and clearly shows the work I completed."
          },
          {
            "c": "My work is clear, organised and understandable.",
            "two": "The steps, labels and explanations are organised so another student can follow them."
          },
          {
            "c": "I checked realistic cases, risks or user needs.",
            "two": "I considered relevant edge cases, limitations or safety/privacy needs, not only the ideal situation."
          },
          {
            "c": "I explained my decisions and reviewed the result.",
            "two": "I gave a reason for important choices and identified at least one limitation or improvement."
          }
        ],
        "sample": [
          "A VLAN separates Layer 2 broadcast domains; it does not by itself provide complete security.",
          "Inter-VLAN routing and firewall rules control communication between segments.",
          "Guest access should not automatically reach internal administration systems."
        ],
        "reflection": "Which communication should be blocked by default, and what business need might justify an exception?"
      },
      {
        "id": "network-engineer-d2-06",
        "level": "intermediate",
        "title": "Plan network capacity and wireless coverage",
        "minutes": 75,
        "purpose": "Estimate network needs and propose a sensible wireless layout.",
        "scenario": "A two-floor learning centre expects 60 users, video meetings and online exams. Prepare an initial capacity and access-point placement proposal.",
        "materials": [
          "The scenario and instructions on this page",
          "A document or spreadsheet to record your work",
          "A small sample dataset or practice environment described in the task"
        ],
        "tools": [
          "Floor plan sketch",
          "Spreadsheet or simple coverage-planning tool"
        ],
        "steps": [
          "Estimate concurrent users and typical bandwidth needs using stated assumptions.",
          "Mark possible access-point locations and obstacles on the floor plan.",
          "Identify interference and coverage factors such as walls and neighbouring Wi-Fi.",
          "Propose a validation test using signal strength and real usage measurements."
        ],
        "produce": "A floor plan with proposed access points, assumptions and a capacity estimate.",
        "rubric": [
          {
            "c": "I completed the main task and included the requested evidence.",
            "two": "My deliverable contains each requested item and clearly shows the work I completed."
          },
          {
            "c": "My work is clear, organised and understandable.",
            "two": "The steps, labels and explanations are organised so another student can follow them."
          },
          {
            "c": "I checked realistic cases, risks or user needs.",
            "two": "I considered relevant edge cases, limitations or safety/privacy needs, not only the ideal situation."
          },
          {
            "c": "I explained my decisions and reviewed the result.",
            "two": "I gave a reason for important choices and identified at least one limitation or improvement."
          }
        ],
        "sample": [
          "State that bandwidth estimates are planning assumptions, not guaranteed performance.",
          "Walls, distance, interference and device capabilities affect Wi-Fi coverage.",
          "A site survey or measured test is needed before final installation."
        ],
        "reflection": "Which assumption has the biggest effect on your capacity estimate?"
      },
      {
        "id": "network-engineer-d2-07",
        "level": "advanced",
        "title": "Troubleshoot a multi-symptom network outage",
        "minutes": 90,
        "purpose": "Combine layered troubleshooting, evidence collection and a clear escalation report.",
        "scenario": "In a simulated lab, users report that one VLAN cannot reach an internal server, while another VLAN works. The server itself responds locally.",
        "materials": [
          "The scenario and instructions on this page",
          "A document or spreadsheet to record your work",
          "A small sample dataset or practice environment described in the task"
        ],
        "tools": [
          "Cisco Packet Tracer or lecturer-provided topology",
          "Troubleshooting checklist"
        ],
        "steps": [
          "Record the symptoms, affected users and time reported.",
          "Check physical/link status, VLAN membership, IP configuration and gateway settings.",
          "Trace the path toward the server and inspect relevant routing or access-control rules in the simulation.",
          "Test one change at a time, record before/after results and write an escalation summary if unresolved."
        ],
        "produce": "A fault-isolation log with topology, evidence, tested hypotheses and final status.",
        "rubric": [
          {
            "c": "I completed the main task and included the requested evidence.",
            "two": "My deliverable contains each requested item and clearly shows the work I completed."
          },
          {
            "c": "My work is clear, organised and understandable.",
            "two": "The steps, labels and explanations are organised so another student can follow them."
          },
          {
            "c": "I checked realistic cases, risks or user needs.",
            "two": "I considered relevant edge cases, limitations or safety/privacy needs, not only the ideal situation."
          },
          {
            "c": "I explained my decisions and reviewed the result.",
            "two": "I gave a reason for important choices and identified at least one limitation or improvement."
          }
        ],
        "sample": [
          "Do not make several configuration changes at once; it becomes difficult to identify the cause.",
          "A local server response does not prove that routing between VLANs works.",
          "Only change equipment in a lab or with explicit network-owner permission."
        ],
        "reflection": "How did you narrow the possible causes without guessing?"
      },
      {
        "id": "network-engineer-d2-08",
        "level": "advanced",
        "title": "Create a network monitoring and maintenance plan",
        "minutes": 90,
        "purpose": "Define what to monitor, how to respond and how to document network health.",
        "scenario": "A campus lab experiences intermittent slowdowns. The network team wants a simple monitoring and maintenance plan.",
        "materials": [
          "The scenario and instructions on this page",
          "A document or spreadsheet to record your work",
          "A small sample dataset or practice environment described in the task"
        ],
        "tools": [
          "Spreadsheet or report document",
          "Optional: approved lab monitoring dashboard"
        ],
        "steps": [
          "Choose useful indicators such as interface status, latency, packet loss, utilisation and device availability.",
          "Set a baseline and propose thresholds that trigger investigation.",
          "Define a response checklist and escalation owner for each alert.",
          "Plan routine checks, configuration backups and a review of false alarms."
        ],
        "produce": "A monitoring plan with indicators, thresholds, response actions and maintenance schedule.",
        "rubric": [
          {
            "c": "I completed the main task and included the requested evidence.",
            "two": "My deliverable contains each requested item and clearly shows the work I completed."
          },
          {
            "c": "My work is clear, organised and understandable.",
            "two": "The steps, labels and explanations are organised so another student can follow them."
          },
          {
            "c": "I checked realistic cases, risks or user needs.",
            "two": "I considered relevant edge cases, limitations or safety/privacy needs, not only the ideal situation."
          },
          {
            "c": "I explained my decisions and reviewed the result.",
            "two": "I gave a reason for important choices and identified at least one limitation or improvement."
          }
        ],
        "sample": [
          "Thresholds should be based on a baseline and service needs, not arbitrary numbers.",
          "Monitoring should avoid collecting unnecessary user content.",
          "A single alert is a signal to investigate, not proof of the root cause."
        ],
        "reflection": "How will the team know whether an alert is useful or creating too many false alarms?"
      }
    ]
  },
  "devops-engineer": {
    "title": "DevOps Engineer",
    "icon": "⚙️",
    "tasks": [
      {
        "id": "devops-engineer-d2-01",
        "level": "beginner",
        "title": "Map the steps from code to a running app",
        "minutes": 45,
        "purpose": "Understand the basic flow between development, testing and deployment.",
        "scenario": "A student team edits a small website and manually copies files to a server. They want a repeatable release process.",
        "materials": [
          "The scenario and instructions on this page",
          "A document or spreadsheet to record your work",
          "A small sample dataset or practice environment described in the task"
        ],
        "tools": [
          "Paper or diagrams.net",
          "A sample project folder"
        ],
        "steps": [
          "List the stages from code change to a user seeing the update.",
          "Add source control, review, automated checks and deployment to the flow.",
          "Mark where a failure should stop the process.",
          "Identify who approves a production release."
        ],
        "produce": "A simple CI/CD pipeline diagram and a short explanation of each stage.",
        "rubric": [
          {
            "c": "I completed the main task and included the requested evidence.",
            "two": "My deliverable contains each requested item and clearly shows the work I completed."
          },
          {
            "c": "My work is clear, organised and understandable.",
            "two": "The steps, labels and explanations are organised so another student can follow them."
          },
          {
            "c": "I checked realistic cases, risks or user needs.",
            "two": "I considered relevant edge cases, limitations or safety/privacy needs, not only the ideal situation."
          },
          {
            "c": "I explained my decisions and reviewed the result.",
            "two": "I gave a reason for important choices and identified at least one limitation or improvement."
          }
        ],
        "sample": [
          "CI means automatically integrating and checking changes frequently.",
          "CD can mean continuous delivery or continuous deployment; state which meaning your diagram uses.",
          "A failed quality check should prevent an unsafe release from proceeding."
        ],
        "reflection": "Which pipeline stage would provide the earliest useful warning about a mistake?"
      },
      {
        "id": "devops-engineer-d2-02",
        "level": "beginner",
        "title": "Practise essential Git teamwork",
        "minutes": 45,
        "purpose": "Use basic version control to save work and collaborate safely.",
        "scenario": "Two students are editing a small project. They need to track changes and avoid overwriting each other’s work.",
        "materials": [
          "The scenario and instructions on this page",
          "A document or spreadsheet to record your work",
          "A small sample dataset or practice environment described in the task"
        ],
        "tools": [
          "Git",
          "GitHub or a local Git repository",
          "VS Code or terminal"
        ],
        "steps": [
          "Create a repository and add a README file.",
          "Make a meaningful commit with a clear message.",
          "Create a branch for one small change and commit it separately.",
          "Merge the branch and describe how you would resolve a simple conflict."
        ],
        "produce": "A repository history showing commits, a branch and a merged change, plus a short explanation.",
        "rubric": [
          {
            "c": "I completed the main task and included the requested evidence.",
            "two": "My deliverable contains each requested item and clearly shows the work I completed."
          },
          {
            "c": "My work is clear, organised and understandable.",
            "two": "The steps, labels and explanations are organised so another student can follow them."
          },
          {
            "c": "I checked realistic cases, risks or user needs.",
            "two": "I considered relevant edge cases, limitations or safety/privacy needs, not only the ideal situation."
          },
          {
            "c": "I explained my decisions and reviewed the result.",
            "two": "I gave a reason for important choices and identified at least one limitation or improvement."
          }
        ],
        "sample": [
          "A commit records a snapshot; it is not the same as uploading every file automatically.",
          "Use descriptive commit messages that explain the change.",
          "Never commit passwords, API keys or private configuration files."
        ],
        "reflection": "How did using a branch reduce the risk of interfering with the main version?"
      },
      {
        "id": "devops-engineer-d2-03",
        "level": "basic",
        "title": "Write a repeatable application setup guide",
        "minutes": 60,
        "purpose": "Make a project easier for another developer to run consistently.",
        "scenario": "A new team member clones a student web application but does not know which tools, dependencies or commands are required.",
        "materials": [
          "The scenario and instructions on this page",
          "A document or spreadsheet to record your work",
          "A small sample dataset or practice environment described in the task"
        ],
        "tools": [
          "A small sample project",
          "README.md",
          "Git"
        ],
        "steps": [
          "List prerequisites and supported versions.",
          "Document how to install dependencies and configure environment variables safely.",
          "Write the exact commands to run tests and start the application.",
          "Ask a classmate to follow the guide and record any missing step."
        ],
        "produce": "A README setup guide tested by another person, with secrets excluded.",
        "rubric": [
          {
            "c": "I completed the main task and included the requested evidence.",
            "two": "My deliverable contains each requested item and clearly shows the work I completed."
          },
          {
            "c": "My work is clear, organised and understandable.",
            "two": "The steps, labels and explanations are organised so another student can follow them."
          },
          {
            "c": "I checked realistic cases, risks or user needs.",
            "two": "I considered relevant edge cases, limitations or safety/privacy needs, not only the ideal situation."
          },
          {
            "c": "I explained my decisions and reviewed the result.",
            "two": "I gave a reason for important choices and identified at least one limitation or improvement."
          }
        ],
        "sample": [
          "Use placeholder values in example environment files; do not publish real credentials.",
          "Commands should match the actual project scripts.",
          "Record common setup errors and safe fixes."
        ],
        "reflection": "What did the other student find confusing that you had not noticed?"
      },
      {
        "id": "devops-engineer-d2-04",
        "level": "basic",
        "title": "Create a basic automated test workflow",
        "minutes": 60,
        "purpose": "Connect a small test command to an automated workflow.",
        "scenario": "A JavaScript project has a test command that runs a few unit tests. The team wants tests to run whenever code is pushed.",
        "materials": [
          "The scenario and instructions on this page",
          "A document or spreadsheet to record your work",
          "A small sample dataset or practice environment described in the task"
        ],
        "tools": [
          "GitHub repository",
          "GitHub Actions or an equivalent CI tool",
          "Node.js project with a test script"
        ],
        "steps": [
          "Confirm that the project tests run locally.",
          "Create a workflow file that checks out the repository and sets up the required runtime.",
          "Add dependency installation and the test command.",
          "Push a small change and inspect the workflow result; fix any failing step."
        ],
        "produce": "A workflow configuration file and a successful run or a clearly documented failure.",
        "rubric": [
          {
            "c": "I completed the main task and included the requested evidence.",
            "two": "My deliverable contains each requested item and clearly shows the work I completed."
          },
          {
            "c": "My work is clear, organised and understandable.",
            "two": "The steps, labels and explanations are organised so another student can follow them."
          },
          {
            "c": "I checked realistic cases, risks or user needs.",
            "two": "I considered relevant edge cases, limitations or safety/privacy needs, not only the ideal situation."
          },
          {
            "c": "I explained my decisions and reviewed the result.",
            "two": "I gave a reason for important choices and identified at least one limitation or improvement."
          }
        ],
        "sample": [
          "Use the runtime version supported by the project.",
          "A green workflow means the configured checks passed; it does not prove the whole application is bug-free.",
          "Do not put secrets directly into a workflow file."
        ],
        "reflection": "What should happen to a change when the automated tests fail?"
      },
      {
        "id": "devops-engineer-d2-05",
        "level": "intermediate",
        "title": "Package an application with Docker",
        "minutes": 75,
        "purpose": "Understand how a container image packages an application and its runtime needs.",
        "scenario": "A small Node.js web application works on one laptop but is difficult for teammates to run consistently. Create a simple container setup.",
        "materials": [
          "The scenario and instructions on this page",
          "A document or spreadsheet to record your work",
          "A small sample dataset or practice environment described in the task"
        ],
        "tools": [
          "Docker Desktop or Docker Engine",
          "A small Node.js practice project"
        ],
        "steps": [
          "Inspect the app start command and required port.",
          "Write a Dockerfile using an appropriate base image and working directory.",
          "Install dependencies and define the startup command.",
          "Build and run the image, then verify the app responds on the mapped port."
        ],
        "produce": "A Dockerfile, build/run commands and a short verification record.",
        "rubric": [
          {
            "c": "I completed the main task and included the requested evidence.",
            "two": "My deliverable contains each requested item and clearly shows the work I completed."
          },
          {
            "c": "My work is clear, organised and understandable.",
            "two": "The steps, labels and explanations are organised so another student can follow them."
          },
          {
            "c": "I checked realistic cases, risks or user needs.",
            "two": "I considered relevant edge cases, limitations or safety/privacy needs, not only the ideal situation."
          },
          {
            "c": "I explained my decisions and reviewed the result.",
            "two": "I gave a reason for important choices and identified at least one limitation or improvement."
          }
        ],
        "sample": [
          "Do not copy node_modules from a different operating system into the image.",
          "Use a suitable .dockerignore file to keep unnecessary files out of the build context.",
          "Do not bake credentials into the image."
        ],
        "reflection": "What problem did the container solve, and what does it not solve by itself?"
      },
      {
        "id": "devops-engineer-d2-06",
        "level": "intermediate",
        "title": "Add application logs and health checks",
        "minutes": 75,
        "purpose": "Make a service easier to observe and diagnose when something goes wrong.",
        "scenario": "A small web API sometimes stops responding. The team needs basic logs and a health endpoint for monitoring.",
        "materials": [
          "The scenario and instructions on this page",
          "A document or spreadsheet to record your work",
          "A small sample dataset or practice environment described in the task"
        ],
        "tools": [
          "A local practice application",
          "Text editor or IDE",
          "Optional: Docker"
        ],
        "steps": [
          "Identify important events to log, such as application start and request failures.",
          "Use clear timestamps and severity levels without logging passwords or personal data.",
          "Add a simple health endpoint that reports whether the app is running.",
          "Test normal requests and a simulated failure, then record what the logs reveal."
        ],
        "produce": "A code change or design showing structured logs, a health check and sample outputs.",
        "rubric": [
          {
            "c": "I completed the main task and included the requested evidence.",
            "two": "My deliverable contains each requested item and clearly shows the work I completed."
          },
          {
            "c": "My work is clear, organised and understandable.",
            "two": "The steps, labels and explanations are organised so another student can follow them."
          },
          {
            "c": "I checked realistic cases, risks or user needs.",
            "two": "I considered relevant edge cases, limitations or safety/privacy needs, not only the ideal situation."
          },
          {
            "c": "I explained my decisions and reviewed the result.",
            "two": "I gave a reason for important choices and identified at least one limitation or improvement."
          }
        ],
        "sample": [
          "Logs should help diagnosis while avoiding secrets and sensitive user content.",
          "A basic health endpoint may show process health but not prove every dependency is working.",
          "Use consistent severity levels such as info, warning and error."
        ],
        "reflection": "Which additional check would help determine whether the application can reach its database?"
      },
      {
        "id": "devops-engineer-d2-07",
        "level": "advanced",
        "title": "Plan a safe deployment and rollback",
        "minutes": 90,
        "purpose": "Design a controlled release with verification and a way to recover.",
        "scenario": "A student team must release a new version of a registration application. A previous release once caused users to lose access to the form.",
        "materials": [
          "The scenario and instructions on this page",
          "A document or spreadsheet to record your work",
          "A small sample dataset or practice environment described in the task"
        ],
        "tools": [
          "Deployment flow diagram",
          "Release checklist template",
          "A staging environment or a written simulation"
        ],
        "steps": [
          "Define pre-release checks, backup needs and who approves the release.",
          "Describe how the new version is deployed to staging and verified.",
          "Choose a deployment approach and explain how user impact is limited.",
          "Write rollback triggers, rollback steps and post-release checks."
        ],
        "produce": "A release plan with checklist, verification steps, rollback conditions and responsibilities.",
        "rubric": [
          {
            "c": "I completed the main task and included the requested evidence.",
            "two": "My deliverable contains each requested item and clearly shows the work I completed."
          },
          {
            "c": "My work is clear, organised and understandable.",
            "two": "The steps, labels and explanations are organised so another student can follow them."
          },
          {
            "c": "I checked realistic cases, risks or user needs.",
            "two": "I considered relevant edge cases, limitations or safety/privacy needs, not only the ideal situation."
          },
          {
            "c": "I explained my decisions and reviewed the result.",
            "two": "I gave a reason for important choices and identified at least one limitation or improvement."
          }
        ],
        "sample": [
          "A backup is useful only if restore steps have been tested.",
          "Define observable rollback triggers before deployment.",
          "A successful deployment command does not prove users can complete the main task."
        ],
        "reflection": "What signal would make you stop the release or roll back immediately?"
      },
      {
        "id": "devops-engineer-d2-08",
        "level": "advanced",
        "title": "Design a secure, observable CI/CD pipeline",
        "minutes": 90,
        "purpose": "Combine automation, security checks and operational visibility in a realistic pipeline design.",
        "scenario": "A team builds a web API and wants a pipeline that tests changes, checks dependencies, deploys safely and monitors the service.",
        "materials": [
          "The scenario and instructions on this page",
          "A document or spreadsheet to record your work",
          "A small sample dataset or practice environment described in the task"
        ],
        "tools": [
          "Diagram tool",
          "GitHub Actions or another CI/CD example",
          "Security and deployment checklist"
        ],
        "steps": [
          "Draw stages for source control, build, unit tests, dependency checks and approval.",
          "Show how secrets are stored and supplied without being committed to source code.",
          "Add a staging deployment, smoke test and production approval or controlled release.",
          "Include post-deployment monitoring, alert ownership and rollback path."
        ],
        "produce": "A pipeline architecture diagram, security notes and a release/rollback checklist.",
        "rubric": [
          {
            "c": "I completed the main task and included the requested evidence.",
            "two": "My deliverable contains each requested item and clearly shows the work I completed."
          },
          {
            "c": "My work is clear, organised and understandable.",
            "two": "The steps, labels and explanations are organised so another student can follow them."
          },
          {
            "c": "I checked realistic cases, risks or user needs.",
            "two": "I considered relevant edge cases, limitations or safety/privacy needs, not only the ideal situation."
          },
          {
            "c": "I explained my decisions and reviewed the result.",
            "two": "I gave a reason for important choices and identified at least one limitation or improvement."
          }
        ],
        "sample": [
          "Use least-privilege credentials and rotate secrets when exposure is suspected.",
          "Dependency scanning is one signal; teams still need to review findings and prioritise risk.",
          "Monitoring should connect alerts to an owner and an action."
        ],
        "reflection": "Which pipeline control most reduces the chance of an unsafe change reaching users, and what risk remains?"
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
