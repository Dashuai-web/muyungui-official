/* 第一幕：电梯与十九层 */
(function () {
  if (!MG.requireName("")) return;

  var D = window.MG_DATA.act1;
  var s = MG.state.act1;
  var current = "9";
  var seq = s.seq || [];
  var toastEl = document.getElementById("toast");
  var toastTimer = null;

  var ORDER = ["B1"].concat(Array.from({ length: 18 }, function (_, i) { return String(i + 1); }));
  var REQUIRED = ["photo", "phone", "calendar"];

  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove("on"); }, 2600);
  }

  function pad(v) { return v === "B1" ? "B1" : (v.length < 2 ? "0" + v : v); }

  function canUnlock() { return s.log && s.manual; }
  function ready() { return canUnlock() && seq.length >= 3; }

  /* ---------- 面板 ---------- */
  function renderPanel() {
    var grid = document.getElementById("floor-grid");
    var html = ORDER.map(function (f) {
      var cls = "floor-btn" + (f === current ? " active" : "");
      return '<button class="' + cls + '" data-floor="' + f + '" type="button">' + (f === "B1" ? "B1" : f) + "</button>";
    }).join("");

    var blankCls = "floor-btn blank" + (ready() || s.floor19 ? " ready" : "");
    html += '<button class="' + blankCls + '" id="btn-19" type="button"' +
      (ready() || s.floor19 ? "" : " disabled") + ' title="未标注按钮">' +
      (ready() || s.floor19 ? "19" : "·") + "</button>";

    grid.innerHTML = html;

    document.getElementById("display-floor").textContent = pad(current);
    document.getElementById("display-name").textContent = D.floors[current] ? D.floors[current].name : "";
    document.getElementById("display-dir").textContent = current === "19" ? "↑ 夹层" : "—";
    document.getElementById("scene-floor-mark").textContent = pad(current);

    var dots = document.querySelectorAll("#sequence i");
    dots.forEach(function (d, i) { d.classList.toggle("on", i < seq.length); });
    var hint = document.getElementById("seq-hint");
    if (s.floor19) hint.textContent = "夹层已进入";
    else if (ready()) hint.textContent = "夹层已点亮";
    else if (!canUnlock()) hint.textContent = "待机";
    else hint.textContent = "复位 " + seq.length + " / 3";

    document.getElementById("act-progress").textContent = progressCount() + " / 4";
  }

  function progressCount() {
    var n = 0;
    if (s.log) n++;
    if (s.manual) n++;
    if (s.floor19) n++;
    if (s.photo && s.phone && s.calendar) n++;
    return n;
  }

  /* ---------- 场景 ---------- */
  function renderScene() {
    var f = D.floors[current];
    if (!f) return;
    document.getElementById("scene-num").textContent = pad(current);
    document.getElementById("scene-name").textContent = f.name;
    document.getElementById("scene-text").textContent = f.text;
    document.getElementById("scene-kicker").textContent = current === "19" ? "未标注楼层" : "当前楼层";

    var wrap = document.getElementById("hotspots");
    var extra = document.getElementById("scene-extra");
    wrap.innerHTML = "";
    extra.innerHTML = "";

    if (f.hotspots) {
      f.hotspots.forEach(function (h) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "hotspot" + (s[h.id] ? " done" : "");
        b.textContent = s[h.id] ? "已查看 · " + h.label : h.label;
        b.addEventListener("click", function () {
          openModal("巡检记录", h.label, h.text);
          if (REQUIRED.indexOf(h.id) > -1) s[h.id] = true;
          if (h.id === "dress" || h.id === "window") s[h.id] = true;
          MG.save();
          renderScene();
          checkComplete();
          renderPanel();
        });
        wrap.appendChild(b);
      });
    }

    if (current === "19") {
      var n = REQUIRED.filter(function (k) { return s[k]; }).length;
      extra.innerHTML = '<p class="mono" style="color:#7f8d92;font-size:10px;letter-spacing:.12em">十九层取证 ' +
        n + " / 3" + (s.complete ? " · 已完成" : "") + "</p>";
    }

    var ev = document.getElementById("evidence");
    if (current === "19") {
      var items = [
        { id: "photo", no: "01", label: "婚纱照", th: "photo" },
        { id: "phone", no: "02", label: "电话录音", th: "phone" },
        { id: "calendar", no: "03", label: "日历", th: "cal" }
      ];
      ev.innerHTML = items.map(function (it) {
        return '<div class="ev' + (s[it.id] ? " on" : "") + '">' +
          '<span class="no">' + it.no + '</span>' +
          '<i class="th ' + it.th + '"></i>' +
          '<span class="label">' + it.label + '</span>' +
        "</div>";
      }).join("");
    } else {
      ev.innerHTML = "";
    }

    if (f.link) {
      var a = document.createElement("a");
      a.className = "btn";
      a.href = f.link;
      a.textContent = f.linkLabel || "前往";
      extra.appendChild(a);
    }
  }

  function checkComplete() {
    if (s.photo && s.phone && s.calendar && !s.complete) {
      s.complete = true;
      MG.save();
      toast("第一幕完成：十九层取证完毕。");
    }
  }

  /* ---------- 电梯运行 ---------- */
  function goFloor(id) {
    if (id === "19") {
      if (!ready() && !s.floor19) {
        toast("空白按钮没有反应。手册里应该有复位顺序。");
        return;
      }
      s.floor19 = true;
    }
    current = id;
    s.visited[id] = true;
    MG.save();

    var doors = document.getElementById("scene-doors");
    doors.classList.add("closed");
    document.getElementById("door-state").textContent = "门已关闭";
    setTimeout(function () {
      doors.classList.remove("closed");
      document.getElementById("door-state").textContent = "门已打开";
    }, 520);

    renderPanel();
    renderScene();
    renderTab();
    if (id === "19") {
      setTimeout(function () { toast("十九层到了。这一层不在图纸上。"); }, 600);
    }
  }

  function trackSeq(id) {
    if (id === "19") return;
    if (!canUnlock()) return;
    if (ready()) return;
    var expected = D.unlockSeq;
    if (id === expected[seq.length]) {
      seq.push(id);
      if (seq.length === 3) toast("复位完成。空白按钮亮了。");
    } else if (id === expected[0]) {
      seq = [id];
    } else {
      if (seq.length) toast("顺序错误，复位已重置。");
      seq = [];
    }
    s.seq = seq;
    MG.save();
    renderPanel();
  }

  /* ---------- 侧栏 ---------- */
  var activeTab = "inspect";

  function switchTab(name) {
    activeTab = name;
    document.querySelectorAll(".tab").forEach(function (t) {
      t.classList.toggle("active", t.getAttribute("data-tab") === name);
    });
    if (name === "log" && !s.log) {
      s.log = true; MG.save();
      toast("日志已核对：23:47，七人上楼；23:52，六人下楼。");
      renderPanel();
    }
    if (name === "manual" && !s.manual) {
      s.manual = true; MG.save();
      toast("手册已记录：9 → 1 → 18 → 按住空白键。");
      renderPanel();
    }
    renderTab();
  }

  function renderTab() {
    var body = document.getElementById("tab-body");
    if (activeTab === "inspect") {
      var visited = Object.keys(s.visited || {}).length;
      var rows = [
        { label: "设备日志已核对", on: s.log },
        { label: "复位手册已记录", on: s.manual },
        { label: "十九层已进入", on: s.floor19 },
        { label: "十九层取证（照片 / 电话 / 日历）", on: s.photo && s.phone && s.calendar }
      ];
      body.innerHTML = "<h3>巡检进度</h3>" +
        '<ul class="inspect-list">' + rows.map(function (r) {
          return '<li class="' + (r.on ? "done" : "") + '">' + (r.on ? "✓ " : "· ") + r.label +
            "<span>" + (r.on ? "已记录" : "待完成") + "</span></li>";
        }).join("") + "</ul>" +
        '<p class="mono muted" style="margin-top:14px">已到达 ' + visited + " 个楼层 / 共 19 层</p>" +
        '<p class="muted" style="margin-top:10px">' +
          (s.floor19
            ? "十九层已进入。照片、电话、日历三件取证完成后，第一幕结束。"
            : "提示：日志和手册都看过后，按 9 → 1 → 18 复位，再按空白键。") +
        "</p>";
    } else if (activeTab === "log") {
      body.innerHTML = "<h3>电梯运行日志</h3>" +
        '<table class="log-table"><thead><tr><th>时间</th><th>区间</th><th>人数</th><th>状态</th></tr></thead><tbody>' +
        D.log.map(function (r) {
          return '<tr class="' + (r.flag ? "flag" : "") + '"><td>' + r.time + "</td><td>" + r.route + "</td><td>" + r.count + "</td><td>" + r.note + "</td></tr>";
        }).join("") + "</tbody></table>" +
        '<div class="log-note">23:47，七个人上了十九楼。<br>23:52，只有六个人下来。<br>00:06，又有人从车库回到大堂。一个人。</div>';
    } else if (activeTab === "manual") {
      body.innerHTML = "<h3>复位手册</h3><div class=\"manual\"><span class=\"head\">" + D.manual[0] + "</span>" +
        D.manual.slice(1).map(function (l) { return l; }).join("\n") + "</div>" +
        '<div class="log-note" style="margin-top:16px">顺序：大堂 9 → 车库 1 → 顶层 18。<br>前三步完成后，按住空白按钮 3 秒。</div>';
    } else {
      var chans = [
        { ch: "CH 01", label: "后厨", text: "后厨，桂花糕再蒸一笼。新娘那桌要加一份。" },
        { ch: "CH 02", label: "十八楼", text: "十八楼走廊，灯又闪了。1808 的客人说不用修。" },
        { ch: "CH 03", label: "总机", text: "总机，1808 的电话又没挂。你去看看。" },
        { ch: "CH 05", label: "车库", text: "车库，那辆黑车别动。车主说一会儿下来。" },
        { ch: "CH 07", label: "夹层", text: "……十九楼，有人吗？" }
      ];
      body.innerHTML = "<h3>对讲机</h3><p class=\"muted\">五个频道，只有杂音和旧录音。</p>" +
        '<div class="radio-list">' + chans.map(function (c, i) {
          return '<button class="radio-item" data-ch="' + i + '" type="button"><span class="ch">' + c.ch +
            "</span>" + c.label + " · 按下播放</button>";
        }).join("") + "</div>";
      body.querySelectorAll(".radio-item").forEach(function (b) {
        b.addEventListener("click", function () {
          var c = chans[parseInt(b.getAttribute("data-ch"), 10)];
          openModal("对讲录音 · " + c.ch, c.label, c.text + "（录音结束，只有电流声。）");
        });
      });
    }
  }

  /* ---------- 弹层 ---------- */
  var modal = document.getElementById("modal");

  function openModal(kicker, title, text) {
    document.getElementById("modal-kicker").textContent = kicker;
    document.getElementById("modal-title").textContent = title;
    document.getElementById("modal-text").textContent = text;
    modal.classList.add("on");
  }

  function closeModal() { modal.classList.remove("on"); }

  modal.addEventListener("click", function (ev) {
    if (ev.target === modal || ev.target.hasAttribute("data-close")) closeModal();
  });
  document.addEventListener("keydown", function (ev) {
    if (ev.key === "Escape") closeModal();
  });

  /* ---------- 事件 ---------- */
  document.getElementById("floor-grid").addEventListener("click", function (ev) {
    var b = ev.target.closest(".floor-btn");
    if (!b) return;
    var id = b.id === "btn-19" ? "19" : b.getAttribute("data-floor");
    if (!id) return;
    if (id === "19") {
      goFloor("19");
      return;
    }
    trackSeq(id);
    goFloor(id);
  });

  document.querySelectorAll(".tab").forEach(function (t) {
    t.addEventListener("click", function () { switchTab(t.getAttribute("data-tab")); });
  });

  /* ---------- 启动 ---------- */
  // 如果已经进过 19 层，保留按钮可用；否则从大堂开始。
  current = s.floor19 ? "19" : "9";
  if (!s.visited[current]) s.visited[current] = true;
  MG.save();
  document.getElementById("insp-name").textContent = MG.name();
  renderPanel();
  renderScene();
  renderTab();
  var doors = document.getElementById("scene-doors");
  doors.classList.remove("closed");

  // 初始提示
  if (!s.floor19) {
    setTimeout(function () {
      if (!s.log) toast("先看右侧的「日志」和「手册」。");
    }, 900);
  }
})();
