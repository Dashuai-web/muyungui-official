# 暮云归酒店 · 官网与员工后台

这是《暮云归酒店 · 盘点》的**酒店域名**站点：酒店官网、酒店介绍、客房、餐饮、婚宴、动态，以及员工通道里的电梯巡检与失物招领。

- 正式域名：`https://muyunguihotel.top`
- 对应仓库：（部署时）`Dashuai-web/muyungui-official`
- 外部盘点工作台：`https://dashuai-web.github.io/muyungui-hotel`

## 页面

```
index.html                 酒店首页
about.html                 酒店故事
rooms.html                 客房
dining.html                餐饮
wedding.html               婚宴
news.html                  动态
news-2018-wedding.html     2018 婚礼公告
news-2019-closure.html     2019 停业公告
news-2026-inventory.html   2026 盘点公告（链接到外部工作台）
contact.html               联系与交通
legal.html                 法律声明
staff/index.html           员工通道 / 后台
staff/elevator.html        A 建筑与设备（电梯 / 19 层）
staff/lostfound.html       C 遗留物（失物柜）
staff/records.html         住客档案（受限页）
```

## 本地预览

需要同时启动两个站点，跨域链接才能工作：

```bash
# 终端 1：酒店官网 8091
cd muyungui-official
python -m http.server 8091

# 终端 2：外部工作台 8092
cd muyungui-external
python -m http.server 8092
```

打开 `http://localhost:8091/`。

`js/sites.js` 会自动识别 localhost，把两边的链接指向 8091 / 8092；线上则指向 `muyunguihotel.top` 与 `dashuai-web.github.io/muyungui-hotel`。

## 跨域进度

两个站点不同源，localStorage 不共享。`js/bridge.js` 用 URL `#s=` 传递盘点状态：

- 外部工作台点击「建筑与设备 / 遗留物」→ 酒店域名，链接自动带状态。
- 酒店后台点击「盘点工作台 / 盘点表」→ 外部域名，链接自动带状态。
- 目标页吸收状态后合并进本机 localStorage，并清掉 URL 里的 `#s=`。

因此离开一侧时请使用页面上的跨域链接，不要手动输入域名，否则进度可能不带过去（本机仍有记录，回到对应站点可继续）。

## 部署

1. 仓库根目录需要 `CNAME`，内容为 `muyunguihotel.top`。
2. GitHub Pages：Source `main` / 根目录，Custom domain `muyunguihotel.top`，Enforce HTTPS。
3. `.nojekyll` 保留。
4. 外部站点单独一个仓库，不要放 `CNAME`。

## 与前作

只共用静态站点技术栈。人物、组织、事件、术语、结局结构、视觉系统均与《江安医药》无关。
