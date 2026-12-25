// Global Service Coverage Matrix: 11 Countries/Regions + 17 Academic Tutoring Services
// Authored for UTOO 优途留学 × 斑马讲师

export const GLOBAL_11_REGIONS = [
  { key: 'au', name: '澳大利亚', en: 'Australia', badge: '主力直申', desc: '八大及全澳 24,600+ CRICOS 课程、签证绿卡与 1 对 1 同步辅导', active: true },
  { key: 'nz', name: '新西兰', en: 'New Zealand', badge: '主力直申', desc: '新西兰八校全专业本硕博、Aegrotat 豁免与 12 个月校历', active: true },
  { key: 'uk', name: '英国', en: 'United Kingdom', badge: '课业辅导', desc: 'G5、罗素集团及全英高校论文、考试、EC/MC 申诉全覆盖', active: false },
  { key: 'us', name: '美国', en: 'United States', badge: '课业辅导', desc: '藤校及 TOP100 高校 STEM/商科同步课、代码实验与学术听证', active: false },
  { key: 'ca', name: '加拿大', en: 'Canada', badge: '课业辅导', desc: '多大、UBC、滑铁卢等名校课程精讲、数学统计与毕业论文', active: false },
  { key: 'sg', name: '新加坡', en: 'Singapore', badge: '课业辅导', desc: 'NUS、NTU、SMU 金融计量、计算机与全英文论文辅导', active: false },
  { key: 'my', name: '马来西亚', en: 'Malaysia', badge: '课业辅导', desc: '马来亚大学及英澳分校本硕课程同步辅导与英文写作指导', active: false },
  { key: 'hk', name: '中国香港', en: 'Hong Kong', badge: '课业辅导', desc: '港前三及八大授课/研究型硕士论文、商科建模与考前冲刺', active: false },
  { key: 'mo', name: '中国澳门', en: 'Macau', badge: '课业辅导', desc: '澳大、澳科大课程同步答疑、论文润色与学业规划', active: false },
  { key: 'joint', name: '中外合办', en: 'Joint Programs', badge: '课业辅导', desc: '西浦、宁诺、港中深、温肯等全英文体系同步衔接辅导', active: false },
  { key: 'eu', name: '欧洲', en: 'Europe', badge: '课业辅导', desc: '荷兰、爱尔兰、德法瑞等英授项目课程、论文与复习辅导', active: false },
];

export const TUTORING_17_MATRIX = [
  {
    group: '出国前准备（4 项）',
    subtitle: '拿到 Offer 到开学前，提前消除语言与学术断层',
    items: [
      { title: '入学面试辅导', desc: '澳新英美高校面试高频问题模拟、英文表达逻辑与自信度训练。' },
      { title: '学术写作规范课', desc: '批判性思维、文献引用（APA/Harvard/IEEE）与学术防查重规范。' },
      { title: '海外课程行前预习', desc: '提前攻克数学、编程、会计金融核心术语与前置知识模块。' },
      { title: '博士 RP 研究计划指导', desc: '选题创新性打磨、研究方法设计、文献缺口定位与套磁沟通准备。' },
    ],
  },
  {
    group: '出国后护航（9 项）',
    subtitle: '紧跟大学每周节奏，从日常作业到毕业论文稳拿高分',
    items: [
      { title: '1 对 1 课程同步辅导', desc: '双语精讲 Lecture 与 Tutorial 难点，彻底填补课堂理解断层。' },
      { title: '学术论文辅导', desc: 'Essay / Report / Review / Reflection 逐段拆解论点、框架与批注。' },
      { title: '作业难题答疑', desc: 'Python/Java/R/Stata/MATLAB 代码、模型与小组展示精准拆解。' },
      { title: 'Final 考前冲刺（8h/20h）', desc: '紧扣考纲与 Past Paper 真题带练，按「学练测结」闭环高效提分。' },
      { title: '新生选课与避坑规划', desc: '结合考核权重、专业难度与未来职业/移民路径科学排课。' },
      { title: '毕业论文全程辅导', desc: 'Dissertation 从 Proposal 开题、实证分析到终稿精修与答辩预演。' },
      { title: '全周期学业陪跑', desc: '学期/学年制进度管理、DDL 预警、邮件解读与阶段复盘。' },
      { title: '留学生求职规划', desc: '澳新/回国简历精修、模拟面试、网申指导与实习机会规划。' },
      { title: '高分学业白皮书资料', desc: '澳新八大热门课程选课攻略、评分 Rubric 拆解与历年考点笔记。' },
    ],
  },
  {
    group: '国际课程辅导（4 项）',
    subtitle: '无缝衔接澳洲/英国本科直录大考高分',
    items: [
      { title: 'A-Level 同步与冲 A*', desc: '涵盖数学、进阶数学、物理、经济、会计等核心单元与 Past Paper 精练。' },
      { title: 'AP 高分冲 5 分', desc: '微积分 BC、统计、微观/宏观经济、计算机科学专题突破。' },
      { title: 'IB 课程与 EE / IA 指导', desc: 'HL/SL 知识点梳理及 TOK、Extended Essay、Internal Assessment 精讲。' },
      { title: 'IGCSE 衔接与培优', desc: '打牢国际高中英文学科术语、实验报告与规范解题基础。' },
    ],
  },
];
