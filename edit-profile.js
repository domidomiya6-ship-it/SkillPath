/* SkillPath – Edit profile (vanilla JavaScript). Frontend only: nothing is sent to a server.
   SAMPLE is example data. "Saved" details are kept in this browser (localStorage) so Reset has something to go back to. */

const SAMPLE = {
  fullName: "", studentId: "", email: "", phone: "",
  university: "University of Vavuniya", degree: "BSc in Information Technology", academicYear: "Year 1",
  faculty: "", department: "", enrolled: "", semester: "", graduation: "",
  skills: [{ name: "HTML & CSS", level: "Advanced" }, { name: "JavaScript", level: "Intermediate" }, { name: "SQL", level: "Intermediate" }, { name: "Python", level: "Beginner" }],
  interests: ["Software development", "UI/UX design"]
};
const DEGREES = ["BSc in Information Technology", "BSc in Computer Science", "BSc in Software Engineering", "BSc in Information Systems", "BSc in Data Science", "BSc in Cyber Security", "Other IT-related programme"];
const YEARS = ["Year 1", "Year 2", "Year 3", "Year 4"];
const INTERESTS = ["Software development", "UI/UX design", "Software testing", "Data analysis", "Cybersecurity", "Networking", "Cloud and DevOps"];
const SKILL_IDEAS = ["HTML & CSS", "JavaScript", "Python", "Java", "C#", "C++", "SQL", "Git and GitHub", "Node.js", "React", "Figma", "Networking basics", "Linux", "Manual testing", "Selenium"];
const LEVELS = ["Beginner", "Intermediate", "Advanced"];
const MAX_SKILLS = 12, MAX_INTERESTS = 5, MAX_PIC_INPUT = 20 * 1024 * 1024, MAX_PIC_DIM = 400, MAX_PIC_DATA_URL = 180000;
const STORE = "skillpath-sample-profile";

/* Resize and compress uploaded profile pictures so large phone photos save cleanly in localStorage and sync fast. */
function compressProfileImage(file) {
  return new Promise((resolve, reject) => {
    const objectUrl = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      try {
        URL.revokeObjectURL(objectUrl);
        let w = img.naturalWidth || img.width;
        let h = img.naturalHeight || img.height;
        if (!w || !h) { reject(new Error("Empty image")); return; }
        if (w > MAX_PIC_DIM || h > MAX_PIC_DIM) {
          const scale = Math.min(MAX_PIC_DIM / w, MAX_PIC_DIM / h);
          w = Math.max(1, Math.round(w * scale));
          h = Math.max(1, Math.round(h * scale));
        }
        const canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, w, h);
        const tryEncode = mime => {
          const qualities = [0.82, 0.72, 0.62, 0.5];
          let out = "";
          for (let i = 0; i < qualities.length; i++) {
            out = canvas.toDataURL(mime, qualities[i]);
            if (out.startsWith("data:" + mime) && out.length <= MAX_PIC_DATA_URL) return out;
          }
          return out.startsWith("data:" + mime) ? out : "";
        };
        const result = tryEncode("image/webp") || tryEncode("image/jpeg") || canvas.toDataURL("image/jpeg", 0.7);
        resolve(result);
      } catch (err) {
        reject(err);
      }
    };
    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error("Could not decode image"));
    };
    img.src = objectUrl;
  });
}

/* Pure validation: returns { field: message } (empty object = valid) */
function validateProfile(v) {
  const e = {}, t = s => String(s || "").trim();
  const name = t(v.fullName), id = t(v.studentId), mail = t(v.email), uni = t(v.university);
  if (!name) e.fullName = "Full name is required.";
  else if (name.length < 3) e.fullName = "Enter your full name (at least 3 characters).";
  else if (!/^[A-Za-z][A-Za-z .'\-]*$/.test(name)) e.fullName = "Use letters only (spaces, dots, hyphens and apostrophes are fine).";
  if (!id) e.studentId = "Student ID is required.";
  else if (!/^[A-Za-z0-9][A-Za-z0-9\/\-]{2,19}$/.test(id)) e.studentId = "Use 3 to 20 letters, numbers, / or - (no spaces).";
  if (!mail) e.email = "Email address is required.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(mail)) e.email = "Enter a valid email address, like name@university.ac.lk.";
  const phone = t(v.phone);
  if (phone && !/^\+?[0-9][0-9 ()-]{6,19}$/.test(phone)) e.phone = "Enter a valid phone number, or leave this optional field empty.";
  if (!uni) e.university = "University name is required.";
  else if (uni.length < 3) e.university = "Enter the full university name.";
  if (!v.degree) e.degree = "Please select your degree programme.";
  if (!v.academicYear) e.academicYear = "Please select your academic year.";
  if (v.skills.length > MAX_SKILLS) e.skills = `You can add up to ${MAX_SKILLS} skills.`;
  if (v.interests.length > MAX_INTERESTS) e.interests = `Choose no more than ${MAX_INTERESTS} interests.`;
  return e;
}

document.addEventListener("DOMContentLoaded", () => {
  const $ = id => document.getElementById(id);
  const clone = o => JSON.parse(JSON.stringify(o));
  const initials = n => (n.trim().split(/\s+/).map(w => w[0]).slice(0, 2).join("") || "?").toUpperCase();
  const FIELDS = ["fullName", "studentId", "email", "phone", "university", "degree", "academicYear", "faculty", "department", "enrolled", "semester", "graduation"];

  /* Saved data = what Reset returns to */
  let saved = clone(SAMPLE);
  let savedAvatar = null;
  try {
    const s = JSON.parse(localStorage.getItem(STORE) || "null");
    if (s && typeof s === "object") {
      FIELDS.forEach(f => { if (typeof s[f] === "string") saved[f] = s[f]; });
      if (Array.isArray(s.skills)) saved.skills = s.skills;
      if (Array.isArray(s.interests)) saved.interests = s.interests;
      if (typeof s.photo === "string" && /^data:image\//.test(s.photo)) savedAvatar = s.photo;
    }
  } catch (e) {}
  let skills = [], avatar = savedAvatar;

  /* ---- Build selects, chips, suggestions ---- */
  const opts = (list, ph) => `<option value="">${ph}</option>` + list.map(x => `<option>${x}</option>`).join("");
  $("degree").innerHTML = opts(DEGREES, "Select your programme");
  $("academicYear").innerHTML = opts(YEARS, "Select your year");
  $("interestChips").innerHTML = INTERESTS.map((n, i) => `<label for="int${i}"><input type="checkbox" id="int${i}" value="${n}"><span>${n}</span></label>`).join("");
  $("skillSuggest").innerHTML = SKILL_IDEAS.map(s => `<option value="${s}">`).join("");

  /* ---- Read / write the form ---- */
  const read = () => ({
    ...Object.fromEntries(FIELDS.map(f => [f, $(f).value])),
    skills: clone(skills),
    interests: [...document.querySelectorAll("#interestChips input:checked")].map(i => i.value)
  });
  const snapshot = v => JSON.stringify({ ...v, fullName: v.fullName.trim(), studentId: v.studentId.trim(), email: v.email.trim(), university: v.university.trim(), a: avatar });
  function fill(d, pic) {
    FIELDS.forEach(f => { $(f).value = d[f] || ""; });
    skills = clone(d.skills); avatar = pic;
    document.querySelectorAll("#interestChips input").forEach(i => { i.checked = d.interests.includes(i.value); });
    renderSkills(); renderPic(); clearErrors();
  }
  let baseline = "";
  const dirty = () => snapshot(read()) !== baseline;
  function markDirty() { $("dirtyNote").hidden = !dirty(); }

  /* ---- Picture ---- */
  function renderPic() {
    const name = $("fullName").value;
    $("picPreview").innerHTML = avatar ? `<img src="${avatar}" alt="Profile picture preview">` : `<span>${initials(name)}</span>`;
    $("topAv").innerHTML = avatar ? `<img src="${avatar}" alt="">` : initials(name);
    $("topName").textContent = name.trim() || "Student";
  }
  $("picInput").addEventListener("change", async e => {
    const f = e.target.files[0]; if (!f) return;
    $("picError").textContent = "";
    const okType = /^image\/(jpeg|jpg|png|webp|gif)$/i.test(f.type || "") || /\.(jpe?g|png|webp|gif)$/i.test(f.name || "");
    if (!okType) { $("picError").textContent = "Please choose a JPG, PNG or WebP image."; e.target.value = ""; return; }
    if (f.size > MAX_PIC_INPUT) { $("picError").textContent = "That image is larger than 20 MB. Choose a smaller one."; e.target.value = ""; return; }
    try {
      avatar = await compressProfileImage(f);
      renderPic();
      markDirty();
    } catch (err) {
      if (f.size <= 300 * 1024) {
        const r = new FileReader();
        r.onload = () => { avatar = r.result; renderPic(); markDirty(); };
        r.onerror = () => { $("picError").textContent = "Sorry, that image could not be read."; };
        r.readAsDataURL(f);
      } else {
        $("picError").textContent = "Sorry, that image could not be processed. Try a JPG or PNG photo.";
      }
    }
  });
  $("picRemove").addEventListener("click", () => { avatar = null; $("picInput").value = ""; $("picError").textContent = ""; renderPic(); markDirty(); });

  /* ---- Skills ---- */
  function renderSkills() {
    $("skillList").innerHTML = skills.length ? skills.map((s, i) => `<li><span class="nm"></span>
      <select data-lvl="${i}" aria-label="Level for ${s.name.replace(/"/g, "")}">${LEVELS.map(l => `<option${l === s.level ? " selected" : ""}>${l}</option>`).join("")}</select>
      <button type="button" class="rm" data-rm="${i}" aria-label="Remove skill">&times;</button></li>`).join("") : "";
    $("skillList").querySelectorAll(".nm").forEach((el, i) => { el.textContent = skills[i].name; });   // textContent keeps typed names safe
  }
  function addSkill() {
    const name = $("newSkill").value.trim().replace(/\s+/g, " "), err = $("skillsError");
    if (name.length < 2) { err.textContent = "Enter a skill name (at least 2 characters)."; return; }
    if (skills.some(s => s.name.toLowerCase() === name.toLowerCase())) { err.textContent = "That skill is already in your list."; return; }
    if (skills.length >= MAX_SKILLS) { err.textContent = `You can add up to ${MAX_SKILLS} skills.`; return; }
    skills.push({ name, level: $("newLevel").value }); $("newSkill").value = ""; err.textContent = ""; renderSkills(); markDirty();
  }
  $("addSkill").addEventListener("click", addSkill);
  $("newSkill").addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); addSkill(); } });
  $("skillList").addEventListener("click", e => { const b = e.target.closest("[data-rm]"); if (b) { skills.splice(Number(b.dataset.rm), 1); renderSkills(); markDirty(); } });
  $("skillList").addEventListener("change", e => { if (e.target.dataset.lvl) { skills[Number(e.target.dataset.lvl)].level = e.target.value; markDirty(); } });

  /* ---- Errors and messages ---- */
  function clearErrors() {
    [...FIELDS, "skills", "interests"].forEach(f => { $(f + "Error").textContent = ""; });
    FIELDS.forEach(f => { $(f).classList.remove("bad"); $(f).removeAttribute("aria-invalid"); });
    $("alertBox").hidden = true;
  }
  function showErrors(errs) {
    clearErrors();
    Object.entries(errs).forEach(([f, m]) => { $(f + "Error").textContent = m; if (FIELDS.includes(f)) { $(f).classList.add("bad"); $(f).setAttribute("aria-invalid", "true"); } });
  }
  function alertMsg(type, text) { const a = $("alertBox"); a.className = "alert " + type; a.textContent = text; a.hidden = false; a.scrollIntoView({ behavior: "smooth", block: "center" }); }

  /* Re-check a single field while the student edits */
  FIELDS.forEach(f => {
    const check = () => { const m = validateProfile(read())[f] || ""; $(f + "Error").textContent = m; $(f).classList.toggle("bad", Boolean(m)); if (f === "fullName") renderPic(); markDirty(); };
    $(f).addEventListener("blur", check);
    $(f).addEventListener($(f).tagName === "SELECT" ? "change" : "input", () => { if ($(f).classList.contains("bad") || f === "fullName") check(); else markDirty(); });
  });
  $("interestChips").addEventListener("change", () => { $("interestsError").textContent = validateProfile(read()).interests || ""; markDirty(); });

  /* ---- Save / reset / cancel ---- */
  $("profileForm").addEventListener("submit", e => {
    e.preventDefault();
    const v = read(), errs = validateProfile(v);
    if (Object.keys(errs).length) {
      showErrors(errs); alertMsg("error", "Your changes were not saved. Please fix the highlighted fields.");
      const first = FIELDS.find(f => errs[f]); (first ? $(first) : (errs.skills ? $("newSkill") : document.querySelector("#interestChips input"))).focus({ preventScroll: true });
      return;
    }
    FIELDS.forEach(f => { v[f] = v[f].trim(); });
    saved = v; savedAvatar = avatar;
    const toStore = avatar ? { ...v, photo: avatar } : { ...v };
    let saveOk = true;
    try { localStorage.setItem(STORE, JSON.stringify(toStore)); } catch (err) {
      saveOk = false;
      try { localStorage.setItem(STORE, JSON.stringify(v)); } catch (err2) {}
    }
    fill(v, avatar); baseline = snapshot(read()); markDirty();
    if (!saveOk) {
      alertMsg("error", "Profile details saved, but the picture was too large for browser storage.");
      return;
    }
    if (typeof window.skillpathFlushSync === "function") {
      window.skillpathFlushSync(STORE).then(res => {
        if (res && res.ok) alertMsg("success", "Changes saved to your account.");
        else if (res && res.offline) alertMsg("success", "Changes saved in this browser.");
        else alertMsg("error", (res && res.error) ? `Saved in this browser, but server sync failed: ${res.error}` : "Saved in this browser, but could not sync to your account.");
      });
    } else {
      alertMsg("success", "Changes saved in this browser.");
    }
  });
  $("resetBtn").addEventListener("click", () => { fill(saved, savedAvatar); baseline = snapshot(read()); markDirty(); alertMsg("success", "The form was reset to your last saved details."); });
  const dlg = $("discardDialog");
  $("cancelBtn").addEventListener("click", () => { if (dirty() && dlg.showModal) dlg.showModal(); else location.href = "profile.html"; });
  $("keepEditing").addEventListener("click", () => dlg.close());
  window.addEventListener("beforeunload", e => { if (dirty()) { e.preventDefault(); e.returnValue = ""; } });

  /* ---- Mobile menu and theme (same saved choice as the other pages) ---- */
  const side = $("sidebar"), ov = $("overlay"), mb = $("menuBtn");
  const setMenu = o => { side.classList.toggle("open", o); ov.classList.toggle("show", o); mb.setAttribute("aria-expanded", String(o)); mb.setAttribute("aria-label", o ? "Close menu" : "Open menu"); };
  mb.addEventListener("click", () => setMenu(!side.classList.contains("open")));
  ov.addEventListener("click", () => setMenu(false));
  document.addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });
  const tb = $("themeToggle");
  const themeLabel = () => { const d = document.documentElement.getAttribute("data-theme") === "dark"; tb.textContent = d ? "\u2600\uFE0F" : "\uD83C\uDF19"; tb.setAttribute("aria-label", d ? "Switch to light mode" : "Switch to dark mode"); };
  tb.addEventListener("click", () => { const n = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark"; document.documentElement.setAttribute("data-theme", n); try { localStorage.setItem("skillpath-theme", n); } catch (e) {} themeLabel(); });
  themeLabel();

  fill(saved, savedAvatar); baseline = snapshot(read());

  // Deep-link from Profile Completion directly to the matching field or section.
  const hashTargets = {
    "#fullName": "fullName",
    "#studentId": "studentId",
    "#email": "email",
    "#phone": "phone",
    "#university": "university",
    "#degree": "degree",
    "#academicYear": "academicYear",
    "#academicInfo": "faculty",
    "#faculty": "faculty",
    "#department": "department",
    "#enrolled": "enrolled",
    "#semester": "semester",
    "#graduation": "graduation",
    "#photo": "hPic",
    "#picInput": "hPic"
  };
  const targetId = hashTargets[location.hash];
  if (targetId && $(targetId)) {
    requestAnimationFrame(() => {
      const target = $(targetId);
      const scrollEl = location.hash === "#academicInfo" ? $("academicInfo") : target;
      scrollEl.scrollIntoView({ behavior: "smooth", block: "center" });
      if (target.matches("input, select, textarea")) target.focus({ preventScroll: true });
    });
  }
});
