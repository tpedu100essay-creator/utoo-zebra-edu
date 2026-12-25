// Sanitized Australia & New Zealand Country Pages + Zebra Tutoring & Appeal Page Content

export const COUNTRY_DATA = {
  au: {
    key: 'au',
    name: '澳大利亚',
    en: 'AUSTRALIA',
    badge: 'UTOO 澳洲留学申请 × 斑马讲师澳洲课业',
    heroTitle: '澳洲大学一站式留学申请与课业护航',
    heroSub: '打通八大/全澳院校选校、500 学签与 485 规划、本科硕士 1 对 1 同步辅导及紧急申诉全周期。',
    universities: [
      { name: '墨尔本大学', en: 'The University of Melbourne', qs: '#22', city: '墨尔本', g8: true },
      { name: '新南威尔士大学', en: 'UNSW Sydney', qs: '#19', city: '悉尼', g8: true },
      { name: '悉尼大学', en: 'The University of Sydney', qs: '#28', city: '悉尼', g8: true },
      { name: '澳大利亚国立大学', en: 'Australian National University', qs: '#29', city: '堪培拉', g8: true },
      { name: '莫纳什大学', en: 'Monash University', qs: '#31', city: '墨尔本', g8: true },
      { name: '昆士兰大学', en: 'The University of Queensland', qs: '#40', city: '布里斯班', g8: true },
      { name: '西澳大学', en: 'The University of Western Australia', qs: '#77', city: '珀斯', g8: true },
      { name: '阿德莱德大学', en: 'Adelaide University', qs: '#82', city: '阿德莱德', g8: true },
      { name: '悉尼科技大学', en: 'UTS', qs: '#88', city: '悉尼', g8: false },
      { name: '皇家墨尔本理工大学', en: 'RMIT University', qs: '#123', city: '墨尔本', g8: false },
      { name: '麦考瑞大学', en: 'Macquarie University', qs: '#133', city: '悉尼', g8: false },
      { name: '迪肯大学', en: 'Deakin University', qs: '#197', city: '墨尔本/吉朗', g8: false },
    ],
    grading: {
      ug: {
        passLine: '50 分及格',
        composition: [
          { label: '课堂表现 / 出勤', pct: '10% – 15%' },
          { label: '小测 / 作业 / 报告', pct: '20% – 30%' },
          { label: '小组项目 / Presentation', pct: '10% – 20%' },
          { label: '期中考试', pct: '20%' },
          { label: '期末考试', pct: '30% – 40%' },
        ],
        tiers: [
          { grade: 'First Class Honours (H1 / HD)', range: '85% – 100%', tone: 'gold' },
          { grade: 'Second Class Honours – Div A (H2A / D)', range: '75% – 84%', tone: 'blue' },
          { grade: 'Second Class Honours – Div B (H2B / C)', range: '65% – 74%', tone: 'sky' },
          { grade: 'Third Class Honours / Pass (P)', range: '50% – 64%', tone: 'slate' },
          { grade: 'Fail (挂科)', range: '< 50%', tone: 'red' },
        ],
      },
      pg: {
        passLine: '50 分及格',
        composition: [
          { label: '个人论文 / Assignment', pct: '30%' },
          { label: '小组项目 / 研讨展示', pct: '20%' },
          { label: '期末考核 / 毕业研究项目', pct: '50%' },
        ],
        tiers: [
          { grade: 'High Distinction (HD)', range: '85% – 100%', tone: 'gold' },
          { grade: 'Distinction (D)', range: '75% – 84%', tone: 'blue' },
          { grade: 'Credit (C)', range: '65% – 74%', tone: 'sky' },
          { grade: 'Pass (P)', range: '50% – 64%', tone: 'slate' },
          { grade: 'Fail (无学分)', range: '0% – 49%', tone: 'red' },
        ],
      },
    },
    calendar: {
      ug: [
        { m: 'Jan', phase: '暑期教学', items: ['暑期课程教学', '澳洲国庆假期'] },
        { m: 'Feb', phase: '迎新周', items: ['暑期课程考试', 'S1 迎新周 / 选课注册', '8月毕业论文启动'] },
        { m: 'Mar', phase: '教学周', items: ['S1 正式开课', 'Census Date 学籍确认'] },
        { m: 'Apr', phase: '期中周', items: ['复活节与期中假', '作业/项目集中提交'] },
        { m: 'May', phase: '复习周', items: ['考前冲刺复习', '申请考前延期', '毕业论文提交'] },
        { m: 'Jun', phase: '考试周', items: ['S1 期末考试', '考后 SC 特殊情况申请'] },
        { m: 'Jul', phase: '寒假/出分', items: ['S1 成绩公布/补考', 'S2 迎新周', '12月毕业论文启动'] },
        { m: 'Aug', phase: '教学周', items: ['S2 正式开课', '毕业典礼 / 就业规划'] },
        { m: 'Sep', phase: '教学周', items: ['期中休息周', '论文/项目密集提交'] },
        { m: 'Oct', phase: '复习周', items: ['S2 考前冲刺', '申请延期考试', '毕业论文提交'] },
        { m: 'Nov', phase: '考试周', items: ['S2 期末考试', '申请考后 SC / 申诉'] },
        { m: 'Dec', phase: '补考/毕业', items: ['S2 出分与补考', '毕业典礼', '圣诞新年假期'] },
      ],
      pg: [
        { m: 'Jan', phase: '暑期教学', items: ['S1 选课/缴费注册', '暑期课教学'] },
        { m: 'Feb', phase: '迎新周', items: ['S1 正式开课', '退改课截止窗口'] },
        { m: 'Mar', phase: '教学周', items: ['专业课教学', '作业测验 / 论文选题'] },
        { m: 'Apr', phase: '期中周', items: ['期中考试', '大论文/小组报告提交'] },
        { m: 'May', phase: '复习周', items: ['作业总截止', '考前复习 / 延期申请'] },
        { m: 'Jun', phase: '考试周', items: ['S1 期末考试', '考后 SC 申请'] },
        { m: 'Jul', phase: '补考/迎新', items: ['S1 出分与补考', 'S2 迎新与开课'] },
        { m: 'Aug', phase: '教学周', items: ['导师论文沟通', '阶段测验与作业'] },
        { m: 'Sep', phase: '期中周', items: ['期中考核 / 春假', '毕业论文撰写推进'] },
        { m: 'Oct', phase: '复习周', items: ['作业总截止', '考前冲刺 / 延期申请'] },
        { m: 'Nov', phase: '考试周', items: ['S2 期末考', '毕业论文提交与答辩'] },
        { m: 'Dec', phase: '毕业周', items: ['成绩公布 / 复议', '毕业典礼与 485 准备'] },
      ],
    },
  },
  nz: {
    key: 'nz',
    name: '新西兰',
    en: 'NEW ZEALAND',
    badge: 'UTOO 新西兰留学 × 斑马讲师新西兰八校辅导',
    heroTitle: '新西兰八校一站式留学规划与课业辅导',
    heroSub: '深度覆盖奥克兰、奥塔哥、坎特伯雷、惠灵顿维多利亚、梅西、怀卡托、林肯与 AUT 全部核心专业。',
    universities: [
      { name: '奥克兰大学', en: 'The University of Auckland', qs: 'NZ #1', city: '奥克兰', g8: true },
      { name: '奥塔哥大学', en: 'University of Otago', qs: 'NZ #2', city: '但尼丁', g8: true },
      { name: '梅西大学', en: 'Massey University', qs: 'NZ #3', city: '奥克兰/北帕', g8: true },
      { name: '惠灵顿维多利亚大学', en: 'Victoria University of Wellington', qs: 'NZ #4', city: '惠灵顿', g8: true },
      { name: '怀卡托大学', en: 'University of Waikato', qs: 'NZ #5', city: '汉密尔顿', g8: true },
      { name: '坎特伯雷大学', en: 'University of Canterbury', qs: 'NZ #6', city: '基督城', g8: true },
      { name: '林肯大学', en: 'Lincoln University', qs: 'NZ #7', city: '基督城', g8: true },
      { name: '奥克兰理工大学', en: 'AUT', qs: 'NZ #8', city: '奥克兰', g8: true },
      { name: '新西兰 Unitec 理工学院', en: 'Unitec Institute of Technology', qs: '应用技术', city: '奥克兰', g8: false },
    ],
    grading: {
      ug: {
        passLine: '50 分及格',
        composition: [
          { label: '作业、实验与项目', pct: '35% – 70%' },
          { label: '课堂小测', pct: '5% – 20%' },
          { label: '演讲或展示', pct: '10% – 20%' },
          { label: '期中考试', pct: '20% – 30%' },
          { label: '期末考试', pct: '30% – 60%' },
          { label: '出勤率', pct: '0% – 10%' },
        ],
        tiers: [
          { grade: 'First Class Honours', range: '85%+', tone: 'gold' },
          { grade: 'Second Class Honours (Upper)', range: '75% – 84%', tone: 'blue' },
          { grade: 'Second Class Honours (Lower)', range: '65% – 74%', tone: 'sky' },
          { grade: 'Third Class Honours', range: '55% – 64%', tone: 'slate' },
          { grade: 'Pass Only (不授 Honours)', range: '50% – 54%', tone: 'slate' },
        ],
      },
      pg: {
        passLine: '50 分及格',
        composition: [
          { label: '作业与课程报告', pct: '30% – 50%' },
          { label: '课堂表现与讨论', pct: '5% – 15%' },
          { label: '小测 / 期中考试', pct: '10% – 30%' },
          { label: '项目 / 研究计划', pct: '15% – 40%' },
          { label: '期末考试 / 毕业论文', pct: '30% – 100%' },
        ],
        tiers: [
          { grade: 'First Class Honours / Distinction', range: '80%+', tone: 'gold' },
          { grade: 'Second Class (Div 1) / Merit', range: '75% – 79%', tone: 'blue' },
          { grade: 'Second Class (Div 2) / Credit', range: '65% – 74%', tone: 'sky' },
          { grade: 'Pass', range: '50% – 64%', tone: 'slate' },
          { grade: 'Fail (无学位)', range: '< 50%', tone: 'red' },
        ],
      },
    },
    calendar: {
      ug: [
        { m: 'Jan', phase: '暑期/开课', items: ['Summer School 教学', '新生选课与退改课'] },
        { m: 'Feb', phase: '迎新开课', items: ['S1 迎新周', '核心课程正式教学'] },
        { m: 'Mar', phase: '教学周', items: ['期中测验启动', '课程报告与演讲展示'] },
        { m: 'Apr', phase: '期中周', items: ['期中假期', '作业/论文密集提交'] },
        { m: 'May', phase: '复习周', items: ['S1 结课冲刺', '申请 Aegrotat 豁免'] },
        { m: 'Jun', phase: '考试周', items: ['S1 期末考试', '成绩公布与复查'] },
        { m: 'Jul', phase: '年中衔接', items: ['S2 迎新与选课', '补考与毕业典礼'] },
        { m: 'Aug', phase: '教学周', items: ['S2 正式开课', '高频小组项目启动'] },
        { m: 'Sep', phase: '教学周', items: ['论文/作业高峰', '期中测验评估'] },
        { m: 'Oct', phase: '复习周', items: ['S2 结课复习', '项目/实验总截止'] },
        { m: 'Nov', phase: '考试周', items: ['S2 期末考试', 'Aegrotat/申诉窗口'] },
        { m: 'Dec', phase: '出分假期', items: ['S2 出分与补考', '圣诞新年假期'] },
      ],
      pg: [
        { m: 'Jan', phase: '暑期推进', items: ['短项目/论文推进', '选课注册确认'] },
        { m: 'Feb', phase: 'S1 开课', items: ['课程启动', 'Proposal 开题筹备'] },
        { m: 'Mar', phase: '教学周', items: ['期中测验', '提交毕业论文 Proposal'] },
        { m: 'Apr', phase: '期中周', items: ['阶段性研究汇报', '大作业提交'] },
        { m: 'May', phase: '复习周', items: ['考前复习冲刺', '申请延期考试'] },
        { m: 'Jun', phase: '考试/答辩', items: ['S1 期末考试', '毕业论文提交与答辩'] },
        { m: 'Jul', phase: '年中节点', items: ['成绩公布/补考', 'S2 开课与论文推进'] },
        { m: 'Aug', phase: '教学周', items: ['高强度课程教学', '文献与数据收集'] },
        { m: 'Sep', phase: '攻坚期', items: ['提交阶段性报告', '期中考核与展示'] },
        { m: 'Oct', phase: '冲刺期', items: ['项目展示与答辩', 'S2 考前冲刺'] },
        { m: 'Nov', phase: '考试周', items: ['S2 期末考试', '年度论文定稿'] },
        { m: 'Dec', phase: '出分毕业', items: ['成绩公布/补考', '部分专业毕业典礼'] },
      ],
    },
  },
};

export const MAJOR_GROUPS = [
  { group: '商科与金融', items: ['商业管理', '会计与金融', '市场营销', '国际商务', '经济与计量', '人力资源', '商业分析', '供应链管理', '创业与创新'] },
  { group: '工程与建筑', items: ['机械工程', '土木工程', '电气与电子工程', '化学工程', '结构工程', '建筑设计', '项目管理'] },
  { group: '计算机与 IT', items: ['计算机科学', '人工智能', '数据科学', '网络安全', '软件工程', '信息系统', '机器学习', '人机交互'] },
  { group: '健康与理学', items: ['临床护理', '公共卫生', '心理学', '数学与统计', '物理与化学', '生物科学', '营养与康复'] },
  { group: '人文与法学', items: ['国际商法', '教育学 / 幼教', 'TESOL', '社会工作', '传媒与新闻', '国际关系', '公共政策'] },
];

export const ACADEMIC_SUPPORT_TABS = [
  {
    key: 'arrive',
    label: '入学适应',
    en: 'ARRIVE READY',
    subtitle: '行前衔接与科学选课，开学第一周就领先一步',
    cards: [
      { title: '澳洲/新西兰院校申请', desc: '精准定位八大及高性价比移民专业，零弯路拿 Offer', badge: 'UTOO 留学', advisorKey: 'study', view: 'study' },
      { title: '新生选课避坑指导', desc: '结合毕业要求、考核权重与兴趣，避开“超难/水课”', badge: '斑马讲师', advisorKey: 'tutoring', view: 'tutoring' },
      { title: '学术写作规范课', desc: '建立英文批判思维与 APA/Harvard 学术引用底层功底', badge: '斑马讲师', advisorKey: 'tutoring', view: 'tutoring' },
      { title: '海外课程行前预习', desc: '提前攻克专业核心术语与数学/编程前置知识', badge: '斑马讲师', advisorKey: 'tutoring', view: 'tutoring' },
    ],
  },
  {
    key: 'study',
    label: '日常提分',
    en: 'STUDY SYNC',
    subtitle: '同步大学教学进度，课业、论文、考试全链路护航',
    cards: [
      { title: '1 对 1 课程同步辅导', desc: '双语精讲 Lecture 难点，针对性填补课堂理解断层', badge: '斑马讲师', advisorKey: 'tutoring', view: 'tutoring' },
      { title: '论文与毕业项目辅导', desc: 'Essay / Report / Dissertation 全流程选题、逻辑与精修', badge: '斑马讲师', advisorKey: 'tutoring', view: 'tutoring' },
      { title: 'Assignment 作业精讲', desc: '拆解代码、模型、Presentation 与软件实操核心思路', badge: '斑马讲师', advisorKey: 'tutoring', view: 'tutoring' },
      { title: 'Final 考前冲刺（8h/20h）', desc: '紧扣高频考点与 Past Paper 真题带练，短时高效提分', badge: '斑马讲师', advisorKey: 'tutoring', view: 'tutoring' },
    ],
  },
  {
    key: 'plan',
    label: '升学与绿卡',
    en: 'SMART PATHWAY',
    subtitle: '不止眼前的 GPA，更把毕业后的工签与永居排好顺序',
    cards: [
      { title: '转学与平行加读规划', desc: '合规应对 12 个月限制期，不动主课学签铺垫技工/移民课', badge: 'UTOO 留学', advisorKey: 'study', view: 'study' },
      { title: 'RPL 经验换证（140项）', desc: '厨师/木工/汽修/商科/护理工作经验折算全澳认可证书', badge: 'UTOO 留学', advisorKey: 'study', view: 'study' },
      { title: '500 / 485 / 配偶签证', desc: '实时核对最新政府费、审理周期、材料清单与新政红线', badge: 'UTOO 签证', advisorKey: 'visa', view: 'visa' },
      { title: '2027 绿卡打分与州担保', desc: '现行/2027 双轨打分测算、EOI 排队数据与 DAMA 协议查询', badge: 'UTOO 绿卡', advisorKey: 'visa', view: 'visa' },
    ],
  },
  {
    key: 'appeal',
    label: '紧急申诉',
    en: 'RIGHTS PROTECTION',
    subtitle: '学业危机黄金窗口期，6V1 团队守护学籍与 GPA',
    cards: [
      { title: '挂科申诉与成绩复议', desc: '研判校方评分与程序规则，争取补考、重交或提分通过', badge: '申诉中心', advisorKey: 'appeal', view: 'appeal' },
      { title: '学术不端与听证应对', desc: '查重/共谋/AI 争议书面答辩 + 1 对 1 全真模拟听证', badge: '申诉中心', advisorKey: 'appeal', view: 'appeal' },
      { title: '非常规撤课 & SC/EC', desc: '突发疾病或变故申请无痕撤课、考试延期或免上限补考', badge: '申诉中心', advisorKey: 'appeal', view: 'appeal' },
      { title: 'Show Cause / 劝退挽救', desc: '保学籍解释信与休学/释放信合规办理，联动防范学签风险', badge: '申诉中心', advisorKey: 'appeal', view: 'appeal' },
    ],
  },
];

export const TUTORING_9_SERVICES = [
  { title: '1对1 课程同步辅导', tags: '查缺补漏 · 双语精讲', desc: '同步澳新高校每周 Lecture 与 Tutorial 进度，攻克听不懂与知识断层，稳步冲刺 GPA。' },
  { title: '学术论文辅导', tags: '结构逻辑 · 思辨培养', desc: '覆盖 Essay / Report / Review / Reflection / Proposal，逐段理清论点、文献与引用规范。' },
  { title: '作业难题答疑', tags: '解题思路 · 软件实操', desc: '针对编程代码、计量统计软件（Python/R/Stata/MATLAB）与小组 Presentation 拆解得分点。' },
  { title: 'Final 考前冲刺', tags: '8h 急救 · 20h 系统', desc: '「学-练-测-结」闭环复习，梳理核心考纲、高频题型与 Past Paper 真题带练。' },
  { title: '选课与学业规划', tags: '避坑雷区 · 科学搭配', desc: '结合课程考核结构、挂科率与职业/移民方向定制选课方案，避开难度错配课程。' },
  { title: '毕业论文全程护航', tags: '选题开题 · 细节精修', desc: '从开题 Proposal、实证模型到终稿全文批注与答辩预演，全周期把控高分毕业。' },
  { title: 'PTE 36分/目标分冲刺', tags: '小班直播 · 1对1 专项', desc: '高频题型核心技巧精讲 + 专项薄弱项跟练 + 每日作业批改与定制练习计划。' },
  { title: '海外课程行前预习', tags: '平滑过渡 · 抢跑开学', desc: '入学前提前梳理核心专业术语、前置数理逻辑与英文课堂笔记法，开学不掉队。' },
  { title: '学业全周期陪跑', tags: 'DDL 管理 · 每周复盘', desc: '学期/学年制持续跟进，邮件解读、作业节点提醒与月度学习复盘，留学更安心。' },
];

export const APPEAL_8_TYPES = [
  { code: '01', title: '挂科申诉', badge: '争取补考 / 改分', desc: '针对分数接近及格线、突发状况影响发挥或评分存疑，依据校规争取提分 Pass、补考或重修豁免。' },
  { code: '02', title: '学术不端申诉', badge: '听证演练 / 减轻处罚', desc: '应对 Turnitin 查重、引用不当、共谋或 AI 辅助使用指控，系统梳理原创创作证据与听证应答。' },
  { code: '03', title: '非常规撤课申请', badge: '无痕撤课 / 护 GPA', desc: '已过 Census Date 因客观困难无法完成课程时，力争撤课不记入 Fail、不拉低 GPA 并评估退费可能。' },
  { code: '04', title: '特殊情况 SC / EC / MC', badge: '考前考后 / 免上限', desc: '因生病、受伤或家庭突发变故影响作业/考试时，及时申请作业延期、补考或豁免分数上限。' },
  { code: '05', title: 'Show Cause 解释信', badge: '保住学籍 / 避免上报', desc: '连续挂科或出勤不达标收到学校警告通知时，制定有说服力的学业改进方案，防止开除与 CoE 取消。' },
  { code: '06', title: '停学 / 休学申诉', badge: '学籍与签证联动', desc: '被学校强制停学或因特殊情况申请休学时，同步研判校内程序与 500 学签合规衔接。' },
  { code: '07', title: '劝退挽救与外部上诉', badge: '二级救济 / 重获机会', desc: '校内初审不利时梳理程序瑕疵与新证据，推进校内二级复审或外部独立申诉渠道。' },
  { code: '08', title: '延期毕业与学位申诉', badge: '守住学位等级', desc: '围绕论文提交延期、荣誉学位等级评定或毕业学分豁免提供全套沟通与材料支持。' },
];

export const APPEAL_8_STEPS = [
  { step: '01', title: '紧急接案定级', desc: '核对学校邮件原文、政策条款与黄金截止时间' },
  { step: '02', title: '匹配专属团队', desc: '锁定对应大学政策申诉专家 + 同专业学术导师' },
  { step: '03', title: '政策条款深挖', desc: '对照学校现行 Handbook 锁定核心申诉突破口' },
  { step: '04', title: '定制专属策略', desc: '明确主方案与备选方案，与同学充分确认路径' },
  { step: '05', title: '证据链条整合', desc: '指导规范准备医疗/突发证明、时间线与创作留痕' },
  { step: '06', title: '文书双审精修', desc: '英文 Statement 逻辑与语气双审，确保专业克制' },
  { step: '07', title: '提交与听证预演', desc: '协助准时递交，涉听证会则安排 1 对 1 模拟演练' },
  { step: '08', title: '结果追踪兜底', desc: '紧盯校方回复，必要时衔接复议或后续选课/签证规划' },
];

export const PARTNER_UNIVERSITIES_ROW1 = [
  '墨尔本大学 UniMelb', '新南威尔士大学 UNSW', '悉尼大学 USYD', '澳洲国立大学 ANU',
  '莫纳什大学 Monash', '昆士兰大学 UQ', '西澳大学 UWA', '阿德莱德大学 Adelaide',
  '悉尼科技大学 UTS', '皇家墨尔本理工 RMIT', '麦考瑞大学 MQ', '迪肯大学 Deakin',
];

export const PARTNER_UNIVERSITIES_ROW2 = [
  '奥克兰大学 UoA', '奥塔哥大学 Otago', '梅西大学 Massey', '坎特伯雷大学 UC',
  '惠灵顿维多利亚大学 VUW', '怀卡托大学 Waikato', '林肯大学 Lincoln', 'AUT 奥克兰理工',
  '帝国理工 IC', '伦敦大学学院 UCL', '香港大学 HKU', '新加坡国立大学 NUS',
];
