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
  var pending = {};

  function hasPreviewLocalSession() {
    try { return localStorage.getItem(PREVIEW_LOCAL_KEY) === "1"; } catch (e) { return false; }
  }

  function send(key, value, keepalive) {
    var headers = { "X-Requested-With": "SkillPath" };
    if (value === null) {
      return fetch("/api/data/" + encodeURIComponent(key), {
        method: "DELETE",
        credentials: "same-origin",
        headers: headers,
        keepalive: Boolean(keepalive)
      }).then(function (r) {
        return r.ok ? { ok: true, status: r.status } : r.json().catch(function () { return {}; }).then(function (d) { return { ok: false, status: r.status, error: d.error || "Could not sync changes." }; });
      });
    }
    headers["Content-Type"] = "application/json";
    var body = JSON.stringify({ value: value });
    return fetch("/api/data/" + encodeURIComponent(key), {
      method: "PUT",
      credentials: "same-origin",
      headers: headers,
      body: body,
      keepalive: Boolean(keepalive && body.length < 60000)
    }).then(function (r) {
      return r.ok ? { ok: true, status: r.status } : r.json().catch(function () { return {}; }).then(function (d) { return { ok: false, status: r.status, error: d.error || "Could not sync changes." }; });
    });
  }
  function queue(key, value) {                       // wait 600 ms so fast typing sends only the last value
    pending[key] = value;
    clearTimeout(timers[key]);
    timers[key] = setTimeout(function () {
      var v = pending[key];
      delete pending[key];
      delete timers[key];
      send(key, v, false).catch(function () {});
    }, 600);
  }
  window.skillpathFlushSync = function (key) {
    var keys = key ? [key] : Object.keys(pending);
    var jobs = keys.map(function (k) {
      if (!(k in pending)) return Promise.resolve({ ok: true, skipped: true });
      var v = pending[k];
      clearTimeout(timers[k]);
      delete timers[k];
      delete pending[k];
      return send(k, v, false).catch(function () { return { ok: false, offline: true }; });
    });
    return key ? (jobs[0] || Promise.resolve({ ok: true })) : Promise.all(jobs);
  };
  window.addEventListener("pagehide", function () {
    Object.keys(pending).forEach(function (k) {
      var v = pending[k];
      clearTimeout(timers[k]);
      delete timers[k];
      delete pending[k];
      try { send(k, v, true).catch(function () {}); } catch (e) {}
    });
  });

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
