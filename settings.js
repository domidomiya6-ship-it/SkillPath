/* SkillPath – Settings (vanilla JavaScript). Frontend only: no real account changes are made.
   Notification and privacy choices are kept in this browser (localStorage) just so the preview remembers them. */

let ME = {};
try { ME = JSON.parse(localStorage.getItem("skillpath-sample-profile") || "null") || {}; } catch (e) { ME = {}; }
const NA = "Not added yet";
const ACCOUNT = { "Full name": ME.fullName || NA, "Student ID": ME.studentId || NA, "University": ME.university || NA, "Degree programme": ME.degree || NA, "Academic year": ME.academicYear || NA };
const EMAIL_INFO = { "Primary email": ME.email || NA, "Notification email": ME.email || NA };
const DEFAULTS = { emailNotif: true, learnRem: true, learnFreq: "weekly", assessRem: true, assessFreq: "monthly", advisor: false };
const STORE = "skillpath-sample-settings";

/* Pure password check: returns { field: message } (empty object = valid) */
function validatePasswordChange(cur, next, conf) {
  const e = {};
  if (!cur) e.curPw = "Enter your current password.";
  if (!next) e.newPw = "Enter a new password.";
  else if (next.length < 8) e.newPw = "The new password must be at least 8 characters.";
  else if (!/[A-Za-z]/.test(next) || !/\d/.test(next)) e.newPw = "Include at least one letter and one number.";
  else if (cur && next === cur) e.newPw = "The new password must be different from the current one.";
  if (!conf) e.confPw = "Confirm your new password.";
  else if (next && conf !== next) e.confPw = "The passwords do not match.";
  return e;
}
function passwordStrength(v) {
  let s = 0;
  if (v.length >= 8) s++; if (v.length >= 12) s++;
  if (/[a-z]/.test(v) && /[A-Z]/.test(v)) s++; if (/\d/.test(v)) s++; if (/[^A-Za-z0-9]/.test(v)) s++;
  return !v ? "" : s <= 2 ? "weak" : s <= 4 ? "medium" : "strong";
}

document.addEventListener("DOMContentLoaded", () => {
  const $ = id => document.getElementById(id);
  const HINT = "Use 8 or more characters with letters, numbers and symbols.";

  /* ---- Account information (read-only) ---- */
  const dl = obj => Object.keys(obj).map(k => `<div><dt></dt><dd></dd></div>`).join("");
  function fillDl(el, obj, badgeKey) {
    el.innerHTML = dl(obj);
    Object.entries(obj).forEach(([k, v], i) => {
      const row = el.children[i]; row.querySelector("dt").textContent = k; row.querySelector("dd").textContent = v;
      /* no "Verified" badge: nothing is verified in this preview */
    });
  }
  fillDl($("accInfo"), ACCOUNT); fillDl($("mailInfo"), EMAIL_INFO, "Primary email");

  /* ---- Messages ---- */
  const timers = {};
  function say(id, type, text) {
    const m = $(id); m.className = "msg " + type; m.textContent = text; m.hidden = false;
    clearTimeout(timers[id]); if (type !== "error") timers[id] = setTimeout(() => { m.hidden = true; }, 6000);
  }

  /* ---- Password form ---- */
  document.querySelectorAll(".pw-toggle").forEach(b => b.addEventListener("click", () => {
    const i = $(b.dataset.for), show = i.type === "password";
    i.type = show ? "text" : "password"; b.textContent = show ? "Hide" : "Show";
    b.setAttribute("aria-label", show ? "Hide password" : "Show password"); b.setAttribute("aria-pressed", String(show)); i.focus();
  }));
  const pwFields = ["curPw", "newPw", "confPw"];
  const check = () => validatePasswordChange($("curPw").value, $("newPw").value, $("confPw").value);
  function showPwErrors(errs, only) {
    pwFields.forEach(f => { if (only && f !== only) return; $(f + "Error").textContent = errs[f] || ""; $(f).classList.toggle("bad", Boolean(errs[f])); $(f).setAttribute("aria-invalid", errs[f] ? "true" : "false"); });
  }
  $("newPw").addEventListener("input", () => {
    const s = passwordStrength($("newPw").value), bar = $("strBar");
    bar.className = s; $("strText").textContent = !s ? HINT : s === "weak" ? "Strength: Weak" : s === "medium" ? "Strength: Medium. Add length or symbols to improve it." : "Strength: Strong";
    if ($("newPw").classList.contains("bad") || $("confPw").value) showPwErrors(check());
  });
  pwFields.forEach(f => {
    $(f).addEventListener("blur", () => { if ($(f).value || $(f).classList.contains("bad")) showPwErrors(check(), f); });
    $(f).addEventListener("input", () => { if ($(f).classList.contains("bad")) showPwErrors(check(), f); });
  });
  $("pwForm").addEventListener("submit", e => {
    e.preventDefault();
    const errs = check(); showPwErrors(errs);
    const first = pwFields.find(f => errs[f]);
    if (first) { say("pwMsg", "error", "Your password was not changed. Please fix the highlighted fields."); $(first).focus(); return; }
    $("pwForm").reset(); $("strBar").className = ""; $("strText").textContent = HINT; showPwErrors({});
    document.querySelectorAll(".pw-toggle").forEach(b => { $(b.dataset.for).type = "password"; b.textContent = "Show"; b.setAttribute("aria-pressed", "false"); });
    say("pwMsg", "success", "Password form accepted. This is a preview, so your real password was not changed.");
  });

  /* ---- Notification and privacy preferences ---- */
  let prefs = { ...DEFAULTS };
  try { const s = JSON.parse(localStorage.getItem(STORE)); if (s && typeof s === "object") prefs = { ...DEFAULTS, ...s }; } catch (e) {}
  const checks = ["emailNotif", "learnRem", "assessRem", "advisor"], selects = ["learnFreq", "assessFreq"];
  function applyPrefs() {
    checks.forEach(k => { $(k).checked = Boolean(prefs[k]); });
    selects.forEach(k => { $(k).value = prefs[k]; });
    const on = $("emailNotif").checked;
    ["learnRem", "assessRem"].forEach(k => { $(k).disabled = !on; $(k).closest(".set-row").classList.toggle("off", !on); });
    selects.forEach(k => { const r = k === "learnFreq" ? "learnRem" : "assessRem"; $(k).disabled = !on || !$(r).checked; });
  }
  function readPrefs() { checks.forEach(k => { prefs[k] = $(k).checked; }); selects.forEach(k => { prefs[k] = $(k).value; }); }
  function savePrefs(msgId, text) {
    readPrefs();
    try { localStorage.setItem(STORE, JSON.stringify(prefs)); } catch (e) { say(msgId, "error", "Your browser blocked saving, so these choices will not be remembered."); return; }
    say(msgId, "success", text);
  }
  [...checks, ...selects].forEach(k => $(k).addEventListener("change", () => { readPrefs(); applyPrefs(); }));
  $("saveNot").addEventListener("click", () => savePrefs("notMsg", "Notification preferences saved (preview only, no emails will be sent)."));
  $("savePriv").addEventListener("click", () => savePrefs("privMsg", "Privacy settings saved (preview only)."));
  applyPrefs();

  /* ---- Appearance (same saved choice and attribute as every other page) ---- */
  const html = document.documentElement;
  const current = () => (html.getAttribute("data-theme") === "dark" ? "dark" : "light");
  const tb = $("themeToggle");
  function syncTheme() {
    const t = current();
    document.querySelectorAll('input[name="theme"]').forEach(r => { r.checked = r.value === t; });
    tb.textContent = t === "dark" ? "\u2600\uFE0F" : "\uD83C\uDF19"; tb.setAttribute("aria-label", t === "dark" ? "Switch to light mode" : "Switch to dark mode");
  }
  function setTheme(t) { html.setAttribute("data-theme", t); try { localStorage.setItem("skillpath-theme", t); } catch (e) {} syncTheme(); }
  document.querySelectorAll('input[name="theme"]').forEach(r => r.addEventListener("change", () => setTheme(r.value)));
  tb.addEventListener("click", () => setTheme(current() === "dark" ? "light" : "dark"));
  syncTheme();

  /* ---- Logout and delete dialogs ---- */
  const lo = $("logoutDialog"), dd = $("deleteDialog"), conf = $("delConfirm"), go = $("delGo"), hint = $("delHint");
  const open = d => (d.showModal ? d.showModal() : null);
  const checkDeleteText = () => {
    const raw = conf.value.trim();
    const ok = raw.toUpperCase() === "DELETE";
    go.disabled = !ok;
    if (!hint) return;
    if (!raw) hint.textContent = "Type the word DELETE (not your email address).";
    else if (ok) hint.textContent = "Ready to permanently delete your account.";
    else hint.textContent = "Please type DELETE exactly to enable the Delete account button.";
  };
  $("logoutBtn").addEventListener("click", () => (lo.showModal ? lo.showModal() : (location.href = "login.html")));
  $("deleteBtn").addEventListener("click", () => { conf.value = ""; checkDeleteText(); open(dd); conf.focus(); });
  document.querySelectorAll("[data-close]").forEach(b => b.addEventListener("click", () => b.closest("dialog").close()));
  conf.addEventListener("input", checkDeleteText);
  go.addEventListener("click", async () => {
    if (conf.value.trim().toUpperCase() !== "DELETE") return;
    go.disabled = true;
    try {
      const r = await fetch("/api/account", {
        method: "DELETE",
        credentials: "same-origin",
        headers: { "X-Requested-With": "SkillPath" }
      });
      const data = await r.json().catch(() => ({}));
      if (!r.ok) {
        dd.close();
        say("delMsg", "error", data.error || "Could not delete the account. Please try again.");
        return;
      }
      dd.close();
      Object.keys(localStorage).forEach(k => { if (/^skillpath[-:]/.test(k) && k !== "skillpath-theme" && k !== "skillpath-lang" && k.indexOf("skillpath-i18n-cache-") !== 0) localStorage.removeItem(k); });
      location.href = "index.html";
    } catch (err) {
      dd.close();
      say("delMsg", "error", "Could not delete the account. Please try again.");
    }
  });

  /* ---- Mobile menu ---- */
  const side = $("sidebar"), ov = $("overlay"), mb = $("menuBtn");
  const setMenu = o => { side.classList.toggle("open", o); ov.classList.toggle("show", o); mb.setAttribute("aria-expanded", String(o)); mb.setAttribute("aria-label", o ? "Close menu" : "Open menu"); };
  mb.addEventListener("click", () => setMenu(!side.classList.contains("open")));
  ov.addEventListener("click", () => setMenu(false));
  document.addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });
});
