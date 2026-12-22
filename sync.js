/* SkillPath - back-end sync (vanilla JavaScript)
   Add this script FIRST on every page a student uses after login.
   1) Checks the student is logged in (otherwise sends them to login.html).
   2) Whenever any page saves a "skillpath-..." value in localStorage, the same value
      is also saved to the database through the server. No other page needs changing. */
(function () {
  var PREVIEW_LOCAL_KEY = "skillpath-preview-local-session";
  var SKIP = { "skillpath-theme": 1, "skillpath-lang": 1, "skillpath-remember-email": 1, "skillpath-preview-local-session": 1 };
  var wanted = function (k) { return typeof k === "string" && /^skillpath[-:]/.test(k) && !SKIP[k] && k.indexOf("skillpath-i18n-cache-") !== 0; };
  var timers = {};

  function hasPreviewLocalSession() {
    try { return localStorage.getItem(PREVIEW_LOCAL_KEY) === "1"; } catch (e) { return false; }
  }

  function send(key, value) {
    var opts = { credentials: "same-origin", headers: { "Content-Type": "application/json" } };
    if (value === null) return fetch("/api/data/" + encodeURIComponent(key), { method: "DELETE", credentials: "same-origin" });
    return fetch("/api/data/" + encodeURIComponent(key), Object.assign({ method: "PUT", body: JSON.stringify({ value: value }) }, opts));
  }
  function queue(key, value) {                       // wait 600 ms so fast typing sends only the last value
    clearTimeout(timers[key]);
    timers[key] = setTimeout(function () { send(key, value).catch(function () {}); }, 600);
  }

  var _set = Storage.prototype.setItem, _remove = Storage.prototype.removeItem;
  Storage.prototype.setItem = function (k, v) {
    _set.apply(this, arguments);
    if (this === window.localStorage && wanted(k)) queue(k, String(v));
  };
  Storage.prototype.removeItem = function (k) {
    _remove.apply(this, arguments);
    if (this === window.localStorage && wanted(k)) queue(k, null);
  };

  // Login check (only skips bounce-back when backend explicitly allows preview memory demo AND user signed in)
  fetch("/api/me", { credentials: "same-origin" }).then(function (r) {
    if (r.ok) {
      try { _remove.call(localStorage, PREVIEW_LOCAL_KEY); } catch (e) {}
      return;
    }
    if (r.status === 401) {
      if (!hasPreviewLocalSession()) {
        window.location.href = "login.html";
        return;
      }
      fetch("/api/auth-mode", { credentials: "same-origin" }).then(function (mr) {
        return mr.ok ? mr.json() : null;
      }).then(function (mode) {
        if (!mode || !mode.demoEnabled) {
          try { _remove.call(localStorage, PREVIEW_LOCAL_KEY); } catch (e) {}
          window.location.href = "login.html";
        }
      }).catch(function () {
        window.location.href = "login.html";
      });
    }
  }).catch(function () { /* server off: pages still show saved browser data */ });

  // Logout (used by the Logout links / button): clears this browser and the login cookie
  window.skillpathLogout = function (e) {
    if (e && e.preventDefault) e.preventDefault();
    fetch("/api/logout", { method: "POST", credentials: "same-origin", headers: { "X-Requested-With": "SkillPath" } }).finally(function () {
      try { _remove.call(localStorage, PREVIEW_LOCAL_KEY); } catch (err) {}
      Object.keys(localStorage).filter(wanted).forEach(function (k) { _remove.call(localStorage, k); });
      window.location.href = "login.html";
    });
  };
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a[href=\"login.html\"], [data-logout]");
    if (a) window.skillpathLogout(e);
  });
})();
