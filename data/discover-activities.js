/* SkillPath – Discover My Skills: general text for the page.
   STAGE A NOTE: the five career-specific activities now come from data/assignments-content.js
   (eight careers, shown through the career selector). The generic "methods" list below is no longer
   shown on the page. It is kept here, unchanged, as a reference copy.
   The "knowledge" block at the bottom (IT Knowledge Check, Q&A) IS still used. */
window.SkillPathDiscoverActivities = {
  methods: [
    {
      id: "self",
      title: "Self-Assessment",
      short: "Understand what you already know",
      note: "Reflect honestly on your current knowledge. This is not a test or a technical score.",
      activity: [
        "What do I know about IT?",
        "Think about the IT subjects you have studied or tried, such as programming, databases, web pages, networks or testing.",
        [
          "Write three IT topics you already know something about, and how confident you feel about each one (low, medium or high).",
          "Write one IT topic you want to improve."
        ],
        "A short list of what you know and one learning goal."
      ]
    },
    {
      id: "practical",
      title: "Practical Skill Challenge",
      short: "Try a small hands-on activity",
      note: "Create something small and keep your work as evidence.",
      activity: [
        "Do one small hands-on task",
        "Choose ONE task you can do now with a computer or on paper: write a few lines of code, design a small database table, sketch a simple web page, or write checks for a login form.",
        [
          "Do the task you chose. About 10 to 15 minutes is enough.",
          "Write what you did, which tool you used, and one problem you faced."
        ],
        "Your small piece of work (code, table, sketch or list) and a short note about how you did it."
      ]
    },
    {
      id: "situation",
      title: "Real-World Situational Task",
      short: "Solve a simple workplace problem",
      note: "Show how you think through a real situation. There is no single perfect answer.",
      activity: [
        "The website will not open",
        "A user says a website opens on their friend's laptop but not on their own laptop. You are asked to help.",
        [
          "Write the first three things you would check, in order.",
          "Explain why you would check each one first."
        ],
        "A short problem-solving plan with three steps and a reason for each."
      ]
    },
    {
      id: "experience",
      title: "Previous Experience and Projects",
      short: "Show what you have already done",
      note: "University and personal projects both count. You do not need professional experience.",
      activity: [
        "Describe one project or assignment",
        "Choose one university assignment, group project, course project or personal project that you remember well.",
        [
          "Write what the project was about and what YOU did in it.",
          "List the tools or technologies you used.",
          "Write one challenge you faced and how you handled it."
        ],
        "A short project summary of five or six sentences."
      ]
    },
    {
      id: "interest",
      title: "Interest and Work-Preference Discovery",
      short: "Discover what you enjoy",
      note: "Interests and preferences are not scores. They show what you may enjoy doing.",
      activity: [
        "What kind of IT work attracts me?",
        "Think about the IT activities you would enjoy doing every day.",
        [
          "Write the activities that interest you most, for example building apps, finding bugs, designing screens, analysing data, protecting systems, setting up networks or automating tasks.",
          "Write how you prefer to work (alone or in a team, creative or step by step) and what would motivate you most."
        ],
        "A short list of interests and a few sentences about your work style."
      ]
    }
  ],
  /* The sixth activity is different: it is the question-and-answer IT Knowledge Check. */
  knowledge: {
    id: "knowledge",
    title: "IT Knowledge Check",
    short: "Question and answer",
    note: "Answer short multiple-choice questions about IT fundamentals such as programming, web, databases, testing, networking and cybersecurity.",
    link: "skill-knowledge-check.html",
    linkText: "Start Question & Answer",
    extra: "This is an extra sixth activity. It does not replace or merge the five methods above."
  }
};
