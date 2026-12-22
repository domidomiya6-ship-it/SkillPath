/* ==========================================================
   SkillPath – shared data (Stage 2A-1)
   Lists that every career and every page share, plus small
   helper functions. Loaded with a normal <script> tag BEFORE
   data/career-data.js and before the page's own script:

     <script src="data/shared-data.js"></script>
     <script src="data/career-data.js"></script>
     <script src="careers.js"></script>

   Why plain .js and not .json: a .json file has to be loaded with
   fetch(), which does not work when a page is opened straight from
   the folder (file://). A .js file works everywhere, without a server.
   Later the back end can send the same objects from an API.
   ========================================================== */

var SkillPathData = {};

/* ---------- 1. Skill levels ----------
   SkillPath uses four levels. Every skill score and every required
   skill level is stored as ONE percentage (0-100). The level name is
   never stored separately; it is always worked out from the
   percentage with SkillPathData.levelFor(pct), so the two can never
   disagree.

     Level          Percentage range   Meaning
     Beginner       0 - 39             Just starting; needs guidance for simple tasks
     Basic          40 - 64            Knows the basics; can do simple tasks alone
     Intermediate   65 - 84            Can apply the skill in real projects
     Advanced       85 - 100           Confident with complex work; can help others

   Where the numbers come from: 40, 65 and 85 are the band limits the
   Results, Skill Gap and Recommendations pages already use, so no
   existing percentage moves to a different band. They are PLACEHOLDERS
   until your lecturer's final scoring rules are agreed; change them only
   here.

   Note: in Stage 2A-1 those three pages still SHOW their older labels
   (Beginner, Intermediate, Advanced, Expert) for the same ranges. They
   switch to these names when each page is rebuilt in a later stage. */
SkillPathData.levels = [
  { id: 1, name: "Beginner",     minPct: 0,  maxPct: 39,  meaning: "Just starting; needs guidance for simple tasks." },
  { id: 2, name: "Basic",        minPct: 40, maxPct: 64,  meaning: "Knows the basics; can do simple tasks alone." },
  { id: 3, name: "Intermediate", minPct: 65, maxPct: 84,  meaning: "Can apply the skill in real projects." },
  { id: 4, name: "Advanced",     minPct: 85, maxPct: 100, meaning: "Confident with complex work; can help others." }
];

/* ---------- 2. Skill areas ----------
   Every skill in SkillPath has one id from this list. Pages and
   careers refer to skills ONLY by these ids.
   group "core"   = the six general areas measured today (the ids match
                    skill-assessment.js).
   group "career" = career-specific areas (design, usability, data
                    analysis ...). Added in Stage 2A-2, so each career
                    can have its own relevant skills. */
SkillPathData.skillAreas = {
  programming: { name: "Programming", icon: "💻", group: "core" },
  web: { name: "Web Development", icon: "🌐", group: "core" },
  database: { name: "Database Management", icon: "🗄️", group: "core" },
  networking: { name: "Networking", icon: "📡", group: "core" },
  testing: { name: "Software Testing", icon: "🧪", group: "core" },
  problem: { name: "Problem Solving", icon: "🧩", group: "core" }
};

/* ---------- 3. Career interest areas ----------
   The seven areas of the career interest assessment (ids match
   interest-assessment.js). Each career names its main area. */
SkillPathData.interestAreas = {
  dev: { name: "Software Development", icon: "</>" },
  ui: { name: "User Interface Design", icon: "UI" },
  qa: { name: "Software Testing", icon: "QA" },
  data: { name: "Data Analysis", icon: "DA" },
  sec: { name: "Cybersecurity", icon: "CS" },
  net: { name: "Networking", icon: "NW" },
  cloud: { name: "Cloud and DevOps", icon: "DO" }
};

/* ---------- 4. The five skill discovery methods ----------
   How SkillPath will find out what a student can do. Each career has
   one list per method in career.discovery (empty until Stage 2A-2).
   The questions, tasks and scoring are built in later stages. */
SkillPathData.discoveryMethods = [
  { id: "selfAssessment",      name: "Self-Assessment",
    about: "The student rates their own level for each skill, using clear level descriptions." },
  { id: "practicalChallenges", name: "Practical Skill Challenges",
    about: "Short hands-on tasks that show what the student can actually do." },
  { id: "situationalTasks",    name: "Real-World Situational Tasks",
    about: "Workplace scenarios where the student chooses or explains what they would do." },
  { id: "projectEvidence",     name: "Previous Experience and Project Evidence",
    about: "Projects, courses, certificates and internships the student has already completed." },
  { id: "interestDiscovery",   name: "Interest and Work Preference Discovery",
    about: "What kind of work and work style the student enjoys." }
];

/* ---------- 5. Learning resources ----------
   Stored once. Careers and roadmap stages list these keys.
   Free, well-known sites; open each link once before submission. */
SkillPathData.resources = {
  fcc: {
    name: "freeCodeCamp",
    url: "https://www.freecodecamp.org",
    description: "Free, hands-on coding courses and projects."
  },
  mdn: {
    name: "MDN Web Docs",
    url: "https://developer.mozilla.org",
    description: "Trusted guides for HTML, CSS and JavaScript."
  },
  odin: {
    name: "The Odin Project",
    url: "https://www.theodinproject.com",
    description: "A free full-stack web development path."
  },
  cs50: {
    name: "Harvard CS50",
    url: "https://cs50.harvard.edu/x/",
    description: "A free introduction to computer science."
  },
  road: {
    name: "roadmap.sh",
    url: "https://roadmap.sh",
    description: "Step-by-step learning roadmaps for IT roles."
  },
  sql: { name: "SQLBolt", url: "https://sqlbolt.com", description: "Short interactive SQL lessons." },
  kag: {
    name: "Kaggle Learn",
    url: "https://www.kaggle.com/learn",
    description: "Free micro-courses in Python, SQL and data."
  },
  mot: {
    name: "Ministry of Testing",
    url: "https://www.ministryoftesting.com",
    description: "Articles and community for software testers."
  },
  nng: {
    name: "Nielsen Norman Group",
    url: "https://www.nngroup.com/articles/",
    description: "Research-based articles on usability and UX."
  },
  ixd: {
    name: "Interaction Design Foundation",
    url: "https://www.interaction-design.org",
    description: "Beginner design and UX learning material."
  },
  thm: { name: "TryHackMe", url: "https://tryhackme.com", description: "Guided, beginner-friendly security labs." },
  owasp: {
    name: "OWASP Top 10",
    url: "https://owasp.org/www-project-top-ten/",
    description: "The most common web security risks explained."
  },
  net: {
    name: "Cisco Networking Academy",
    url: "https://www.netacad.com",
    description: "Networking courses for beginners."
  },
  dock: {
    name: "Docker Get Started",
    url: "https://docs.docker.com/get-started/",
    description: "Official introduction to containers."
  }
};

/* ---------- 6. Roadmap stages ----------
   The three stages and the core topics every career currently shares.
   Each career adds one career-specific topic per stage (career.roadmap).
   Topic ids ("stage-position") are saved in the browser when a student
   ticks a topic, so NEVER change or reuse an id. */
SkillPathData.roadmapStages = [
  {
    name: "Beginner",
    icon: "🌱",
    goal: "Build the foundations you need before specialising.",
    coreTopics: [
      {
        id: "0-0",
        area: "programming",
        title: "Programming fundamentals: variables, loops and functions",
        hours: 20
      },
      { id: "0-1", area: "web", title: "HTML and CSS basics: pages and layout", hours: 15 },
      { id: "0-2", area: "database", title: "SQL basics: SELECT, INSERT, UPDATE and DELETE", hours: 10 },
      { id: "0-3", area: "testing", title: "Software testing basics: test cases and bug reports", hours: 6 },
      {
        id: "0-4",
        area: "networking",
        title: "Networking basics: IP addresses and how the internet works",
        hours: 8
      }
    ]
  },
  {
    name: "Intermediate",
    icon: "🚀",
    goal: "Apply the basics in projects and learn how real systems fit together.",
    coreTopics: [
      { id: "1-0", area: "programming", title: "Object-oriented programming and data structures", hours: 25 },
      { id: "1-1", area: "web", title: "JavaScript and responsive web design", hours: 20 },
      { id: "1-2", area: "database", title: "Database design, keys and joins", hours: 12 },
      { id: "1-3", area: "testing", title: "Test design and basic automation", hours: 8 },
      { id: "1-4", area: "networking", title: "TCP/IP, DNS and routing basics", hours: 10 }
    ]
  },
  {
    name: "Advanced",
    icon: "🏆",
    goal: "Go deeper, build a portfolio project and prepare for internships.",
    coreTopics: [
      { id: "2-0", area: "programming", title: "Algorithms and clean code practices", hours: 25 },
      { id: "2-1", area: "web", title: "Web APIs and a full project with a back end", hours: 25 },
      { id: "2-2", area: "database", title: "Query optimisation and transactions", hours: 10 },
      { id: "2-3", area: "testing", title: "Automated and API testing", hours: 12 },
      { id: "2-4", area: "networking", title: "Network security and troubleshooting", hours: 10 }
    ]
  }
];

/* ---------- 7. Helper functions ---------- */

/* Level object for a percentage, e.g. levelFor(80).name -> "Intermediate" */
SkillPathData.levelFor = function (pct) {
  var levels = SkillPathData.levels;
  for (var i = levels.length - 1; i >= 0; i--) {
    if (pct >= levels[i].minPct) return levels[i];
  }
  return levels[0];
};

/* One career by id, or null if the id is unknown */
SkillPathData.getCareer = function (id) {
  return Object.prototype.hasOwnProperty.call(SkillPathData.careers, id) ? SkillPathData.careers[id] : null;
};

/* All careers as an array, in the standard order */
SkillPathData.listCareers = function () {
  return Object.keys(SkillPathData.careers).map(function (id) { return SkillPathData.careers[id]; });
};

SkillPathData.getSkillArea = function (id) { return SkillPathData.skillAreas[id] || null; };
SkillPathData.getInterestArea = function (id) { return SkillPathData.interestAreas[id] || null; };
SkillPathData.getResource = function (key) { return SkillPathData.resources[key] || null; };

/* A career's full roadmap: shared core topics + its own topic for each stage.
   Topic order and ids are exactly the same as the original roadmap page. */
SkillPathData.buildRoadmap = function (careerId) {
  var c = SkillPathData.getCareer(careerId);
  if (!c) return [];
  return SkillPathData.roadmapStages.map(function (stage, si) {
    var own = c.roadmap.stages[si];
    var topics = stage.coreTopics.map(function (t) { return { id: t.id, area: t.area, title: t.title, hours: t.hours }; });
    topics.push({ id: own.careerTopic.id, area: "career", title: own.careerTopic.title, hours: own.careerTopic.hours });
    topics.forEach(function (t) { t.priority = c.roadmap.priorityAreas.indexOf(t.area) !== -1; });
    return {
      name: stage.name, icon: stage.icon, goal: stage.goal, topics: topics,
      hours: topics.reduce(function (sum, t) { return sum + t.hours; }, 0),
      resources: own.resources.map(SkillPathData.getResource)
    };
  });
};
