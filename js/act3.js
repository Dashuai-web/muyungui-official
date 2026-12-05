/* 第三幕：失物招领 */
(function () {
  if (!MG.requireName("")) return;

  var D = window.MG_DATA.act3.objects;
  var s = MG.state.act3;
  var cabinet = document.getElementById("cabinet");
  var modal = document.getElementById("modal");
  var toastEl = document.getElementById("toast");
  var toastTimer = null;
  var current = null;

  var ART = {
    watch: '<div class="watch-strap top"></div><div class="watch-dial"></div><div class="watch-strap bottom"></div>',
    invitation: '<div class="invite"><i></i><i></i><i></i><span>周砚 · 沈暮</span></div>',
    film: '<div class="film"><i></i><span>TAN / 36 EXP / 10-19</span></div>',
    menu: '<div class="menu-paper"><i></i><i></i><i></i><span>桂花糕</span></div>',
    tape: '<div class="tape"><i class="reel l"></i><i class="reel r"></i><span>总机 23:47</span></div>',
    tag: '<div class="tagobj"><i></i><span>SHEN MU<br>1808 · YUNLING</span></div>',
    card: '<div class="keycard"><span>1808</span></div>'
  };

  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove("on"); }, 2600);
  }

  function norm(v) {
    return String(v || "").toLowerCase().replace(/[\s\-_]/g, "").replace(/房|室|层|楼/g, "");
  }

  function canOpenSeventh() {
    return s.returned.length >= 6 && MG.state.act1.complete && MG.state.act2.complete;
  }

  function renderCabinet() {
    cabinet.innerHTML = D.map(function (o, i) {
      var returned = MG.has(s.returned, o.id);
      var locked = o.id === "card" && !canOpenSeventh();
      var cls = "drawer" + (returned ? " returned" : "") + (locked ? " locked" : "");
      var state = returned ? "已归还" : (locked ? "锁" : "待认领");
      return '<button class="' + cls + '" type="button" data-id="' + o.id + '">' +
        '<span class="state">' + state + '</span>' +
        '<span class="no">0' + (i + 1) + '</span>' +
        '<span class="name">' + o.name + '</span>' +
        '<span class="found">' + o.found + '</span>' +
      '</button>';
    }).join("");

    document.getElementById("act3-progress").textContent = s.returned.length + " / 7";
  }

  function openObject(o) {
    current = o;
    document.getElementById("obj-en").textContent = o.en;
    document.getElementById("obj-name").textContent = o.name;
    document.getElementById("obj-found").textContent = "发现位置：" + o.found;
    document.getElementById("obj-desc").textContent = o.desc;
    var art = document.getElementById("obj-art");
    art.className = "obj-art obj-" + o.id;
    art.innerHTML = ART[o.id] || "";

    var returned = MG.has(s.returned, o.id);
    document.getElementById("return-box").classList.toggle("hide", returned);
    document.getElementById("transcript").classList.toggle("hide", !returned);
    document.getElementById("return-err").textContent = "";
    document.getElementById("inp-room").value = "";
    document.getElementById("inp-owner").value = "";
    document.getElementById("btn-report").classList.toggle("hide", o.id !== "card");

    if (returned) renderTranscript(o);

    modal.classList.add("on");
    if (!returned) setTimeout(function () { document.getElementById("inp-room").focus(); }, 120);
  }

  function renderTranscript(o) {
    document.getElementById("transcript-body").innerHTML = o.transcript.map(function (t) {
      return "<p><b>" + t.who + "：</b>" + t.text + "</p>";
    }).join("");
  }

  function closeModal() { modal.classList.remove("on"); }

  function attemptReturn() {
    if (!current) return;
    var room = document.getElementById("inp-room").value;
    var owner = document.getElementById("inp-owner").value;
    var err = document.getElementById("return-err");
    var o = current;

    var roomOk = o.roomAliases.some(function (a) { return norm(a) === norm(room); });
    var ownerOk = o.aliases.some(function (a) { return norm(a) === norm(owner); });

    if (!room || !owner) {
      err.textContent = "房号 / 位置和认领人都要填。";
      return;
    }
    if (!roomOk) {
      err.textContent = "位置对不上。评价里写过这件东西是在哪一层、哪个岗位找到的。";
      return;
    }
    if (!ownerOk) {
      err.textContent = "认领人对不上。旧页的「婚礼当晚在店人员」名单里有这个名字。";
      return;
    }
    MG.returnObject(o.id);
    renderCabinet();
    document.getElementById("return-box").classList.add("hide");
    document.getElementById("transcript").classList.remove("hide");
    renderTranscript(o);
    document.getElementById("btn-report").classList.toggle("hide", o.id !== "card");

    toast("已归还：" + o.name + " → " + o.owner + "（" + o.room + "）");

    if (o.id === "card") {
      setTimeout(function () { toast("七件都还了。去填写盘点表。"); }, 900);
    } else if (s.returned.length === 6 && canOpenSeventh()) {
      setTimeout(function () { toast("第七格的锁开了。"); }, 1100);
    }
  }

  cabinet.addEventListener("click", function (ev) {
    var b = ev.target.closest(".drawer");
    if (!b) return;
    var o = D.filter(function (x) { return x.id === b.getAttribute("data-id"); })[0];
    if (!o) return;
    if (o.id === "card" && !canOpenSeventh()) {
      toast("第七格锁着。前六件还完，三幕线索齐全，才会开。");
      return;
    }
    openObject(o);
  });

  document.getElementById("btn-return").addEventListener("click", attemptReturn);
  document.getElementById("inp-owner").addEventListener("keydown", function (ev) {
    if (ev.key === "Enter") attemptReturn();
  });
  document.getElementById("inp-room").addEventListener("keydown", function (ev) {
    if (ev.key === "Enter") document.getElementById("inp-owner").focus();
  });

  document.getElementById("btn-report").addEventListener("click", function () {
    MG.bridge.goExternal("/report.html");
  });

  modal.addEventListener("click", function (ev) {
    if (ev.target === modal || ev.target.hasAttribute("data-close")) closeModal();
  });
  document.addEventListener("keydown", function (ev) {
    if (ev.key === "Escape") closeModal();
  });

  renderCabinet();
})();
