/* 员工通道 */
(function () {
  var login = document.getElementById("login-card");
  var dash = document.getElementById("dash");
  var err = document.getElementById("staff-err");
  var nameInput = document.getElementById("staff-name");
  var codeInput = document.getElementById("staff-code");
  var logout = document.getElementById("logout");

  if (location.search.indexOf("from=workbench") > -1 && MG.state.name && MG.state.codeOk && !MG.state.staffAuth) {
    MG.state.staffAuth = true;
    MG.save();
  }

  function render() {
    var on = !!MG.state.staffAuth;
    login.classList.toggle("on", !on);
    dash.classList.toggle("on", on);
    logout.style.display = on ? "" : "none";
    if (!on) {
      nameInput.value = MG.state.name || "";
      return;
    }
    document.getElementById("dash-name").textContent = MG.name();
    var p = MG.progress();
    document.getElementById("dash-a").textContent = p.act1.done + " / " + p.act1.total;
    document.getElementById("dash-c").textContent = p.act3.done + " / " + p.act3.total;
    document.getElementById("dash-b").textContent = "B " + p.act2.done + " / " + p.act2.total;
  }

  document.getElementById("staff-login").addEventListener("submit", function (ev) {
    ev.preventDefault();
    var name = (nameInput.value || "").trim();
    var code = (codeInput.value || "").replace(/[\s-]/g, "").toUpperCase();
    if (!name) { err.textContent = "请填写盘点人姓名。"; return; }
    if (code !== "YJ1019" && code !== "1019") {
      err.textContent = "现场口令不正确。口令在委托邮件正文里。";
      return;
    }
    MG.state.name = name;
    MG.state.codeOk = true;
    MG.state.staffAuth = true;
    MG.save();
    err.textContent = "";
    codeInput.value = "";
    render();
  });

  logout.addEventListener("click", function () {
    MG.state.staffAuth = false;
    MG.save();
    render();
  });

  render();
})();
