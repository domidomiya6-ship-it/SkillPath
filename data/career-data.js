/* ==========================================================
   SkillPath – career data (Stage 2A-1)
   ONE place for the information about the eight career paths.
   Every career uses exactly the same fields, in the same order.
   Loaded with a normal <script> tag AFTER data/shared-data.js.

   Field guide (ids in [square brackets] must exist in shared-data.js):
   id, title, category, icon, badge   names and icons shown on every page
                                      (badge = short text icon used on Recommendations)
   intro, overview, responsibilities  Career Details text
   technicalSkills, softSkills,       Career Details skill and tool chips
     languages, tools
   learningTopics, careerGrowth       Career Details lists
   relatedCareers                     other career ids
   resources                          [resources] keys for Career Details
   requiredSkills                     [skillAreas] + required percentage (0-100).
                                      This is the ONLY place required levels are stored.
                                      The level name (Beginner ... Advanced) is worked
                                      out from the percentage with SkillPathData.levelFor().
                                      Copied unchanged from the old Skill Gap page.
   careerSpecificSkills               EMPTY for now: career-specific skills (design,
                                      usability, data analysis ...) are added in Stage 2A-2
   interests.primary                  [interestAreas] id that fits this career
   interests.workActivities,          EMPTY for now (Stage 2A-2)
     interests.workPreferences
   discovery                          one list per skill discovery method
                                      [discoveryMethods]. EMPTY for now (Stage 2A-2):
                                      seeds only, the questions and scoring come later
   ai                                 AI skills and applications. EMPTY for now (2A-2).
                                      unlockAfter: AI topics come after the fundamentals
   projects                           project ideas. EMPTY for now (Stage 2A-2)
   roadmap.priorityAreas              [skillAreas] marked "Priority" on the roadmap
   roadmap.stages                     one entry per stage in SkillPathData.roadmapStages:
                                      the career-specific topic (its id is saved in the
                                      browser when ticked, so NEVER change ids) and
                                      [resources] keys for that stage
   pageText                           wording that is still different on two pages
                                      (Career Paths cards, Recommendations cards). Kept
                                      as it is so those pages do not change. It can be
                                      merged with intro/tools in a later stage.

   ALL TEXT IS GENERAL GUIDE INFORMATION AND SAMPLE CONTENT for the
   frontend preview, not official data. Check it with your lecturer.
   ========================================================== */

SkillPathData.careers = {
  "software-developer": {
    id: "software-developer",
    title: "Software Developer",
    category: "Development",
    icon: "💻",
    badge: "</>",
    intro: "Software developers design, write and maintain the programs people use every day.",
    overview: "You turn requirements into working software, from small tools to large systems. The work mixes problem solving, clean coding and teamwork, and it is a strong base for many other IT roles.",
    responsibilities: [
      "Write and maintain clean, readable code",
      "Turn requirements into features",
      "Debug problems and fix defects",
      "Review code and work with a team"
    ],
    technicalSkills: [
      "Programming fundamentals",
      "Data structures and algorithms",
      "Object-oriented design",
      "Databases and SQL",
      "Version control (Git)"
    ],
    softSkills: ["Problem solving", "Communication", "Teamwork", "Attention to detail"],
    languages: ["Java", "C#", "Python", "C++", "JavaScript"],
    tools: ["VS Code", "Git and GitHub", "IntelliJ IDEA", "Postman", "Docker"],
    learningTopics: ["Object-oriented programming", "Data structures", "Algorithms", "Databases and SQL", "Unit testing"],
    careerGrowth: ["Junior developer", "Software engineer", "Senior developer or tech lead"],
    relatedCareers: ["full-stack-developer", "devops-engineer", "qa-software-tester"],
    resources: ["cs50", "fcc", "road"],
    requiredSkills: [
      { area: "programming", pct: 80 },
      { area: "web", pct: 55 },
      { area: "database", pct: 60 },
      { area: "networking", pct: 40 },
      { area: "testing", pct: 60 },
      { area: "problem", pct: 80 }
    ],
    careerSpecificSkills: [],
    interests: { primary: "dev", workActivities: [], workPreferences: [] },
    discovery: {
      selfAssessment: [],
      practicalChallenges: [],
      situationalTasks: [],
      projectEvidence: [],
      interestDiscovery: []
    },
    ai: { skills: [], applications: [], unlockAfter: "fundamentals" },
    projects: [],
    roadmap: {
      priorityAreas: ["programming"],
      stages: [
        {
          careerTopic: { id: "0-5", title: "Git workflow and a small command-line app", hours: 10 },
          resources: ["cs50", "fcc"]
        },
        {
          careerTopic: { id: "1-5", title: "Design patterns and unit testing", hours: 15 },
          resources: ["road", "sql"]
        },
        {
          careerTopic: { id: "2-5", title: "Build and document a larger application", hours: 30 },
          resources: ["odin", "road"]
        }
      ]
    },
    pageText: {
      careersCard: {
        summary: "Designs, writes and maintains software applications, from desktop and mobile apps to back-end services.",
        skills: ["Programming (Java, C#, C++)", "Data structures", "Problem solving", "OOP"],
        tools: ["VS Code", "Git & GitHub", "IntelliJ IDEA", "Visual Studio"]
      },
      recommendationsCard: {
        summary: "Designs, writes and maintains the programs and applications that people use.",
        tools: "Java, C#, Python, Git"
      }
    }
  },
  "full-stack-developer": {
    id: "full-stack-developer",
    title: "Full Stack Developer",
    category: "Development",
    icon: "🌐",
    badge: "FS",
    intro: "Full stack developers build both the part of a website people see and the server and database behind it.",
    overview: "You work across the whole web application: pages, server logic, databases and deployment. It suits students who enjoy seeing a complete product come together.",
    responsibilities: [
      "Build responsive user interfaces",
      "Create server APIs and business logic",
      "Design and query databases",
      "Connect the front end to the back end"
    ],
    technicalSkills: [
      "HTML, CSS and JavaScript",
      "Node.js and Express",
      "REST APIs",
      "SQL databases (MySQL)",
      "Git and deployment basics"
    ],
    softSkills: ["Adaptability", "Time management", "Communication", "Curiosity"],
    languages: ["JavaScript", "TypeScript", "SQL", "Python", "PHP"],
    tools: ["VS Code", "Node.js", "MySQL", "Postman", "GitHub"],
    learningTopics: [
      "Responsive web design",
      "JavaScript in depth",
      "REST API design",
      "Database design",
      "Authentication basics"
    ],
    careerGrowth: ["Junior web developer", "Full stack developer", "Senior engineer or solutions architect"],
    relatedCareers: ["software-developer", "ui-ux-designer", "devops-engineer"],
    resources: ["odin", "mdn", "sql"],
    requiredSkills: [
      { area: "programming", pct: 70 },
      { area: "web", pct: 85 },
      { area: "database", pct: 70 },
      { area: "networking", pct: 45 },
      { area: "testing", pct: 55 },
      { area: "problem", pct: 70 }
    ],
    careerSpecificSkills: [],
    interests: { primary: "dev", workActivities: [], workPreferences: [] },
    discovery: {
      selfAssessment: [],
      practicalChallenges: [],
      situationalTasks: [],
      projectEvidence: [],
      interestDiscovery: []
    },
    ai: { skills: [], applications: [], unlockAfter: "fundamentals" },
    projects: [],
    roadmap: {
      priorityAreas: ["web", "database"],
      stages: [
        {
          careerTopic: { id: "0-5", title: "Git and the command line", hours: 8 },
          resources: ["fcc", "mdn"]
        },
        {
          careerTopic: { id: "1-5", title: "Node.js and Express basics", hours: 20 },
          resources: ["odin", "sql"]
        },
        {
          careerTopic: { id: "2-5", title: "Authentication, deployment and a portfolio project", hours: 30 },
          resources: ["odin", "dock"]
        }
      ]
    },
    pageText: {
      careersCard: {
        summary: "Builds both the user-facing side and the server side of web applications, including the database.",
        skills: ["HTML, CSS, JavaScript", "Node.js & Express", "SQL databases", "REST APIs", "Responsive design"],
        tools: ["VS Code", "Node.js", "MySQL", "Git & GitHub", "Postman"]
      },
      recommendationsCard: {
        summary: "Builds both the part of a website people see and the server and database behind it.",
        tools: "HTML, CSS, JavaScript, Node.js, SQL"
      }
    }
  },
  "qa-software-tester": {
    id: "qa-software-tester",
    title: "QA / Software Tester",
    category: "Quality",
    icon: "🧪",
    badge: "QA",
    intro: "QA engineers check that software works well and help the team find problems before users do.",
    overview: "You plan tests, run them by hand or with automation, and report defects clearly. Quality work needs a careful mind and a good understanding of how software is built.",
    responsibilities: [
      "Write test plans and test cases",
      "Run manual and automated tests",
      "Report and track defects",
      "Check that fixes really work"
    ],
    technicalSkills: ["Test design techniques", "Manual testing", "Test automation basics", "API testing", "Basic SQL"],
    softSkills: ["Attention to detail", "Critical thinking", "Clear written reports", "Patience"],
    languages: ["JavaScript", "Java", "Python"],
    tools: ["Selenium", "Cypress", "Postman", "Jira", "JMeter"],
    learningTopics: [
      "Software testing life cycle",
      "Test case design",
      "Bug reporting",
      "Automation basics",
      "Performance testing"
    ],
    careerGrowth: ["Junior QA tester", "QA automation engineer", "QA lead or test manager"],
    relatedCareers: ["software-developer", "devops-engineer", "full-stack-developer"],
    resources: ["mot", "fcc", "road"],
    requiredSkills: [
      { area: "programming", pct: 55 },
      { area: "web", pct: 60 },
      { area: "database", pct: 55 },
      { area: "networking", pct: 40 },
      { area: "testing", pct: 85 },
      { area: "problem", pct: 70 }
    ],
    careerSpecificSkills: [],
    interests: { primary: "qa", workActivities: [], workPreferences: [] },
    discovery: {
      selfAssessment: [],
      practicalChallenges: [],
      situationalTasks: [],
      projectEvidence: [],
      interestDiscovery: []
    },
    ai: { skills: [], applications: [], unlockAfter: "fundamentals" },
    projects: [],
    roadmap: {
      priorityAreas: ["testing"],
      stages: [
        {
          careerTopic: { id: "0-5", title: "Test planning and Jira basics", hours: 8 },
          resources: ["mot", "fcc"]
        },
        {
          careerTopic: { id: "1-5", title: "Selenium or Cypress basics", hours: 15 },
          resources: ["mot", "mdn"]
        },
        {
          careerTopic: { id: "2-5", title: "Test strategy and performance testing", hours: 20 },
          resources: ["mot", "road"]
        }
      ]
    },
    pageText: {
      careersCard: {
        summary: "Checks that software works as expected by planning tests, finding bugs and reporting them clearly.",
        skills: ["Test case design", "Bug reporting", "Attention to detail", "Basic SQL"],
        tools: ["Selenium", "Postman", "Jira", "JUnit"]
      },
      recommendationsCard: {
        summary: "Checks software for bugs and makes sure it works properly before it is released.",
        tools: "Test cases, bug trackers, Selenium"
      }
    }
  },
  "ui-ux-designer": {
    id: "ui-ux-designer",
    title: "UI/UX Designer",
    category: "Design",
    icon: "🎨",
    badge: "UX",
    intro: "UI/UX designers shape how software looks and how easy it is to use.",
    overview: "You research what users need, sketch ideas, build prototypes and test them. Good design connects creativity with evidence about real users.",
    responsibilities: [
      "Research user needs",
      "Create wireframes and prototypes",
      "Design clear, consistent interfaces",
      "Test designs with users and improve them"
    ],
    technicalSkills: [
      "User research",
      "Wireframing and prototyping",
      "Visual design",
      "Usability testing",
      "HTML and CSS basics"
    ],
    softSkills: ["Empathy", "Creativity", "Communication", "Openness to feedback"],
    languages: ["HTML", "CSS", "JavaScript (basics)"],
    tools: ["Figma", "Adobe XD", "Miro", "Maze", "Canva"],
    learningTopics: ["Human-computer interaction", "Design principles", "Accessibility", "Prototyping", "Usability testing"],
    careerGrowth: ["Junior UI/UX designer", "Product designer", "Lead designer or UX researcher"],
    relatedCareers: ["full-stack-developer", "software-developer", "data-analyst"],
    resources: ["nng", "ixd", "mdn"],
    requiredSkills: [
      { area: "programming", pct: 35 },
      { area: "web", pct: 75 },
      { area: "database", pct: 35 },
      { area: "networking", pct: 25 },
      { area: "testing", pct: 50 },
      { area: "problem", pct: 55 }
    ],
    careerSpecificSkills: [],
    interests: { primary: "ui", workActivities: [], workPreferences: [] },
    discovery: {
      selfAssessment: [],
      practicalChallenges: [],
      situationalTasks: [],
      projectEvidence: [],
      interestDiscovery: []
    },
    ai: { skills: [], applications: [], unlockAfter: "fundamentals" },
    projects: [],
    roadmap: {
      priorityAreas: ["web"],
      stages: [
        {
          careerTopic: { id: "0-5", title: "Design principles and Figma basics", hours: 12 },
          resources: ["ixd", "nng"]
        },
        {
          careerTopic: { id: "1-5", title: "Wireframes, prototypes and usability testing", hours: 20 },
          resources: ["nng", "mdn"]
        },
        {
          careerTopic: { id: "2-5", title: "Design system and portfolio case study", hours: 25 },
          resources: ["ixd", "road"]
        }
      ]
    },
    pageText: {
      careersCard: {
        summary: "Designs easy and pleasant digital products by researching users, sketching flows and building prototypes.",
        skills: ["User research", "Wireframing", "Prototyping", "Visual design", "HCI principles"],
        tools: ["Figma", "Adobe XD", "Miro", "Canva"]
      },
      recommendationsCard: {
        summary: "Designs how apps and websites look and feel so they are easy and pleasant to use.",
        tools: "Figma, wireframes, prototypes"
      }
    }
  },
  "data-analyst": {
    id: "data-analyst",
    title: "Data Analyst",
    category: "Data",
    icon: "📊",
    badge: "DA",
    intro: "Data analysts turn raw data into clear findings that help people make decisions.",
    overview: "You collect and clean data, look for patterns and explain them with charts and reports. It suits students who like numbers, questions and storytelling.",
    responsibilities: [
      "Collect and clean data",
      "Analyse data to find patterns",
      "Build charts and dashboards",
      "Explain findings to non-technical people"
    ],
    technicalSkills: ["SQL queries", "Spreadsheets", "Basic statistics", "Data visualisation", "Python for data"],
    softSkills: ["Curiosity", "Clear communication", "Critical thinking", "Storytelling"],
    languages: ["SQL", "Python", "R"],
    tools: ["Excel", "Power BI", "Tableau", "Jupyter Notebook", "MySQL"],
    learningTopics: ["SQL joins and aggregates", "Data cleaning", "Descriptive statistics", "Dashboards", "Python with pandas"],
    careerGrowth: ["Junior data analyst", "Data analyst or BI analyst", "Senior analyst or data scientist"],
    relatedCareers: ["software-developer", "ui-ux-designer", "cybersecurity-analyst"],
    resources: ["kag", "sql", "cs50"],
    requiredSkills: [
      { area: "programming", pct: 60 },
      { area: "web", pct: 40 },
      { area: "database", pct: 85 },
      { area: "networking", pct: 35 },
      { area: "testing", pct: 45 },
      { area: "problem", pct: 80 }
    ],
    careerSpecificSkills: [],
    interests: { primary: "data", workActivities: [], workPreferences: [] },
    discovery: {
      selfAssessment: [],
      practicalChallenges: [],
      situationalTasks: [],
      projectEvidence: [],
      interestDiscovery: []
    },
    ai: { skills: [], applications: [], unlockAfter: "fundamentals" },
    projects: [],
    roadmap: {
      priorityAreas: ["database", "programming"],
      stages: [
        {
          careerTopic: { id: "0-5", title: "Spreadsheets and Python basics for data", hours: 12 },
          resources: ["kag", "sql"]
        },
        {
          careerTopic: { id: "1-5", title: "Data cleaning and visualisation (Power BI or Tableau)", hours: 20 },
          resources: ["kag", "road"]
        },
        {
          careerTopic: { id: "2-5", title: "Statistics and an end-to-end analysis project", hours: 25 },
          resources: ["kag", "cs50"]
        }
      ]
    },
    pageText: {
      careersCard: {
        summary: "Collects and cleans data, finds patterns and presents the results so others can make decisions.",
        skills: ["SQL", "Statistics basics", "Data visualization", "Spreadsheets", "Python"],
        tools: ["Excel", "Power BI", "Tableau", "Python (pandas)"]
      },
      recommendationsCard: {
        summary: "Collects and studies data to find patterns that help people make decisions.",
        tools: "SQL, Excel, Python, Power BI"
      }
    }
  },
  "cybersecurity-analyst": {
    id: "cybersecurity-analyst",
    title: "Cybersecurity Analyst",
    category: "Security",
    icon: "🛡️",
    badge: "CS",
    intro: "Cybersecurity analysts protect systems and data from attacks and mistakes.",
    overview: "You watch for threats, find weaknesses and help organisations respond. It needs a solid grounding in networks and systems, plus a habit of thinking like an attacker.",
    responsibilities: [
      "Monitor systems for suspicious activity",
      "Find and report vulnerabilities",
      "Respond to security incidents",
      "Help teams follow secure practices"
    ],
    technicalSkills: [
      "Networking fundamentals",
      "Operating systems (Linux)",
      "Web application security",
      "Security monitoring",
      "Cryptography basics"
    ],
    softSkills: ["Integrity", "Analytical thinking", "Calm under pressure", "Continuous learning"],
    languages: ["Python", "Bash", "SQL"],
    tools: ["Wireshark", "Nmap", "Kali Linux", "Burp Suite", "Splunk"],
    learningTopics: [
      "Networking basics",
      "Linux command line",
      "Common web vulnerabilities",
      "Security tools",
      "Incident response"
    ],
    careerGrowth: ["Junior security analyst", "Security engineer", "Security architect or manager"],
    relatedCareers: ["network-engineer", "devops-engineer", "software-developer"],
    resources: ["thm", "owasp", "net"],
    requiredSkills: [
      { area: "programming", pct: 60 },
      { area: "web", pct: 50 },
      { area: "database", pct: 55 },
      { area: "networking", pct: 85 },
      { area: "testing", pct: 60 },
      { area: "problem", pct: 70 }
    ],
    careerSpecificSkills: [],
    interests: { primary: "sec", workActivities: [], workPreferences: [] },
    discovery: {
      selfAssessment: [],
      practicalChallenges: [],
      situationalTasks: [],
      projectEvidence: [],
      interestDiscovery: []
    },
    ai: { skills: [], applications: [], unlockAfter: "fundamentals" },
    projects: [],
    roadmap: {
      priorityAreas: ["networking"],
      stages: [
        {
          careerTopic: { id: "0-5", title: "Linux command line and security concepts", hours: 12 },
          resources: ["thm", "net"]
        },
        {
          careerTopic: { id: "1-5", title: "Security tools: Wireshark and Nmap", hours: 18 },
          resources: ["thm", "owasp"]
        },
        {
          careerTopic: { id: "2-5", title: "Vulnerability assessment and incident response", hours: 25 },
          resources: ["owasp", "road"]
        }
      ]
    },
    pageText: {
      careersCard: {
        summary: "Protects systems and data by monitoring for threats, finding weaknesses and helping fix them.",
        skills: ["Networking basics", "Security principles", "Linux", "Risk assessment"],
        tools: ["Wireshark", "Nmap", "Kali Linux", "Splunk"]
      },
      recommendationsCard: {
        summary: "Protects systems, networks and data from attacks and misuse.",
        tools: "Firewalls, Wireshark, Linux"
      }
    }
  },
  "network-engineer": {
    id: "network-engineer",
    title: "Network Engineer",
    category: "Infrastructure",
    icon: "📡",
    badge: "NW",
    intro: "Network engineers design, build and look after the networks that connect computers and services.",
    overview: "You set up routers, switches and wireless networks and keep them running and secure. It suits students who like how the internet works behind the scenes.",
    responsibilities: [
      "Configure routers and switches",
      "Monitor and troubleshoot networks",
      "Plan network layouts and addressing",
      "Apply network security settings"
    ],
    technicalSkills: [
      "TCP/IP and subnetting",
      "Routing and switching",
      "Network security basics",
      "Wireless networking",
      "Troubleshooting"
    ],
    softSkills: ["Patience", "Systematic problem solving", "Documentation", "Teamwork"],
    languages: ["Python", "Bash"],
    tools: ["Cisco Packet Tracer", "Wireshark", "GNS3", "PuTTY", "Nagios"],
    learningTopics: ["OSI and TCP/IP models", "IP addressing", "VLANs and routing", "Firewalls", "Network monitoring"],
    careerGrowth: ["Network technician", "Network engineer", "Senior network or cloud engineer"],
    relatedCareers: ["cybersecurity-analyst", "devops-engineer", "software-developer"],
    resources: ["net", "road", "thm"],
    requiredSkills: [
      { area: "programming", pct: 45 },
      { area: "web", pct: 30 },
      { area: "database", pct: 45 },
      { area: "networking", pct: 90 },
      { area: "testing", pct: 45 },
      { area: "problem", pct: 60 }
    ],
    careerSpecificSkills: [],
    interests: { primary: "net", workActivities: [], workPreferences: [] },
    discovery: {
      selfAssessment: [],
      practicalChallenges: [],
      situationalTasks: [],
      projectEvidence: [],
      interestDiscovery: []
    },
    ai: { skills: [], applications: [], unlockAfter: "fundamentals" },
    projects: [],
    roadmap: {
      priorityAreas: ["networking"],
      stages: [
        {
          careerTopic: { id: "0-5", title: "Cisco Packet Tracer basics", hours: 10 },
          resources: ["net", "cs50"]
        },
        {
          careerTopic: { id: "1-5", title: "VLANs, routing and wireless", hours: 20 },
          resources: ["net", "road"]
        },
        {
          careerTopic: { id: "2-5", title: "Network design project and monitoring", hours: 25 },
          resources: ["net", "thm"]
        }
      ]
    },
    pageText: {
      careersCard: {
        summary: "Plans, sets up and maintains the networks that connect computers, servers and services.",
        skills: ["TCP/IP", "Routing & switching", "Network security", "Troubleshooting"],
        tools: ["Cisco Packet Tracer", "Wireshark", "Cisco IOS", "PuTTY"]
      },
      recommendationsCard: {
        summary: "Plans, sets up and maintains the networks that connect computers and devices.",
        tools: "Routers, switches, Cisco Packet Tracer"
      }
    }
  },
  "devops-engineer": {
    id: "devops-engineer",
    title: "DevOps Engineer",
    category: "Infrastructure",
    icon: "⚙️",
    badge: "DO",
    intro: "DevOps engineers help teams build, test and release software quickly and reliably.",
    overview: "You automate how code is tested and deployed, and keep servers and cloud services healthy. It joins development and operations and often builds on experience in one of them.",
    responsibilities: [
      "Automate build, test and deploy steps",
      "Manage servers and cloud services",
      "Monitor application health",
      "Help developers release safely"
    ],
    technicalSkills: ["Linux", "CI/CD pipelines", "Containers", "Cloud basics", "Scripting and automation"],
    softSkills: ["Collaboration", "Ownership", "Problem solving", "Clear documentation"],
    languages: ["Bash", "Python", "YAML"],
    tools: ["Git", "Docker", "GitHub Actions", "Jenkins", "AWS or Azure"],
    learningTopics: ["Linux administration", "Git workflows", "CI/CD", "Containers with Docker", "Monitoring basics"],
    careerGrowth: ["Junior DevOps or systems engineer", "DevOps engineer", "Site reliability or cloud architect"],
    relatedCareers: ["software-developer", "network-engineer", "qa-software-tester"],
    resources: ["dock", "road", "fcc"],
    requiredSkills: [
      { area: "programming", pct: 65 },
      { area: "web", pct: 50 },
      { area: "database", pct: 60 },
      { area: "networking", pct: 75 },
      { area: "testing", pct: 65 },
      { area: "problem", pct: 70 }
    ],
    careerSpecificSkills: [],
    interests: { primary: "cloud", workActivities: [], workPreferences: [] },
    discovery: {
      selfAssessment: [],
      practicalChallenges: [],
      situationalTasks: [],
      projectEvidence: [],
      interestDiscovery: []
    },
    ai: { skills: [], applications: [], unlockAfter: "fundamentals" },
    projects: [],
    roadmap: {
      priorityAreas: ["networking", "testing"],
      stages: [
        {
          careerTopic: { id: "0-5", title: "Linux and Git workflows", hours: 12 },
          resources: ["fcc", "road"]
        },
        {
          careerTopic: { id: "1-5", title: "Docker and CI/CD pipelines", hours: 20 },
          resources: ["dock", "road"]
        },
        {
          careerTopic: { id: "2-5", title: "Cloud deployment and monitoring project", hours: 30 },
          resources: ["dock", "fcc"]
        }
      ]
    },
    pageText: {
      careersCard: {
        summary: "Connects development and operations by automating builds, testing, deployment and monitoring.",
        skills: ["Linux", "Scripting", "CI/CD", "Cloud basics", "Containers"],
        tools: ["Docker", "GitHub Actions", "Jenkins", "AWS or Azure"]
      },
      recommendationsCard: {
        summary: "Automates how software is built, tested and delivered, and keeps it running reliably.",
        tools: "Git, Docker, CI/CD pipelines, cloud platforms"
      }
    }
  }
};
