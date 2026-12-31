/* SkillPath – Student Profile page script (vanilla JavaScript)
   Shared sidebar and theme logic are in student-shell.js */

/* ----------------------------------------------------------
   SAMPLE DATA – frontend demonstration only.
   Later this object will be replaced by data from the back end.
   ---------------------------------------------------------- */
const student = {
  photo: null,                                   // set when a picture is uploaded
  fullName: "",                                  // filled from registration (saved in this browser)
  studentId: "",
  email: "",
  university: "University of Vavuniya",
  degree: "",
  degreeShort: "",
  academicYear: "",
  phone: "",                                     // optional contact detail; not required for profile completion
  faculty: "",
  department: "",
  enrolled: "",
  semester: "",
  graduation: "",
  interests: [],                                 // filled from Find My Skills (careers the student has tried)
  skills: []                                     // filled from the IT Knowledge Check (labels, not scores)
};

const PROFILE_STORE = "skillpath-sample-profile";
const PROFILE_KEYS = ["photo", "phone", "fullName", "studentId", "email", "university", "degree", "academicYear", "faculty", "department", "enrolled", "semester", "graduation"];
const LEVEL_LABELS = ["", "Beginner", "Basic", "Intermediate", "Advanced", "Expert"];
const $ = id => document.getElementById(id);

function shortDegree(deg) {
  if (!deg) return "";
  return String(deg).replace(/^BSc in\s+/i, "BSc ");
}

function readSavedProfile() {
  try {
    const p = JSON.parse(localStorage.getItem(PROFILE_STORE) || "null");
    return p && typeof p === "object" ? p : {};
  } catch (e) {
    return {};
  }
}

try {
  const savedProfile = readSavedProfile();
  PROFILE_KEYS.forEach(k => { if (savedProfile[k]) student[k] = savedProfile[k]; });
  if (student.photo && !/^data:image\//.test(student.photo)) student.photo = null;
  student.degreeShort = shortDegree(student.degree);
} catch (e) { /* Keep defaults if storage is unavailable. */ }

/* ---- Interests and skills come from the student's own Find My Skills work (read from this browser) ---- */
(function loadDiscovery() {
  const C = window.SkillPathAssignmentContent, Q = window.SkillPathKnowledgeQuestions, E = window.SkillPathEvaluation;
  const read = (k, f) => { try { const v = JSON.parse(localStorage.getItem(k)); return v === null || v === undefined ? f : v; } catch (e) { return f; } };
  if (!C || !Q || !E) return;
  const store = read("skillpath-discover-careers-v1", {});
  Object.keys(C.careers).forEach(id => {
    const w = store && store[id] || {};
    if (Object.keys(w).some(m => w[m] && (w[m].done || (w[m].note && String(w[m].note).trim())))) student.interests.push(C.careers[id].title);
  });
  const areas = E.knowledgeByArea(Q, read("skillpath-it-knowledge-check-v1", {}));
  Object.values(areas).filter(a => a.answered).forEach(a => {
    const label = a.correct === a.answered ? "Demonstrated" : a.correct ? "Developing" : "Needs Practice";
    student.skills.push({ name: a.area, label, pct: label === "Demonstrated" ? 100 : label === "Developing" ? 60 : 30 });
  });
})();

/* ---- 1. Fill every element marked data-f="fieldName" ---- */
function renderFields() {
  document.querySelectorAll("[data-f]").forEach(el => {
    const value = student[el.dataset.f];
    if (value) {
      el.textContent = value;
      el.classList.remove("empty");
    } else {
      el.textContent = "Not added";
      el.classList.add("empty");
    }
  });
}

/* ---- 2. Profile picture (initials until a photo is chosen) ---- */
function renderAvatar() {
  [$("avatar"), $("chipAvatar")].forEach(el => {
    if (student.photo) {
      el.style.backgroundImage = `url("${student.photo}")`;
      el.textContent = "";
    } else {
      el.style.backgroundImage = "";
      el.textContent = SkillPath.initials(student.fullName || "Student");
    }
  });
}

/* ---- 3. Career interests and skills ---- */
function renderInterests() {
  const list = $("interestList");
  list.innerHTML = "";
  if (!student.interests.length) { list.innerHTML = '<li class="none">No careers tried yet</li>'; return; }
  student.interests.forEach(name => {
    const li = document.createElement("li");
    li.textContent = name;
    list.appendChild(li);
  });
}

function renderSkills() {
  const list = $("skillList");
  list.innerHTML = "";
  if (!student.skills.length) { list.innerHTML = '<li>Take the IT Knowledge Check in Find My Skills to see this.</li>'; return; }
  student.skills.forEach(skill => {
    const li = document.createElement("li");
    li.innerHTML = '<div class="skill-top"><span></span><span></span></div><div class="bar"><div class="bar-fill"></div></div>';
    const [nameEl, levelEl] = li.querySelectorAll(".skill-top span");
    nameEl.textContent = skill.name;
    levelEl.textContent = skill.label;
    li.querySelector(".bar").setAttribute("role", "img");
    li.querySelector(".bar").setAttribute("aria-label", `${skill.name}: ${skill.label}`);
    list.appendChild(li);
    // Set the width on the next frame so the bar animates
    requestAnimationFrame(() => {
      li.querySelector(".bar-fill").style.width = skill.pct + "%";
    });
  });
}

/* ---- 4. Profile completion (calculated from the data) ---- */
function renderCompletion() {
  const checks = [
    { done: !!student.fullName,                        text: "Add your full name",               href: "edit-profile.html#fullName" },
    { done: !!student.studentId,                       text: "Add your student ID",              href: "edit-profile.html#studentId" },
    { done: !!student.email,                           text: "Add your university email",        href: "edit-profile.html#email" },
    { done: !!student.university,                      text: "Add your university",              href: "edit-profile.html#university" },
    { done: !!student.degree,                          text: "Add your degree programme",        href: "edit-profile.html#degree" },
    { done: !!student.academicYear,                    text: "Add your academic year",           href: "edit-profile.html#academicYear" },
    { done: !!(student.faculty && student.department), text: "Complete your academic information", href: "edit-profile.html#academicInfo" },
    { done: !!student.photo,                           text: "Upload a profile picture",         action: "photo" },
    { done: student.interests.length > 0,              text: "Try a Find My Skills activity",    href: "discover-skills.html" },
    { done: student.skills.length > 0,                 text: "Take the IT Knowledge Check",      href: "skill-knowledge-check.html" }
  ];

  const done = checks.filter(c => c.done).length;
  const pct = Math.round(done / checks.length * 100);

  // Ring
  const C = 2 * Math.PI * 52;
  const fill = $("ringFill");
  fill.style.strokeDasharray = C;
  fill.style.strokeDashoffset = C * (1 - pct / 100);
  $("ringText").textContent = pct + "%";
  $("ring").setAttribute("aria-label", `Profile ${pct}% complete`);

  // Message and to-do list
  const todo = $("todoList");
  todo.innerHTML = "";
  const missing = checks.filter(c => !c.done);
  $("completionMsg").textContent = missing.length
    ? `${done} of ${checks.length} items complete.`
    : "Your profile is complete. Great work!";

  missing.forEach(item => {
    const li = document.createElement("li");
    if (item.action === "photo") {
      const b = document.createElement("button");
      b.type = "button";
      b.textContent = item.text;
      b.addEventListener("click", () => $("photoInput").click());
      li.appendChild(b);
    } else {
      const a = document.createElement("a");
      a.href = item.href || "edit-profile.html";
      a.textContent = item.text;
      li.appendChild(a);
    }
    todo.appendChild(li);
  });
}

/* ---- 5. Upload a profile picture (auto-resized and saved to browser + account) ---- */
function compressProfilePhoto(file) {
  return new Promise((resolve, reject) => {
    const objectUrl = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      try {
        URL.revokeObjectURL(objectUrl);
        let w = img.naturalWidth || img.width;
        let h = img.naturalHeight || img.height;
        if (!w || !h) { reject(new Error("Empty image")); return; }
        const maxDim = 400;
        if (w > maxDim || h > maxDim) {
          const scale = Math.min(maxDim / w, maxDim / h);
          w = Math.max(1, Math.round(w * scale));
          h = Math.max(1, Math.round(h * scale));
        }
        const canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        canvas.getContext("2d").drawImage(img, 0, 0, w, h);
        const tryEncode = mime => {
          const qualities = [0.82, 0.72, 0.62, 0.5];
          for (let i = 0; i < qualities.length; i++) {
            const out = canvas.toDataURL(mime, qualities[i]);
            if (out.startsWith("data:" + mime) && out.length <= 180000) return out;
          }
          return "";
        };
        resolve(tryEncode("image/webp") || tryEncode("image/jpeg") || canvas.toDataURL("image/jpeg", 0.7));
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

function setupPhotoUpload() {
  const input = $("photoInput");
  const msg = $("photoMsg");
  $("avatarBtn").addEventListener("click", () => input.click());

  input.addEventListener("change", async () => {
    const file = input.files[0];
    if (!file) return;
    const okType = /^image\//i.test(file.type || "") || /\.(jpe?g|png|webp|gif)$/i.test(file.name || "");
    if (!okType) { msg.textContent = "Please choose an image file."; input.value = ""; return; }
    if (file.size > 20 * 1024 * 1024) { msg.textContent = "Image must be smaller than 20 MB."; input.value = ""; return; }

    try {
      student.photo = await compressProfilePhoto(file);
    } catch (e) {
      msg.textContent = "Sorry, that image could not be processed. Try a JPG or PNG photo.";
      input.value = "";
      return;
    }

    let savedOk = false;
    try {
      const current = readSavedProfile();
      current.photo = student.photo;
      localStorage.setItem(PROFILE_STORE, JSON.stringify(current));
      savedOk = true;
    } catch (e) { savedOk = false; }

    renderAvatar();
    renderCompletion();
    if (!savedOk) {
      msg.textContent = "Preview updated (the image was too large to save in browser storage).";
      return;
    }
    if (typeof window.skillpathFlushSync === "function") {
      const res = await window.skillpathFlushSync(PROFILE_STORE);
      msg.textContent = res && res.ok
        ? "Profile picture updated and saved to your account."
        : "Profile picture updated and saved in this browser.";
    } else {
      msg.textContent = "Profile picture updated and saved in this browser.";
    }
  });
}

/* ---- Start ---- */
document.addEventListener("DOMContentLoaded", () => {
  renderFields();
  renderAvatar();
  renderInterests();
  renderSkills();
  renderCompletion();
  setupPhotoUpload();
});
