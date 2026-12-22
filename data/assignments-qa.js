/* Method 06 – Questions and Answers. Four short questions per career; each has an answer box and a "include" hint. */
(function (w) {
  const C = w.SkillPathAssignmentContent;
  C.methods.push({ id: "qa", title: "Questions and Answers", short: "Answer short questions in your own words", note: "Answer each question in two or three sentences. There is no pass or fail; the hint shows what a good answer usually includes." });
  C.qa = {
    "qa-software-tester": [
      ["What is the difference between a bug and a feature request?","Bug = behaviour that differs from the expected requirement; feature request = new behaviour not yet required."],
      ["What is a test case and what does it usually contain?","Title, steps, test data, expected result and actual result."],
      ["What is the difference between functional and non-functional testing?","Functional = what the system does; non-functional = how well (speed, usability, security)."],
      ["What would you write in a good bug report?","Title, steps to reproduce, expected vs actual result, environment and screenshot or log."]],
    "software-developer": [
      ["What is the difference between a variable and a constant?","A variable can change; a constant cannot after it is set."],
      ["Why do we use functions or methods?","Reuse, readability, easier testing and smaller pieces of logic."],
      ["What does debugging mean and how do you start?","Finding and fixing errors: reproduce, read the error message, isolate, fix, retest."],
      ["Why is version control (Git) useful?","History of changes, teamwork, branches and the ability to roll back."]],
    "full-stack-developer": [
      ["What is the difference between front end and back end?","Front end = what the user sees and uses; back end = server logic, database and APIs."],
      ["What is an API and why is it used?","A defined way for two programs to talk, such as the browser asking the server for data."],
      ["What is the difference between GET and POST requests?","GET reads data; POST sends data to create or process something."],
      ["Why should user input be validated on both client and server?","Client = quick feedback; server = real protection because the client can be bypassed."]],
    "ui-ux-designer": [
      ["What is the difference between UI and UX?","UI = how it looks (visual layout); UX = how it feels to use (flow, ease, usefulness)."],
      ["What is a wireframe and when do you use it?","A simple low-detail layout used early to plan structure before colours and styling."],
      ["Name two usability principles and explain one.","For example consistency, feedback, visibility, simplicity, accessibility."],
      ["How would you find out whether users understand your design?","Usability test with a few users, observe where they hesitate, ask questions, improve."]],
    "data-analyst": [
      ["What is the difference between data and information?","Data = raw facts; information = data that is organised so it can support a decision."],
      ["What does cleaning data mean? Give one example.","Fixing errors, duplicates, missing values or inconsistent formats."],
      ["When would you use a bar chart and when a line chart?","Bar = compare categories; line = show change over time."],
      ["What does a SQL SELECT query with WHERE do?","Reads rows from a table that match a condition."]],
    "cybersecurity-analyst": [
      ["What are confidentiality, integrity and availability?","The CIA triad: keep data private, keep it correct, keep it accessible."],
      ["What is phishing and how can a user spot it?","A fake message that tricks users; check sender, link address, urgency and spelling."],
      ["Why is a strong, unique password still not enough on its own?","Passwords leak or get guessed; multi-factor authentication adds another barrier."],
      ["What is the first thing to do when you suspect a security incident?","Report it, avoid changing evidence, contain the problem and follow the incident process."]],
    "network-engineer": [
      ["What is the difference between an IP address and a MAC address?","IP = logical address that can change; MAC = hardware address of a network card."],
      ["What does a router do compared with a switch?","Router connects different networks; switch connects devices inside one network."],
      ["What is DNS and why is it needed?","Translates names like example.com into IP addresses."],
      ["A user cannot reach a website. List the first checks you would make.","Cable or Wi-Fi, IP settings, ping gateway, ping an outside IP, DNS lookup."]],
    "devops-engineer": [
      ["What does CI/CD stand for and why is it useful?","Continuous Integration / Delivery: automatic build, test and release for faster, safer updates."],
      ["What is the difference between a development and a production environment?","Development = safe place to build and test; production = live system used by real users."],
      ["Why do teams read logs after a failed deployment?","Logs show the error, time and cause, so the problem can be found and fixed."],
      ["What does 'automation' mean in DevOps? Give one example.","Replacing repeated manual steps with scripts or pipelines, such as automatic tests on every commit."]]
  };
})(window);
