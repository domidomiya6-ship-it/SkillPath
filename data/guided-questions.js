/* SkillPath – Initial Guided Questions (Stage B)
   Five simple questions. No technical knowledge is needed to answer them.
   They are NOT an exam. They only suggest which careers to TRY FIRST.

   How the rules work (easy to change):
   - Each answer lists the careers it points to ("careers").
   - Each chosen answer adds 1 point to every career it points to.
   - The careers with the most points (up to 3) are suggested, and the answers that caused
     the suggestion are shown as the reason.
   - "I am not sure" and "I have not tried any of these" add no points and never count against the student.
   - If there are no points at all, three beginner-friendly careers are suggested instead.
   Career ids are the same as in data/assignments-content.js. */
window.SkillPathGuided = {
  careerOrder: ["software-developer", "full-stack-developer", "qa-software-tester", "ui-ux-designer", "data-analyst", "cybersecurity-analyst", "network-engineer", "devops-engineer"],
  beginnerTrio: ["software-developer", "qa-software-tester", "data-analyst"],   // used when the student is unsure
  questions: [
    { id: "g1", text: "When you use a computer, which activities would you enjoy trying?", options: [
      { id: "create", label: "Creating something new", careers: ["software-developer", "full-stack-developer"] },
      { id: "solve", label: "Finding and solving problems", careers: ["qa-software-tester"] },
      { id: "design", label: "Designing something attractive", careers: ["ui-ux-designer"] },
      { id: "search", label: "Searching for information", careers: ["data-analyst"] },
      { id: "learn", label: "Learning how something works", careers: ["software-developer", "network-engineer"] },
      { id: "unsure", label: "I am not sure", careers: [], exclusive: true } ] },
    { id: "g2", text: "Imagine you are working on a university group project. Which task would you prefer to try?", options: [
      { id: "build", label: "Building the project", careers: ["software-developer", "full-stack-developer"] },
      { id: "check", label: "Checking whether everything works correctly", careers: ["qa-software-tester"] },
      { id: "look", label: "Designing how the project looks", careers: ["ui-ux-designer"] },
      { id: "collect", label: "Collecting and understanding information", careers: ["data-analyst"] },
      { id: "setup", label: "Setting up computers and solving technical problems", careers: ["network-engineer", "devops-engineer"] },
      { id: "organise", label: "Organising the project", careers: [] },
      { id: "unsure", label: "I am not sure", careers: [], exclusive: true } ] },
    { id: "g3", text: "When you use a mobile application or website, what do you usually notice?", options: [
      { id: "looks", label: "How the application looks", careers: ["ui-ux-designer"] },
      { id: "easy", label: "Whether it is easy to use", careers: ["ui-ux-designer"] },
      { id: "broken", label: "Whether something is not working correctly", careers: ["qa-software-tester"] },
      { id: "info", label: "What information it provides", careers: ["data-analyst"] },
      { id: "behind", label: "How it works behind the scenes", careers: ["software-developer", "full-stack-developer"] },
      { id: "protect", label: "How it protects information", careers: ["cybersecurity-analyst"] },
      { id: "unsure", label: "I am not sure", careers: [], exclusive: true } ] },
    { id: "g4", text: "Which activities would you like to experience?", options: [
      { id: "website", label: "Create a simple website or application", careers: ["software-developer", "full-stack-developer"] },
      { id: "test", label: "Test a website and find mistakes", careers: ["qa-software-tester"] },
      { id: "screen", label: "Design a mobile application screen", careers: ["ui-ux-designer"] },
      { id: "charts", label: "Work with information and create charts", careers: ["data-analyst"] },
      { id: "secure", label: "Learn how to protect computers and information", careers: ["cybersecurity-analyst"] },
      { id: "network", label: "Connect computers to a network", careers: ["network-engineer"] },
      { id: "deploy", label: "Manage and deploy software", careers: ["devops-engineer"] },
      { id: "unsure", label: "I am not sure", careers: [], exclusive: true } ] },
    { id: "g5", text: "Have you tried any technology-related activities before?", options: [
      { id: "built", label: "Created a website or application", careers: ["software-developer", "full-stack-developer"] },
      { id: "designed", label: "Designed a poster, logo or application screen", careers: ["ui-ux-designer"] },
      { id: "fixed", label: "Found and corrected mistakes in a project", careers: ["qa-software-tester"] },
      { id: "excel", label: "Worked with Excel, tables or charts", careers: ["data-analyst"] },
      { id: "installed", label: "Installed software or configured a computer", careers: ["network-engineer", "devops-engineer"] },
      { id: "uniproject", label: "Completed a university IT project", careers: [] },
      { id: "none", label: "I have not tried any of these", careers: [], exclusive: true },
      { id: "unsure", label: "I am not sure", careers: [], exclusive: true } ] }
  ]
};
