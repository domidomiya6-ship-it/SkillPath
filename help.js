/* SkillPath – Help & Support (vanilla JavaScript). Frontend only: the contact form does not send anything.
   Guide and FAQ text lives in the GUIDES and FAQS lists below, so it is easy to edit. */

const GUIDES = [
  { id: "register", icon: "📝", title: "How to register", summary: "Create your student account.",
    steps: ["Choose Get Started on the home page to open the registration form.", "Enter your full name, student ID, university email, university name, degree programme and academic year.", "Create a password with at least 8 characters, including a letter and a number. The strength bar shows how strong it is, and Show lets you check what you typed.", "Type the password again in Confirm password. The two must match.", "Tick the Terms and Conditions box and choose Create Account.", "Go to the login page and sign in with your email and password."],
    tip: "Accounts are created and saved when the SkillPath server is running.", link: ["register.html", "Open registration"] },
  { id: "discover", icon: "✅", title: "How to find your skills", summary: "Try activities and see what your work shows.",
    steps: ["Open Find My Skills from the sidebar.", "Optional: answer the few simple starter questions. Choose \"I am not sure\" whenever you like.", "Choose any career area and try its five discovery activities. Your notes save automatically for each career.", "Try the IT Knowledge Check. It is not an exam, and skipping or being unsure never counts against you.", "Read \"What your work shows so far\" to see the Skill Evaluation and a suggested next step."],
    tip: "You can try as many careers as you like. Suggestions never limit your choice.", link: ["discover-skills.html", "Open Find My Skills"] },
  { id: "recommend", icon: "🧭", title: "How My Career Matches works", summary: "See why a career may suit you.",
    steps: ["Open My Career Matches from the sidebar.", "Careers to try first come from your starter answers, with the reason shown.", "Each of the eight careers shows what your own work says: Knowledge, Practical evidence and a next step.", "There are no match percentages. Every career stays open, whatever the result.", "Use Try activities, Career details or Roadmap on any career card to go further."],
    tip: "These labels come only from what you saved in this browser. They are guidance, not validated scores.", link: ["recommendations.html", "Open My Career Matches"] },
  { id: "roadmap", icon: "🗺️", title: "How to use the learning roadmap", summary: "Follow a plan from beginner to advanced.",
    steps: ["Choose your target career. The roadmap has three stages: Beginner, Intermediate and Advanced.", "Each stage lists topics with estimated hours and recommended resources. Topics marked Priority matter most for your career.", "Tick a topic when you finish it, or use Mark stage completed to finish a whole stage. Your progress bar updates straight away.", "The Next learning topic card always shows what to study next.", "Change Study time per week to see how long the roadmap might take at your pace."],
    tip: "Your ticks are saved in this browser, so you can leave and come back later.", link: ["roadmap.html", "Open learning roadmap"] }
];

const FAQS = [
  ["Who is SkillPath for?", "SkillPath is designed for IT undergraduates who want to discover their strengths and explore suitable IT careers. Lecturers and advisors may also use it to support students."],
  ["Do I have to finish every activity?", "No. Try as many or as few as you like, in any order. Skipping an activity or choosing \"I am not sure\" never counts against you."],
  ["Are the activities timed?", "No. Take as long as you need. Your notes save automatically in this browser."],
  ["Can I try an activity again?", "Yes. Open Find My Skills, choose the career, and change your notes or answers at any time. Your Skill Evaluation updates straight away."],
  ["Are the career suggestions guaranteed?", "No. They are guidance based on your answers. Use them to explore options, and talk to your lecturers or advisors before making big decisions."],
  ["Why do some pages show sample data?", "This is a frontend preview. Scores, recommendations and progress are example data until the back end and database are connected."],
  ["How do I change my profile details?", "Open My Profile and choose Edit Profile. You can update your name, email, skills, interests and profile picture."],
  ["How do I switch between light and dark mode?", "Use the moon or sun button in the top bar, or open Settings and choose Appearance. Your choice is remembered on every page."]
];

document.addEventListener("DOMContentLoaded", () => {
  const $ = id => document.getElementById(id);
  const CHEV = '<svg class="chev" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';

  /* ---- Render guides, cards and FAQs ---- */
  $("topicCards").innerHTML = GUIDES.map(g => `<button type="button" class="tcard" data-guide="${g.id}"><span class="ico" aria-hidden="true">${g.icon}</span><b>${g.title}</b><span class="d">${g.summary}</span></button>`).join("");
  $("guideList").innerHTML = GUIDES.map(g => `<div class="item" data-search="${(g.title + " " + g.summary + " " + g.steps.join(" ") + " " + g.tip).toLowerCase().replace(/"/g, "")}" id="guide-${g.id}">
    <h3 style="margin:0"><button type="button" class="q" aria-expanded="false" aria-controls="gp-${g.id}"><span class="ic" aria-hidden="true">${g.icon}</span><span class="t">${g.title}</span>${CHEV}</button></h3>
    <div class="a" id="gp-${g.id}" hidden><ol>${g.steps.map(s => `<li>${s}</li>`).join("")}</ol><p class="tip">${g.tip}</p><a class="go" href="${g.link[0]}">${g.link[1]} &rarr;</a></div></div>`).join("");
  $("faqList").innerHTML = FAQS.map(([q, a], i) => `<div class="item" data-search="${(q + " " + a).toLowerCase().replace(/"/g, "")}">
    <h3 style="margin:0"><button type="button" class="q" aria-expanded="false" aria-controls="fp-${i}"><span class="t">${q}</span>${CHEV}</button></h3>
    <div class="a" id="fp-${i}" hidden><p>${a}</p></div></div>`).join("");

  /* ---- Accordion behaviour ---- */
  function setItem(item, open) {
    item.classList.toggle("open", open);
    const b = item.querySelector(".q"); b.setAttribute("aria-expanded", String(open));
    item.querySelector(".a").hidden = !open;
  }
  document.querySelectorAll(".acc").forEach(acc => acc.addEventListener("click", e => {
    const b = e.target.closest(".q"); if (!b) return;
    const item = b.closest(".item"); setItem(item, !item.classList.contains("open")); updateToggleLabels();
  }));
  function updateToggleLabels() {
    document.querySelectorAll("[data-toggle-all]").forEach(btn => {
      const items = [...$(btn.dataset.toggleAll === "guides" ? "guideList" : "faqList").querySelectorAll(".item:not([hidden])")];
      btn.textContent = items.length && items.every(i => i.classList.contains("open")) ? "Collapse all" : "Expand all";
    });
  }
  document.querySelectorAll("[data-toggle-all]").forEach(btn => btn.addEventListener("click", () => {
    const items = [...$(btn.dataset.toggleAll === "guides" ? "guideList" : "faqList").querySelectorAll(".item:not([hidden])")];
    const open = !items.every(i => i.classList.contains("open")); items.forEach(i => setItem(i, open)); updateToggleLabels();
  }));
  $("topicCards").addEventListener("click", e => {
    const c = e.target.closest("[data-guide]"); if (!c) return;
    const item = $("guide-" + c.dataset.guide); setItem(item, true); updateToggleLabels();
    item.scrollIntoView({ behavior: "smooth", block: "start" }); item.querySelector(".q").focus({ preventScroll: true });
  });

  /* ---- Search: filters topic cards, guides and FAQs as you type ---- */
  const search = $("helpSearch");
  function runSearch() {
    const q = search.value.trim().toLowerCase(), words = q.split(/\s+/).filter(Boolean);
    const hit = text => words.every(w => text.includes(w));
    let shown = 0;
    document.querySelectorAll(".item").forEach(item => {
      const ok = !words.length || hit(item.dataset.search);
      item.hidden = !ok; if (ok && words.length) shown++;
      setItem(item, ok && words.length > 0);
    });
    document.querySelectorAll(".tcard").forEach((c, i) => { c.hidden = words.length > 0 && !hit((GUIDES[i].title + " " + GUIDES[i].summary).toLowerCase()); });
    $("topicsSection").hidden = words.length > 0 && [...document.querySelectorAll(".tcard")].every(c => c.hidden);
    $("guidesSection").hidden = words.length > 0 && !$("guideList").querySelector(".item:not([hidden])");
    $("faqSection").hidden = words.length > 0 && !$("faqList").querySelector(".item:not([hidden])");
    $("noResults").hidden = !words.length || shown > 0;
    $("searchCount").textContent = !words.length ? "" : shown ? `${shown} matching ${shown === 1 ? "answer" : "answers"} found.` : "No matches found.";
    updateToggleLabels();
  }
  search.addEventListener("input", runSearch);
  search.addEventListener("keydown", e => { if (e.key === "Escape") { search.value = ""; runSearch(); } });

  /* ---- Contact form (validation only) ---- */
  const FIELDS = ["cName", "cEmail", "cTopic", "cSubject", "cMessage"];
  function validate(v) {
    const e = {}, name = v.cName.trim(), subj = v.cSubject.trim(), msg = v.cMessage.trim();
    if (!name) e.cName = "Please enter your name."; else if (name.length < 3) e.cName = "Enter at least 3 characters.";
    if (!v.cEmail.trim()) e.cEmail = "Email address is required."; else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.cEmail.trim())) e.cEmail = "Enter a valid email address, like name@example.com.";
    if (!v.cTopic) e.cTopic = "Please choose a topic.";
    if (!subj) e.cSubject = "Please add a subject."; else if (subj.length < 5) e.cSubject = "The subject should be at least 5 characters.";
    if (!msg) e.cMessage = "Please write your message."; else if (msg.length < 20) e.cMessage = `Please write at least 20 characters (${msg.length} so far).`;
    return e;
  }
  const values = () => Object.fromEntries(FIELDS.map(f => [f, $(f).value]));
  function show(f, m) { $(f + "Error").textContent = m || ""; $(f).classList.toggle("bad", Boolean(m)); $(f).setAttribute("aria-invalid", m ? "true" : "false"); }
  FIELDS.forEach(f => {
    $(f).addEventListener("blur", () => { if ($(f).value || $(f).classList.contains("bad")) show(f, validate(values())[f]); });
    $(f).addEventListener($(f).tagName === "SELECT" ? "change" : "input", () => { if ($(f).classList.contains("bad")) show(f, validate(values())[f]); });
  });
  $("cMessage").addEventListener("input", () => { $("charCount").textContent = `${$("cMessage").value.length} / 1000`; });
  $("contactForm").addEventListener("submit", e => {
    e.preventDefault();
    const errs = validate(values()), box = $("formAlert");
    FIELDS.forEach(f => show(f, errs[f]));
    if (Object.keys(errs).length) {
      box.className = "alert error"; box.textContent = "Your message was not sent. Please fix the highlighted fields."; box.hidden = false;
      $(FIELDS.find(f => errs[f])).focus(); return;
    }
    const name = $("cName").value.trim().split(/\s+/)[0];
    $("contactForm").reset(); $("charCount").textContent = "0 / 1000"; FIELDS.forEach(f => show(f, ""));
    box.className = "alert success"; box.textContent = `Thanks, ${name}. Your message looks complete, but this is a preview, so nothing was sent.`; box.hidden = false;
  });

  /* ---- Mobile menu and theme (same saved choice as the other pages) ---- */
  const side = $("sidebar"), ov = $("overlay"), mb = $("menuBtn");
  const setMenu = o => { side.classList.toggle("open", o); ov.classList.toggle("show", o); mb.setAttribute("aria-expanded", String(o)); mb.setAttribute("aria-label", o ? "Close menu" : "Open menu"); };
  mb.addEventListener("click", () => setMenu(!side.classList.contains("open")));
  ov.addEventListener("click", () => setMenu(false));
  document.addEventListener("keydown", e => { if (e.key === "Escape" && document.activeElement !== search) setMenu(false); });
  const tb = $("themeToggle");
  const label = () => { const d = document.documentElement.getAttribute("data-theme") === "dark"; tb.textContent = d ? "\u2600\uFE0F" : "\uD83C\uDF19"; tb.setAttribute("aria-label", d ? "Switch to light mode" : "Switch to dark mode"); };
  tb.addEventListener("click", () => { const n = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark"; document.documentElement.setAttribute("data-theme", n); try { localStorage.setItem("skillpath-theme", n); } catch (e) {} label(); });
  label(); updateToggleLabels();
});
