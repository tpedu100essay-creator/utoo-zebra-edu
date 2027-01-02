/**
 * Australian Administrative Review Tribunal (ART, formerly AAT) Complete Refusal Appeal Guide
 * Includes 1 June 2026 Student Visa "On the Papers" Written Review Reform (Migration Act Div 8AA),
 * 1 Nov 2026 Protection Visa Fee Update (F2026L01448), FY2025-26 Official Caseload & Processing Times.
 * 100% authored & sanitized for UTOO 优途留学 × 斑马讲师.
 */

export const ART_HERO_KPIS = [
  { label: '境内递交复审期限', value: '28 天', sub: '羁留中 14 天；ART 无权延期（s 347(5)）' },
  { label: '移民类复审申请费', value: 'A$3,727', sub: '期限内付清；胜诉/发回退 50%' },
  { label: '学生签推翻 / 发回率', value: '41%', sub: '2025-26 财年结案 12,172 件口径' },
  { label: '学生签复审中位耗时', value: '1 年 6 个月', sub: '95% 在 2 年 1 个月内结案' },
];

export const ART_ELIGIBILITY_TABLE = [
  {
    type: '在澳洲境内递交的签证被拒（学生 500、毕业生 485、工作 482、配偶 820、境内访客 600 等）',
    canReview: '可以',
    status: 'yes',
    deadline: '28 天',
    note: '递交复审申请时申请人必须在澳洲境内（《移民法》s 338(2)、s 347A）',
  },
  {
    type: '在澳洲境内持有的签证被取消',
    canReview: '可以',
    status: 'yes',
    deadline: '28 天（羁留中 14 天）',
    note: '部长亲自作出的取消、品格条款 s 501 取消不在此列（s 338(3)）',
  },
  {
    type: '境外递交、由澳洲公民 / 永居 / 本地企业担保或提名的签证被拒（配偶 309/300、父母、雇主担保类等）',
    canReview: '可以（由担保人/亲属提）',
    status: 'sponsor',
    deadline: '28 天',
    note: '必须由澳洲境内的担保人或提名人提出（s 338(5)）',
  },
  {
    type: '境外递交的探亲访客签被拒，且申请中填报了在澳的父母、配偶、子女或兄弟姐妹',
    canReview: '可以（由在澳亲属提）',
    status: 'sponsor',
    deadline: '28 天',
    note: '须由在澳直系亲属作为复审申请人提出（s 338(7)）',
  },
  {
    type: '境外递交、可在境内外获批的永居签证被拒',
    canReview: '可以',
    status: 'yes',
    deadline: '28 天',
    note: '依据《移民法》s 338(7A)',
  },
  {
    type: '境外递交的学生签（500）、普通旅游签（600）、其他临时签证被拒',
    canReview: '不可以',
    status: 'no',
    deadline: '—',
    note: '拒签信明确写有 “There is no right of merits review”；没有复审权，唯一出路是针对拒签理由逐条补齐证据后重新递交',
  },
  {
    type: '部长亲自作出的取消决定、品格 s 501 相关决定',
    canReview: '不适用本页',
    status: 'special',
    deadline: '—',
    note: '适用独立特别程序与更短法定期限，务必第一时间寻求持牌移民律师介入',
  },
];

export const ART_FEE_RULES = [
  {
    item: '申请费（移民类复审）',
    rule: 'A$3,727',
    detail: '法定基数 A$3,496，自 2025 年 7 月 1 日起每年 7 月 1 日按 CPI 自动上调；必须在法定期限内付清，支持 Mastercard / Visa 线上支付或登记处 EFTPOS。',
  },
  {
    item: '保护签被拒或取消的复审（2026 年 11 月 1 日起递交）',
    rule: 'A$1,863.50',
    detail: '为移民类复审费的一半，递交时即须缴纳，不可申请经济困难减免；人在移民羁留中或与已付费申请合并审理的免交；推翻、更改、发回或部长有利改判则全额退回。（2026-11-01 前递交仍适用旧规：先不交，输了再交）',
  },
  {
    item: '经济困难减免（移民类）',
    rule: '减半（50%）',
    detail: '须先在法定期限内付全额或一半，并在复审结束前提交减免申请表及收入、支出与银行账户证明；若 ART 驳回减免请求须补足余款。',
  },
  {
    item: '复审结果为推翻、更改或发回（移民类）',
    rule: '退还 50%',
    detail: '按实际已付金额（全额或减免后）退还一半，结案后 ART 会发出表格收集退款银行账户信息。',
  },
  {
    item: '申请被判无效（Invalid / 无管辖权）',
    rule: '全额退费',
    detail: '例如原本没有复审权（如境外普通 500/600）或逾期递交；费用虽退，但宝贵时间与合法衔接窗口已经流逝。',
  },
  {
    item: '维持原决定（Affirm）或中途撤回',
    rule: '不退费',
    detail: '撤回仅在极少数法定情形下可退；注意：学生签改为书面审理（不开听证会）同样不减费。',
  },
  {
    item: '同一家庭/关联多份申请合并审理',
    rule: '只收一份费用',
    detail: '递交时一并提出合并请求；ART 对是否准予合并的决定不可再复审。',
  },
  {
    item: '导致羁留的过桥签决定、070 过桥签条件决定',
    rule: '免费（A$0）',
    detail: '免缴复审申请费，且由 ART 自动优先加急审理。',
  },
];

export const ART_STUDENT_NEW_RULE = {
  effectiveDate: '2026 年 6 月 1 日',
  legislation: '《Administrative Review Tribunal and Other Legislation Act 2026》新增《移民法》第 8AA 分部（s 367C–367H，reg 4.18–4.20）',
  headline: '2026 年 6 月 1 日起：学生签拒签复审全面改为「书面审理（On the Papers）」，不再开听证会',
  summary: '这是近年澳洲学生签上诉制度最剧烈的一次变革。仲裁员将只根据书面材料直接作出裁决，不再安排口头出庭申辩——胜负完全取决于 28 天书面邀请期内提交的那份材料包质量。',
  pillars: [
    {
      title: '谁受新规影响',
      badge: '适用范围',
      desc: '凡 2026 年 6 月 1 日起新递交的 500 学生签拒签复审全部适用；在此之前已递交、但截至 6 月 1 日仍未分配给仲裁员的在途积压案件同样适用。只有已经收到正式听证通知的案件才照常开庭。',
    },
    {
      title: '仍可开听证会的法定例外',
      badge: '极少数例外',
      desc: '仅限因公共利益标准 PIC 4001 / 4003B / 4007 / 4010 / 4013 / 4014 / 4017 / 4018 / 4020 或特殊回返标准（reg 4.18(2)）被拒的案件，以及被转交指导与上诉小组（Guidance & Appeals Panel）的案件。因「真实学生（GS · cl 500.212）」被拒的不在例外之列！',
    },
    {
      title: '书面审理硬性流程与两个死线',
      badge: '28 天 + 14 天不可延期',
      desc: 'ART 会书面邀请你就「被拒的那一整条法定标准现在是否满足」提交书面材料（审的是整条标准，不限于拒签信写的单点理由，s 367F(2)），回复期严格 28 天；若出现不利信息会再给 14 天评论期。两个期限均绝对不可延长！',
    },
    {
      title: '保住 CoE（cl 500.111）比什么都重要',
      badge: '法定必问项',
      desc: '「审理时是否仍持有有效课程注册（cl 500.111）」是法定必审项。等待复审的 1 年多里千万不可断学或让 CoE 失效，所有提交材料一律须为英文（非英文附 NAATI 认证翻译）。',
    },
  ],
  fy2526Stats: [
    { label: '2025-26 财年新递交', value: '28,705 件' },
    { label: '推翻 / 发回（占结案 12,172 件）', value: '41%', highlight: true },
    { label: '维持原拒签（含 959 件缺席驳回）', value: '20%' },
    { label: '申请人中途撤回', value: '37%' },
    { label: '财年末排队积压在审', value: '53,463 件' },
    { label: '2026 年 7 月单月推翻 / 发回', value: '48%', highlight: true },
  ],
  caveat: '注：「推翻 / 发回」对应 ART 官方 set aside 口径（含更改与发回移民局重审 remit）；发回不等于自动下签，移民局将按 ART 的认定重新审核健康、品格或最新 CoE 后再批签。中位耗时 1 年 6 个月（2026-02-01 至 2026-07-31 结案口径）。',
};

export const ART_4_STEPS = [
  {
    no: '01',
    title: '28 天内在线递交并缴清 A$3,727',
    desc: '登录 ART 线上门户提交复审申请并上传完整拒签信，收到系统自动确认信才算递交成立。境内被拒递交时申请人必须人在澳洲境内（羁留中期限 14 天）。',
  },
  {
    no: '02',
    title: '补交新材料与严守书面回复期限',
    desc: '等待期内可随时补充新证据。500 学生签实行书面审理：收到邀请后须在 28 天内一次性提交完整英文法律陈述与全套佐证，遇不利信息 14 天内回复，均不可延期；非英文文件一律须认证翻译。',
  },
  {
    no: '03',
    title: '听证会（学生签拒签除外）',
    desc: '配偶、工签、取消类等非书面审理案件，可现场、视频或电话出席，并可携带代理人与申请免费口译。切勿缺席——2025-26 财年移民类共有 1,511 件因申请人缺席被直接驳回或维持原判。',
  },
  {
    no: '04',
    title: '拿到裁决结果与后续动作',
    desc: '裁决分四种：维持（Affirm）、更改（Vary）、推翻改判（Set Aside）或发回移民局重审（Remit，拒签案最常见）。若推翻/更改/发回，退还 50% 申请费；如对裁决不服，仅可在 35 天内向联邦巡回和家庭法院（FCFCOA）申请司法复核。',
  },
];

export const ART_EXPEDITE_CONDITIONS = [
  '你现在已经完全满足当初被拒时缺失的客观标准，并能附上清晰书面证据（例如已获新 CoE、已考出达标雅思/PTE、已获职业评估）。',
  '存在令人信服的紧急人道或现实情形（如未成年子女分离团聚、重大医疗/家庭变故、继续排队将丧失特定签证年龄或法定申请资格）。',
  '自动加急（无需另提申请）：申请人处于移民羁留中、签证被取消类案件、以及由联邦法院发回 ART 重审的案件。',
];

export const ART_FY2526_OUTCOMES = [
  { type: '学生签 500 拒签', lodged: '28,705', finalised: '12,172', setAside: '41%', affirm: '20%', withdrawn: '37%', noJuris: '2%', onHand: '53,463', highlight: true },
  { type: '毕业生签 485 拒签', lodged: '1,853', finalised: '733', setAside: '42%', affirm: '20%', withdrawn: '34%', noJuris: '4%', onHand: '3,091' },
  { type: '工作签 482 拒签', lodged: '2,706', finalised: '919', setAside: '44%', affirm: '12%', withdrawn: '36%', noJuris: '8%', onHand: '3,503' },
  { type: '雇主提名 186 拒签', lodged: '196', finalised: '138', setAside: '38%', affirm: '29%', withdrawn: '31%', noJuris: '1%', onHand: '349' },
  { type: '配偶签 820 拒签（境内）', lodged: '596', finalised: '720', setAside: '61%', affirm: '20%', withdrawn: '17%', noJuris: '3%', onHand: '2,386', highlight: true },
  { type: '配偶签 309 拒签（境外）', lodged: '336', finalised: '314', setAside: '65%', affirm: '20%', withdrawn: '11%', noJuris: '4%', onHand: '881', highlight: true },
  { type: '访客签 600 拒签', lodged: '3,214', finalised: '2,920', setAside: '15%', affirm: '5%', withdrawn: '25%', noJuris: '55%', onHand: '3,429' },
  { type: '学生签 500 取消', lodged: '595', finalised: '980', setAside: '39%', affirm: '48%', withdrawn: '8%', noJuris: '5%', onHand: '652' },
  { type: '移民类复审合计', lodged: '47,976', finalised: '23,830', setAside: '37%', affirm: '21%', withdrawn: '31%', noJuris: '11%', onHand: '80,855', isTotal: true },
];

export const ART_PROCESSING_TIMES_12 = [
  { cat: '过桥签（Bridging）', p50: '12 天', p95: '1 年 3 个月' },
  { cat: '技术类（Skilled）', p50: '10 个月', p95: '2 年 9 个月' },
  { cat: '访客类（Visitor）', p50: '10 个月', p95: '2 年 2 个月' },
  { cat: '学生签取消（Student Cancellation）', p50: '1 年 1 个月', p95: '1 年 7 个月' },
  { cat: '其他类别（Other）', p50: '1 年 2 个月', p95: '1 年 8 个月' },
  { cat: '学生签拒签（Student Refusal）', p50: '1 年 6 个月', p95: '2 年 1 个月', highlight: true },
  { cat: '移民类全部均值（All Migration）', p50: '1 年 6 个月', p95: '2 年 10 个月' },
  { cat: '提名 / 担保资格（Nomination / Sponsorship）', p50: '1 年 7 个月', p95: '2 年 5 个月' },
  { cat: '临时工作类（Temporary Work）', p50: '1 年 7 个月', p95: '2 年 10 个月' },
  { cat: '家庭类（Family）', p50: '1 年 8 个月', p95: '3 年 3 个月' },
  { cat: '商业永居（Business）', p50: '2 年 4 个月', p95: '3 年' },
  { cat: '配偶类（Partner）', p50: '3 年 2 个月', p95: '3 年 10 个月' },
];

export const ART_CONFUSED_3_STATES = [
  {
    key: 'refused',
    badge: '被拒（Refused）',
    color: 'blue',
    desc: '境内递交签证被拒：28 天内可向 ART 申请复审，原有过桥签证一般自动延续至复审结案。境外递交被拒：学生签与普通旅游签无复审权，须针对拒签理由补齐证据重新递交。',
  },
  {
    key: 'cancelled',
    badge: '被取消（Cancelled）',
    color: 'amber',
    desc: '境内持有的签证被取消，同样享有 28 天复审期（羁留中 14 天；部长亲自取消与 s 501 品格取消除外）。注意：取消后通常不会自动签发过桥签，须第一时间按取消通知安排合法过渡身份再备战复审。',
  },
  {
    key: 'overstayed',
    badge: '逾期滞留（Overstayed）',
    color: 'rose',
    desc: '签证过期本身没有可复审的行政决定，不能走 ART 上诉！当务之急是立刻申请过桥签证 E（BVE）恢复合法居留，再规划离境或合规递签。逾期超过 28 天后离境，多数临时签证将触发 PIC 4014 三年禁令！',
  },
];

export const ART_AFTER_FAILURE_PATHS = [
  {
    title: '司法复核（FCFCOA）：只审法律错误，严格 35 天期限',
    summary: '对 ART 决定不服，可在 35 天内向联邦巡回和家庭法院（FCFCOA）起诉司法复核。',
    detail: '法院只审查 ART 裁决是否存在法定管辖权错误（Jurisdictional Error，例如遗漏必须考虑的法定要素、程序不公或适用法律错误），不重新评估事实证据，也不能直接发给你签证；即便胜诉，结果也是发回 ART 重新审理。且败诉可能承担移民局高额律师诉讼费，必须先由移民诉讼律师评估法律错误胜算。',
  },
  {
    title: '重新申请：境内受 s 48 条款封锁，境外须如实申报拒签史',
    summary: '境内被拒后多数签证受 s 48 限制；离境重递须逐条补证据，严禁隐瞒拒签史。',
    detail: '在澳洲境内被拒后，《移民法》s 48 条款禁止你在境内再递交绝大多数实质签证（仅配偶 820、保护签、过桥签及少数 491/494/190 等例外）。离境后在境外重新申请没有法律禁止，但此次拒签会永久记录在移民档案中，今后申请澳洲或美加英新等任何国家签证都必须如实申报，隐瞒将触发 PIC 4020 三年甚至十年禁令。',
  },
  {
    title: '部长干预（s 351）：仅限 ART 裁决后，且获批率极低',
    summary: '《移民法》s 351 允许移民部长基于“公共利益”替换 ART 决定，但属于非常规兜底。',
    detail: '申请部长干预的前提是已经收到 ART 的不利裁决；部长个人没有法定义务考虑任何一份请求，绝大多数请求不会进入部长桌面，且递交部长干预请求本身不会自动赋予你过桥签证。',
  },
  {
    title: '过桥签证终止红线：ART 维持原判后不会无限延续',
    summary: '一旦 ART 维持拒签决定，你的过桥签证将在通知后的法定天数内失效（以批准信为准）。',
    detail: '通常为收到决定通知后的 35 天左右（具体严格以你的 BVA/BVC/BVE 批准信条款为准）。务必在过桥签到期前完成离境、向法院递交司法复核，或递交 s 48 允许的合规新签证，避免沦为非法逾期滞留并触发 PIC 4014 三年禁令。',
  },
];

export const ART_FAQS = [
  {
    q: '学生签证被拒都能向 ART 上诉吗？',
    a: '只有「在澳洲境内递交」的 500 学生签证被拒，才能在收到拒签信后 28 天内向 ART 申请复审（递交复审时人也须在澳洲境内）。境外递交的 500 被拒没有实质复审权（拒签信会写 "no right of merits review"），只能针对拒签理由补齐证据后重新申请。2026 年 6 月 1 日起，学生签拒签复审一律改为书面审理、不开听证会。',
  },
  {
    q: 'ART 上诉费用多少？什么情况能减免或退费？',
    a: '常规移民类复审申请费为 A$3,727（每年 7 月 1 日按 CPI 上调），须在法定期限内付清。经济困难可申请减半（须先按期付全额或一半，再补交减免表与收支证明）。若裁决为推翻、更改或发回移民局重审，退还实付金额的 50%；被判无效（如无复审权）全额退费；维持原判或中途撤回不退费；书面审理不开听证会也不减费。保护签复审另计：2026 年 11 月 1 日起须在递交时先交 A$1,863.50（不可减免，羁留中免交，推翻/发回全退）。',
  },
  {
    q: 'ART 上诉一般要等多久？可以申请加急吗？',
    a: '按 ART 官方 2026-02-01 至 2026-07-31 结案数据：学生签拒签复审 50% 在 1 年 6 个月内结案、95% 在 2 年 1 个月内结案；访客签中位 10 个月，配偶签中位 3 年 2 个月。过桥签、羁留与取消类自动加急；若你现在已补齐当初缺失的硬标准（例如拿到新 CoE、达标语言成绩）或存在重大紧急人道情形，可提交书面证据申请优先审理。',
  },
  {
    q: '上诉等待期间能合法留在澳洲、能工作或出境吗？',
    a: '如你原申请时获发了过桥签，按期递交有效 ART 复审后过桥签会自动延续至复审结案，工作与学习条款通常沿用原过桥签设置。注意：签证被取消的情形一般不会自动获得过桥签，须单独办理合法过渡。复审期间如确需短期离境，务必先核实是否具备 BVB 出境权及案件状态再订票。',
  },
  {
    q: '2026 年 6 月 1 日后学生签上诉真的彻底不开听证会了吗？',
    a: '除极少数例外外，是的。2026 年 6 月 1 日起新递交、以及此前已递交但尚未分配仲裁员的 500 学生签拒签复审，均改为书面审理（on the papers）。仅因特定 PIC 公共利益条款（4001/4003B/4007/4010/4013/4014/4017/4018/4020）或特殊回返标准被拒的案件仍可能开听证会。因 GS（cl 500.212）被拒的一律书面审理，28 天回复期不可延长。',
  },
  {
    q: '签证已经过期了能直接向 ART 上诉吗？',
    a: '不能。ART 只复审移民局作出的拒签或取消行政决定，签证过期属于逾期滞留（Overstay），没有可复审的决定。须立刻申请过桥签证 E（BVE）恢复合法身份，再决定离境或递交合规新申请；切记逾期超过 28 天后离境将触发 PIC 4014 三年禁令。',
  },
  {
    q: '错过了 28 天期限，或者 ART 上诉输了，还有什么办法？',
    a: 'ART 法律上无权延长 28 天期限，错过即永久丧失实质复审权。后续仅余三条高门槛路径：① 境内改申不受 s 48 限制的少数签证（如合规配偶签）；② 离境后在境外针对拒签点补齐证据重递（须如实申报拒签史）；③ 针对 ART 决定在 35 天内向 FCFCOA 申请司法复核（仅审法律错误，成本高且胜率低）。部长干预仅在拿到 ART 决定后才可尝试。',
  },
  {
    q: 'ART 上诉的成功率到底有多高？',
    a: 'ART 官方按结案结果披露：2025-26 财年全部移民类结案 23,830 件，37% 推翻/更改/发回，21% 维持，31% 撤回。其中配偶签 309 高达 65%、820 达 61%，工作签 482 达 44%，毕业生签 485 达 42%，学生签 500 拒签为 41%（2026 年 7 月单月升至 48%）；访客签 600 仅 15%（55% 因无复审权直接被判无管辖）。真正决定胜败的，是能否在书面材料中把当初缺失的法定标准完整补齐并形成闭环证据。',
  },
];

export const ART_OFFICIAL_SOURCES = [
  { label: 'ART · Immigration and citizenship（复审范围、期限与加急）', url: 'https://www.art.gov.au/applying-review/migration-and-refugee' },
  { label: 'ART · Fees（A$3,727 申请费、经济困难减免与退费规则）', url: 'https://www.art.gov.au/applying-review/fees' },
  { label: 'ART · Student visa written reviews（2026-06-01 书面审理新规）', url: 'https://www.art.gov.au/' },
  { label: 'ART · Caseload Statistics & Processing Times（2025-26 财年官方统计）', url: 'https://www.art.gov.au/about-us/accountability-and-reporting/statistics' },
  { label: 'Federal Register of Legislation · Migration Act 1958 (s 338, s 347, s 367C–367H, s 477)', url: 'https://www.legislation.gov.au/C1958A00062/latest/text' },
  { label: 'Federal Register of Legislation · Migration Regulations 1994 (reg 4.13, 4.18–4.20)', url: 'https://www.legislation.gov.au/F1996B03551/latest/text' },
];

// Deep-dive editorial posts for ART related pages & 866 Protection Visa Reform
export const ART_RELATED_MODAL_POSTS = [
  {
    id: 'art-ref-2026-06-protection-866',
    category: '移民政策专题 · REF-2026-06',
    tag: '2026-11-01 生效新规',
    date: '2026-11-05',
    readTime: '12 分钟阅读',
    advisorKey: 'visa',
    title: '866 保护签新规（F2026L01448）：ART 复审先交 A$1,863.50 且在审禁申 BVB',
    summary: '深入拆解 2026 年 11 月 1 日起生效的 F2026L01448 修订条款：保护签复审前置缴费、不可减免、胜诉全退，以及在审期间彻底封堵过桥签证 B（BVB）出境通道的核心影响。',
    officialLinks: [
      { label: 'ART 官方复审费用说明', url: 'https://www.art.gov.au/applying-review/fees' },
      { label: '澳大利亚联邦法规库（Migration Regulations 1994）', url: 'https://www.legislation.gov.au/F1996B03551/latest/text' },
    ],
    checklist: [
      '核对复审递交日期是否在 2026 年 11 月 1 日（含）之后',
      '确认申请人是否处于移民羁留中或与已付费主申合并审理（免交情形）',
      '核查当前所持过桥签类型（BVA 不可凭此离境返澳）',
    ],
    sections: [
      {
        heading: '01 · 保护签 ART 复审从“输了再付”改为“递交即付 A$1,863.50”',
        body: '2026 年 11 月 1 日起，依据 F2026L01448 对 Migration Regulations 1994（reg 4.31B）的修订，保护签（含 866）被拒或取消后向 ART 申请复审时，必须在法定期限内当场缴纳 A$1,863.50（即常规移民复审费 A$3,727 的一半），且不可申请 50% 经济困难减免。若最终复审推翻、更改、发回或部长改判有利，该笔费用全额退还；仅羁留中申请人或合并审理的家庭成员免交。',
      },
      {
        heading: '02 · 保护签在审（含复审与司法复核）全面禁止申请 BVB 出境',
        body: '同步收紧的另一大关键点在于：保护签在审阶段、ART 复审阶段乃至联邦法院司法复核阶段，申请人将无法再获批过桥签证 B（BVB）以供短期出境返澳。仅持有 BVA 的申请人一旦离开澳洲，BVA 立即失效且无法凭其返回。',
      },
      {
        heading: '03 · 对访客签 / 学签规划者的合规警示',
        body: '过去市场上部分违规操作诱导持 600 访客签或学签到期者在境内递交无实质依据的保护签以“拖时间打工”，在新规下不仅面临前置现金成本、出境锁死与严厉真实性审查，更会留下严重不良移民记录并触发后续各类签证的品格/真实性拒签。任何签证衔接务必走合规学签、工签、雇主担保或家庭团聚正轨。',
      },
    ],
    takeaway: '切勿轻信“无条件拖时间转保护签”等违规传言。遇到签证到期或拒签危机，第一时间发拒签信给 UTOO 优途签证顾问（Vessine）做合法合规路径拆解。',
  },
  {
    id: 'art-refusal-letter-guide',
    category: '签证拒签诊断专栏',
    tag: '拒签信逐段拆解',
    date: '2026-12-20',
    readTime: '8 分钟阅读',
    advisorKey: 'visa',
    title: '拒签信长什么样？澳洲移民局 Decision Record 逐段结构与复审权解读',
    summary: '拿到澳洲移民局拒签邮件（Notification of refusal + Decision Record）先别慌：教你 3 分钟看懂复审权声明、28 天起算日、未满足法条与真实补证切入点。',
    officialLinks: [
      { label: 'ART 移民类复审官方指引', url: 'https://www.art.gov.au/applying-review/migration-and-refugee' },
      { label: 'Home Affairs 签证状态查询（VEVO）', url: 'https://online.immi.gov.au/evo/firstParty' },
    ],
    checklist: [
      '完整下载移民局邮件里的两份 PDF：Refusal Notification Letter 与 Decision Record',
      '立刻标记邮件发出日期（Notification Date）并倒推 28 天硬死线',
      '定位末尾 Review Rights 段落，确认是否具备 ART 复审权',
    ],
    sections: [
      {
        heading: '第一段：Refusal Notification（通知函头部与 Review Rights）',
        body: '第一份 PDF 写明签证类别、递交日期、决定日期、过桥签预计失效时间，以及最核心的「Review Rights（复审权）」段落。境内递交一般写明可在 28 calendar days 内向 ART 申请复审；境外普通 500/600 则会明确写着 “There is no right of merits review”。',
      },
      {
        heading: '第二段：Decision Record（决定记录 — 被拒法条定位）',
        body: '第二份 PDF 才是关键战场：签证官会列出法律框架（Criteria to be assessed）、你递交了哪些证据（Information and evidence considered），以及具体在哪一条不满意（Findings and Reasons）。例如 500 学签 80% 以上集中在 cl 500.212（Genuine Student 真实学生标准）或资金/课程价值存疑；485 多见于 AFP/英语时间线硬伤；820/309 多见于四大维度关系证据不足。',
      },
      {
        heading: '第三段：逐条反驳策略（书面审理时代的决胜点）',
        body: '2026 年 6 月 1 日起学生签 ART 复审全面书面化，你的律师/顾问必须把 Decision Record 中的每一段质疑拆解为“原质疑点 → 对应法律标准 → 新增客观书面证据 → 逻辑说明”四栏闭环，而不是情绪化申辩。',
      },
    ],
    takeaway: '收到拒签信后请把两份完整 PDF 第一时间发送给签证顾问 Vessine，24 小时内为您核对复审权、倒计时天数，并对比“ART 复审 vs 离境补证重递”的成本与胜率。',
  },
  {
    id: 'art-fcfcoa-judicial-review',
    category: '联邦法院司法复核',
    tag: 'FCFCOA 35 天期限',
    date: '2026-12-18',
    readTime: '7 分钟阅读',
    advisorKey: 'visa',
    title: '联邦巡回和家庭法院（FCFCOA）：司法复核只审法律错误，不重审事实',
    summary: 'ART 复审维持原拒签后，35 天内向 FCFCOA 申请司法复核的门槛、费用风险与真实胜率解析。',
    officialLinks: [
      { label: 'FCFCOA 移民司法复核官方指引', url: 'https://www.fcfcoa.gov.au/migration-law' },
      { label: 'Migration Act 1958 s 477（35 天法定期限）', url: 'https://www.legislation.gov.au/C1958A00062/latest/text' },
    ],
    checklist: [
      '确认收到 ART 书面裁决书的日期（严格 35 天诉讼时效，s 477）',
      '准备完整的 ART Decision Record 与先前提交的全部书面证据卷宗',
      '由具备联邦法院出庭资格的澳洲移民律师出具法律错误初步意见',
    ],
    sections: [
      {
        heading: '01 · 什么是“管辖权错误（Jurisdictional Error）”？',
        body: 'FCFCOA 不是第二次 ART 仲裁庭：法官不会因为你后来又考出了雅思或又存了更多钱就判你赢。法院唯一审查的是 ART 仲裁员在作出决定时是否犯了法律程序错误——例如忽略了你明确提交的关键核心证据、剥夺了法定 28 天/14 天书面回复权、曲解了《移民法》法条含义或存在明显偏见。',
      },
      {
        heading: '02 · 胜诉后果与败诉诉讼费风险',
        body: '即使在 FCFCOA 胜诉，法院也无权直接给你下签，而是发出命令撤销 ART 原决定并发回 ART 重新审理。反之，若没有扎实法律错误却盲目起诉，败诉后法院通常会判令申请人承担澳洲移民局（部长一方）的律师费用（往往高达数千至上万澳元）。',
      },
    ],
    takeaway: '切勿把联邦法院当作“延期留澳工具”。是否值得启动 35 天司法复核，务必先由专业团队审查 ART 裁决书全文是否存在可成立的法律错误。',
  },
  {
    id: 'art-bridging-visa-guide',
    category: '过桥签证身份指南',
    tag: 'BVA / BVB / BVE 全解析',
    date: '2026-12-22',
    readTime: '7 分钟阅读',
    advisorKey: 'visa',
    title: '过桥签证 A / B / E：ART 复审期间身份延续、出境申请与逾期补救',
    summary: '搞清楚 BVA 延续、BVB 临时出境与 BVE 逾期滞留合法化的核心边界，避免误触 PIC 4014 三年禁令。',
    officialLinks: [
      { label: 'Home Affairs · Bridging Visas 官方总览', url: 'https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/bridging-visa-a-010' },
      { label: 'VEVO 在线查询当前过桥签状态与工作条款', url: 'https://online.immi.gov.au/evo/firstParty' },
    ],
    checklist: [
      '通过 VEVO 核对当前过桥签类别（010 BVA / 020 BVB / 030 BVC / 050 BVE）',
      '核对工作条款（8101 禁工 / 8104 限工 / 无工作限制）与失效触发条件',
      '如需在等待期离境，务必提前 2–4 周在线递交 BVB（仅限现持 BVA/BVB 且有合理事由者）',
    ],
    sections: [
      {
        heading: '01 · 过桥签证 A（BVA · 010）：境内递签与 ART 复审期间的合法保护伞',
        body: '只要你在有效实质签证到期前于澳洲境内递交有效新签证，移民局即自动批出 BVA；若后续被拒并在 28 天内递交有效 ART 复审，原 BVA 会自动延续至 ART 作出裁决后的法定宽限期（通常 35 天左右，以批准信为准）。注意：BVA 没有出境返澳权，一旦直接离境立即失效！',
      },
      {
        heading: '02 · 过桥签证 B（BVB · 020）：唯一可合法短期离境返澳的过桥签',
        body: '现持 BVA/BVB 的申请人在签证审批或 ART 复审期间，如因家庭、商务或紧急事务需要短期出境，必须提前通过 ImmiAccount 申请 BVB（需缴政府费并说明具体出行日期与理由），在获批指定旅行期（Travel Facility）内返回澳洲。注意：2026 年 11 月 1 日起保护签在审阶段不可再申 BVB。',
      },
      {
        heading: '03 · 过桥签证 E（BVE · 050）：签证过期或被取消后的紧急合法化通道',
        body: '若不慎签证过期（Overstay）或签证被取消失去合法身份，切忌拖延成为非法居留者！应立即申请 BVE 恢复合法停留身份，并规划离境或合规签证路径。特别提醒：逾期超过 28 天后才离境，绝大多数临时签证将自动触发 PIC 4014 三年入境禁令！',
      },
    ],
    takeaway: '涉及签证取消、过桥签失效或出境安排时，先查 VEVO 再咨询签证顾问 Vessine，切勿凭经验直接订机票离境。',
  },
];
