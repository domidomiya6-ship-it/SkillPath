/* SkillPath – Login page script (vanilla JavaScript)
   Validates the form, then logs in through the back end (/api/login). */
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("loginForm");
  const email = document.getElementById("email");
  const password = document.getElementById("password");
  const remember = document.getElementById("remember");
  const emailError = document.getElementById("emailError");
  const passwordError = document.getElementById("passwordError");
  const alertBox = document.getElementById("formAlert");
  const toggleBtn = document.getElementById("togglePass");

  const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const REMEMBER_KEY = "skillpath-remember-email";

  /* ---- Remember me: only the email is saved, never the password ---- */
  try {
    const saved = localStorage.getItem(REMEMBER_KEY);
    if (saved) { email.value = saved; remember.checked = true; }
  } catch (e) {}

  /* ---- Helpers ---- */
  function setState(input, errorEl, message) {
    errorEl.textContent = message;
    input.classList.toggle("invalid", Boolean(message));
    input.classList.toggle("valid", !message && input.value !== "");
    input.setAttribute("aria-invalid", message ? "true" : "false");
  }

  function validateEmail() {
    const value = email.value.trim();
    let msg = "";
    if (!value) msg = "Email address is required.";
    else if (!EMAIL_PATTERN.test(value)) msg = "Enter a valid email address, like name@example.com.";
    setState(email, emailError, msg);
    return !msg;
  }

  function validatePassword() {
    let msg = "";
    if (!password.value) msg = "Password is required.";
    setState(password, passwordError, msg);
    return !msg;
  }

  function showAlert(type, text) {
    alertBox.className = "form-alert " + type;
    alertBox.textContent = text;
    alertBox.hidden = false;
  }

  /* ---- Show / hide password ---- */
  toggleBtn.addEventListener("click", () => {
    const show = password.type === "password";
    password.type = show ? "text" : "password";
    toggleBtn.textContent = show ? "Hide" : "Show";
    toggleBtn.setAttribute("aria-label", show ? "Hide password" : "Show password");
    toggleBtn.setAttribute("aria-pressed", String(show));
    password.focus();
  });

  /* ---- Live feedback: validate after the user leaves a field, then as they fix it ---- */
  email.addEventListener("blur", validateEmail);
  password.addEventListener("blur", validatePassword);
  email.addEventListener("input", () => { if (email.classList.contains("invalid")) validateEmail(); });
  password.addEventListener("input", () => { if (password.classList.contains("invalid")) validatePassword(); });

  const PREVIEW_LOCAL_KEY = "skillpath-preview-local-session";
  let previewDemoEnabled = false;

  /* ---- Helper: save student store and confirm cookie works before opening dashboard ---- */
  async function finishLogin(data, btn) {
    Object.keys(localStorage).forEach(k => {
      if (/^skillpath[-:]/.test(k) && k !== "skillpath-theme" && k !== "skillpath-lang" && k.indexOf("skillpath-i18n-cache-") !== 0 && k !== REMEMBER_KEY && k !== PREVIEW_LOCAL_KEY) localStorage.removeItem(k);
    });
    Object.keys(data.store || {}).forEach(k => localStorage.setItem(k, data.store[k]));

    // Verify the session cookie was stored (prevents silent bounce-back in strict iframe browsers)
    try {
      const meRes = await fetch("/api/me", { credentials: "same-origin" });
      if (meRes.status === 401) {
        if (previewDemoEnabled) {
          // Only in preview memory mode (never on Vercel/production/Supabase): let the student browse
          // the dashboard with local browser storage while server routes remain strictly cookie-protected.
          try { localStorage.setItem(PREVIEW_LOCAL_KEY, "1"); } catch (e) {}
          showAlert("success", "Login successful (local preview mode). Taking you to your dashboard...");
          setTimeout(() => { window.location.href = "dashboard.html"; }, 500);
          return;
        }
        alertBox.className = "form-alert error";
        alertBox.textContent = "Login worked, but your browser blocked the session cookie in this view. Allow cookies or ";
        const openLink = document.createElement("a");
        openLink.href = window.location.href;
        openLink.target = "_blank";
        openLink.rel = "noopener noreferrer";
        openLink.className = "link";
        openLink.textContent = "open the app in a new tab";
        alertBox.appendChild(openLink);
        alertBox.appendChild(document.createTextNode("."));
        alertBox.hidden = false;
        if (btn) btn.disabled = false;
        return;
      }
      try { localStorage.removeItem(PREVIEW_LOCAL_KEY); } catch (e) {}
    } catch (err) {
      // Allow navigation if transient check fails
    }

    showAlert("success", "Login successful. Taking you to your dashboard...");
    setTimeout(() => { window.location.href = "dashboard.html"; }, 500);
  }

  /* ---- Preview-only demo button (shown only when backend allows memory demo mode) ---- */
  const demoWrap = document.getElementById("demoLoginWrap");
  const demoBtn = document.getElementById("demoLoginBtn");
  fetch("/api/auth-mode", { credentials: "same-origin" })
    .then(r => (r.ok ? r.json() : null))
    .then(mode => {
      previewDemoEnabled = Boolean(mode && mode.demoEnabled);
      if (previewDemoEnabled && demoWrap) demoWrap.hidden = false;
    })
    .catch(() => {});

  if (demoWrap && demoBtn) {
    demoBtn.addEventListener("click", async () => {
      alertBox.hidden = true;
      demoBtn.disabled = true;
      try {
        const res = await fetch("/api/demo-login", {
          method: "POST",
          credentials: "same-origin",
          headers: { "Content-Type": "application/json", "X-Requested-With": "SkillPath" }
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) {
          showAlert("error", data.error || "Could not start preview session.");
          demoBtn.disabled = false;
          return;
        }
        await finishLogin(data, demoBtn);
      } catch (err) {
        showAlert("error", "Cannot reach the server right now. Please refresh and try again.");
        demoBtn.disabled = false;
      }
    });
  }

  /* ---- Submit: real login through the back end (POST /api/login) ---- */
  form.addEventListener("submit", async e => {
    e.preventDefault();
    alertBox.hidden = true;

    const emailOk = validateEmail();
    const passOk = validatePassword();

    if (!emailOk || !passOk) {
      showAlert("error", "Please fix the highlighted fields and try again.");
      (emailOk ? password : email).focus();
      return;
    }

    try {
      if (remember.checked) localStorage.setItem(REMEMBER_KEY, email.value.trim());
      else localStorage.removeItem(REMEMBER_KEY);
    } catch (err) {}

    const btn = form.querySelector("button[type=submit]");
    if (btn) btn.disabled = true;
    try {
      const res = await fetch("/api/login", {
        method: "POST",
        credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.value.trim(), password: password.value })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        showAlert("error", data.error || "Login failed. Please try again.");
        if (btn) btn.disabled = false;
        return;
      }
      await finishLogin(data, btn);
    } catch (err) {
      showAlert("error", "Cannot reach the server right now. Please refresh and try again.");
      if (btn) btn.disabled = false;
    }
  });
});
