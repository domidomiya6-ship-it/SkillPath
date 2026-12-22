/* SkillPath - fills the top-bar name chip from the details saved in this browser. */
(function () {
  try {
    var me = JSON.parse(localStorage.getItem("skillpath-sample-profile") || "null");
    if (!me) return;
    var a = document.getElementById("topAv"), n = document.getElementById("topName");
    if (a && me.photo && /^data:image\//.test(me.photo)) {
      a.innerHTML = "";
      var img = document.createElement("img");
      img.src = me.photo;
      img.alt = "";
      a.appendChild(img);
    } else if (a && me.fullName) {
      var ini = me.fullName.trim().split(/\s+/).slice(0, 2).map(function (w) { return w.charAt(0).toUpperCase(); }).join("");
      a.textContent = ini;
    }
    if (n && me.fullName) n.textContent = me.fullName.trim();
  } catch (e) { /* keep the default chip */ }
})();
