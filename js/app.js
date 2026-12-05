// 《暮云归》原型交互逻辑：纯前端，无后端。
(function () {
  const $ = (sel) => document.querySelector(sel);
  const state = {
    loggedIn: false,
    matched: {},   // 配对结果 leftId -> rightId
    unlocked: false,
  };

  const views = {
    register: renderRegister,
    cards: renderCards,
    menu: renderMenu,
    monitor: renderMonitor,
    ledger: renderLedger,
    archive: renderArchive,
    pair: renderPair,
    checkout: renderCheckout,
  };

  // ---------- 登录 ----------
  $("#btn-login").addEventListener("click", () => {
    const id = $("#staff-id").value.trim();
    const pass = $("#staff-pass").value.trim();
    if (id === HOTEL_DATA.login.staffId && pass === HOTEL_DATA.login.pass) {
      state.loggedIn = true;
      switchScreen("screen-desk");
      switchView("register");
    } else {
      $("#login-hint").textContent = "工号或交接口令不符，无法登入夜班系统。";
    }
  });

  $("#btn-logout").addEventListener("click", () => {
    state.loggedIn = false;
    $("#staff-pass").value = "";
    switchScreen("screen-login");
  });

  // ---------- 导航 ----------
  document.querySelectorAll(".nav-btn").forEach((btn) => {
    btn.addEventListener("click", () => switchView(btn.dataset.view));
  });

  function switchScreen(id) {
    document.querySelectorAll(".screen").forEach((s) => s.classList.remove("active"));
    $("#" + id).classList.add("active");
  }

  function switchView(name) {
    document.querySelectorAll(".nav-btn").forEach((b) => b.classList.remove("active"));
    document.querySelector(`.nav-btn[data-view="${name}"]`).classList.add("active");
    views[name]();
  }

  // ---------- 视图渲染 ----------
  function row(k, v, cls) {
    return `<div class="record-row"><span class="k">${k}</span><span class="${cls || ""}">${v}</span></div>`;
  }

  function renderRegister() {
    const area = $("#view-area");
    const r1 = HOTEL_DATA.register.round1.map((p) => card(p)).join("");
    const r2 = HOTEL_DATA.register.round2.map((p) => card(p)).join("");
    area.innerHTML = `
      <h3>夜班登记册</h3>
      <div class="tabs-mini">
        <button class="tab-mini active" data-tab="r1">第一轮记录</button>
        <button class="tab-mini" data-tab="r2">第二轮记录</button>
      </div>
      <div id="tab-r1" class="record-list">${r1}</div>
      <div id="tab-r2" class="record-list" style="display:none">${r2}</div>
      <p class="detail-note">两轮记录逐条对照：301、302、305 字段完全重复；304 在第二轮被错挂姓名，且两轮都没有离店记录。</p>
    `;
    area.querySelectorAll(".tab-mini").forEach((t) => {
      t.addEventListener("click", () => {
        area.querySelectorAll(".tab-mini").forEach((x) => x.classList.remove("active"));
        t.classList.add("active");
        $("#tab-r1").style.display = t.dataset.tab === "r1" ? "grid" : "none";
        $("#tab-r2").style.display = t.dataset.tab === "r2" ? "grid" : "none";
      });
    });
  }

  function card(p) {
    const flag = p.status.includes("空置") ? "flag" : "";
    return `<div class="record-card">
      <h3>${p.room} · ${p.name}</h3>
      ${row("证件尾号", p.idTail)}
      ${row("入住时间", p.checkIn)}
      ${row("离店时间", p.checkOut)}
      ${row("房态", p.status, flag)}
      ${row("备注", p.note)}
    </div>`;
  }

  function renderCards() {
    const list = HOTEL_DATA.cards.map((c) => `
      <div class="record-card">
        <h3>${c.room} 房卡复印件</h3>
        ${row("持卡人", c.holder)}
        ${row("打印时间", c.printTime)}
        ${row("与登记册", c.match ? "一致" : "不符", c.match ? "ok" : "flag")}
        ${row("备注", c.note)}
      </div>`).join("");
    $("#view-area").innerHTML = `<h3>房卡复印件</h3><div class="record-list">${list}</div>`;
  }

  function renderMenu() {
    const m1 = HOTEL_DATA.menu.round1.map((m) => row(m.item, `${m.count} — ${m.note}`)).join("");
    const m2 = HOTEL_DATA.menu.round2.map((m) => row(m.item, `${m.count} — ${m.note}`)).join("");
    $("#view-area").innerHTML = `
      <h3>夜宵餐单对照</h3>
      <div class="record-list">
        <div class="record-card"><h3>第一轮</h3>${m1}</div>
        <div class="record-card"><h3>第二轮</h3>${m2}</div>
      </div>
      <p class="detail-note">其余条目两轮一致；只有送往 304 的点心被更换，说明 304 这份记录在重复中被反复改写。</p>
    `;
  }

  function renderMonitor() {
    const list = HOTEL_DATA.monitor.map((m) => `
      <div class="record-card">
        <h3>${m.place}</h3>
        ${row("画面描述", m.desc)}
        ${row("疑点", m.mismatch ? "存在记录错位" : "无", m.mismatch ? "flag" : "ok")}
      </div>`).join("");
    $("#view-area").innerHTML = `<h3>监控截图（电梯 / 大堂）</h3><div class="record-list">${list}</div>`;
  }

  function renderLedger() {
    const list = HOTEL_DATA.ledger.map((l) => `
      <div class="record-card">
        <h3>${l.time} · ${l.round}</h3>
        ${row("留言", l.text)}
      </div>`).join("");
    $("#view-area").innerHTML = `<h3>循环留言簿</h3><div class="record-list">${list}</div>`;
  }

  function renderArchive() {
    const list = HOTEL_DATA.archive.map((a) => `
      <div class="record-card">
        <h3>${a.type} · ${a.title}</h3>
        ${row("内容", a.text)}
      </div>`).join("");
    $("#view-area").innerHTML = `<h3>旧档与来电簿</h3><div class="record-list">${list}</div>
      <p class="detail-note">旧档指向七年前同一夜雨：最后一间房离店表未签字，遗留物件一直封存在储物间。</p>`;
  }

  function renderPair() {
    const area = $("#view-area");
    const left = HOTEL_DATA.pairs.left.map((l) =>
      `<div class="pair-item" data-side="left" data-id="${l.id}">${l.label}</div>`).join("");
    const right = HOTEL_DATA.pairs.right.map((r) =>
      `<div class="pair-item" data-side="right" data-id="${r.id}">${r.label}</div>`).join("");
    area.innerHTML = `
      <h3>物件配对板</h3>
      <p class="detail-note">把现场物件与储物间遗留物件一一对应；全部配对正确后，离店登记页才会解锁。</p>
      <div class="pair-grid">
        <div class="pair-col"><h3>现场物件</h3><div id="pair-left">${left}</div></div>
        <div class="pair-col"><h3>旧档遗留物件</h3><div id="pair-right">${right}</div></div>
      </div>
      <p class="detail-note" id="pair-status"></p>
    `;
    let selectedLeft = null;
    area.querySelectorAll(".pair-item").forEach((item) => {
      item.addEventListener("click", () => {
        const side = item.dataset.side;
        if (side === "left") {
          area.querySelectorAll('[data-side="left"]').forEach((x) => x.classList.remove("selected"));
          item.classList.add("selected");
          selectedLeft = item.dataset.id;
        } else if (selectedLeft) {
          state.matched[selectedLeft] = item.dataset.id;
          item.classList.add("matched");
          area.querySelector(`[data-id="${selectedLeft}"]`).classList.add("matched");
          selectedLeft = null;
          checkPairs();
        }
      });
    });

    function checkPairs() {
      const sol = HOTEL_DATA.pairs.solution;
      const done = Object.keys(sol).every((k) => state.matched[k] === sol[k]);
      if (done) {
        state.unlocked = true;
        $("#pair-status").textContent = "配对完成：现场三件物件与旧档遗留完全对应，离店记录可以补录了。";
        $("#pair-status").classList.add("ok");
      } else {
        $("#pair-status").textContent = `已配对 ${Object.keys(state.matched).length} / ${Object.keys(sol).length}`;
      }
    }
  }

  function renderCheckout() {
    const area = $("#view-area");
    if (!state.unlocked) {
      area.innerHTML = `<h3>离店登记</h3><p class="detail-note">页面未解锁：先在物件配对板完成现场物件与旧档遗留物件的对应。</p>`;
      return;
    }
    const fields = HOTEL_DATA.checkout.missing.map((f) => `
      <label>${f.label}
        <input type="text" data-key="${f.key}" placeholder="${f.placeholder}">
      </label>`).join("");
    area.innerHTML = `
      <h3>补录 304 离店登记</h3>
      <p class="detail-note">补齐当年空白的离店表，循环才会结束；字段对照登记册、旧来电簿和其他住客离店时段。</p>
      <div class="checkout-form">${fields}</div>
      <button id="btn-submit-checkout" class="btn">提交离店记录</button>
      <p class="detail-note" id="checkout-status"></p>
    `;
    $("#btn-submit-checkout").addEventListener("click", () => {
      const acc = HOTEL_DATA.checkout.accepted;
      const vals = {};
      area.querySelectorAll("input[data-key]").forEach((i) => (vals[i.dataset.key] = i.value.trim()));
      const ok = Object.keys(acc).every((k) => vals[k] === acc[k]);
      if (ok) {
        $("#checkout-status").textContent = "记录已归档：304 住客离店，夜班交接完成。";
        $("#checkout-status").classList.add("ok");
        setTimeout(showEnding, 800);
      } else {
        $("#checkout-status").textContent = "字段与旧档记录对不上，检查房号、姓名写法和离店时段。";
      }
    });
  }

  function showEnding() {
    switchScreen("screen-end");
    $("#end-title").textContent = "清晨大堂";
    $("#end-text").textContent =
      "天色转亮，电梯不再反复停在四楼。304 的离店表已经签字归档，储物间遗留的三件物件作为普通失物登记入册。前台交接本合上，今夜没有再重复。";
  }

  $("#btn-restart").addEventListener("click", () => {
    state.matched = {};
    state.unlocked = false;
    switchScreen("screen-login");
  });
})();
