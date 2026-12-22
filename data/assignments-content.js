/* SkillPath simplified, career-specific assignment activities for all eight careers. */
(function (w) {
  const methods = [
    { id: "self", title: "Self-Assessment", short: "Understand what you already know", note: "Reflect honestly on your current knowledge. This is not a test or a technical score." },
    { id: "practical", title: "Practical Skill Challenge", short: "Try a small hands-on activity", note: "Create something small and keep your work as evidence." },
    { id: "situation", title: "Real-World Situation", short: "Think through a workplace problem", note: "Explain what you would do and why. There can be more than one reasonable approach." },
    { id: "experience", title: "Previous Experience and Projects", short: "Connect your past work to this career", note: "You can use a university assignment, personal project, club activity or explain what you would like to try. No previous project is required." },
    { id: "interest", title: "Interest and Work Preferences", short: "Discover the work you may enjoy", note: "Your preferences help with career exploration. They are not technical skills and do not affect your skill score." }
  ];
  const careers = {
    "qa-software-tester": { title:"QA / Software Tester", icon:"🧪", activities:[
      ["What do I know about testing?","Think about an app or website you use. What would you check before saying it works well?","Write three things you already know about testing and one thing you want to learn.","A short list of your current knowledge and one learning goal."],
      ["Test a simple login form","Imagine a login form with email, password and a Login button.","Write three checks: one successful login, one incorrect password and one empty-field check. Add the expected result for each.","Three simple test cases."],
      ["A checkout problem","A shopping website says an order was successful, but the order does not appear in Order History.","Describe how you would reproduce the problem and what information you would report to the developer.","A short defect report with steps and expected/actual result."],
      ["Connect a project to QA","Choose any website, app or university project you have used or created.","Name one part you would test, describe one possible problem and explain how you would check it. If you have no project, use a familiar public website.","A short project-testing example."],
      ["Would I enjoy QA work?","Consider finding defects, checking details, documenting results and communicating with developers.","Choose the activities you would enjoy most and least. Explain your choices in a few sentences.","A short interest reflection."]]},
    "software-developer": { title:"Software Developer", icon:"💻", activities:[
      ["Review my programming knowledge","Think about programming concepts you have studied, such as variables, conditions, loops and functions.","List the concepts you understand, the concepts you need to practise and one language you have used.","A simple programming self-review."],
      ["Build a small calculator","Create or plan a calculator that can add, subtract, multiply and divide two numbers.","Write the steps or code for one operation. Check what should happen if the user tries to divide by zero.","A small calculator program or pseudocode."],
      ["Fix a reported problem","A user says your application closes when they enter an empty name.","Explain how you would reproduce the issue, find the cause and prevent it from happening again.","A short debugging plan."],
      ["Show a project you have worked on","Choose a Java, C#, web or other programming assignment, or a personal project.","Explain what the project does, what part you worked on and one problem you solved. If you have no project, describe a small app you would like to build.","A short project summary or project idea."],
      ["Explore developer work","Think about coding new features, solving problems, debugging and working with a team.","Choose which activities interest you and which you would like to practise more.","A short work-preference reflection."]]},
    "full-stack-developer": { title:"Full Stack Developer", icon:"🌐", activities:[
      ["Review my web development knowledge","Think about HTML, CSS, JavaScript, browsers, servers and databases.","Mark the topics you know, the topics you have tried and the topics that are new to you.","A short web-development self-review."],
      ["Create a simple profile page","Plan or build a web page with a name, short introduction and skills section.","Use HTML for structure, CSS for appearance and JavaScript for one small interaction such as a button.","A simple profile page or screenshot."],
      ["A form does not save data","A registration form looks correct, but submitted information is not saved.","Explain what you would check in the browser, frontend code, server and database.","A short troubleshooting checklist."],
      ["Connect my project to full-stack work","Choose a website or application you have built or used.","Identify one frontend part, one backend part and any data the application needs. If you have no project, sketch a simple idea.","A small project breakdown."],
      ["Explore full-stack responsibilities","Consider designing screens, writing frontend code, building APIs and working with databases.","Choose the parts you would enjoy and one area you want to learn.","A short interest reflection."]]},
    "ui-ux-designer": { title:"UI/UX Designer", icon:"🎨", activities:[
      ["Review my design awareness","Think about an app or website that is easy or difficult to use.","Write what you like about its layout and identify one thing that could be easier for users.","A short design observation."],
      ["Improve one screen","Choose a login, registration or home screen.","Draw a simple improved layout on paper or create a basic wireframe. Focus on clear labels and easy navigation.","A wireframe or hand-drawn screen."],
      ["A user cannot find a button","A student visits a website but cannot find where to submit an application.","Explain how you would understand the user's problem and improve the screen.","A short user-centred design solution."],
      ["Show a design or creative project","Choose a Figma design, poster, presentation or university project.","Explain who it was for, what problem it addressed and one design decision you made. If none, describe a screen you would like to design.","A project example or design idea."],
      ["Explore design work","Consider researching users, creating layouts, choosing colours, prototyping and testing designs.","Choose the activities you enjoy and the ones you want to explore further.","A short interest reflection."]]},
    "data-analyst": { title:"Data Analyst", icon:"📊", activities:[
      ["Review my data knowledge","Think about tables, spreadsheets, charts, numbers and basic statistics.","List what you know and one data topic you would like to understand better.","A short data-skills self-review."],
      ["Explore a small dataset","Use a small table of five students and their marks, or create your own sample.","Find the highest mark, lowest mark and average. Present one result in a simple chart if possible.","Three findings and optionally one chart."],
      ["Investigate a drop in results","A lecturer notices that average student marks have decreased this semester.","List the data you would request, two comparisons you would make and one limitation to consider.","A short analysis plan."],
      ["Connect a project to data","Choose a spreadsheet, report, survey or university project involving information.","Explain what data you used, what you found and how the result helped someone. If none, suggest a dataset you would analyse.","A short data-project summary."],
      ["Explore analyst activities","Consider cleaning data, finding patterns, creating charts and explaining results.","Choose which activities interest you and what you would like to practise.","A short interest reflection."]]},
    "cybersecurity-analyst": { title:"Cybersecurity Analyst", icon:"🛡️", activities:[
      ["Review my security awareness","Think about passwords, phishing, software updates, privacy and safe browsing.","List three security practices you know and one topic you want to learn.","A short security-awareness review."],
      ["Check an account-safety checklist","Imagine you are helping a student secure an online account.","Create a checklist covering a strong unique password, multi-factor authentication, recovery details and phishing awareness.","A simple account-safety checklist."],
      ["Respond to a suspicious email","A student receives an unexpected email asking them to confirm their password through a link.","List warning signs and explain the safe steps the student should take. Do not open the link.","A short phishing-response plan."],
      ["Connect my experience to security","Choose a computing project or an example of how you protect information.","Explain what information needs protection, one possible risk and one suitable safeguard. If none, use a university portal as your example.","A short security example."],
      ["Explore cybersecurity work","Consider monitoring alerts, investigating incidents, checking risks and explaining safe practices.","Choose the activities you find interesting and one you want to learn more about.","A short interest reflection."]]},
    "network-engineer": { title:"Network Engineer", icon:"🌐", activities:[
      ["Review my networking knowledge","Think about routers, switches, IP addresses, Wi-Fi and network connections.","List the terms you can explain and one networking topic that is new to you.","A short networking self-review."],
      ["Draw a small network","Imagine a home or small office with a router, two computers, a printer and a phone.","Draw how the devices connect and label the router and internet connection.","A simple labelled network diagram."],
      ["An office has no internet","Several staff members report that they cannot access the internet, but their computers turn on normally.","Write three basic checks you would make before escalating the problem.","A short network troubleshooting checklist."],
      ["Connect my experience to networking","Choose a lab, computer setup or university network experience.","Describe the devices or connection involved and one issue you noticed or learned about. If none, use a home Wi-Fi setup.","A short networking experience summary."],
      ["Explore network engineering work","Consider configuring devices, troubleshooting connections, monitoring networks and documenting systems.","Choose the activities you would enjoy and one skill you want to practise.","A short interest reflection."]]},
    "devops-engineer": { title:"DevOps Engineer", icon:"⚙️", activities:[
      ["Review my DevOps awareness","Think about Git, Linux, testing, deployment, cloud services and automation.","List what you have heard of or tried and choose one topic to learn first.","A short DevOps self-review."],
      ["Plan a simple delivery workflow","Imagine a team updating a small website.","Write a simple sequence: save code in Git, review changes, run tests and publish the update.","A short delivery workflow diagram or list."],
      ["A deployment fails","A website worked on a developer's computer but shows an error after deployment.","List what you would check, such as logs, configuration, environment variables and recent changes.","A short deployment investigation checklist."],
      ["Connect my experience to DevOps","Choose a project where you used Git, shared code, tested software or published a website.","Explain how the team stored code, checked changes and delivered the project. If none, outline how you would do it.","A short workflow/project summary."],
      ["Explore DevOps work","Consider automation, collaboration, monitoring, deployment and solving infrastructure problems.","Choose which activities interest you and one area you want to explore.","A short interest reflection."] ]}
  };
  w.SkillPathAssignmentContent = { methods, careers };
})(window);
