const ROUTE = __ROUTE_DATA__;
const MAP_IMAGE = "__MAP_IMAGE__";

const DAY_COLORS = { 1: "#d65b3b", 2: "#d5962f", 3: "#2f8f82" };

const D1_FULL = {
  day: 1,
  dateLabel: "1月1日 · 周五",
  color: DAY_COLORS[1],
  title: "桂林 → 大圩 · 25.0km 武汉组走全程",
  route: "象鼻山脚 km0 → 大美漓江 → 涉水点 km10.2 → 六坊洲 km15（深圳可选跟线）→ 大圩古镇 km25",
  km: "25.0",
  gain: "237",
  loss: "247",
  high: "最高约 149m",
  profileRanges: [[0, 25.037]],
  items: [
    { time: "11:04–11:35", tag: "到达", title: "武汉 4 人轻装先走", desc: "武汉 4 人 11:04 到桂林北，取票、买路餐并把大件寄存/装车；立即打车到象鼻山附近的 GPX 起点（约 25 分钟）。11:35 从 km0 出发，速度按 3.1–3.2km/h 控制；不等深圳，晚点就压缩 D1，不硬赶夜路。" },
    { time: "13:08 起", tag: "深圳机动", title: "深圳组不必追线，三种跟法", desc: "G2896 约 13:08 到桂林北。想走：准点到达后站前打包，包车到 km15 六坊洲（25.2038, 110.3606，约 25 分钟），14:15 左右沿轨迹慢慢往大圩走，武汉组 16:15 前后追上。不想走：直接去杨堤客栈休息，或去大圩等晚饭。D1 覆盖由武汉 4 人完成。" },
    { time: "14:30 前后", tag: "风险", tagClass: "warn", title: "旧轨迹 km10.2「涉水」点", desc: "武汉 4 人先遇到。1 月水冷流急，出发前必须核实能否安全通过；水高就改走公路绕行，或让车接到 km12 再走，A/B 的 D1 覆盖会少约 12km。深圳从 km15 跟线则不过此点；不跟则完全绕开。" },
    { time: "16:15–19:20", tag: "徒步", tagClass: "walk", title: "武汉 4 人走到大圩，深圳可选汇入", desc: "武汉 4 人沿江边、村道和田埂走到大圩，累计约 25km、↑约 237m，基本没有大爬升；若深圳从 km15 跟线，约 16:15 在 km19–20 一带追上后同行。18:10 前后日落，最后约 1 小时戴头灯；不等、不追、不分散。" },
    { time: "19:20–20:15", tag: "转场", title: "大圩收队，车去杨堤", desc: "提前约好的车在大圩古镇口接，约 42km / 45–55 分钟到杨堤乡。车上吃补给、换干衣服；大件直接随车。" },
    { time: "20:30", tag: "住", tagClass: "good", title: "杨堤晚餐，立刻睡", desc: "让客栈提前留热饭。检查头灯、备用电池和登山杖；第二天 07:10 要出发，不再讨论加量。" }
  ],
  foot: [
    ["住", "杨堤乡 · 第 1 晚（大圩收队后转场，不在大圩住宿）"],
    ["底线", "深圳若晚点、体能不够或不愿走夜路：直接车到杨堤客栈，D1 不参与也不影响武汉 4 人；后续仍可在 D2 精华段或阳朔酒店汇合。"]
  ]
};

const D1_SAFE = {
  day: 1,
  dateLabel: "1月1日 · 周五",
  color: DAY_COLORS[1],
  title: "桂林江畔 · 8.0km 热身（避开涉水点）",
  route: "象鼻山脚 → 大美漓江 km5.4 → 和平村江边 km8.0 → 车去杨堤乡",
  km: "8.0",
  gain: "80",
  loss: "89",
  high: "最高约 149m",
  profileRanges: [[0, 8.0]],
  items: [
    { time: "11:04–13:15", tag: "到达", title: "桂林北汇合", desc: "武汉组 K157 11:04 到；深圳组 G2896 约 13:08 到桂林北（桂林站 12:54）。到达层汇合，先吃饭、取水。" },
    { time: "13:15–14:05", tag: "餐", title: "站前午餐 + 行李减负", desc: "吃饱再走。大件寄存桂林北或交给包车，只背当晚洗漱和徒步小包；今天不赶夜路。" },
    { time: "14:05–14:35", tag: "车", title: "打车去 GPX 起点", desc: "桂林北到象鼻山附近约 25 分钟；司机送到新蕊理疗馆 / 象鼻山公园旁。" },
    { time: "14:35–17:20", tag: "徒步", tagClass: "walk", title: "8.0km 江边慢走", desc: "经大美漓江到和平村江边收队，累计仅 ↑约 80m。到 km8 就停，不碰 km10.2 的涉水点；武汉 4 人一起走，深圳若愿意可同行，不想走可直接去杨堤休息。" },
    { time: "17:20–18:35", tag: "转场", title: "车去杨堤，住到 D2 起点", desc: "和平村江边上包车，约 55km / 1 小时 15 分直达杨堤乡；不用摸黑，也不用换两次酒店。" },
    { time: "19:00", tag: "住", tagClass: "good", title: "杨堤入住 + 晚餐", desc: "让客栈提前留饭，确认早餐时间（明早 06:30）和退房时间；大件随车去阳朔。" }
  ],
  foot: [
    ["住", "杨堤乡 · 第 1 晚（优先同一家客栈，深圳可只入住不徒步）"],
    ["条件加量", "若出发前确认 km10.2 涉水点可安全绕过、且时间允许，可把 D1 从 8km 延到 km12，A/B 之外的 C 方案覆盖会从约 54.5km 增至约 58.5km。不把未核实的涉水点算进计划。"]
  ]
};

const D2_AC = {
  day: 2,
  dateLabel: "1月2日 · 周六",
  color: DAY_COLORS[2],
  title: "杨堤 → 兴坪 → S1 · 27.8km 硬日",
  route: "杨堤 07:10 → 漓江精华段 15.8km → 兴坪午餐 → 原 D4 爬升段 12.0km → S1 接驳点（约 18:20）",
  km: "27.8",
  gain: "841",
  loss: "844",
  high: "最高约 504m",
  profileRanges: [[52.497, 80.318]],
  items: [
    { time: "06:30–07:05", tag: "餐", title: "早餐 + 头灯检查", desc: "武汉 4 人客栈吃早餐或打包，07:10 戴头灯从杨堤横水渡起点出发，开头十几分钟可能还在日出前。深圳若跟精华段，同一时间一起走；不跟就继续休息。大件随车去阳朔。" },
    { time: "07:10–12:50", tag: "徒步", tagClass: "walk", title: "漓江精华段：杨堤 → 兴坪 15.8km", desc: "经童子拜观音、下龙村、老村头、九马画山回兴坪；累计 ↑约 230m / ↓约 240m，最高约 133m。深圳机动组跟到这里就完成今天的目标；武汉 4 人下午还有硬仗。" },
    { time: "12:50–13:15", tag: "餐", title: "兴坪快午餐，25 分钟", desc: "提前备干粮或让店里做简餐。13:20 前武汉 4 人必须离开兴坪上 D4；深圳组午餐后由兴坪接应车直接送去阳朔酒店。若武汉有人 13:30 还没准备好或明显掉速，也一起撤，不硬上。" },
    { time: "13:20–16:00", tag: "徒步", tagClass: "walk", title: "武汉 4 人：100m 爬到 504m", desc: "过兴坪后上原第 4 天主线，约 5.5km 内从约 100m 升到 504m 高点，再陡降回河谷。台阶、土路和碎石混杂，登山杖要用上；爬升集中，别在这里抢时间。深圳组不参加。" },
    { time: "16:00–18:20", tag: "徒步", tagClass: "walk", title: "下到 S1，按点交人", desc: "翻过最高点后一路下坡到河谷，再沿村道/田间走到 S1（24.87444, 110.49580）。从兴坪算起共约 12.0km、↑约 611m / ↓约 604m；司机在可通车点等，天黑前收队。" },
    { time: "18:20–19:15", tag: "住", tagClass: "good", title: "S1 收队，回阳朔北酒店汇合", desc: "S1 上车约 20 分钟到阳朔县城北/白沙的酒店；深圳组已先到入住或在县城自由活动，晚饭会合。武汉 4 人办理入住、吃热饭、拉伸；D3 早上 06:50 还要坐车回 S1。" }
  ],
  foot: [
    ["住", "阳朔县城北 / 白沙一带 · 第 2 晚（优先同一家酒店，深圳先到入住）"],
    ["深圳汇合", "深圳 1–2 人可跟 D2 杨堤→兴坪 15.8km，午餐后由兴坪接应车直接去酒店；也可在酒店或阳朔自由活动。D3 不需要跟主线，午餐或终点汇合即可。"],
    ["武汉撤退线", "武汉 4 人中体力不够或腰/膝报警的人，同样在兴坪午餐后坐兴坪接应车去酒店；其余人继续，D3 从 S1 续走时再会合，不要求全员硬上 504m。"],
    ["硬闸门", "07:10 出发 · 12:50 到兴坪 · 13:20 上 D4 · 18:20 到 S1；任何一项明显超时，就按撤退线执行，不用“来都来了”赌夜路。"]
  ]
};

const D2_B = {
  day: 2,
  dateLabel: "1月2日 · 周六",
  color: DAY_COLORS[2],
  title: "杨堤 → 兴坪 → S2 · 31.8km 前重后轻",
  route: "杨堤 07:00 → 漓江精华段 15.8km → 兴坪午餐 → 原 D4 16.0km → S2 高洲 / 瀑布塘（约 19:30）",
  km: "31.8",
  gain: "864",
  loss: "898",
  high: "最高约 504m",
  profileRanges: [[52.497, 84.318]],
  items: [
    { time: "06:25–06:55", tag: "餐", title: "早餐 + 头灯检查", desc: "仅武汉 4 人走 B，深圳不跟。07:00 戴头灯从杨堤出发。今天要连续走约 12 小时，水和路餐一次带够，鞋子、登山杖提前调好；大件随车去阳朔。" },
    { time: "07:00–12:40", tag: "徒步", tagClass: "walk", title: "杨堤 → 兴坪，15.8km", desc: "把最漂亮的精华段放在上午。按稳定节奏走，拍照不拖队；累计 ↑约 230m，12:40 左右到兴坪。" },
    { time: "12:40–13:00", tag: "餐", title: "20 分钟快午餐", desc: "干粮或提前打包，不坐下来等现做。13:00 准时上 D4，晚 15 分钟就可能在最后 2 公里摸黑。" },
    { time: "13:00–15:45", tag: "徒步", tagClass: "walk", title: "原 D4 大爬升：100m → 504m", desc: "从兴坪西侧上原第 4 天主线，约 5.5km 到 504m 高点，再陡降到河谷；这一段累计 ↑约 611m，是全天最耗腿的部分。" },
    { time: "15:45–19:30", tag: "徒步", tagClass: "walk", title: "继续走到 S2，带头灯", desc: "过了高点后继续走完原 D4 前 16km，到 S2（24.84854, 110.51095，高洲/瀑布塘附近）。最后约 1–1.5 小时天已黑，头灯、结伴、不追速度；19:30 前到 S2 交人。" },
    { time: "19:30–20:30", tag: "住", tagClass: "good", title: "S2 上车 → 阳朔酒店 → 晚饭", desc: "司机在 S2 接，约 20 分钟到阳朔县城北酒店。办理入住、吃晚饭；今天没有余地再逛西街。" }
  ],
  foot: [
    ["住", "阳朔县城北 / 白沙一带 · 第 2 晚（同 A 方案）"],
    ["前提", "B 只适合武汉 4 人全员能完成 31.8km / ↑约 864m，并接受最后 1–1.5 小时夜路；深圳不跟 B。只要武汉有一人犹豫，就选 A 或 C，不要用 B 去赌。"],
    ["收益", "D3 缩短到 14.7km，12:15 左右就能到阳朔，给 15:37 的早班返程车留出窗口——这是用 D2 的极限换来的。"]
  ]
};

const D3_AC = {
  day: 3,
  dateLabel: "1月3日 · 周日",
  color: DAY_COLORS[3],
  title: "S1 → 阳朔 · 18.7km 收尾 + 返程",
  route: "07:10 回到 S1 → 原 D4 后半段（已过 504m 高点）→ 阳朔县城终点（约 13:20）",
  km: "18.7",
  gain: "264",
  loss: "277",
  high: "最高约 127m",
  profileRanges: [[80.318, 99.011]],
  items: [
    { time: "06:20–06:50", tag: "餐", title: "早餐 + 退房装车", desc: "大件装车。06:50 坐预定的车回 S1（约 20 分钟）；只带当天水、路餐和保暖层。" },
    { time: "07:10–13:20", tag: "徒步", tagClass: "walk", title: "从 S1 续走，把最后一段收掉", desc: "已过 504m 最高点，后面累计仅 ↑约 264m、最高约 127m；经高洲/瀑布塘一带、田园和村道，起伏比昨天温和，但仍要按最慢的人配速，约 6 小时走完。" },
    { time: "13:20–14:00", tag: "餐", title: "阳朔终点收队 + 午餐", desc: "武汉 4 人到桂记漓江鱼 / 阳朔县城附近收队，取行李、吃一顿热饭；深圳组不跟主线，可在酒店休息或到终点附近吃午饭汇合，下午自由安排。" },
    { time: "14:00–15:20", tag: "武汉返程", tagClass: "warn", title: "去桂林北，G1430 回武汉", desc: "14:00 发车去桂林北（约 65km / 1h20），15:20 左右到站；从容赶 G1430 17:46→武汉 22:35。若只拿到 G1480 15:37，必须 12:45 前收队、13:10 发车，或改选 B 方案。" },
    { time: "18:20–22:47", tag: "深圳返程", tagClass: "warn", title: "从阳朔站上 G2905 回深圳", desc: "深圳组在阳朔休息、早晚饭；18:20 上预定的车去阳朔站（约 45–50 分钟），19:10 前到站，赶 G2905 20:04→深圳北 22:47。注意阳朔站不在县城，在兴坪镇附近。" }
  ],
  foot: [
    ["返程", "武汉 4 人 14:00 从阳朔发车去桂林北；深圳组不必跟 D3，午饭/终点汇合后自由活动，18:20 去阳朔站。"],
    ["票务", "G2905 当前候补。若只拿到更早的 G2903 / G2243，需在 12:30 前收队、12:50 发车，或改走 B 方案 D3 14.7km 的节奏。"]
  ]
};

const D3_B = {
  day: 3,
  dateLabel: "1月3日 · 周日",
  color: DAY_COLORS[3],
  title: "S2 → 阳朔 · 14.7km 早收队 + 返程",
  route: "07:20 回到 S2 → 原 D4 最后 14.7km → 阳朔县城终点（约 12:15）",
  km: "14.7",
  gain: "240",
  loss: "223",
  high: "最高约 127m",
  profileRanges: [[84.318, 99.011]],
  items: [
    { time: "06:20–06:55", tag: "餐", title: "早餐 + 退房装车", desc: "06:55 上车回 S2（约 20 分钟）；头灯可以放包里，今天预计中午前结束。" },
    { time: "07:20–12:15", tag: "徒步", tagClass: "walk", title: "S2 → 阳朔，14.7km 平缓收尾", desc: "从 S2 续走原第 4 天最后 14.7km，累计 ↑约 240m，最高约 127m，没有 504m 大爬升。按稳定速度走，约 12:15 到阳朔县城。" },
    { time: "12:15–13:10", tag: "餐", title: "终点收队，热饭 + 取行李", desc: "武汉 4 人在阳朔终点附近收队；深圳组不跟主线，可睡到自然醒后在县城/终点汇合午饭。今天比 A/C 早约 1 小时，是 B 方案用 D2 的极限换来的。" },
    { time: "13:10–14:30", tag: "武汉返程", tagClass: "warn", title: "可选更早的 G1480 或稳走 G1430", desc: "13:10 发车去桂林北，14:30 左右到。想赶 G1480 15:37→武汉 20:30，提前确认有票并接受约 1 小时缓冲；否则按原计划 G1430 17:46→武汉 22:35，更稳。" },
    { time: "13:10 或 18:20", tag: "深圳返程", tagClass: "warn", title: "视票决定：早班 G2243 或晚班 G2905", desc: "如果已拿到 G2243 桂林西 15:37→深圳北 18:41，13:10 直接去桂林西（约 1 小时），14:15 左右到站；若仍走 G2905，则在阳朔休息，18:20 去阳朔站赶 20:04。" }
  ],
  foot: [
    ["返程", "B 方案的 D3 在 12:15 左右收队，为 15:37 的早班车留出窗口；但 D2 是 31.8km、↑约 864m 并含夜路，不能只看今天轻松。"],
    ["前提", "只有武汉 4 人全员都接受 D2 的强度，且已确认 D3 的实际返程票，才选 B；深圳组不跟 B，否则回到 A 或 C。"]
  ]
};

const PLANS = {
  A: {
    code: "A",
    short: "首尾连穿",
    tabSub: "71.6km · 最长 27.8km/天 · 覆盖最多",
    badge: "主推 · 武汉 4 人走完全程",
    badgeClass: "",
    rating: "★★★★★",
    headline: "首尾连穿：武汉 4 人走全程，深圳途中汇合",
    intro: "已确认深圳可不参与全程，A 成为主推：武汉 4 人 D1 从桂林江边走到大圩 25km；D2 走杨堤—兴坪精华段后接原 D4 前 12km，翻过 504m 高点在 S1 收队；D3 从 S1 续走回阳朔。只跳过原 D2 大圩→杨堤 26.8km，覆盖约 71.6km / 99.4km。深圳 1–2 人做机动组：D1 可追线或直接去杨堤，D2 跟精华到兴坪午餐后车去酒店，D3 自由安排、午餐/终点汇合。",
    totalKm: "71.6",
    totalGain: "↑1,342",
    maxDay: "27.8",
    maxDaySub: "km / 天",
    nights: "杨堤 + 阳朔",
    fit: "武汉 4 人愿意一起走 D1 25km（含夜段）和 D2 27.8km / ↑841m；深圳 1–2 人不要求走全程，只在杨堤、兴坪或阳朔酒店汇合即可。",
    watch: "D1 旧轨迹“涉水”点必须先核实/绕行；D2 武汉 4 人 13:20 上 D4、18:20 到 S1。武汉组里有人状态不行，同样在兴坪午餐后撤；深圳组不占 D4 名额，但兴坪→阳朔的接应车要单独留。",
    markerKeys: ["guilin", "daxu", "yangdi", "xingping", "summit", "s1", "yangshuo"],
    hint: "<b>A 首尾连穿（主推）</b> · 武汉 4 人 D1 25km + D2 27.8km + D3 18.7km · 深圳在 D2 精华/酒店汇合",
    days: [D1_FULL, D2_AC, D3_AC]
  },
  B: {
    code: "B",
    short: "前重后轻",
    tabSub: "71.6km · 最长 31.8km/天 · 返程更早",
    badge: "极限加量 · 只给武汉强组",
    badgeClass: "neutral",
    rating: "★★★★★ 极限",
    headline: "前重后轻：把 D4 多压 4km 到 D2",
    intro: "覆盖范围和 A 完全一样（原线首尾共 71.6km），只是把 D4 的切分点从 S1 推到 S2：D2 一口气走完漓江精华段 + 原 D4 前 16km，共 31.8km / ↑864m，最后约 1–1.5 小时走夜路；换来 D3 只剩 14.7km，12:15 左右就能收队，给 15:37 的早班返程车留窗口。深圳不跟 B；武汉 4 人也要全员能扛才选。",
    totalKm: "71.6",
    totalGain: "↑1,341",
    maxDay: "31.8",
    maxDaySub: "km / 天",
    nights: "杨堤 + 阳朔",
    fit: "只给武汉 4 人全员能稳定完成 30km 级山地长日、接受天黑后走约 1–1.5 小时；且需要 D3 更早收队去赶 15:37 的车。深圳不跟 B。",
    watch: "D2 午餐只能 20 分钟，13:00 必须上 D4，19:30 才到 S2；最后 1–1.5 小时夜路，任何一人掉速都会更晚。只要有人犹豫，改 A 或 C。",
    markerKeys: ["guilin", "daxu", "yangdi", "xingping", "summit", "s2", "yangshuo"],
    hint: "<b>B 前重后轻（仅武汉 4 人）</b> · D1 25km · D2 杨堤→兴坪→S2（31.8km，含夜段）· D3 S2→阳朔（14.7km，早收队）",
    days: [D1_FULL, D2_B, D3_B]
  },
  C: {
    code: "C",
    short: "均衡长线",
    tabSub: "54.5km · 最长 27.8km/天 · 到达日稳",
    badge: "保守降级 · 涉水未核实/想稳",
    badgeClass: "neutral",
    rating: "★★★★☆",
    headline: "均衡长线：涉水点没核实，就只走 8km 到达日",
    intro: "如果 D1 涉水点没核实、或武汉 4 人不想到达日摸黑，才从 A 降到 C：D1 只走安全的 8km 到和平村（避开 km10.2 涉水点），D2、D3 与 A 完全一样，仍要翻 504m。总覆盖约 54.5km / 99.4km。既然深圳已不跟全程，C 不再是首选，只作为涉水/天气/体力降级方案。",
    totalKm: "54.5",
    totalGain: "↑1,185",
    maxDay: "27.8",
    maxDaySub: "km / 天",
    nights: "杨堤 + 阳朔",
    fit: "涉水点无法确认、出发前下雨，或武汉 4 人想保守到达日；深圳愿意可同走 8km，也可直接去杨堤。",
    watch: "D1 少走 17km（8km vs 25km），总覆盖少约 17km；D2 仍是 27.8km / ↑841m 的硬日，武汉组里状态不行的人同样在兴坪撤。",
    markerKeys: ["guilin", "d1c8", "yangdi", "xingping", "summit", "s1", "yangshuo"],
    hint: "<b>C 均衡长线</b> · D1 只走 8km 到和平村（不碰涉水点）· D2 杨堤→兴坪→S1（27.8km）· D3 S1→阳朔（18.7km）",
    days: [D1_SAFE, D2_AC, D3_AC]
  }
};

const SVG_NS = "http://www.w3.org/2000/svg";
const state = { plan: "A" };

function svgEl(tag, attrs = {}, text = "") {
  const el = document.createElementNS(SVG_NS, tag);
  Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
  if (text) el.textContent = text;
  return el;
}

function pathFromSamples(samples, xIndex = 1, yIndex = 2) {
  if (!samples.length) return "";
  return samples.map((p, i) => `${i ? "L" : "M"}${Number(p[xIndex]).toFixed(1)} ${Number(p[yIndex]).toFixed(1)}`).join(" ");
}

const MAP_LABELS = [
  { key: "guilin", x: 103.4, y: 83.0, box: [112, 34, 128, 46], title: "桂林 · 起点", titleX: 121, titleY: 54, sub: "象鼻山附近 / GPX km0", subX: 121, subY: 70, leader: "M118 78 L106 82", dot: "key" },
  { key: "d1c8", x: 142.3, y: 143.9, box: [150, 129, 98, 24], title: "D1 收队 · 8km", titleX: 157, titleY: 146, leader: "M151 143 L146 144", small: true },
  { key: "daxu", x: 302.9, y: 224.3, box: [314, 198, 136, 46], title: "大圩 · D1收队", titleX: 323, titleY: 218, sub: "A/B 25km 后转场杨堤", subX: 323, subY: 234, leader: "M314 223 L306 224" },
  { key: "yangdi", x: 342.3, y: 522.1, box: [208, 496, 112, 48], title: "杨堤乡 · 宿", titleX: 216, titleY: 517, sub: "D2 07:10 出发", subX: 216, subY: 534, leader: "M320 520 L339 522" },
  { key: "xingping", x: 452.4, y: 650.2, box: [338, 597, 102, 42], title: "兴坪 · 午餐", titleX: 346, titleY: 616, sub: "D2 精华段收尾", subX: 346, subY: 632, leader: "M440 638 L452 649", dot: "key" },
  { key: "summit", x: 408.3, y: 666.8, box: [414, 651, 86, 25], title: "504m 高点", titleX: 420, titleY: 667, small: true, leader: "M414 664 L411 666" },
  { key: "s1", x: 409.2, y: 723.3, box: [421, 702, 82, 43], title: "S1 接驳", titleX: 428, titleY: 721, sub: "A/C · D2→D3", subX: 428, subY: 737, leader: "M421 724 L412 724" },
  { key: "s2", x: 431.2, y: 764.8, box: [306, 752, 110, 43], title: "S2 · B线收队", titleX: 314, titleY: 771, sub: "D3 从此续走", subX: 314, subY: 787, smallTitle: true, leader: "M416 769 L429 765" },
  { key: "yangshuo", x: 398.1, y: 881.0, box: [272, 865, 114, 44], title: "阳朔 · D3终点", titleX: 280, titleY: 884, sub: "收队 / 去阳朔站", subX: 280, subY: 900, leader: "M390 887 L397 881", dot: "key" }
];

function buildMap() {
  const svg = document.getElementById("mapSvg");
  svg.setAttribute("viewBox", "12 18 494 912");
  svg.appendChild(svgEl("image", { x: 0, y: 0, width: 512, height: 1024, href: MAP_IMAGE, preserveAspectRatio: "none", opacity: "0.96" }));
  svg.appendChild(svgEl("path", { d: pathFromSamples(ROUTE.mapPoints), class: "trail-base" }));
  svg.appendChild(svgEl("g", { id: "planPaths" }));

  const labelsGroup = svgEl("g", { id: "mapLabels" });
  MAP_LABELS.forEach((l) => {
    const g = svgEl("g", { "data-marker": l.key });
    if (l.leader) g.appendChild(svgEl("path", { d: l.leader, class: "map-leader" }));
    g.appendChild(svgEl("circle", { cx: l.x, cy: l.y, r: l.dot === "key" ? 6.2 : 4.8, class: l.dot === "key" ? "map-marker-dot key" : "map-marker-dot" }));
    const [bx, by, bw, bh] = l.box;
    g.appendChild(svgEl("rect", { x: bx, y: by, width: bw, height: bh, rx: 9, class: "map-label-box" }));
    const titleStyle = l.small ? "font-size:12.5px" : l.smallTitle ? "font-size:13px" : "";
    g.appendChild(svgEl("text", { x: l.titleX, y: l.titleY, class: "map-label-text", style: titleStyle }, l.title));
    if (l.sub) g.appendChild(svgEl("text", { x: l.subX, y: l.subY, class: "map-label-sub" }, l.sub));
    labelsGroup.appendChild(g);
  });
  svg.appendChild(labelsGroup);
}

function profileX(km) { return 38 + (km / 99.4) * 464; }
function profileY(ele) { return 156 - ((ele - 70) / 450) * 118; }

function buildProfile() {
  const svg = document.getElementById("profileSvg");
  svg.setAttribute("viewBox", "0 0 520 210");
  [100, 200, 300, 400, 500].forEach((ele) => {
    const y = profileY(ele);
    svg.appendChild(svgEl("line", { x1: 38, x2: 502, y1: y, y2: y, class: "profile-grid" }));
    svg.appendChild(svgEl("text", { x: 31, y: y + 3.5, "text-anchor": "end", class: "profile-axis-text" }, String(ele)));
  });
  [0, 20, 40, 60, 80, 100].forEach((km) => {
    const x = profileX(km);
    svg.appendChild(svgEl("line", { x1: x, x2: x, y1: 36, y2: 156, class: "profile-grid" }));
    svg.appendChild(svgEl("text", { x, y: 174, "text-anchor": "middle", class: "profile-axis-text" }, km === 100 ? "100 km" : String(km)));
  });
  svg.appendChild(svgEl("text", { x: 10, y: 21, class: "profile-axis-text", style: "font-weight:700;letter-spacing:.04em" }, "海拔 / m"));
  svg.appendChild(svgEl("text", { x: 502, y: 201, "text-anchor": "end", class: "profile-axis-text" }, "原 GPX 累计里程"));

  const profileD = pathFromSamples(ROUTE.profile, 0, 1).replace(/([ML])([\d.]+) ([\d.]+)/g, (_, c, x, y) => `${c}${profileX(+x).toFixed(1)} ${profileY(+y).toFixed(1)}`);
  svg.appendChild(svgEl("path", { d: profileD, class: "profile-base-line" }));
  [25.037, 52.497, 84.318].forEach((km) => {
    const x = profileX(km);
    svg.appendChild(svgEl("line", { x1: x, x2: x, y1: 36, y2: 156, stroke: "rgba(25,58,50,.22)", "stroke-width": 1, "stroke-dasharray": "3 4" }));
  });
  [[25.037, "大圩"], [52.497, "杨堤"], [84.318, "S2"]].forEach(([km, label]) => {
    svg.appendChild(svgEl("text", { x: profileX(km), y: 31, "text-anchor": "middle", class: "profile-axis-text" }, label));
  });

  const highX = profileX(73.9), highY = profileY(504);
  svg.appendChild(svgEl("circle", { cx: highX, cy: highY, r: 3.2, class: "profile-high" }));
  svg.appendChild(svgEl("text", { x: highX - 6, y: highY - 7, "text-anchor": "end", class: "profile-high-label" }, "最高约 504m"));
  svg.appendChild(svgEl("g", { id: "profilePlan" }));
}

function renderMap(plan) {
  const g = document.getElementById("planPaths");
  g.innerHTML = "";
  plan.days.forEach((day) => {
    day.profileRanges.forEach(([a, b]) => {
      const pts = ROUTE.mapPoints.filter((p) => p[0] >= a - 0.03 && p[0] <= b + 0.03);
      if (pts.length < 2) return;
      const d = pathFromSamples(pts);
      g.appendChild(svgEl("path", { d, class: "plan-path-casing" }));
      g.appendChild(svgEl("path", { d, class: "plan-path", stroke: day.color }));
    });
  });
  document.querySelectorAll("#mapLabels [data-marker]").forEach((node) => {
    const key = node.getAttribute("data-marker");
    node.classList.toggle("map-muted", !plan.markerKeys.includes(key));
  });
  document.getElementById("mapHint").innerHTML = plan.hint;
}

function renderProfile(plan) {
  const g = document.getElementById("profilePlan");
  g.innerHTML = "";
  plan.days.forEach((day) => {
    day.profileRanges.forEach(([a, b]) => {
      const pts = ROUTE.profile.filter((p) => p[0] >= a - 0.13 && p[0] <= b + 0.13);
      if (pts.length < 2) return;
      const line = pts.map((p, i) => `${i ? "L" : "M"}${profileX(p[0]).toFixed(1)} ${profileY(p[1]).toFixed(1)}`).join(" ");
      const area = `${line} L${profileX(pts[pts.length - 1][0]).toFixed(1)} 156 L${profileX(pts[0][0]).toFixed(1)} 156 Z`;
      g.appendChild(svgEl("path", { d: area, fill: day.color, class: "profile-plan-area" }));
      g.appendChild(svgEl("path", { d: line, stroke: day.color, class: "profile-plan-line" }));
    });
  });
  const summary = plan.days.map((d) => `<span><b>D${d.day}</b> ${d.km}km</span>`).join("");
  document.getElementById("profileFoot").innerHTML = `${summary}<span>彩色 = 计划徒步</span><span>灰线 = 未走</span>`;
}

function dayCardHTML(day) {
  const items = day.items.map((it) => {
    const tag = it.tag ? `<span class="tl-tag ${it.tagClass || ""}">${it.tag}</span>` : "";
    return `<li><div class="tl-time">${it.time}</div><div class="tl-body"><strong>${it.title}${tag}</strong><p>${it.desc}</p></div></li>`;
  }).join("");
  const foot = day.foot.map(([label, value]) => `<div><b>${label}</b><span>${value}</span></div>`).join("");
  return `
    <article class="day-card" style="--day-color:${day.color}">
      <div class="day-head">
        <span class="day-index">D${day.day}</span>
        <span class="day-date">${day.dateLabel}</span>
        <h3 class="day-title">${day.title}</h3>
      </div>
      <p class="day-route">${day.route}</p>
      <div class="day-stats">
        <span class="stat-chip primary">约 ${day.km} km</span>
        <span class="stat-chip">累计 ↑约 ${day.gain}m</span>
        <span class="stat-chip">${day.high}</span>
        <span class="stat-chip">${day.km === "8.0" ? "安全到达段 · 不涉水" : "GPX 主线段"}</span>
      </div>
      <ol class="timeline">${items}</ol>
      <div class="day-foot">${foot}</div>
    </article>`;
}

function renderPlan(code, opts = {}) {
  const plan = PLANS[code];
  if (!plan) return;
  state.plan = code;

  document.querySelectorAll(".plan-tab").forEach((btn) => {
    const active = btn.dataset.plan === code;
    btn.setAttribute("aria-selected", String(active));
    btn.tabIndex = active ? 0 : -1;
  });
  document.querySelectorAll(".compare-table tbody tr").forEach((tr) => {
    tr.classList.toggle("is-preview", tr.dataset.row === code);
  });

  const summary = document.getElementById("planSummary");
  summary.dataset.code = code;
  document.getElementById("planBadge").textContent = plan.badge;
  document.getElementById("planBadge").className = `plan-badge ${plan.badgeClass}`;
  document.getElementById("planRating").textContent = plan.rating;
  document.getElementById("planHeadline").textContent = plan.headline;
  document.getElementById("planIntro").textContent = plan.intro;
  document.getElementById("metricKm").innerHTML = `${plan.totalKm}<small>km</small>`;
  document.getElementById("metricGain").innerHTML = `${plan.totalGain}<small>m</small>`;
  document.getElementById("metricMax").innerHTML = `${plan.maxDay}<small>${plan.maxDaySub}</small>`;
  document.getElementById("metricNights").innerHTML = `2<small>晚</small>`;
  document.getElementById("metricNightsLabel").textContent = plan.nights;
  document.getElementById("planFit").textContent = plan.fit;
  document.getElementById("planWatch").textContent = plan.watch;
  document.getElementById("planDays").innerHTML = plan.days.map(dayCardHTML).join("");

  renderMap(plan);
  renderProfile(plan);
  updateConfirmText();

  if (opts.scroll) {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.getElementById("routeBoard").scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  }
}

const CONFIRM_LABELS = {
  plan: { A: "A｜首尾连穿（约 71.6km）", B: "B｜前重后轻（约 71.6km）", C: "C｜均衡长线（约 54.5km）" },
  girl: { join: "参加", absent: "不参加", pending: "待定" },
  d1Mode: { full25: "D1 武汉 4 人走 25km，深圳追线可选", safe8: "D1 只走 8km（按 C，不碰涉水点）", checkFord: "先核实涉水点再定" },
  d2Mode: { all: "武汉 4 人走完 D4 到 S1/S2；深圳在兴坪撤", bail: "武汉只到兴坪，和深圳一起撤", decide: "D2 12:30 在兴坪按武汉状态决定" },
  tickets: { booked: "已出票", waitlist: "候补 / 抢票中", none: "还没买" }
};

function updateConfirmText() {
  const form = document.getElementById("confirmForm");
  if (!form) return;
  const fd = new FormData(form);
  const lines = ["【漓江 2.5 天长线确认】"];
  lines.push(`首选方案：${CONFIRM_LABELS.plan[fd.get("plan")] || CONFIRM_LABELS.plan.A}`);
  lines.push(`深圳女生：${CONFIRM_LABELS.girl[fd.get("girl")] || CONFIRM_LABELS.girl.pending}`);
  lines.push(`D1 走法：${CONFIRM_LABELS.d1Mode[fd.get("d1Mode")] || CONFIRM_LABELS.d1Mode.checkFord}`);
  lines.push(`D2 冲线：${CONFIRM_LABELS.d2Mode[fd.get("d2Mode")] || CONFIRM_LABELS.d2Mode.decide}`);
  lines.push(`票务状态：${CONFIRM_LABELS.tickets[fd.get("tickets")] || CONFIRM_LABELS.tickets.waitlist}`);
  document.getElementById("confirmText").textContent = lines.join("\n");
}

async function copyConfirm() {
  const text = document.getElementById("confirmText").textContent;
  const status = document.getElementById("copyStatus");
  let ok = false;
  // 先走同步的选区复制：对本地 file:// 页面和旧浏览器更宽容，也不会丢失点击手势。
  try {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.left = "-9999px";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    ok = document.execCommand("copy");
    ta.remove();
  } catch (err) {}
  if (!ok) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        ok = true;
      }
    } catch (err) {}
  }
  if (ok) {
    status.textContent = "已复制，可直接发回群里";
    setTimeout(() => { status.textContent = ""; }, 2800);
  } else {
    status.textContent = "自动复制被浏览器拦截：已选中摘要，请按 ⌘C / Ctrl+C";
    const node = document.getElementById("confirmText");
    const range = document.createRange();
    range.selectNodeContents(node);
    const sel = window.getSelection();
    sel.removeAllRanges();
    sel.addRange(range);
  }
}

function bindEvents() {
  document.querySelectorAll(".plan-tab").forEach((btn) => {
    btn.addEventListener("click", () => renderPlan(btn.dataset.plan));
    btn.addEventListener("keydown", (e) => {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      e.preventDefault();
      const tabs = [...document.querySelectorAll(".plan-tab")];
      const i = tabs.indexOf(btn);
      const next = tabs[(i + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length];
      next.focus();
      renderPlan(next.dataset.plan);
    });
  });

  document.querySelectorAll(".pick-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const code = btn.dataset.plan;
      const radio = document.querySelector(`#confirmForm input[name="plan"][value="${code}"]`);
      if (radio) radio.checked = true;
      renderPlan(code, { scroll: true });
      updateConfirmText();
    });
  });

  const form = document.getElementById("confirmForm");
  form.addEventListener("change", (e) => {
    if (e.target.name === "plan") renderPlan(e.target.value);
    updateConfirmText();
  });
  document.getElementById("copyConfirm").addEventListener("click", copyConfirm);
}

function init() {
  buildMap();
  buildProfile();
  bindEvents();
  const saved = (() => {
    try { return localStorage.getItem("liriver-long-plan-v2"); } catch (e) { return null; }
  })();
  renderPlan(saved && PLANS[saved] ? saved : "A");
  document.querySelectorAll(".plan-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      try { localStorage.setItem("liriver-long-plan-v2", btn.dataset.plan); } catch (e) {}
    });
  });
  updateConfirmText();
}

document.addEventListener("DOMContentLoaded", init);
