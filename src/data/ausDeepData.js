// Complete Sanitized Australian Study, Visa, Migration & Policy Research Dataset
// Zero third-party agency branding or personal names. All data reflects public Australian Government snapshots (Dec 2026).

export const JOURNEY_10_STAGES = [
  { no: '01', label: '梦想', en: 'DREAM', text: '上课时走了神，满脑子都是澳洲——悉尼歌剧院、乌鲁鲁、阳光海岸与八大校园。一个念头，就是故事的开始。', tag: '确定留学目标', view: 'country' },
  { no: '02', label: '英语', en: 'ENGLISH', text: '第一次模拟考只有 5.0，刷题、练口语、上专项课，第二次稳稳考到 7.0——每一步努力都算数。', tag: '雅思 / PTE 突破', view: 'tutoring' },
  { no: '03', label: 'Offer', en: 'OFFERS', text: '墨大、悉大、UNSW 等理想院校 Offer 陆续抵达，第一时间和家人朋友分享喜悦。', tag: '检索 24,600+ 课程', view: 'study' },
  { no: '04', label: '签证', en: 'VISA', text: '拿到 CoE、核对 GS 学习计划与资金门槛，手机一震，移民局下签邮件来了——500 学生签证正式获批！', tag: '500 学签流程', view: 'visa' },
  { no: '05', label: '出发', en: 'DEPARTURE', text: '打包行李、完成国内指定体检与行前清单核对，告别家人奔赴更大的世界。', tag: '33 家体检中心', view: 'country' },
  { no: '06', label: '落地', en: 'ARRIVAL', text: '机场接机、办理电话卡与银行开户、TFN 税号与公寓入住，澳洲主要城市均可无缝衔接安排。', tag: '3 档落地套餐', view: 'country' },
  { no: '07', label: '毕业', en: 'GRADUATION', text: '斑马讲师一路陪跑作业、论文与期末冲刺，把学士帽抛向天空——带走的不只是一纸学位，还有高分 GPA。', tag: '斑马 1V1 辅导', view: 'tutoring' },
  { no: '08', label: '485', en: '485 VISA', text: '完课 6 个月内递交毕业生临时工作签证，本科/硕士 2 年起，偏远地区还可再加 1–2 年积累本地工时。', tag: '485 工签规划', view: 'visa' },
  { no: '09', label: 'PR', en: 'PERMANENT RESIDENCE', text: '189 / 190 / 491 技术移民或 482/186 雇主担保，提前对照 2027 新打分表排好每一步，把旅程变成家。', tag: '2027 打分测算', view: 'visa' },
  { no: '10', label: '更多可能', en: 'BRIGHTER FUTURE', text: '留学不只是为了一张证书，更是为了开拓眼界与人生选择。UTOO 优途 × 斑马讲师陪你走稳每一步。', tag: '对接专属顾问', view: 'home' },
];

// ALL 78 Official Visa Processing Times (days, Home Affairs snapshot Dec 2026)
export const VISA_PROCESSING_TIMES_78 = [
  ['500', 'Student visa — Schools（中小学）', 13, 18, 36, 216],
  ['500', 'Student visa — Foreign Affairs / Defence', 1, 6, 21, 48],
  ['500', 'Student visa — VET（职业教育）', 56, 212, 225, 237],
  ['500', 'Student visa — Postgraduate Research（研究硕博）', 11, 32, 64, 97],
  ['500', 'Student visa — Higher Education（高等教育）', 10, 27, 66, 223],
  ['500', 'Student visa — Non-Award（非学历交换）', 1, 1, 1, 9],
  ['500', 'Student visa — Independent ELICOS（独立语言）', 2, 16, 28, 57],
  ['600', 'Visitor — Tourist（旅游探亲）', 7, 19, 28, 34],
  ['600', 'Visitor — Sponsored Family（亲属担保）', 28, 44, 57, 133],
  ['600', 'Visitor — Business Visitor（商务访客）', 4, 7, 15, 28],
  ['189', 'Skilled Independent — New Zealand Stream', 1563, 1713, 1886, 2161],
  ['189', 'Skilled Independent — Points-Tested（打分独立技术）', 85, 101, 137, 315],
  ['190', 'Skilled Nominated（州担保技术永居）', 152, 220, 361, 497],
  ['482', 'Skills In Demand — Sponsorship（雇主担保资格）', 13, 19, 24, 49],
  ['482', 'Skills In Demand — Nomination（雇主提名）', 1, 24, 124, 203],
  ['482', 'Skills In Demand — Specialist Skills（高薪专才）', 36, 59, 83, 96],
  ['482', 'Skills In Demand — Core Skills（核心技能）', 48, 104, 181, 285],
  ['482', 'Skills In Demand — Labour Agreement（劳工协议）', 123, 172, 227, 244],
  ['491', 'Skilled Work Regional — Family Sponsored（亲属偏远）', 71, 110, 156, 208],
  ['491', 'Skilled Work Regional — State/Territory（偏远州担）', 146, 161, 358, 629],
  ['485', 'Temporary Graduate — PVEW（职业教育后工作）', 29, 64, 102, 122],
  ['485', 'Temporary Graduate — PHEW（高等教育后工作）', 5, 20, 43, 94],
  ['820', 'Partner Visa — Onshore Provisional（境内配偶临居）', 594, 645, 772, 895],
  ['590', 'Student Guardian（学生监护人）', 16, 33, 107, 241],
  ['186', 'ENS — Direct Entry（一步到位雇主永居）', 376, 593, 666, 719],
  ['186', 'ENS — Transition（临居转永居）', 369, 509, 645, 710],
  ['186', 'ENS — Agreement（劳工协议通道）', 309, 324, 348, 386],
  ['407', 'Training Visa（培训签证）', 232, 310, 406, 476],
  ['157', 'Three Month RRV（3 个月居民往返）', 5, 8, 39, 59],
  ['188', 'BIIP Extension（商业创新延期）', 188, 270, 306, 342],
  ['403', 'PALM Scheme（太平洋劳务）', 14, 15, 18, 25],
  ['100', 'Partner Visa — Offshore Permanent（境外配偶永居）', 230, 268, 400, 569],
  ['400', 'Short Stay Activity（短期专才工作）', 7, 10, 13, 30],
  ['417', 'Working Holiday（打工度假）', 74, 76, 77, 92],
  ['445', 'Dependent Child（受抚养子女）', 671, 764, 876, 987],
  ['651', 'eVisitor（欧洲电子访客）', 1, 1, 1, 1],
  ['870', 'Sponsored Parent — Sponsorship（担保资格）', 88, 99, 102, 114],
  ['403', 'MATES（特定交流工作签）', 55, 69, 91, 106],
  ['117', 'Orphan Relative（孤儿亲属）', 1557, 2163, 2549, 2809],
  ['601', 'ETA（电子旅行许可）', 1, 1, 1, 1],
  ['988', 'Maritime Crew（海员签证）', 1, 1, 1, 1],
  ['858', 'Global Talent（全球人才旧通道）', 389, 490, 578, 728],
  ['870', 'Sponsored Parent — Visa（父母临居签证）', 192, 207, 244, 275],
  ['802', 'Child Visa Onshore（境内子女）', 530, 596, 772, 981],
  ['403', 'Domestic Worker Diplomatic（外交随员）', 4, 14, 41, 103],
  ['408', 'Temporary Activity — Social & Cultural', 3, 8, 15, 27],
  ['403', 'Foreign Gov Agency（外国政府机构）', 13, 37, 84, 112],
  ['602', 'Medical Treatment（医疗签证）', 4, 25, 68, 103],
  ['191', 'Permanent Residence Skilled Regional（偏远转PR）', 229, 245, 257, 313],
  ['155', 'Five Year RRV（5 年居民往返）', 1, 1, 3, 6],
  ['408', 'Temporary Activity — Sporting（体育活动）', 7, 15, 27, 54],
  ['408', 'Temporary Activity — Exchange（交流项目）', 18, 29, 41, 50],
  ['408', 'Temporary Activity — Superyacht Crew', 2, 4, 20, 56],
  ['101', 'Child Visa Offshore（境外子女）', 565, 687, 917, 1028],
  ['462', 'Work and Holiday（打工与度假）', 95, 99, 105, 115],
  ['494', 'SESR — Employer Sponsored（偏远雇主担保）', 96, 217, 295, 362],
  ['888', 'BIIP Investor（商业投资永居）', 100, 124, 150, 182],
  ['494', 'SESR — Labour Agreement（偏远劳工协议）', 123, 306, 344, 390],
  ['801', 'Partner Visa — Onshore Permanent（境内配偶永居）', 112, 133, 330, 588],
  ['888', 'BIIP Business Innovation（商业创新永居）', 72, 294, 304, 350],
  ['408', 'Temporary Activity — Research（科研活动）', 78, 121, 132, 141],
  ['408', 'Temporary Activity — Religious Work', 119, 159, 237, 294],
  ['132', 'Business Talent（商业天才历史类别）', 1744, 2035, 2097, 2130],
  ['408', 'Temporary Activity — Special Programs', 7, 11, 25, 85],
  ['102', 'Adoption（领养签证）', 226, 315, 433, 662],
  ['408', 'Temporary Activity — Entertainment', 6, 11, 20, 26],
  ['403', 'Government Agreement（政府协议）', 6, 15, 31, 37],
  ['461', 'NZ Citizen Family Relationship（新西兰亲属）', 113, 148, 177, 224],
  ['771', 'Transit Visa（过境签证）', 1, 3, 10, 15],
  ['858', 'National Innovation Visa（国家创新永居）', 38, 75, 93, 116],
  ['300', 'Prospective Marriage（未婚夫妻签）', 465, 675, 896, 1000],
  ['887', 'Skilled Regional PR（旧偏远转永居）', 264, 306, 327, 341],
  ['309', 'Partner Visa — Offshore Provisional（境外配偶临居）', 484, 591, 890, 946],
  ['888', 'BIIP Significant Investor（重大投资永居）', 92, 139, 203, 305],
  ['187', 'RSMS Transition（偏远雇主旧通道）', 42, 73, 109, 155],
  ['489', 'Skilled Regional（旧偏远州担历史数据）', 1745, 1798, 2020, 2230],
  ['476', 'Recognised Graduate（历史数据）', 632, 757, 966, 1308],
  ['124', 'Distinguished Talent（历史数据）', 941, 973, 1015, 1058],
];

// Student Visa Grant Rates (2025-12 to 2026-11 Offshore, data.gov.au snapshot)
export const GRANT_RATE_STATS = {
  period: '2025-12 至 2026-11（澳洲境外递交口径）',
  overall: { rate: '73.6%', granted: '171,232', refused: '61,377', total: '232,609' },
  byCountry: [
    { name: '中国大陆', rate: 94.5, note: '49,160 获批 / 52,007 决定（决策量全球第一）', highlight: true },
    { name: '印度', rate: 54.2, note: '审理趋严，重点核查资金与 GS 逻辑', highlight: false },
    { name: '尼泊尔', rate: 31.2, note: 'VET 板块拒签率偏高', highlight: false },
    { name: '肯尼亚', rate: 28.2, note: '高风险 Evidence Level 抽查', highlight: false },
  ],
  bySector: [
    { name: '中小学（Schools）', rate: 91.8 },
    { name: '研究型硕博（PG Research）', rate: 90.4 },
    { name: '高等教育（Higher Ed）', rate: 73.3 },
    { name: '职业教育（VET）', rate: 32.4 },
  ],
};

// Schools Allocation & NOSC Status (197 providers snapshot Dec 2026)
export const NOSC_STATUS = {
  updated: '2026-12-18',
  providers: { total: 197, p1: 183, p2: 8, p3: 6 },
  he: { used: '59,900', cap: '200,500', pct: 29.9 },
  vet: { used: '11,000', cap: '87,900', pct: 12.5 },
};

// ART Review & FCFCOA Judicial Review Exact Official Data
export const ART_FCFCOA_DATA = {
  art: {
    deadline: '普通拒签 28 个自然日（羁押 14 天，不可延期）',
    fee: 'A$3,727（经济困难可减半，翻案退还 50%）',
    protectionFee: '2026-11-01 起保护签预缴 A$1,863.50',
    rule2026: '2026-06-01 起学签复审实施 Div 8AA 书面审理（on the papers），原则取消口头听证',
    stats2526: [
      { label: '全移民类总结案', value: '23,830 件', rate: '推翻/发回率 37%' },
      { label: '500 学签拒签', value: '中位 1.5 年', rate: '推翻/发回率 41%' },
      { label: '820 境内配偶签', value: '中位 3.2 年', rate: '推翻/发回率 61%' },
      { label: '309 境外配偶签', value: '中位 3.2 年', rate: '推翻/发回率 65%' },
      { label: '600 访客签', value: '书面复审', rate: '推翻/发回率 15%' },
    ],
  },
  fcfcoa: {
    scope: '仅审查法律程序是否合法（Jurisdictional Error），不重新审理事实本身',
    deadline: '35 个自然日内立案',
    filingFee: 'A$4,015（减免档 A$2,005）',
    hearingFee: 'A$2,395（减免档 A$995）',
    adverseCost: '终审败诉对方律师费风险最高可达 A$9,097.93',
    duration: '约 6–12 个月',
  },
};

// 8 Assessing Authorities + 4 Skilled Occupation Lists + Regional Cat 2/3
export const ASSESSING_AUTHORITIES = [
  { code: 'TRA', name: 'Trades Recognition Australia（技工/厨师/木工/汽修）', pages: '275 页认证课程' },
  { code: 'Ahpra', name: '澳洲卫生从业者监管局（护理/医学/药学/心理）', pages: '81 页认证课程' },
  { code: 'ACS', name: '澳大利亚计算机协会（IT/软件/网络/数据）', pages: '48 页认证课程' },
  { code: 'CPA', name: '澳洲会计师公会 / CA ANZ / IPA（会计审计）', pages: '41 页认证课程' },
  { code: 'EA', name: '澳大利亚工程师协会（土木/机械/电气/结构）', pages: '31 页认证课程' },
  { code: 'AITSL', name: '澳大利亚教学与学校领导协会（幼教/中小学）', pages: '29 页认证课程' },
  { code: 'ACECQA', name: '澳洲儿童教育与保育质量局（幼教认证）', pages: '13 页认证课程' },
  { code: 'CWA', name: '社区工作者认证协会（社工/社区服务）', pages: '9 页认证课程' },
];

export const SKILLED_LISTS_SUMMARY = [
  { code: 'MLTSSL', count: 217, visas: '189 / 190 / 491 / 485', desc: '中长期战略紧缺职业清单，唯一可直申 189 独立技术移民' },
  { code: 'STSOL', count: 216, visas: '190 / 491', desc: '短期技能职业清单，需走州担保或雇主担保渠道' },
  { code: 'ROL', count: 77, visas: '491 / 494', desc: '偏远地区专属职业清单，叠加偏远加分与 DAMA' },
  { code: 'CSOL', count: 456, visas: '482 / 186', desc: '核心技能职业清单（Core Skills），覆盖新政 482/186 雇主担保' },
];

export const MANDATORY_482_GROUPS = [
  { authority: 'TRA 技工类（24 个职业）', note: '按护照国强制执行 OSAP / TSS 技工职业评估', items: '厨师 Chef、木工 Carpenter、水暖工 Plumber、电工 Electrician、汽车维修 Motor Mechanic、砌砖、抹灰、焊工、金属加工等 24 个职业' },
  { authority: 'VETASSESS（全护照强制）', note: '无论国籍均须通过职业评估', items: '511112 Program or Project Administrator（项目管理员）' },
];

export const REGIONAL_AREAS_COMPARISON = [
  {
    type: 'Category 2 · 城市及主要偏远中心',
    cities: 'Perth 珀斯、Adelaide 阿德莱德、Gold Coast 黄金海岸、Sunshine Coast 阳光海岸、Canberra 堪培拉、Newcastle 纽卡斯尔、Wollongong 卧龙岗、Geelong 吉朗、Hobart 霍巴特',
    benefits: ['485 毕业生工签额外延长 +1 年', '偏远地区学习额外加 5 分（2027 新政保留给 190/491）', '享偏远地区州担保专属通道'],
  },
  {
    type: 'Category 3 · 其他偏远地区',
    cities: '除悉尼、墨尔本、布里斯班及上述 9 城外的全澳其他城镇与地区',
    benefits: ['485 毕业生工签额外延长 +2 年', '独享 11,200 偏远专项提名名额', '优先谈判及对接 13 大 DAMA 降门槛协议'],
  },
];

export const EXTRA_EXAMS_AND_PY = [
  {
    name: 'PY 职业年（Professional Year）',
    badge: '现行 +5 分',
    cost: '视机构约 A$7,000–13,000',
    summary: '44 周课程含 12 周澳洲本地企业实习，面向持有 485 工签的会计（SMIPA）、IT（ACS）与工程（EA）毕业生。注：2027-07-01 新打分表拟取消 PY 单项加分，需结合毕业时间决策。',
  },
  {
    name: 'CCL 社区语言考试（NAATI）',
    badge: '+5 分 · 线上口译',
    cost: 'A$814（复议 A$187）',
    summary: '两段各约 300 词中英对话口译（满分 90 分，须单段 ≥29 且总分 ≥63），考后 8–10 周出分，通过 myNAATI 7 步报名。',
  },
  {
    name: 'CASPer 情境判断测试',
    badge: '幼教/教育必考',
    cost: 'A$80（不退费）',
    summary: 'Monash、RMIT、La Trobe、Deakin 等院校幼教/教育入学必考。14 个情境（8 视频+6 文字，90–110 分钟），1–9 分制独立评卷，2–3 周直发大学。',
  },
];

// 12 Job Profiles with Hourly Salaries & Cert Requirements (Sanitized Short Courses Extension)
export const JOB_CERT_PROFILES = [
  { job: '建筑普工 / 场地协助', salary: 'A$30–38 / hr', req: '白卡 CPCWHS1001', bonus: '高空作业 / 交通指挥' },
  { job: '仓库叉车操作员', salary: 'A$31–40 / hr', req: '叉车证 LF (TLILIC0003)', bonus: '拣货叉车 LO / 白卡' },
  { job: '咖啡师 / 精品餐饮', salary: 'A$28–36 / hr', req: '咖啡师证 SITHFAB025', bonus: '食品安全 L1/L2' },
  { job: '安保 / 活动秩序员', salary: 'A$32–42 / hr', req: '安保二级 CPP20218', bonus: '急救含 CPR' },
  { job: '交通指挥员（Traffic Controller）', salary: 'A$35–48 / hr', req: '交通指挥证 RIIWHS205E', bonus: '白卡 + 州交通局牌照' },
  { job: '养老 / 残障护工（NDIS）', salary: 'A$34–46 / hr', req: '个人支持三级 CHC33021', bonus: '急救 CPR + 协助用药证' },
  { job: '商用厨师 / 帮厨', salary: 'A$30–44 / hr', req: '食品安全 L1/L2', bonus: '商业烹饪 Cert III' },
  { job: '挖掘机 / 重型机械手', salary: 'A$40–55 / hr', req: '挖掘机操作证 RIIMPO320A', bonus: '白卡 + 密闭空间' },
  { job: '高空外墙 / 维修技工', salary: 'A$38–52 / hr', req: '高空作业证 RIIWHS204E', bonus: 'EWP 黄卡 / WP 牌' },
  { job: '脚手架技工（Scaffolder）', salary: 'A$40–58 / hr', req: '初级脚手架 SB 级', bonus: '白卡 + 高空作业' },
  { job: '酒店 / 活动管理督导', salary: 'A$30–39 / hr', req: '食品安全 L2 + RSA', bonus: '酒店管理文凭' },
  { job: '私人健身教练', salary: 'A$35–60 / hr', req: '健身三级/四级 SIS30321', bonus: '急救含 CPR' },
];

// Transfer 7-Stage Practical Case Study (Master + Carpentry CPC30220 Concurrent CoE)
export const TRANSFER_7_STAGES = [
  { s: '01', title: '主课顺利入学', desc: '持 500 学生签入读墨尔本大学/主流高校 Master 主课，保持良好出勤与 GPA。' },
  { s: '02', title: '满 12 个月加读木工', desc: '主课满限制期后合规办理平行读书（Concurrent CoE），周末修读木工 Cert III (CPC30220)，不动主课学签。' },
  { s: '03', title: '毕业即申 TRA PSA', desc: '完成木工课程与要求工时后立即递交 TRA 预评估（PSA）。注意：PSA 获批前工时不计入下一步！' },
  { s: '04', title: '注册 JRE 积累工时', desc: '雇主须具备 ABN 与 WorkCover，按合法 PAYG 方式发薪（不可纯 ABN），稳步积累 1,725 小时工时。' },
  { s: '05', title: '衔接 485 工签全职干满', desc: '利用毕业后的 485 工签全职完成 JRWA 职场评估与剩余合法工作小时。' },
  { s: '06', title: '拿到 JRFA 正式职评', desc: '集齐完整工作证据与工资单后获发全澳认可的木工正式职业评估函。' },
  { s: '07', title: '递交 EOI 冲刺永居', desc: '同步评估 189 独立技术、190/491 偏远州担保或 482/186 雇主担保路径。' },
];

// RPL 14 Core FAQs & Transfer 9 Core FAQs
export const RPL_FAQS = [
  { q: '什么是澳洲 RPL 经验认证？没有上课真的正规吗？', a: 'RPL（Recognition of Prior Learning，先前学习认可）是澳洲联邦政府 AQF 框架下完全合法的学历认证方式。由在 training.gov.au 注册的合规 RTO 评估您过往的真实工作经验与技能证据，颁发的证书与在校上课完全同等有效，并可同步至官方 USI 记录查验。' },
  { q: '国内的工作经验可以申请澳洲 RPL 吗？', a: '可以。海内外相关行业的真实工作经验均可用于整理证据包（含工作照片、操作视频、雇主证明信、工资单或社保记录等），具体要求依证书等级与行业略有差异。' },
  { q: 'RPL 证书最快多久能拿证？', a: '证据齐全且审核顺利的热门证书（如商业文凭、烹饪、建筑施工等），常规周期约 2–4 周；加急评估通道最快可 1 周内出证。' },
  { q: '所有 140 项证书都可以纯 RPL 吗？', a: '全部 140 项支持 RPL 评估，其中 8 项涉及特定更新单元须配套 Gap Training 补差培训（约 A$200/单元），7 项支持在线课程模式，护理/幼教类如无本地实习经历可能需约 A$500 安排实习。' },
  { q: 'RPL 价格大概多少？是否分 PR 和临时签证？', a: 'PR/公民起步价约 A$2,500–A$19,500（木工、厨师、商业文凭等热门证书约 A$2,550 起）；境内临签或境外申请因审核与补件差异可能略有不同，具体以顾问按证书代码核实为准。' },
  { q: '如何防范黑心 RTO 被批量撤证的风险？', a: '公开数据统计自 2017 年以来 ASQA 已作出 28 起批量撤销决定（涉及 25 家 RTO，近两年占 18 起）。我们坚持严筛在 training.gov.au 监管记录良好的合规合作 RTO，并在下证后协助学生在官方 USI 系统核验。' },
  { q: '拿了 RPL 证书可以直接做技术移民职业评估吗？', a: '视具体职业评估机构而定：RPL 证书可用于建筑执照、求职加薪或部分评估路径（如 TRAOSAP / 补充学历），但不能替代移民局要求的正规 2 学年澳洲学习加分。' },
  { q: '申请 RPL 没通过怎么办？', a: '若因真实工作经验不足或证据链未能达标导致未通过评估，我们将先指导补充材料或转走补差培训；仍无法获批则按透明合同条款退还对应服务费。' },
];

export const TRANSFER_FAQS = [
  { q: '主课读了不到 12 个月，还能转学或平行加读吗？', a: '2026 年 10 月 2 日至 2027 年 6 月 30 日期间，主课转学限制期临时延长为 12 个月（中小学维持 6 个月）。未满 12 个月必须先向原校申请并获批 Release Letter（释放信），切勿未获批就直接退课或中断出勤。' },
  { q: '平行加读（Concurrent CoE）会影响我原本的主课 500 签证吗？', a: '满 12 个月后合规申请平行加读，不会取消原有主课 CoE 与现有 500 学签。但前提是必须同时保障主课和加读课程的出勤率与学业进度，避免触发 8202 条款违规。' },
  { q: '本科或硕士降级转读 VET 技工课程有什么风险？', a: '跨 AQF 层级降级转读不再属于「同级或升级」，极可能触发必须离境重新申请 500 学签（2026 年 10 月起新规）且面临更严格的 GS 真实学生审核。务必先评估平行加读替代方案。' },
  { q: '转学能减免多少学分？', a: '相同或相近专业（例如商科转商科、IT 转 IT）通常可申请 RPL/Credit Transfer 减免 0.5–1.5 年学分，具体以新校提供的课程大纲比对结果为准。' },
  { q: '如果原学校拒绝签发 Release Letter 怎么办？', a: '收到拒绝信后通常享有 20 个工作日的校内申诉期，可补充学业不匹配、健康/经济变化或专业发展证据进行正式复议。' },
];

// Sanitized Transparent Reference Service Fees Table (24 core items)
export const PUBLIC_SERVICE_FEES = [
  { cat: '学校申请', item: '澳洲境外新生课程申请（八大/主流）', price: '免费 (A$0)', note: '含选校方案与 Offer 跟进' },
  { cat: '学校申请', item: '澳洲境内常规转学 / 换校', price: 'A$500', note: '衔接新旧 CoE 与时间线' },
  { cat: '学校申请', item: '平行加读（Concurrent Study）', price: 'A$400', note: '满限制期适用；未满需办释放信' },
  { cat: '签证服务', item: '500 境外首签（通过 UTOO 申澳洲八大）', price: '免费 (A$0)', note: '含 GS 学习计划与材料核对' },
  { cat: '签证服务', item: '500 境外首签（非八大）', price: 'A$550 / ¥5,000', note: '人民币结算支持分期' },
  { cat: '签证服务', item: '500 境内续签（豁免通道）', price: 'A$330', note: '含 GS 与全部签证文书' },
  { cat: '签证服务', item: '485 毕业生工作签证', price: 'A$99', note: '约 ¥432（不含政府费）' },
  { cat: '签证服务', item: '600 访客签（国内递交 / 境内续签）', price: '¥2,000 / A$240', note: '国内 ¥2,000 含签证费' },
  { cat: '签证服务', item: '820 / 801 境内配偶签（标准 / Sch 3）', price: 'A$4,500 / A$6,000', note: '四大关系支柱完整整理' },
  { cat: '签证服务', item: '309 / 100 境外配偶签', price: 'A$4,500', note: '含两阶段全套文书指导' },
  { cat: '签证服务', item: '482 雇主担保（SBS / 提名+签 / 全包）', price: 'A$1,299–5,500', note: '不含官方 levy' },
  { cat: '签证服务', item: 'ART 移民复审上诉代理', price: 'A$1,000', note: '不含 ART 申请费 A$3,727' },
  { cat: '小课程', item: '白卡 A（墨尔本 City 中文周末班）', price: 'A$199', note: '次日出完成信，15–18 天寄卡' },
  { cat: '小课程', item: '叉车 LF（含培训+考试）', price: 'A$599', note: '中文理论+2 天实操' },
  { cat: '小课程', item: '挖掘机操作证（有经验 / 无经验）', price: 'A$1,399 / A$1,599', note: '全澳通用实操证' },
  { cat: '增值服务', item: '职业评估代办（TRA/ACS/EA/CPA）', price: 'A$990', note: '评估机构官方费另付' },
];

// Sanitized Recent Approval Showcase (Zero agency/personal leaks)
export const RECENT_VISA_CASES = [
  { type: '500 学签', title: '墨尔本大学文学学士 · 雅思 7.0 当天获批', timeline: '递交当日下签', detail: '背景清晰、GS 逻辑完整、资金与回国联系佐证齐全，无电调无补件秒批。', stats: '境外 P1' },
  { type: '500 语言签', title: '纯语言课程（ELICOS）· PTE 10 分 22 天获批', timeline: '22 天下签', detail: '针对低基础语言申请人重构真实学习动机与职业规划时间线，一次过审。', stats: '境外直申' },
  { type: '500 打包课', title: 'IT 信息技术硕士打包课程 · 2 天极速下签', timeline: '2 天下签', detail: '双 CoE 无缝衔接语言与主课，提前预检 8501 OSHC 与资金流水完整性。', stats: '高等教育' },
  { type: '485 工签', title: '悉尼商科硕士毕业 · 完课后 18 天批签', timeline: '18 天下签', detail: '提前准备 AFP 无犯罪与 OVHC 保险，规避 6 个月窗口截止风险。', stats: 'PHEW 2–3年' },
];

export const CASE_ARCHIVE_COUNTS = [
  { label: '500 学生签证', count: 224 },
  { label: '澳洲境内录取', count: 200 },
  { label: '600 访客签证', count: 121 },
  { label: '澳洲境外录取', count: 115 },
  { label: '485 毕业生工签', count: 38 },
  { label: '820 配偶签证', count: 3 },
];

// ALL 33 Policy Briefings & Research Reports (Sanitized from Appendix D!)
// Every single item opens cleanly in the centered Desktop Document Modal!
const REPORTS_RAW = [
  ['REF-2026-13', '研究报告', '2026-12-24', '189 六月轮 10,000 份邀请流向深度分析', '拆解 189 最新大轮次邀请分数分布、医疗/教育/建筑三大优先板块占比及普通职业回暖信号。', 'visa'],
  ['REF-2026-14', '研究报告', '2026-12-22', '2026–27 澳洲永居配额解析：总数 185,000，偏远大减 57%', '年度规划配额结构重大调整：雇主担保升至 58,040 席，偏远州担配额缩减至 14,110，留学转永居更需瞄准雇主与高语言。', 'visa'],
  ['REF-2026-15', '研究报告', '2026-12-20', '澳洲技术签证审理顺位 9 年换 9 次（20 份部长令全梳理）', '复盘 2017 年以来部长令对医疗、教育、建筑与偏远地区申请人的排序变迁，指导选专业避坑。', 'visa'],
  ['REF-2026-16', '研究报告', '2026-12-19', '2025–26 与 2026–27 全澳 8 州州担保配额对比', '横向对比 NSW、VIC、TAS、WA、SA、QLD、NT、ACT 两年初始配额增减与开放策略变化。', 'visa'],
  ['REF-2026-17', '研究报告', '2026-12-18', '澳洲内政部公开信息（OSINT）核查逻辑与合规边界', '详解签证官如何交叉核对公开社交、学习与雇主信息，提醒申请人确保材料真实一致。', 'visa'],
  ['REF-2026-12', '研究报告', '2026-12-15', '境内与境外签证递交、批签与审理顺位全解析', '对比境内递交过桥签权益、A$1,500 附加费及境外低费用与更快顺位之间的最优决策。', 'visa'],
  ['POLICY-2026-01', '政策解读', '2026-12-14', '2027-07-01 技术移民新打分表（F2026L01742）逐项拆解', '21–29 岁升至 40 分、Superior 英语升至 40 分、博士/优先技能 50 分，取消 PY 与 STEM 单项加分。', 'visa'],
  ['POLICY-2026-02', '政策解读', '2026-12-12', '澳洲学校倒闭学费退款（TPS 学费保障计划与时间线）', '解析院校停办时国际学生如何通过 TPS 通道申请转学安置或原路退回未消费学费。', 'study'],
  ['REF-2026-11', '研究报告', '2026-12-10', '移民代理准则第 19 条改写（2027-03-16 生效）解读', '明确「无合理获批前景」案件代理披露义务，推动行业更加透明合规。', 'visa'],
  ['REF-2026-10', '研究报告', '2026-12-08', '出境递学签再回澳申请过桥签：2026-12-05 起新规警示', '提醒持临时签证同学切勿试图绕道离境递交后回澳混过桥签，避免申请被直接判定无效。', 'visa'],
  ['POLICY-2026-03', '政策解读', '2026-12-05', '打工度假签二签/三签抽签与 120 天新规详解', '梳理 417/462 续签工作证明新要求与指定偏远行业清单。', 'visa'],
  ['POLICY-2026-04', '政策解读', '2026-11-28', '2026-11-28 起澳洲境内递签每人加收 A$1,500 附加费', '详细列明 500、485、820 等境内递交涨价对照表，及提前规划境外直申的省钱方案。', 'visa'],
  ['POLICY-2026-05', '政策解读', '2026-12-01', 'TRA 6 个建筑职业按护照国改走 OSAP 职业评估', '剖析木工、水暖、砌砖等热门技工职业评估通道切换与时间成本变化。', 'study'],
  ['POLICY-2026-06', '政策解读', '2026-11-25', '2027 学签优先级重算：墨大、悉大、UNSW、莫纳什稳居 P1', '对比各高校 NOSC 国际生配额使用率，帮助新生抓住审理最快的 Priority 1 窗口。', 'study'],
  ['REF-2026-09', '研究报告', '2026-11-20', '留学 500、毕业 485 与雇主担保 482 官方数据横向对比', '看清从学生到工签再到雇主担保的真实转化率与行业分布。', 'visa'],
  ['REF-2026-08', '研究报告', '2026-11-15', '2026-11-13 485 家属合并递交新规（F2026L01500）', '485 获批后不再接受普通后续追加家属，有配偶/子女者须与主申同期合并申请。', 'visa'],
  ['REF-2026-07', '研究报告', '2026-11-10', '2025 澳洲高等教育国际生全景：648,633 在读人数解析', '八大境内新生小幅调整 -4.7%，剖析各校录取门槛与热门专业供需格局。', 'study'],
  ['REF-2026-06', '研究报告', '2026-11-05', '保护签 ART 预缴 A$1,863.50 与禁申 BVB 出境新规', '提醒申请人勿轻信违规渠道，守住合法临时与长期签证记录。', 'visa'],
  ['POLICY-2026-07', '政策解读', '2026-11-02', '保护签复审费用与离境限制要点速查', '解读 2026 年 11 月生效的复审程序收紧细则。', 'visa'],
  ['POLICY-2026-08', '政策解读', '2026-11-12', '407 培训签证 2026-11-12 起须在澳洲境外递交并获批', '原境内持 500/485 转 407 路径收紧，需提前规划出境节点或评估替代雇主签。', 'visa'],
  ['POLICY-2026-09', '政策解读', '2026-10-28', '南澳技工课程重招国际生：机遇与职评衔接分析', '关注阿德莱德公立与合作学院重开的汽修、木工与烹饪紧缺名额。', 'study'],
  ['REF-2026-05', '研究报告', '2026-10-22', '870 父母临居签境内递交许可内部审批口径解析', '帮助有长期父母探亲需求的家庭提前准备担保资格与豁免申请依据。', 'visa'],
  ['POLICY-2026-10', '政策解读', '2026-10-18', '新州全州 DAMA 征求意见稿亮点：285 职业、放宽至 55 岁', '解读新州拟议扩大雇主担保覆盖区域与高龄技工豁免通道。', 'visa'],
  ['POLICY-2026-11', '政策解读', '2026-10-10', '打工度假签 417/462 自 2026-10-02 起禁境内转 500 学签', 'WHV 持有人如需留澳读书，须提前规划回国/境外递交时间表。', 'visa'],
  ['POLICY-2026-12', '政策解读', '2026-10-04', '2026-10-02 学签境外续签与家属随行收紧全览', '梳理境内续签 6 类豁免情形、取消逾期 28 天宽限及非研究型家属限制。', 'visa'],
  ['POLICY-2026-13', '政策解读', '2026-10-03', '澳洲主课转学限制期临时延长至 12 个月（至 2027-06-30）', '详解未满 12 个月申请 Release Letter 及满 12 个月平行加读的合规解法。', 'study'],
  ['POLICY-2026-14', '政策解读', '2026-09-25', '中国大陆升为澳洲学签 1 级 Evidence Level 利好解析', '简化的语言与资金证明风险等级进一步巩固中国学生 94.5% 高批签优势。', 'study'],
  ['POLICY-2026-15', '政策解读', '2026-09-20', '部长令 121 / 122 技术签证审理顺序清单详解', '了解医疗、教育、建筑优先审理类别，加速签证获批。', 'visa'],
  ['POLICY-2026-16', '政策解读', '2026-09-17', '澳洲 9·17 移民新政全景梳理与留学生应对策略', '第一时间汇总配额、审理优先、语言及雇主担保多项配套改革。', 'visa'],
  ['REF-2026-04', '研究报告', '2026-09-12', '9·17 新政与英国、加拿大国际学生政策横向深度对比', '从工签长度、家属陪读与永居门槛三维度评估澳英加留學性价比。', 'study'],
  ['REF-2026-01', '研究报告', '2026-08-30', '2023–2026 澳洲移民政策转向复盘：学签费 A$710→A$2,500', '回顾三年政策演进曲线，看懂「控制总量、提升质量、鼓励雇主担保」主线。', 'visa'],
  ['REF-2026-02', '研究报告', '2026-08-20', '8503 不再逗留条款豁免条件与 600/820 实战解析', '拆解「重大不可控情势变化」法定豁免要件与常见误区。', 'visa'],
  ['REF-2026-03', '研究报告', '2026-08-10', '2025/2026/2027 澳洲大学国际生上限（NOSC）各校配额分析', '预测八大与主流院校国际生名额分布，指导提前锁定理想入学季。', 'study'],
];

export const RESEARCH_REPORTS_33 = REPORTS_RAW.map(([code, type, date, title, summary, advisorKey], idx) => ({
  id: `report-${idx + 1}`,
  code,
  type,
  category: type,
  badge: type === '研究报告' ? '深度数据研报' : '官方政策解读',
  date,
  readTime: type === '研究报告' ? '6 分钟阅读' : '4 分钟阅读',
  title,
  summary,
  advisorKey,
  sections: [
    {
      heading: '核心背景与政策变动要点',
      body: `${summary} 建议涉及相关申请节点、转学安排或 2026–2027 年递交计划的同学，结合自身当前签证状态、学历层级（AQF）与语言成绩做逐项排查，避免因规则切换错过关键窗口。`,
    },
    {
      heading: '对留学生与技术申请人的实操影响',
      body: '1）计划境外直申 500 学签的中国大陆申请人仍享高批签率（94.5%），但务必完整打磨 GS 学习计划与合规资金材料；2）已在澳就读同学涉及转学、平行加读或续签时，须提前核对 12 个月限制期与境内外递交豁免要求；3）技术移民申请人可使用本站「签证与绿卡」页面内置的现行 vs 2027-07-01 双轨打分器进行对比演练。',
    },
    {
      heading: 'UTOO 优途留学核查建议',
      body: '公开政策条文与实操审理口径往往随各州配额及部长令动态更新。如需结合个人院校、专业、签证到期日获取一对一路径核对，欢迎点击下方微信按钮直连对应顾问。',
    },
  ],
  takeaways: [
    '核对政策生效日期与自身课程/签证截止时间节点',
    '结合本站双轨打分器、资金计算器与 121 条款库交叉验证',
    '重大转学、延期或拒签救济切勿盲目自行提交，优先咨询专业顾问核验',
  ],
}));

// ALL 33 Practical Guides Index (10 Visa + 23 University Guides)
export const PRACTICAL_GUIDES_33 = {
  visaGuides: [
    '英语成绩单验证与递交指南', 'OSHC 海外学生保险购买与理赔（安联/Bupa）', 'ImmiAccount 账号注册与在线递签图文教程',
    '体检信 HAP ID 生成与预约步骤', '中国大陆 33 家指定体检中心就近指南', '澳洲境内 Bupa 体检预约与注意事项',
    'AFP 澳洲无犯罪证明（Code 33）申请教程', '主动撤签与申请费退费条件说明', 'VEVO 实时查询签证状态与条款解读',
    '护照换新后在线更新 ImmiAccount 信息步骤',
  ],
  schoolGuides: [
    '墨尔本大学：接受 Offer / 申请费 / Enrol 选课', '墨尔本大学：Defer 延期 / 休学 / 退费流程',
    '悉尼大学：Accept Offer 与 CoE 换取指南', '悉尼大学：Official Transcript 与成绩复议',
    '新南威尔士大学 UNSW：三学期制选课攻略', '新南威尔士大学：SC 特殊情况申请指引',
    '莫纳什大学 Monash：Accept Offer 与学费缴纳', '莫纳什大学：CASPer 幼教测试与学籍管理',
    '昆士兰大学 UQ：mySI-net 选课与 Deferred Exam', '昆士兰大学：作业延期与一次酌情延期辨析',
    '澳国立大学 ANU：Summer Session 选课避坑', '阿德莱德大学：CoE 办理与迎新报到流程',
    '西澳大学 UWA：偏好地区加分与住宿指南', '悉尼科技大学 UTS：语言直升班与减免学分',
    '皇家墨尔本理工 RMIT：作品集提交与选课指引', '迪肯大学 Deakin：吉朗偏远校区与奖学金攻略',
    '乐卓博大学 La Trobe：Offer 接受与延期指南', '科廷大学 Curtin：工程/护理认证课程办理',
    '麦考瑞大学 MQ：商科/IT 课程转换指引', '托伦斯大学 Torrens：灵活入学与学分互认',
    'My eQuals 官方电子成绩单调取与认证教程', '澳洲高校 Census Date 退课截止与避坑提醒',
    'COE 到期前续签与 Reduced Study Load 合规指南',
  ],
};

// 8-Step Standardized Student Visa Flowchart
export const STUDENT_VISA_8_STEPS = [
  { s: '01', title: '选校定位与递交申请', desc: '结合预算、城市与职业方向筛选 CRICOS 课程，提交成绩单与语言材料。' },
  { s: '02', title: '获发 Conditional / Full Offer', desc: '审核入学条件、学费减免与学分抵扣（如有），补齐欠缺条件换无条件 Offer。' },
  { s: '03', title: '签署接受协议并缴学费押金', desc: '签字 Accept Offer 并按学校要求完成首期学费汇款。' },
  { s: '04', title: '取得官方 CoE 入学确认书', desc: '学校确认款项到账后签发带唯一编号的电子 CoE。' },
  { s: '05', title: '购买连续覆盖 OSHC 保险', desc: '保单周期必须完整覆盖课程起止与缓冲期，满足条款 8501。' },
  { s: '06', title: '整理 GS 陈述与资产材料', desc: '按 LIN 19/198 标准核对资金证明（主申生活费 A$29,710+学费）及学习计划。' },
  { s: '07', title: '递交 500 申请并完成体检', desc: '在 ImmiAccount 递签缴费，生成 HAP ID 后预约指定诊所完成体检。' },
  { s: '08', title: '顺利获批并准备行前落地', desc: '收到 Grant Notice 后核对签证条款（8105/8202/8533），开启落地接机与选课预习。' },
];
