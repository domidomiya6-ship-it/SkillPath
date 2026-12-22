/* SkillPath – Registration page script (vanilla JavaScript)
   Validates the form, then sends it to the back end (/api/register). */
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("registerForm");
  const alertBox = document.getElementById("formAlert");
  const pass = document.getElementById("password");
  const confirm = document.getElementById("confirm");
  const terms = document.getElementById("terms");
  const bar = document.getElementById("strengthBar");
  const strengthText = document.getElementById("strengthText");

  const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const NAME_PATTERN = /^[A-Za-z][A-Za-z .'\-]*$/;
  const ID_PATTERN = /^[A-Za-z0-9][A-Za-z0-9\/\-]{2,19}$/;
  const HINT = "Use 8 or more characters with letters, numbers and symbols.";

  /* ---- Rules: each returns an error message, or "" when the value is fine ---- */
  const rules = {
    fullName(v) {
      v = v.trim();
      if (!v) return "Full name is required.";
      if (v.length < 3) return "Enter your full name (at least 3 characters).";
      if (!NAME_PATTERN.test(v)) return "Use letters only (spaces, dots, hyphens and apostrophes are fine).";
      return "";
    },
    studentId(v) {
      v = v.trim();
      if (!v) return "Student ID is required.";
      if (!ID_PATTERN.test(v)) return "Use 3 to 20 letters, numbers, / or - (no spaces).";
      return "";
    },
    email(v) {
      v = v.trim();
      if (!v) return "University email is required.";
      if (!EMAIL_PATTERN.test(v)) return "Enter a valid email address, like name@university.ac.lk.";
      return "";
    },
    university(v) {
      v = v.trim();
      if (!v) return "University name is required.";
      if (v.length < 3) return "Enter the full university name.";
      return "";
    },
    degree(v) { return v ? "" : "Please select your degree programme."; },
    academicYear(v) { return v ? "" : "Please select your academic year."; },
    password(v) {
      if (!v) return "Password is required.";
      if (v.length < 8) return "Password must be at least 8 characters.";
      if (!/[A-Za-z]/.test(v) || !/\d/.test(v)) return "Include at least one letter and one number.";
      return "";
    },
    confirm(v) {
      if (!v) return "Please confirm your password.";
      if (v !== pass.value) return "Passwords do not match.";
      return "";
    }
  };

  const fields = Object.keys(rules).map(id => document.getElementById(id));

  function setState(input, message) {
    document.getElementById(input.id + "Error").textContent = message;
    input.classList.toggle("invalid", Boolean(message));
    input.classList.toggle("valid", !message && input.value !== "");
    input.setAttribute("aria-invalid", message ? "true" : "false");
  }

  function validate(input) {
    const msg = rules[input.id](input.value);
    setState(input, msg);
    return !msg;
  }

  function validateTerms() {
    const msg = terms.checked ? "" : "You must agree to the Terms and Conditions.";
    document.getElementById("termsError").textContent = msg;
    terms.setAttribute("aria-invalid", msg ? "true" : "false");
    return !msg;
  }

  function showAlert(type, text) {
    alertBox.className = "form-alert " + type;
    alertBox.textContent = text;
    alertBox.hidden = false;
  }

  /* ---- Password strength: counts length and character types ---- */
  function updateStrength() {
    const v = pass.value;
    let score = 0;
    if (v.length >= 8) score++;
    if (v.length >= 12) score++;
    if (/[a-z]/.test(v) && /[A-Z]/.test(v)) score++;
    if (/\d/.test(v)) score++;
    if (/[^A-Za-z0-9]/.test(v)) score++;

    bar.className = "strength-bar";
    if (!v) { strengthText.textContent = HINT; return; }
    if (score <= 2) { bar.classList.add("weak"); strengthText.textContent = "Strength: Weak"; }
    else if (score <= 4) { bar.classList.add("medium"); strengthText.textContent = "Strength: Medium. Add more length or symbols to improve it."; }
    else { bar.classList.add("strong"); strengthText.textContent = "Strength: Strong"; }
  }

  /* ---- Show / hide password (both password fields) ---- */
  document.querySelectorAll(".toggle-pass").forEach(btn => {
    btn.addEventListener("click", () => {
      const input = document.getElementById(btn.dataset.target);
      const show = input.type === "password";
      input.type = show ? "text" : "password";
      btn.textContent = show ? "Hide" : "Show";
      btn.setAttribute("aria-label", show ? "Hide password" : "Show password");
      btn.setAttribute("aria-pressed", String(show));
      input.focus();
    });
  });

  /* ---- Live feedback: check on leaving a field, then re-check while fixing it ---- */
  fields.forEach(input => {
    input.addEventListener("blur", () => validate(input));
    const evt = input.tagName === "SELECT" ? "change" : "input";
    input.addEventListener(evt, () => {
      if (input.classList.contains("invalid") || input === pass) validate(input);
    });
  });

  pass.addEventListener("input", () => {
    updateStrength();
    if (confirm.value) validate(confirm);   // keep the match check in step
  });
  terms.addEventListener("change", validateTerms);

  /* ---- Submit: send the details to the back end (POST /api/register) ---- */
  form.addEventListener("submit", async e => {
    e.preventDefault();
    alertBox.hidden = true;

    let firstBad = null;
    fields.forEach(input => {
      if (!validate(input) && !firstBad) firstBad = input;
    });
    if (!validateTerms() && !firstBad) firstBad = terms;

    if (firstBad) {
      showAlert("error", "Please fix the highlighted fields and try again.");
      firstBad.focus();
      return;
    }

    const val = id => (document.getElementById(id) ? document.getElementById(id).value.trim() : "");
    const body = {
      fullName: val("fullName"), studentId: val("studentId"), email: val("email"),
      university: val("university"), degree: val("degree"), academicYear: val("academicYear"),
      password: pass.value
    };
    const btn = form.querySelector("button[type=submit]");
    if (btn) btn.disabled = true;
    try {
      const res = await fetch("/api/register", {
        method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body)
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        if (data.errors) Object.keys(data.errors).forEach(id => {
          const input = document.getElementById(id);
          if (input) setState(input, data.errors[id]);
        });
        showAlert("error", data.error || "Registration failed. Please try again.");
        if (btn) btn.disabled = false;
        return;
      }
      showAlert("success", "Account created! Taking you to the login page...");
      setTimeout(() => { window.location.href = "login.html"; }, 1500);
    } catch (err) {
      showAlert("error", "Cannot reach the server. Start it with: npm start (then open http://localhost:3000).");
      if (btn) btn.disabled = false;
    }
    alertBox.scrollIntoView({ behavior: "smooth", block: "center" });
  });
});
