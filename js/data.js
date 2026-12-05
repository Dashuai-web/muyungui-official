// 《暮云归》静态原型数据
// 默认设定：现实向循环成因（入住/离店记录未闭环），单一解除循环结局。

const HOTEL_DATA = {
  // 登录：工号与交接口令（原型固定值，后续可改为哈希校验）
  login: {
    staffId: "N-07",
    pass: "归云",
  },

  // 登记册：两轮夜班记录。第二轮字段与第一轮重复，仅姓名/房号出现错位。
  register: {
    round1: [
      { room: "301", name: "林女士", idTail: "2417", checkIn: "22:14", checkOut: "次日 06:10", status: "已离店", note: "普通住客，行李一件。" },
      { room: "302", name: "周先生", idTail: "0952", checkIn: "22:31", checkOut: "次日 05:48", status: "已离店", note: "商务出行，前台无额外备注。" },
      { room: "304", name: "（待补录）", idTail: "——", checkIn: "23:02", checkOut: "无离店记录", status: "房态空置", note: "监控显示有人入住，但登记册无姓名。" },
      { room: "305", name: "陈先生", idTail: "3380", checkIn: "23:20", checkOut: "次日 06:02", status: "已离店", note: "夜间未呼叫服务。" },
    ],
    round2: [
      { room: "301", name: "林女士", idTail: "2417", checkIn: "22:14", checkOut: "次日 06:10", status: "已离店", note: "字段与第一轮完全一致。" },
      { room: "302", name: "周先生", idTail: "0952", checkIn: "22:31", checkOut: "次日 05:48", status: "已离店", note: "字段与第一轮完全一致。" },
      { room: "304", name: "周先生", idTail: "0952", checkIn: "23:02", checkOut: "无离店记录", status: "房态空置", note: "姓名错挂到 302 客人名下，证件尾号却是新编号。" },
      { room: "305", name: "陈先生", idTail: "3380", checkIn: "23:20", checkOut: "次日 06:02", status: "已离店", note: "字段与第一轮完全一致。" },
    ],
  },

  // 房卡复印件：与登记册逐张对照。
  cards: [
    { room: "301", holder: "林女士", printTime: "22:15", match: true, note: "卡面姓名与登记册一致。" },
    { room: "302", holder: "周先生", printTime: "22:32", match: true, note: "卡面姓名与登记册一致。" },
    { room: "304", holder: "未署名", printTime: "23:03", match: false, note: "复印件背面手写一个字：归。发卡编号连号跳了一位。" },
    { room: "305", holder: "陈先生", printTime: "23:21", match: true, note: "卡面姓名与登记册一致。" },
  ],

  // 夜宵餐单：同一份餐单在两轮之间只有一道点心被更换。
  menu: {
    round1: [
      { item: "热姜茶", count: "两杯", note: "301、302 各一。" },
      { item: "桂花糕点", count: "一份", note: "送至 304，签收人未留名。" },
      { item: "清粥小菜", count: "一份", note: "送至 305。" },
    ],
    round2: [
      { item: "热姜茶", count: "两杯", note: "301、302 各一。" },
      { item: "白米糕", count: "一份", note: "送至 304；第一轮同位置是桂花糕点。" },
      { item: "清粥小菜", count: "一份", note: "送至 305。" },
    ],
  },

  // 监控截图：电梯与大堂，时间戳与登记时间对照。
  monitor: [
    { place: "大堂 22:14", desc: "林女士拖着行李箱进入前台区域。", mismatch: false },
    { place: "大堂 22:31", desc: "周先生独自办理入住。", mismatch: false },
    { place: "电梯 23:02", desc: "304 方向电梯上行；画面里住客帽檐压低，看不清证件。", mismatch: true },
    { place: "大堂 05:50", desc: "镜头空无一人；304 门口监控显示房卡后来没有再刷出下行记录。", mismatch: true },
  ],

  // 留言簿：按轮次新增的留言。
  ledger: [
    { round: "第一轮", time: "23:40", text: "住得安静，只是夜里总听见电梯到四楼又停住。——302 周先生" },
    { round: "第一轮", time: "01:12", text: "糕点偏甜，下次不用送了。落款处没有房号。" },
    { round: "第二轮", time: "23:40", text: "住得安静，只是夜里总听见电梯到四楼又停住。——302 周先生" },
    { round: "第二轮", time: "01:12", text: "米糕不甜，可我其实没有叫过点心。落款同样没有房号。" },
  ],

  // 旧档：改建前来电簿、退休员工留言、老招牌照片说明。
  archive: [
    { type: "旧来电簿", title: "七年前雨夜 · 一页入住记录", text: "当晚共入住四间；最后一间房号在簿子上被墨水涂掉，只留下离店时间一栏空白。值班备注：客人未到前台结账，早班接手时房间已整理完毕。" },
    { type: "员工留言", title: "退休前台的交接便签", text: "夜班遇到问 304 的客人，先别急着让他补登记；当年那张离店表一直没人签。别在夜里翻到四楼走廊尽头。" },
    { type: "老招牌", title: "改建前酒店旧照", text: "旧招牌上店名写作「归云栈」，落成门牌时改为「暮云归酒店」。照片背面注：原址曾是一间老旧客栈，楼梯级数与现在不符。" },
    { type: "储物间清单", title: "空置储物间盘点", text: "遗留物品一箱：未署名房卡一张、受潮餐单一页、褪色留言纸一张。清单签字日期停在七年前同一场夜雨。" },
  ],

  // 物件配对板：左侧为现场物件，右侧为旧档遗留物件，完成正确配对才能解锁离店登记。
  pairs: {
    left: [
      { id: "card304", label: "现场：304 未署名房卡复印件" },
      { id: "menu304", label: "现场：304 夜宵点心餐单" },
      { id: "note304", label: "现场：无房号留言纸" },
    ],
    right: [
      { id: "old-card", label: "旧档：储物间遗留未署名房卡" },
      { id: "old-menu", label: "旧档：受潮餐单一页" },
      { id: "old-note", label: "旧档：褪色留言纸一张" },
    ],
    solution: {
      card304: "old-card",
      menu304: "old-menu",
      note304: "old-note",
    },
  },

  // 结局：离店登记表需要填的缺失字段。
  checkout: {
    missing: [
      { key: "room", label: "补录房号", placeholder: "对照 304 两轮记录填写" },
      { key: "name", label: "补录住客姓名", placeholder: "旧档被涂掉的记录，现场以匿名住客处理" },
      { key: "checkOut", label: "补录离店时间", placeholder: "对照其他住客早班离店时段" },
    ],
    accepted: {
      room: "304",
      name: "匿名住客",
      checkOut: "次日 06:00",
    },
  },
};
