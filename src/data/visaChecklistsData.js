/**
 * Common Australian Visa Checklists & Official Home Affairs Guides (Jan 2027 Verified)
 * Covers: 500 Onshore, 500 Offshore, 600 Offshore, 600 Onshore, 820 Onshore, 309 Offshore, 485 Graduate.
 * Authored for UTOO 优途留学 × 斑马讲师. Official data referenced from immi.homeaffairs.gov.au.
 */

export const COMMON_VISA_CHECKLISTS = [
  {
    key: '500-onshore',
    subclass: '500',
    shortLabel: '500 境内学生签证',
    title: '500 境内学生签证',
    en: 'Subclass 500 Student Visa (Onshore)',
    subtitle: '人在澳洲境内申请或续签学生签证。先核验是否符合 2026 年 10 月 2 日境内递交豁免条件，费用、步骤与材料清单都在这一页。',
    policyAlert: '2026 年 10 月 2 日起，持 500 学生签证再申请原则上须在境外递交（仅 6 类情形豁免）；2026 年 11 月 28 日起境内递交加收 A$1,500/人 境内申请费。',
    switchTarget: { key: '500-offshore', label: '人在境外？看 500 境外学生签证页' },
    immiUrl: 'https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/student-500',
    stats: [
      { label: '主申请人政府费', value: 'A$4,000', sub: '基础 A$2,500 + 境内费 A$1,500' },
      { label: '高等教育大约下签时间 *', value: '27 天', sub: '90% 约 7 个月内（2027-01 口径）' },
      { label: '职业教育大约下签时间 *', value: '7 个月', sub: '90% 约 8 个月内' },
      { label: '打工权限', value: '每两周 48 小时', sub: '假期不限时；研究硕博无上限' },
    ],
    stepsTitle: '在澳洲境内申请 / 续签 500，分五步',
    steps: [
      {
        no: 1,
        title: '确认能不能在澳洲境内递交',
        desc: '2026 年 10 月 2 日起，持 500 再申请原则上须出境递交，仅中小学、PhD 博士、同校最多 12 个月完课、完课升读更高 AQF 单课程、DFAT/国防资助、学校停办 12 个月内等 6 类情形豁免；持 600 / 485 / 417 / 462 / 482 等 16 类签证境内禁转 500（无豁免）。',
      },
      {
        no: 2,
        title: '确定目标院校与 CRICOS 注册课程',
        desc: '在 UTOO 选校库检索 24,600+ 澳洲注册课程，核对 AQF 升读层级（注意：高教毕业升读必须仍为高教机构，且境内升读豁免不可打包多个课程）。',
        action: { label: '去选校库检索课程', type: 'nav', target: { view: 'study', tab: 'courses' } },
      },
      {
        no: 3,
        title: '拿到正式 Offer、购买 OSHC 并换取 CoE',
        desc: '缴付学费押金，确保 OSHC 海外学生健康保险与上一张保单无缝衔接（无断档），由学校签发全部主副课程有效 CoE。',
      },
      {
        no: 4,
        title: '准备 GS 真实学生陈述与全套证据',
        desc: '逐项核对学术成绩、学习进度说明、资金门槛（LIN 19/198 年生活费 A$29,710 + 学费 + 差旅）与身份材料；UTOO 优途提供文书逻辑精修与材料双审。',
      },
      {
        no: 5,
        title: '现实质签证到期前在线递交并缴费',
        desc: '在 ImmiAccount 递交并支付政府费（含境内附加费），获发 BVA 过桥签证合法过渡；务必在现实质签证失效前完成（过桥签不算实质签证）。',
      },
    ],
    processingDate: '2027 年 1 月（移民局全球审理周期口径）',
    processingTimes: [
      { stream: '高等教育（Higher Education）', p50: '27 天', p90: '7 个月内（223 天）' },
      { stream: '研究型研究生（Postgraduate Research）', p50: '32 天', p90: '3 个月内（97 天）' },
      { stream: '中小学（Schools）', p50: '18 天', p90: '7 个月内（216 天）' },
      { stream: '独立语言（Independent ELICOS）', p50: '16 天', p90: '57 天内' },
      { stream: '职业教育（VET）', p50: '7 个月（212 天）', p90: '8 个月内（237 天）' },
    ],
    processingFooterLink: { label: '查看全量 78 项审理周期与批签率', target: { view: 'visa', tab: 'processing' } },
    checklistScenarios: [
      {
        key: 'first-onshore',
        label: '首次申请（豁免情形）',
        groups: [
          {
            label: '核心身份与保单',
            items: [
              {
                id: 'passport',
                name: '有效护照首页及签证页',
                spec: '彩色高清扫描件，含个人信息页、签名页及所有历史澳签/出入境记录页；建议剩余有效期不少于 6 个月。',
                pitfall: '切勿遮挡护照底部机读码（MRZ），反光模糊容易触发补件。',
                translation: '护照本身为中英双语，无需翻译。',
              },
              {
                id: 'oshc',
                name: '海外学生健康保险（OSHC）',
                tag: '可协助比价出单',
                spec: '澳洲政府认可保险公司（Allianz / Bupa / Medibank / nib / ahm）保单，须覆盖整个新签证周期，且与原保单无任何日期断档。',
                pitfall: '境内续签若出现保单断档，可能违反 8501 条款并导致拒签。',
                translation: '官方保单为英文 PDF，直接上传原件。',
              },
              {
                id: 'grant-notice',
                name: '现持有澳大利亚签证批准信 / VEVO',
                spec: '当前在澳有效实质签证 Grant Notice 及最新 VEVO 状态截屏，用于核验是否满足 2026 年 10 月境内递交豁免资格。',
                pitfall: '如持 600 / 485 / 417 / 462 / 482 等 16 类禁转签证，境内递交将直接判为无效申请（Invalid）且无 ART 复审权。',
                translation: '官方英文文件，无需翻译。',
              },
              {
                id: 'gs-statement',
                name: 'GS 真实学生回答与支持证据',
                spec: '回答 ImmiAccount 内 4 道核心问题（每题上限 150 英文词）并附详细支持材料，重点说明在澳学习记录、升读合理性与未来职业规划。',
                pitfall: '切忌套用模板或只写空泛感受；2026 年起移民局对境内续签的课程连贯性与出勤率审查大幅趋严。',
                translation: '全部英文撰写，证明附件如非英文需附 NAATI 认证翻译。',
              },
            ],
          },
          {
            label: '澳洲 CoE 与学业证明',
            items: [
              {
                id: 'coe',
                name: '入学确认书（CoE）',
                spec: '所有拟读 CRICOS 注册课程的电子 CoE，含课程起止时间、学费金额与 OSHC 信息。境内课程升读豁免仅允许单门未来课程（不可打包）。',
                pitfall: '递交时未附 CoE 会直接被判定为无效申请；若 CoE 在审批前被取消，签证将无法获批。',
                translation: '澳洲校方签发英文原件。',
              },
              {
                id: 'enrolment-letter',
                name: '澳洲学校的在读证明 / 豁免证明',
                spec: '由澳洲校方出具的在读证明或课程延期/停办证明，用以佐证符合 12 个月内完课、同校续读或 Provider Default 等境内豁免条款。',
                pitfall: '若属于完课升读，必须在递交时同步提交原主课程已完成的正式证明。',
                translation: '校方英文信件原件。',
              },
              {
                id: 'au-transcript',
                name: '澳大利亚官方成绩单（Transcript）',
                spec: '所有在澳已读课程的官方成绩单（支持 My eQuals 导出 PDF），完整展示每学期过科情况与学术进度。',
                pitfall: '如有挂科或休学记录，务必附书面解释信及医疗/特殊情况佐证，切勿隐瞒某段就读史。',
                translation: '澳洲校方英文原件。',
              },
              {
                id: 'completion-letter',
                name: '完成信（Completion Letter）',
                spec: '用于证明已完成先前澳洲主课程并具备升读更高 AQF 等级资格的正式完课证明。',
                pitfall: '高教课程毕业后须升读高教机构课程，不可降级转读 VET 职教课程来触发境内豁免。',
                translation: '校方英文原件。',
              },
              {
                id: 'au-diploma',
                name: '澳洲学校毕业证 / 学位证',
                spec: '已获得的澳洲学位证书或 Testamur 彩色扫描件（若尚未举行毕业典礼，可先以官方完成信替代）。',
                pitfall: '注意核对学位名称、授予日期与申请表填写完全一致。',
                translation: '校方英文原件。',
              },
            ],
          },
          {
            label: '英语、资金与合规补充',
            items: [
              {
                id: 'english-500',
                name: '认可英语成绩单或豁免证明',
                spec: '递交前 2 年内线下考场取得的雅思 / PTE / 托福（2026 年 1 月 21 日起须选 Taking TOEFL for Australia）；或满足在澳持学签完成 Cert IV 以上实质课程等豁免条件。',
                pitfall: '移民局明确不接受任何在家网考（IELTS Online、TOEFL Home Edition 等）。',
                translation: '官方英文成绩单原件。',
              },
              {
                id: 'finance-500',
                name: '资金能力证明（如需 Regular Evidence）',
                spec: '覆盖 12 个月生活费 A$29,710 + 首年未付学费 + 往返差旅费（约 A$2,000）的存款证明，或父母年收入达到官方门槛的完税证明。',
                pitfall: '突击大额转入需解释合法资金来源，确保资金在申请人或资助人可真实支配账户内。',
                translation: '非英文银行流水/收入证明须附正规英文翻译。',
              },
              {
                id: 'health-500',
                name: '澳洲境内 Bupa 体检回执（HAP ID）',
                spec: '递交后在 ImmiAccount 生成 HAP ID 并预约 Bupa Medical Visa Services 完成体检；如过去 12 个月内已做过同类体检可查询是否免复检。',
                pitfall: '境内体检旺季号源紧张，拿到 HAP ID 后建议立即预约。',
                translation: '系统自动上传至移民局 eMedical。',
              },
            ],
          },
        ],
      },
      {
        key: 'renew-onshore',
        label: '续签 / 延期完课',
        groups: [
          {
            label: '续签核心必备',
            items: [
              {
                id: 'passport-r',
                name: '护照首页及全部出入境/澳签记录',
                spec: '彩色扫描当前有效护照；若期间换发过新护照，须同时上传旧护照信息页并在 ImmiAccount 更新绑定。',
                pitfall: '未及时关联新护照号会导致 VEVO 查询异常及过桥签生效延迟。',
                translation: '中英双语，无需翻译。',
              },
              {
                id: 'oshc-r',
                name: '连续覆盖的 OSHC 保单（无断档）',
                tag: '可协助比价出单',
                spec: '新保单起始日必须紧接旧保单截止日（甚至提前 1 天重叠），截止日覆盖新 CoE 结束后的法定签证缓冲期（通常 2 个月）。',
                pitfall: '哪怕断档 1 天，签证官都可能要求书面解释或触发条款合规质疑。',
                translation: '英文原件 PDF。',
              },
              {
                id: 'coe-r',
                name: '同校续读新 CoE（距原主课结束 ≤ 12 个月）',
                spec: '2026 年 10 月 2 日起，境内延期完课豁免要求新课程在原学校且为同级或更高 AQF 等级，所需额外完课时间不超过 12 个月。',
                pitfall: '若已转去其他院校或延期超过 12 个月，须按新规离境递交 500 境外学签。',
                translation: '校方英文原件。',
              },
              {
                id: 'progress-explain',
                name: '延期完课原因说明与佐证（成绩单/医生证明）',
                spec: '客观说明挂科、降学分（Reduced Study Load）或休学原因，附上全部在澳成绩单、学校批准的 RSL 邮件及医生/心理证明。',
                pitfall: '多次连续挂科无改进计划极易引发 GS 拒签，建议配合明确的学习提分方案与补习记录。',
                translation: '英文撰写，中文佐证需附 NAATI 翻译。',
              },
            ],
          },
          {
            label: '附属与合规核对',
            items: [
              {
                id: 'family-exempt',
                name: '随行家属豁免资格证明（如携带原副申）',
                spec: '2026 年 10 月 2 日起多数新申不可携家属；若配偶/子女在 2026 年 10 月 2 日已持 500 副申且同在澳洲，须同时同地递交并附婚姻/出生证明与家庭 OSHC。',
                pitfall: '已获签后已彻底取消后续加副申（Subsequent Entrant），无任何豁免。',
                translation: '中文结婚证/出生证须 NAATI 翻译。',
              },
              {
                id: 'stac-check',
                name: '境内二次续签 STAC 费用核验',
                spec: '核查此前是否已在澳洲境内获批过特定临时签证，如触发 Subsequent Temporary Application Charge（STAC），递交时须另付 A$700/人。',
                pitfall: '漏算 STAC 或境内费会导致付款失败或余额不足。',
                translation: '系统自动核算。',
              },
            ],
          },
        ],
      },
    ],
    fees: [
      {
        payer: '移民局（Home Affairs）',
        item: '签证申请费 + 境内申请附加费（递交当天付）',
        amount: [
          '主申请人基础费 A$2,500 + 境内申请费 A$1,500 = A$4,000',
          '18 岁及以上符合豁免随行家属：基础 A$1,530 + 境内 A$1,500',
          '18 岁以下符合豁免随行家属：基础 A$500 + 境内 A$1,500',
          '如属境内二次续签，可能另收 STAC A$700 / 人（逐人系统判断）',
        ],
      },
      {
        payer: '保险公司',
        item: '海外学生健康保险（OSHC）',
        amount: ['按保险公司、签证总时长与单人/家庭保单实时报价（单人通常约 A$600–A$750/年）'],
      },
      {
        payer: '第三方机构',
        item: '境内 Bupa 体检、NAATI 翻译、无犯罪证明',
        amount: ['适用时发生：澳洲境内 Bupa 常规体检约 A$420–A$480；NAATI 翻译按页计费'],
      },
      {
        payer: '澳洲院校',
        item: '首期学费押金（换取 CoE）',
        amount: ['按 Offer 学费账单直接支付给学校，可在站内选校库查询参考年学费'],
      },
      {
        payer: 'UTOO 优途留学',
        item: '全套签证评估、GS 文书精修、材料双审与递交跟进',
        amount: ['按个案复杂度透明书面报价，无隐藏附加费'],
        action: { label: '联系顾问获取报价', type: 'chat', advisorKey: 'visa' },
      },
    ],
    feeFootnote: '优惠与免除：只读独立语言（ELICOS）、非学历课或持符合条件的东盟/太平洋岛国护照，基础费为 A$2,050 且免收境内 A$1,500 附加费；学校停办 12 个月内重申、联邦政府/DFAT/国防奖学金及研究型硕博家属符合条件可享 Nil-VAC 免申请费。费率口径 2026-11-28 起生效，以 ImmiAccount 实时付款页为准。',
    feeCalculatorLink: true,
    faqs: [
      {
        q: '读书期间能打工吗？',
        a: '可以。若递交时你原持有的实质签证允许工作，新课程开课前也能继续合法工作；否则须等新课程正式开课后方可工作。开课期间每两周最多 48 小时，学校规定假期不限时；攻读研究型硕士（Master by Research）或博士（PhD）课程不受 48 小时限制。',
      },
      {
        q: '2026 年 10 月 2 日新规后，配偶和孩子还能一起带吗？',
        a: '2026 年 10 月 2 日起递交的绝大多数 500 申请不能再携带配偶或子女，且获签后彻底取消后续单独添加副申（Subsequent Entrant）。仅以下豁免情形可以携带：攻读 PhD 博士（不含研究型硕士）、DFAT/国防部资助、外国政府全额奖学金、符合条件的太平洋岛国或东盟国家公民，以及 2026 年 10 月 2 日时已作为你 500 副申且人已在澳洲的家属（或已持学签后在澳出生的子女），且家属须与主申同时、同地递交。',
      },
      {
        q: '海外学生健康保险（OSHC）要买多久？',
        a: '须无缝覆盖整个签证有效期（从抵澳/旧保单到期日一直覆盖到新签证到期日，不能出现任何一天断档）。凡随行家属均须购买对应的双人或家庭 OSHC。',
      },
      {
        q: '签证一般给多长？',
        a: '最长可达 6 年（小学 1–4 年级新生通常最长批 3 年），具体按 CoE 课程时长核定；课程结束后通常额外多给约 2 个月缓冲期（10 个月以上且年底结课的课程常批至次年 3 月 15 日）。如需继续升学，务必在现签证到期前规划下一张签证。',
      },
      {
        q: '2026 年 10 月 2 日起，哪些人还能在澳洲境内递交 500 学签？',
        a: '必须同时满足“未持有 16 类禁转签证（如 600 访客、485 毕业签、417/462 打工度假、482 工签、407/408 等）”且属于 6 类豁免之一：① 在原校同级或更高级课程仅需最多 12 个月完课；② DFAT/国防资助；③ 申请 PhD 博士；④ 申请中小学；⑤ 已完课且升读更高 AQF 等级（高教毕业须继续读高教机构，且不可打包多课程）；⑥ 原学校停办（Provider Default）12 个月内。注意：原 500 副申不能在境内转为主申。',
      },
      {
        q: '之前被拒过签还能再申请吗？',
        a: '须视拒签历史与现持签证决定。境内被拒会触发《移民法》s 48 条款限制，通常无法在境内再递 500，但一般享有 28 天 ART 书面复审权（2026 年 6 月 1 日起学生签复审改为书面审理）；部分涉及 PIC 4020 或 PIC 4014 的拒签/取消会附带 3 年禁令，须先由顾问核对拒签信逐条评估。',
      },
    ],
    faqLinks: [
      { label: '查看 ART 拒签上诉与 2026 学签新规', type: 'art', sectionId: 'art-student' },
      { label: '查看 500 境外学生签证页', type: 'visa', visaKey: '500-offshore' },
      { label: 'ImmiAccount 在线递签实操教程', type: 'post', postId: 'guide-visa-03-immiaccount-register' },
    ],
    whyUtoo: [
      { title: '先核验境内豁免资格再动笔', desc: '对照 2026 年 10 月 2 日 6 类豁免与 16 类禁转红线逐条筛查，杜绝因递交无效申请（Invalid）导致白花钱、失去过桥签与复审权。' },
      { title: 'GS 真实学生陈述双人精修', desc: '拒绝套话模板，结合你的真实成绩单、职业路径与学校课程结构定制 4 题核心回答及完整支撑附件。' },
      { title: '费用与 OSHC 断档零失误核检', desc: '递交前逐项核对 A$2,500 基础费、A$1,500 境内费、STAC 与保单起止日，保障 BVA 平稳衔接。' },
      { title: '与斑马讲师无缝衔接学业护航', desc: '如因挂科/休学触发续签风险，可同步联动斑马讲师定制高分学习计划与撤课/申诉支持。' },
    ],
  },

  {
    key: '500-offshore',
    subclass: '500',
    shortLabel: '500 境外学生签证',
    title: '500 境外学生签证',
    en: 'Subclass 500 Student Visa (Offshore)',
    subtitle: '人在澳洲境外首次申请、升学打包或重递学生签证。免收 A$1,500 境内附加费，支持多课程打包（语言 + 预科 + 主课），按 MD115 优先级审理。',
    policyAlert: '境外递交免收 A$1,500 境内申请费；自 2025 年 11 月 14 日起适用 MD115 审理优先级（Priority 1 约 1–4 周）。注意：境外被拒无 ART 复审权，递交前务必一次备齐材料！',
    switchTarget: { key: '500-onshore', label: '人在澳洲境内？看 500 境内学生签证页' },
    immiUrl: 'https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/student-500',
    stats: [
      { label: '主申请人政府费', value: 'A$2,500', sub: '境外递交免收 A$1,500 境内费' },
      { label: '中国大陆境外批签率', value: '94.5%', sub: '2025-12 至 2026-11 官方数据' },
      { label: 'MD115 优先通道', value: '1–4 周', sub: 'Priority 1 配额内院校提速' },
      { label: '打包课程权限', value: '支持多课打包', sub: '语言/预科/本硕一次下签' },
    ],
    stepsTitle: '在澳洲境外申请 500 学生签证，分五步',
    steps: [
      {
        no: 1,
        title: '选校定专业并确认 MD115 优先档位',
        desc: '核对院校是否处于 Priority 1 配额阈值内；境外申请支持将 ELICOS 语言、预科/快捷大一与主课（本科/硕士）打包，课程衔接间隔不超过 2 个月（跨学年假期可 3–4 个月）。',
        action: { label: '检索 24,600+ 澳洲课程', type: 'nav', target: { view: 'study', tab: 'courses' } },
      },
      {
        no: 2,
        title: '满足语言要求、缴押金并换取全套 CoE',
        desc: '线下考场取得认可英语成绩（雅思/PTE/托福等），购买自计划抵澳日期（通常开学前 1–4 周）生效的 OSHC 保单，取得所有打包课程的 CoE。',
      },
      {
        no: 3,
        title: '按 Evidence Level 准备资金与 GS 材料',
        desc: '结合护照与院校风险等级，整理本人/父母名下存款或收入完税证明、历年毕业证成绩单、工作/社保记录（如有 Gap）与针对性 GS 真实学生陈述。',
      },
      {
        no: 4,
        title: '在线递交 ImmiAccount 并预约国内体检',
        desc: '递交并支付 A$2,500 签证费，生成 HAP ID 后就近预约中国大陆 33 家移民局指定体检中心完成体检，按需补交生物识别或补充材料。',
        action: { label: '查国内 33 家指定体检中心', type: 'nav', target: { view: 'country', sectionId: 'country-medical' } },
      },
      {
        no: 5,
        title: '境外静候获批并完成行前准备',
        desc: '须在澳洲境外等待下签（切勿在获批前购买不可退改机票）；收到 Grant Notice 后核对签证条款（8105 / 8202 / 8501 / 8533）并按 OSHC 生效日后入境。',
      },
    ],
    processingDate: '2027 年 1 月（MD115 优先级 + 全球审理口径）',
    processingTimes: [
      { stream: 'MD115 Priority 1（未超配额高教/职教）', p50: '1–4 周', p90: '视背景核查而定' },
      { stream: 'MD115 Priority 2（常规配额区间）', p50: '5–8 周', p90: '视补件与电调而定' },
      { stream: '高等教育整体（Higher Education）', p50: '27 天', p90: '7 个月内（223 天）' },
      { stream: '研究型硕博（Postgraduate Research）', p50: '32 天', p90: '3 个月内（97 天）' },
      { stream: '中小学（Schools）', p50: '18 天', p90: '7 个月内（216 天）' },
      { stream: '职业教育（VET）', p50: '7 个月', p90: '8 个月内（237 天）' },
    ],
    processingFooterLink: { label: '查看国内 33 家体检中心与行前清单', target: { view: 'country', sectionId: 'country-medical' } },
    checklistScenarios: [
      {
        key: 'first-offshore',
        label: '常规首次申请',
        groups: [
          {
            label: '基础身份与入读文件',
            items: [
              {
                id: 'off-passport',
                name: '护照首页、身份证与户口本',
                spec: '有效护照彩色扫描件，国内身份证正反面及全家户口本全部信息页（附英文翻译）。',
                pitfall: '曾用名、曾持旧护照或历史拒签记录（含美加英澳新申根）必须 100% 如实申报，隐瞒将触发 PIC 4020 三年禁令。',
                translation: '身份证、户口本须附正规英文翻译件。',
              },
              {
                id: 'off-coe',
                name: '全套入学确认书（CoE）',
                spec: '若为语言+主课或预科+本科打包，须将全部 CoE 编号逐一录入 ImmiAccount 表格，否则签证时长可能只覆盖单门课程。',
                pitfall: '语言与主课间歇超过 2 个月（非跨标准学年假期）需学校书面解释。',
                translation: '校方英文原件。',
              },
              {
                id: 'off-oshc',
                name: 'OSHC 保单（起始日须早于计划入境日）',
                tag: '可协助比价出单',
                spec: '保单起始日必须覆盖你的实际入境日（建议开学前 2–4 周），不可只从开学日买起。',
                pitfall: '在 OSHC 生效日前入境澳洲可能被边检拒绝入境。',
                translation: '保险公司英文原件。',
              },
              {
                id: 'off-under18',
                name: '未成年人监护文件（CAAW / Form 157N / 1229）',
                spec: '未满 18 周岁申请人须提供学校签发的 CAAW 住宿福利确认书，或由在澳亲属/陪读监护人签署 Form 157N + 双方父母同意书 Form 1229。',
                pitfall: '未成年人不得早于 CAAW 福利生效日入境澳洲。',
                translation: '出生医学证明及父母授权公证需附英文翻译。',
              },
            ],
          },
          {
            label: '学历、英语与 GS 支撑证据',
            items: [
              {
                id: 'off-academic',
                name: '最高学历毕业证、学位证与完整成绩单',
                spec: '高中/本科/硕士毕业证、学位证及盖章中英文成绩单；在读生提供在读证明与最新成绩单。',
                pitfall: '学历时间线出现超过 3 个月的空白期（Study Gap），须提供在职证明、社保或备考说明。',
                translation: '中文证件须附盖章英文翻译或公证件。',
              },
              {
                id: 'off-english',
                name: '认可英语考试成绩单（线下考场）',
                spec: '2 年内有效的雅思（含单科重考 OSR）、PTE Academic、托福 iBT（2026-01-21 起选 Taking TOEFL for Australia）或 OET/剑桥 C1。',
                pitfall: '任何远程在线监考版本（IELTS Online / TOEFL Home Edition）均不被接受。',
                translation: '官方英文成绩单原件。',
              },
              {
                id: 'off-finance',
                name: '资金能力证明（存款或父母年收入）',
                spec: '银行存款覆盖 12 个月生活费 A$29,710 + 首年未付学费 + 差旅 A$2,000；或提供父母税单证明年总收入达官方门槛（单人 A$87,856 起）。',
                pitfall: '境外拒签案例中，资金权属不清或临时大额拆借是最高发雷区之一。',
                translation: '中文银行流水、税单、在职证明需附英文翻译。',
              },
              {
                id: 'off-gs',
                name: 'GS 真实学生陈述（4 题核心逻辑 + 证明附件）',
                spec: '围绕“为什么选择澳洲与该院校课程、课程与过往学术/工作背景关联、毕业后回国或职业回报价值、个人家庭及经济纽带”逐项举证。',
                pitfall: '切忌只谈移民倾向；务必用具体课程大纲、国内招聘岗位与薪酬数据支撑“课程价值”。',
                translation: '英文撰写，辅助证明如房产证、营业执照、劳动合同需配英文翻译。',
              },
            ],
          },
        ],
      },
      {
        key: 'reapply-offshore',
        label: '境外被拒后重新申请',
        groups: [
          {
            label: '针对拒签信逐条补强（无 ART 复审权）',
            items: [
              {
                id: 're-refusal',
                name: '历史拒签信完整版（Decision Record）',
                spec: '逐段拆解原签证官不满意的核心条款（绝大多数为 cl 500.212 真实学生要求），制定点对点证据补强清单。',
                pitfall: '切忌未补实质证据就换机构原样重递，二次秒拒风险极高。',
                translation: '官方英文原件。',
              },
              {
                id: 're-funds',
                name: '本人或直系亲属名下清晰可支配资金链',
                spec: '补齐至少 3–6 个月完整流水、存款来源说明（工资/理财赎回/卖房/分红）、亲属关系公证及资助声明信。',
                pitfall: '实测 2026 年多份境外学签拒签信直接点名“缺乏申请人本人名下或合理可动用的经济证据”。',
                translation: '中文银行/税单文件附专业英文翻译。',
              },
              {
                id: 're-value',
                name: '课程价值与职业回报量化证明',
                spec: '补充过往完整成绩单、目标行业聘用/晋升意向函、澳洲课程与国内替代课程的客观对比、以及回国就业薪酬回报分析。',
                pitfall: '若前一次被质疑学历倒读（如硕士转读低阶 Diploma），重新申请应调整为学术进阶或高度相关课程。',
                translation: '英文撰写并附原始佐证翻译。',
              },
            ],
          },
        ],
      },
    ],
    fees: [
      {
        payer: '移民局（Home Affairs）',
        item: '签证申请费（境外递交，免收 A$1,500 境内费）',
        amount: [
          '主申请人：A$2,500（无境内附加费）',
          '18 岁及以上符合豁免随行家属：A$1,530 / 人',
          '18 岁以下符合豁免随行家属：A$500 / 人',
          '独立语言 ELICOS / 非学历 / 东盟与太平洋岛国护照优惠：A$2,050',
        ],
      },
      {
        payer: '保险公司',
        item: '海外学生健康保险（OSHC）',
        amount: ['覆盖抵澳日至签证到期日，单人通常约 A$600–A$750/年'],
      },
      {
        payer: '第三方机构',
        item: '国内指定医院体检、公证与英文翻译',
        amount: ['国内常规体检约 RMB ¥1,100–¥1,500；无犯罪/关系公证及翻译按份计费'],
      },
      {
        payer: '澳洲院校',
        item: '首期学费押金（换取 CoE）',
        amount: ['通常为第一学期学费，按学校 Offer 直接汇款至学校官方账户'],
      },
      {
        payer: 'UTOO 优途留学',
        item: '院校申请 + 500 境外递签全案规划与 GS 精修',
        amount: ['澳洲名校直申配套透明报价，拒签重递提供专项案卷诊断'],
        action: { label: '联系顾问评估方案', type: 'chat', advisorKey: 'study' },
      },
    ],
    feeFootnote: '自 2026 年 10 月 1 日起，移民局已取消信用卡/借记卡刷卡手续费。境外递交学生签无需缴纳 A$1,500 境内申请费，但须注意在递交和下签时申请人均需位于澳洲境外。',
    feeCalculatorLink: true,
    faqs: [
      {
        q: '境外学生签被拒了可以向 ART 上诉吗？',
        a: '不可以。根据《移民法》s 338，境外递交的 500 学生签证没有实质复审权（拒签信末尾会写明 "There is no right of merits review"）。正确做法是逐条拆解拒签信，补齐成绩单、本人资金与课程价值证据后重新递交，而非盲目提交无效上诉。',
      },
      {
        q: '2026 年 10 月 2 日后，境外学签能带配偶或孩子吗？',
        a: '多数常规本硕申请已不可携带配偶/子女，且获签后彻底取消后续加副申。仅 PhD 博士、外国政府全额奖学金、DFAT/国防资助或东盟/太平洋岛国护照持有人等豁免类别可在递交时一并携家属。',
      },
      {
        q: '什么是 MD115 审理优先级？对下签速度影响大吗？',
        a: '2025 年 11 月 14 日起实施的 Ministerial Direction 115 将境外学签按院校年度配额使用比例划分为 Priority 1（1–4 周）、Priority 2（5–8 周）和 Priority 3（9–12 周）。优先档位只影响审理排期速度，不决定是否获批，材料完整性依然最关键。',
      },
      {
        q: '离境再递交 500（因不符合境内豁免），要提前准备什么？',
        a: '建议在离开澳洲前就提前办妥新 CoE、OSHC、全部成绩单、资金证明和 GS 文书，出境落地后第一时间在线递交 ImmiAccount，最大程度缩短在境外等待下签的时间，避免耽误开学。',
      },
    ],
    faqLinks: [
      { label: '国内 33 家指定体检中心与预约指南', type: 'post', postId: 'guide-visa-05-china-33-medical' },
      { label: '查看 500 境内学生签证页', type: 'visa', visaKey: '500-onshore' },
      { label: '为什么境外学签拒签不能上 ART？', type: 'art', sectionId: 'art-student' },
    ],
    whyUtoo: [
      { title: '高教 & 职教全渠道选校匹配', desc: '覆盖全澳八大及 24,600+ CRICOS 课程，同步追踪各校 MD115 审理优先级，助力早申快批。' },
      { title: '高难度拒签重递专项拆解', desc: '针对曾被拒签、大龄倒读、学历断档的申请人，逐段拆解原拒签信，重塑课程价值与资金链证据。' },
      { title: '国内体检到澳洲落地一站闭环', desc: '从 HAP ID 体检预约、33 家体检中心指引，到下签后接机、住宿、银行开户与选课全周期衔接。' },
      { title: '入读后直连斑马讲师保 GPA', desc: '提前对接澳洲同校硕博导师，确保首学期顺利过渡、远离挂科与续签危机。' },
    ],
  },

  {
    key: '600-offshore',
    subclass: '600',
    shortLabel: '600 境外旅游签证',
    title: '600 境外旅游签证',
    en: 'Subclass 600 Visitor Visa (Offshore Tourist / Family / Frequent Traveller)',
    subtitle: '人在澳洲境外申请旅游、探亲、参加毕业典礼或 10 年高频访客签。2026 年 7 月 1 日起标准政府费调整为 A$250/人，每人须单独递交。',
    policyAlert: '2026 年 7 月 1 日起 600 境外旅游/亲属担保/商务通道政府费上调至 A$250/人；10 年高频访客通道（Frequent Traveller）为 A$1,845/人。切勿在签证获批前预订不可退机票。',
    switchTarget: { key: '600-onshore', label: '人已在澳洲境内？看 600 境内旅游签证页' },
    immiUrl: 'https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/visitor-600/tourist-stream-overseas',
    stats: [
      { label: '标准境外政府费', value: 'A$250', sub: '2026-07-01 起（10 年高频 A$1,845）' },
      { label: '旅游探亲中位审理', value: '19 天', sub: '90% 约 34 天内结案' },
      { label: '常规单次停留时长', value: '3–12 个月', sub: '视行程、访问目的与批签信核定' },
      { label: '工作与学习权限', value: '禁止工作', sub: '最多可短期学习/培训 3 个月' },
    ],
    stepsTitle: '在澳洲境外申请 600 旅游 / 探亲签，分五步',
    steps: [
      {
        no: 1,
        title: '选对细分通道，避免通道错配被拒',
        desc: '常规旅游、看望留学生或参加毕业典礼选 Tourist stream（旅游通道，A$250）；澳籍/PR 直系亲属正式担保（需交保证金可能）选 Sponsored Family；中国大陆护照高频往返可选 10 年 Frequent Traveller（A$1,845，需生物识别）。',
      },
      {
        no: 2,
        title: '整理“真实临时访客（GTE）”核心证据',
        desc: '围绕“有足够资金支撑在澳消费”和“国内有强约束力必将按期回国”两大核心，准备 3 个月银行流水、在职/退休证明、资产与亲属关系证明。',
      },
      {
        no: 3,
        title: '准备在澳邀请函与毕业典礼/行程佐证',
        desc: '如探望在澳子女或参加大学毕业典礼，附上邀请人护照/签证页、邀请信、关系证明及学校出具的官方毕业典礼邀请函。',
      },
      {
        no: 4,
        title: '在线提交 ImmiAccount（家庭成员逐人单独递交）',
        desc: '600 签证不支持把配偶/子女打包进同一份申请，每位出行人须独立提交并缴纳 A$250（可在同一个 ImmiAccount 下用 Group 关联一并审理）。',
      },
      {
        no: 5,
        title: '按要求补体检/生物识别并在境外等下签',
        desc: '75 岁以上申请人、申请停留超 3 个月或进入医疗/幼教场景者通常须体检并购买旅游健康保险；递交与下签时人均须在澳洲境外。',
      },
    ],
    processingDate: '2027 年 1 月（移民局全球审理周期口径）',
    processingTimes: [
      { stream: '旅游探亲通道（Tourist Stream）', p50: '19 天', p90: '34 天内' },
      { stream: '商务访客通道（Business Visitor）', p50: '7 天', p90: '28 天内' },
      { stream: '亲属担保通道（Sponsored Family）', p50: '44 天', p90: '4.5 个月内（133 天）' },
    ],
    processingFooterLink: { label: '查看签证条款速查（8101 / 8503 / 8558）', target: { view: 'visa', tab: 'conditions' } },
    checklistScenarios: [
      {
        key: 'tourist-visit',
        label: '旅游 / 探望留学生 / 毕业典礼',
        groups: [
          {
            label: '个人身份与回国约束力',
            items: [
              {
                id: '600-id',
                name: '护照首页、身份证、户口本与结婚证',
                spec: '有效护照彩色扫描件（含过往发达国家签证页及出入境章），身份证、全家户口本与婚姻证明。',
                pitfall: '护照白本或单身年轻无稳定工作申请人，最容易被质疑移民倾向，须强化在职与行程证据。',
                translation: '中文证件需配清晰英文翻译件。',
              },
              {
                id: '600-bank',
                name: '近 3–6 个月个人银行明细流水与存款',
                spec: '银行出具的逐笔明细流水（含工资入账与稳定余额），可辅以定期存单、理财证明、房产证或车辆登记证。',
                pitfall: '切忌递交前一周突然大额存现却无来源说明，反而引发真实性怀疑。',
                translation: '关键栏位与抬头建议附英文翻译说明。',
              },
              {
                id: '600-ties',
                name: '在职准假证明 / 营业执照 / 退休证 / 在读证明',
                spec: '在职人员提供公司抬头准假信（注明职位、薪资、准假起止日及保留职位）；企业主附营业执照；退休人员附退休证及养老金流水。',
                pitfall: '单位信息与银行工资发薪方名称不一致易触发电调核查。',
                translation: '在职准假信可直接出具中英双语或英文版。',
              },
            ],
          },
          {
            label: '赴澳行程与邀请佐证',
            items: [
              {
                id: '600-invite',
                name: '在澳亲友邀请信 + 邀请人签证/护照页',
                spec: '说明邀请人与申请人关系、访问目的、停留起止日及食宿由谁承担；若由邀请人出资，须附邀请人近 3 个月收入/存款证明。',
                pitfall: '参加留学生毕业典礼务必同时附上澳洲大学签发的正式 Graduation Invitation Letter。',
                translation: '邀请信英文撰写。',
              },
              {
                id: '600-itinerary',
                name: '合理清晰的赴澳日程计划表',
                spec: '简明列出拟访城市、主要景点/探亲安排与预计往返日期（无需提前出票付款）。',
                pitfall: '行程安排与准假日期或资金水平明显矛盾极易拒签。',
                translation: '英文撰写。',
              },
              {
                id: '600-under18',
                name: '未成年人附加同意文件（Form 1229 / 1257）',
                spec: '未满 18 岁申请人须附出生医学证明；非父母双方同行须由未同行一方签署 Form 1229 并附其带签名照片证件；若不与直系亲属同住须加附 Form 1257。',
                pitfall: '缺未同行父/母的 Form 1229 同意书将直接卡审或拒签。',
                translation: '出生证明需附英文翻译。',
              },
            ],
          },
        ],
      },
      {
        key: 'sponsored-family',
        label: '亲属担保 / PR 父母长效签',
        groups: [
          {
            label: '澳籍 / PR 担保与亲属关系',
            items: [
              {
                id: '600-1149',
                name: 'Form 1149 担保表（Sponsored Family 适用）',
                spec: '由符合条件的澳籍/PR 直系亲属（配偶、父母、子女、兄弟姐妹等）填写 Form 1149，并附澳籍护照或 PR 签证页及亲属关系公证。',
                pitfall: '亲属担保通道可能被移民局要求缴纳 A$5,000–A$15,000 保证金，且必带 8503 禁止境内续签条款；多数情况直接走普通 Tourist + 邀请信更快更省心。',
                translation: '亲属关系公证/出生公证须英文翻译。',
              },
              {
                id: '600-parent-long',
                name: '澳籍/PR 父母申请 3–5 年长效访客材料',
                spec: '提供子女澳籍/PR 证明与亲子关系公证；如已排队 103/143 父母移民可附排队信，获批后可获多年多次往返（须遵守 8558 条款：每 18 个月累计停留不超 12 个月）。',
                pitfall: '获批长效签通常强制附加 8501 健康保险条款，每次赴澳前务必买足 OVHC 访客医疗险。',
                translation: '中英文公证件。',
              },
            ],
          },
        ],
      },
      {
        key: 'frequent-10yr',
        label: '10 年高频访客（Frequent Traveller）',
        groups: [
          {
            label: '10 年有效期专属要求',
            items: [
              {
                id: '600-10yr-id',
                name: '中国大陆有效普通护照 + 线下生物识别采集',
                spec: '仅面向中国大陆等指定国家护照持有人开放；在线提交后须按要求前往签证中心（AVAC）完成指纹与人像生物信息采集。',
                pitfall: '有效期最长 10 年，每次入境最多停留 3 个月，且任一 24 个月内累计停留不得超过 12 个月。',
                translation: '护照本身中英双语。',
              },
              {
                id: '600-10yr-fin',
                name: '高质量出入境史与高稳定性资产证明',
                spec: '良好的澳美加英申根出入境记录、稳定高收入流水与固定资产证明可显著提升 10 年签通过率。',
                pitfall: '政府费高达 A$1,845 且拒签不退，如白本或近期只需单次赴澳，更推荐先申 A$250 标准旅游签。',
                translation: '非英文资产与在职证明附英文翻译。',
              },
            ],
          },
        ],
      },
    ],
    fees: [
      {
        payer: '移民局（Home Affairs）',
        item: '600 境外访客签证申请费（2026-07-01 起执行）',
        amount: [
          '旅游通道（Tourist Offshore）：A$250 / 人',
          '亲属担保通道（Sponsored Family）：A$250 / 人（担保人免费，但移民局可能要求保证金）',
          '商务访客通道（Business Visitor）：A$250 / 人',
          '10 年高频访客通道（Frequent Traveller）：A$1,845 / 人',
        ],
      },
      {
        payer: '第三方机构',
        item: '生物识别采集费（如适用）、体检费、旅行医疗险',
        amount: ['75 岁以上或停留超 3 个月需体检；强烈建议购买覆盖全行程的海外访客医疗险（OVHC/旅游险）'],
      },
      {
        payer: 'UTOO 优途留学',
        item: '访客签证方案评估、邀请信与行程撰写、材料翻译与递交',
        amount: ['按单人/家庭打包透明收费，拒签重递提供专项逻辑重构'],
        action: { label: '咨询 600 访客签顾问', type: 'chat', advisorKey: 'visa' },
      },
    ],
    feeFootnote: '注意：600 签证不支持在单份申请里添加家庭副申，每位家庭成员（含儿童）均须单独提交申请并分别支付申请费。',
    feeCalculatorLink: false,
    faqs: [
      {
        q: '父母来看留学生或参加毕业典礼，应该申请哪个通道？',
        a: '优先选择 600 境外旅游通道（Tourist Stream，A$250/人），由在澳学生出具邀请信、护照签证页、在读证明或毕业典礼官方邀请函即可，审理更快（中位约 19 天）且不需要担保保证金。',
      },
      {
        q: '600 旅游签可以打工或在澳洲读长期课程吗？',
        a: '不可以工作（8101 条款禁止任何有薪工作），但允许参加不超过 3 个月的短期语言或兴趣课程（8201 条款）。如主要目的是留学，应直接申请 500 学生签证。',
      },
      {
        q: '600 境外旅游签被拒了可以向 ART 上诉吗？',
        a: '普通境外旅游签被拒通常没有 ART 复审权；只有申请时在表格中明确填写了探望在澳父母、配偶、子女或兄弟姐妹（s 338(7)），或走亲属担保通道被拒的，才可由澳洲境内的直系亲属在 28 天内代为向 ART 申请复审。多数情况补强资金与回国约束力重新递交（A$250）比花 A$3,727 上诉更高效。',
      },
      {
        q: '获批后带有 8503 条款是什么意思？',
        a: '8503（No Further Stay）表示持该签证入境澳洲后，在境内原则上不能再递交绝大多数其他实质签证（除非因不可控重大变故成功申请豁免 8503）。如后续有境内续签计划，获签后务必先查清批签信条款。',
      },
    ],
    faqLinks: [
      { label: '查看 600 境内旅游签证页', type: 'visa', visaKey: '600-onshore' },
      { label: '了解 600 拒签与 ART 管辖权统计', type: 'art', sectionId: 'art-outcomes' },
      { label: '查看 VEVO 签证条款实时核查教程', type: 'post', postId: 'guide-visa-09-vevo-check' },
    ],
    whyUtoo: [
      { title: '精准防白本/无业/大龄拒签', desc: '深谙移民局访客签 GTE 核查要点，把国内亲情、资产、工作与合理行程整理为严密逻辑链。' },
      { title: '留学生父母探亲与毕业礼绿色方案', desc: '配套标准英文邀请信、行程单与资金资助声明模板，让全家顺利赴澳共享毕业时刻。' },
      { title: '避免 600 错申 ART 白亏费用', desc: '先核查《移民法》s 338(7) 复审权，对比重新递交（A$250）与上诉成本，给出最具性价比建议。' },
      { title: '75 岁以上父母体检与 OVHC 全衔接', desc: '协助核对体检项目与 8501 医疗险要求，省心省力。' },
    ],
  },

  {
    key: '600-onshore',
    subclass: '600',
    shortLabel: '600 境内旅游签证',
    title: '600 境内旅游签证',
    en: 'Subclass 600 Visitor Visa (Onshore Tourist Stream)',
    subtitle: '人在澳洲境内申请旅游签续签，或由学签/工签转旅签以参加毕业典礼、短期旅游探亲。递交前务必先查 VEVO 确认无 8503 条款。',
    policyAlert: '2026 年 7 月 1 日起 600 境内旅游签政府费上调至 A$630/人；持访客/打工度假/过桥签连续在澳停留超过 12 个月需证明“特殊情况（Exceptional Circumstances）”。注意：持 600 境内禁止转 500 学签！',
    switchTarget: { key: '600-offshore', label: '人在澳洲境外？看 600 境外旅游签证页' },
    immiUrl: 'https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/visitor-600/tourist-stream-onshore',
    stats: [
      { label: '境内主申政府费', value: 'A$630', sub: '2026-07-01 起（如触发 STAC +A$700）' },
      { label: '旅游探亲中位审理', value: '19 天', sub: '90% 约 34 天内（需体检则略长）' },
      { label: '连续停留红线', value: '12 个月', sub: '超出须举证 Exceptional Circumstances' },
      { label: '境内复审权', value: '享有 28 天 ART', sub: '境内递交被拒可向 ART 复审' },
    ],
    stepsTitle: '在澳洲境内申请 600 旅游签证，分五步',
    steps: [
      {
        no: 1,
        title: '查 VEVO 核验现签证是否含 8503 及有效期限',
        desc: '登录 VEVO 确认现签证没有 8503（No Further Stay）条款，且处于实质签证有效期内（或过期 28 天内且有非本人可控的迫切理由）。',
        action: { label: 'VEVO 查询操作图解', type: 'post', postId: 'guide-visa-09-vevo-check' },
      },
      {
        no: 2,
        title: '评估“连续停留 12 个月”与后续签证影响',
        desc: '核对本次获批后是否会令你持访客/打工度假/过桥签在澳连续停留超过 12 个月；同时务必知晓：2026 年起持 600 在境内绝对无法转申 500 学签。',
      },
      {
        no: 3,
        title: '准备真实访客理由、在澳资金与回国纽带',
        desc: '如毕业生申请 600 参加毕业典礼，务必附大学毕业礼日期信件；如父母境内续签，附在澳子女照顾需求说明、充足存款与 OVHC 医疗险。',
      },
      {
        no: 4,
        title: '现签证到期前网申并获发 BVA 合法过渡',
        desc: '在 ImmiAccount 提交并缴纳 A$630（及适用时的 STAC A$700），自动获发 BVA 过桥签合法在澳等待；注意 BVA 默认无出境权，等待期间如需离境返澳须先申请 BVB。',
      },
      {
        no: 5,
        title: '按要求完成境内 Bupa 体检并等待下签',
        desc: '递交和下签时申请人均须身处澳洲境内；批签后留意是否附加 8503、8501（医疗险）及 8101（禁止工作）条款。',
      },
    ],
    processingDate: '2027 年 1 月（移民局全球审理周期口径）',
    processingTimes: [
      { stream: '600 旅游探亲通道（Tourist Stream）', p50: '19 天', p90: '34 天内' },
      { stream: '境内补件 / 体检 / 超 12 个月个案', p50: '约 1–2 个月', p90: '视个案核查进度' },
    ],
    processingFooterLink: { label: '查看澳洲境内 Bupa 体检预约指南', target: { view: 'visa', tab: 'guides' } },
    checklistScenarios: [
      {
        key: 'grad-to-600',
        label: '500/485 完课转 600（参加毕业礼/旅行）',
        groups: [
          {
            label: '核心申请材料',
            items: [
              {
                id: '600on-id',
                name: '护照、现持澳签批准信与 VEVO 记录',
                spec: '有效护照首页、现 500 或 485 签证批准信，确认无 8503 条款且在实质签证有效期内递交。',
                pitfall: '不要等到签证过期后再递交，逾期递交无法自动获得 BVA 且须满足严格豁免标准。',
                translation: '官方英文文件。',
              },
              {
                id: '600on-grad',
                name: '澳洲大学毕业典礼确认信 / 旅游行程单',
                spec: '移民局官网明确认可：若学签在毕业典礼前到期，可凭学校出具的带明确毕业礼日期的信件在境内申请 600 参加毕业礼。',
                pitfall: '停留期申请建议紧扣毕业礼及合理旅游天数（通常 1–3 个月），过长易被怀疑变相滞留。',
                translation: '澳洲校方英文原件。',
              },
              {
                id: '600on-fund',
                name: '在澳银行流水与回国计划说明',
                spec: '近 3 个月澳洲或国内银行明细流水（证明有足够生活和旅游预算），附回国就业/家庭安排说明信。',
                pitfall: '切勿在 600 期间继续从事之前 500/485 的工作——600 及对应 BVA 均严格禁止工作（8101）！',
                translation: '英文撰写。',
              },
            ],
          },
        ],
      },
      {
        key: 'visitor-extend',
        label: '父母/访客境内续签 600',
        groups: [
          {
            label: '续签与医疗保险必备',
            items: [
              {
                id: '600on-ovhc',
                name: '海外访客健康保险（OVHC）',
                spec: '境内续签访客（尤其 75 岁以上父母或申请停留超 3 个月）强烈建议提前购买覆盖整个续签期的 OVHC，满足 8501 医疗险要求。',
                pitfall: '澳洲无医保自费住院成本极高，且部分父母续签会强制核查保单。',
                translation: '保险公司英文保单。',
              },
              {
                id: '600on-exc',
                name: '连续超 12 个月“特殊情况”证明（如适用）',
                spec: '若本次续签会令持访客/过桥签在澳连续停留超过 12 个月，须提供令人信服的 Exceptional Circumstances 证据（如医疗照护、在澳直系亲属生产/重病证明、航班或不可抗力）。',
                pitfall: '单纯以“还想多玩几个月”为由申请超过连续 12 个月，拒签风险极高。',
                translation: '中文医疗/亲属证明需附 NAATI 英文翻译。',
              },
              {
                id: '600on-bupa',
                name: '澳洲境内 Bupa 体检预约（如触发）',
                spec: '境内续签累计停留超 6 个月或高龄申请人通常需要通过 HAP ID 在澳洲境内 Bupa 完成体检。',
                pitfall: '未按 28 天体检期限预约会导致直接拒签。',
                translation: 'eMedical 自动同步。',
              },
            ],
          },
        ],
      },
    ],
    fees: [
      {
        payer: '移民局（Home Affairs）',
        item: '600 境内旅游签申请费（2026-07-01 起执行）',
        amount: [
          '主申请人：A$630 / 人（较境外 A$250 高出 A$380）',
          '如触发 Subsequent Temporary Application Charge（STAC）：另加 A$700 / 人',
        ],
      },
      {
        payer: '保险与第三方',
        item: 'OVHC 访客医疗险、境内 Bupa 体检',
        amount: ['OVHC 按年龄与保障档位月付；境内 Bupa 体检约 A$420–A$480（如触发）'],
      },
      {
        payer: 'UTOO 优途留学',
        item: '8503 条款核查、特殊情况解释信撰写与境内递交',
        amount: ['透明定额报价，同步规划后续合规身份衔接'],
        action: { label: '联系顾问评估境内 600', type: 'chat', advisorKey: 'visa' },
      },
    ],
    feeFootnote: '特别提醒：2026 年 7 月 1 日起 600 境内费由 A$500 上调至 A$630；且若您计划之后申请 500 学生签，请切勿在境内转 600，因为持 600 在境内禁止递交 500 学生签。',
    feeCalculatorLink: false,
    faqs: [
      {
        q: '在澳洲境内递交 600 等待期间，可以合法留在澳洲吗？可以工作吗？',
        a: '在现有效实质签证到期前递交，移民局会签发过桥签证 A（BVA），让你在审理期间合法留在澳洲。但 BVA 通常附带禁止工作条款，且不允许出境后再凭 BVA 返澳（如需短期离境须另申 BVB）。',
      },
      {
        q: '600 境内申请可以同时申请 500 学生签过渡吗？',
        a: '绝对不可以！自 2024 年 7 月以来及 2026 年 10 月新规重申，持 600 访客签证（无论主申或副申）在澳洲境内均不得递交 500 学生签证，且没有任何豁免。',
      },
      {
        q: '境内 600 被拒了怎么办？',
        a: '在澳洲境内递交的 600 被拒后，通常享有 28 天向 ART 行政复审仲裁庭申请复审的权利（s 338(2)），但需权衡 A$3,727 上诉费与个人真实滞留需求，以及 s 48 条款对后续境内递签的限制。',
      },
    ],
    faqLinks: [
      { label: '查看 ART 拒签上诉指南与费用规则', type: 'art' },
      { label: '查看 600 境外旅游签证页', type: 'visa', visaKey: '600-offshore' },
    ],
    whyUtoo: [
      { title: '提前排雷 8503 与 s 48 / 500 禁转坑', desc: '先查清全部条款与未来 1–2 年签证衔接路径，防止“为了多留 2 个月把后续学签/工签路堵死”。' },
      { title: '精准撰写超 12 个月特殊情况陈述', desc: '针对父母长住陪伴、毕业生毕业礼等场景结构化整理证据，大幅提升一次获批率。' },
      { title: 'BVA 生效与境内 Bupa 体检全程提醒', desc: '确保身份零断档、体检不错期。' },
      { title: '拒签应急与 ART 路径快速研判', desc: '如遇意外拒签，24 小时内拆解拒签信并对比上诉与离境重递利弊。' },
    ],
  },

  {
    key: '820-onshore',
    subclass: '820/801',
    shortLabel: '820 配偶签证',
    title: '820 境内配偶签证（820 / 801 两步转永居）',
    en: 'Subclass 820 / 801 Onshore Partner Visa',
    subtitle: '澳籍公民、澳洲 PR 或合格新西兰公民的配偶 / 事实伴侣在澳洲境内递交。一笔费用覆盖 820 临居与 801 永居，递签后享工作权与 Medicare，且属 MD124 高优先级。',
    policyAlert: '2026 年 7 月 1 日起主申基础费涨至 A$11,710，2026 年 11 月 28 日起境内递交另加 A$1,500/人 境内申请费（合计 A$13,210）。2026 年 12 月 15 日起 MD124 赋予合格境内 820/801 最高家庭签优先级！',
    switchTarget: { key: '309-offshore', label: '人在澳洲境外？看 309 境外配偶签证页（省 A$1,500）' },
    immiUrl: 'https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/partner-onshore/temporary-820',
    stats: [
      { label: '主申请人政府费', value: 'A$13,210', sub: '基础 A$11,710 + 境内费 A$1,500（含 801）' },
      { label: '820 临居审理周期', value: '21 个月', sub: '50% 约 21 月 / 90% 约 29 月（2026-12-31）' },
      { label: '801 永居审理周期', value: '4 个月', sub: '递签满 2 年起算；90% 约 19 个月' },
      { label: '等待期间核心权益', value: '工作 + Medicare', sub: 'BVA 无工时限制，可立即申请医保' },
    ],
    stepsTitle: '在澳洲境内递交 820 / 801 配偶签证，分五步',
    steps: [
      {
        no: 1,
        title: '核对现签证条款（8503 / 491-494 三年锁 / Schedule 3）',
        desc: '确认现持有无 8503 条款的实质签证；若持 491/494 偏远签须满 3 年方可境内转 820；若已无实质签证须举证迫切理由（Schedule 3）且提交 2 份 Commonwealth Statutory Declaration（Form 888 不能替代！）。',
      },
      {
        no: 2,
        title: '满足婚姻或 12 个月事实同居（或州关系注册豁免）',
        desc: '合法结婚不受 12 个月同居期限制；事实伴侣（De Facto）须满足递交前至少 12 个月真实同居，或在澳洲认可的州/领地（NSW/VIC/QLD/SA/TAS/ACT）办理关系注册（Relationship Registration）豁免 12 个月要求。',
      },
      {
        no: 3,
        title: '按移民局“四大维度”系统构建关系证据库',
        desc: '完整覆盖 ① 财务共享（联名账户/房贷/账单）、② 共同家庭生活（租约/家务分工/同址信件）、③ 社交认可（2 份以上 Form 888 证人陈述 + 合照与出行）、④ 长期承诺（关系发展史陈述 + 遗嘱/养老金受益人）。',
      },
      {
        no: 4,
        title: '主申网申 820/801 + 担保人关联递交 Sponsorship',
        desc: '主申人在澳洲境内通过 ImmiAccount 递交 Stage 1 并缴费获取 TRN，担保人随即用 TRN 提交在线担保申请（注意：担保人不可更换，且须满足品格与 5 年/两次担保配额限制）。',
      },
      {
        no: 5,
        title: '获 BVA 与 Medicare，满 2 年递交 801 永居材料',
        desc: '递交后按指引补交无犯罪（AFP + 境外）与 Bupa 体检；820 获批后境内外均可下签；自递交 820 之日起满 2 年，在线补充最新关系持续证据冲刺 801 永居（长久关系可享 820/801 双下签）。',
      },
    ],
    processingDate: '2026 年 12 月 31 日（移民局官方配偶签审理数据 · MD124 生效）',
    processingTimes: [
      { stream: '820 境内配偶临居（Stage 1）', p50: '21 个月', p90: '29 个月' },
      { stream: '801 境内配偶永居（满 2 年起算 Stage 2）', p50: '4 个月', p90: '19 个月' },
    ],
    processingFooterLink: { label: '查看配偶签 ART 复审 61% 推翻率数据', target: { view: 'visa', tab: 'art' } },
    checklistScenarios: [
      {
        key: '820-married',
        label: '已婚配偶 / 常规实质签',
        groups: [
          {
            label: '双方身份与担保资格',
            items: [
              {
                id: '820-id',
                name: '申请人护照、出生公证、身份证与曾用名证明',
                spec: '包含显示父母姓名的出生证明（或公证件）、有效护照首页、无犯罪记录（AFP Code 33 及过去 10 年累计居住超 12 个月国家无犯罪）。',
                pitfall: '无犯罪证明有效期仅 12 个月，鉴于 820 审理周期较长，建议按顾问节奏临近审理或递签后合理安排。',
                translation: '中文证件须附 NAATI 认证英文翻译。',
              },
              {
                id: '820-sponsor',
                name: '担保人澳籍/PR 身份证明与 AFP 无犯罪',
                spec: '担保人澳洲护照/公民纸/PR 签证页（注意：驾照与医保卡不足以证明身份），以及担保人澳大利亚联邦警察无犯罪证明（Code 33）及海外无犯罪。',
                pitfall: '担保人须如实披露过往担保史及刑事记录（含家庭暴力相关记录）。',
                translation: '官方英文文件。',
              },
              {
                id: '820-marriage',
                name: '官方结婚证书（Marriage Certificate）',
                spec: '澳洲州政府 BDM 签发的正式结婚证（注意：婚礼现场的纪念证书无效）或境外合法结婚证及英文翻译。',
                pitfall: '仅有结婚证不足以获批，必须配套扎实的四大维度真实关系证据。',
                translation: '中文结婚证须 NAATI 翻译。',
              },
            ],
          },
          {
            label: '四大维度关系核心证据（Immi 官方标准）',
            items: [
              {
                id: '820-fin',
                name: '① 财务共享证据（Financial Aspects）',
                spec: '联名银行账户日常消费/储蓄流水、共同房贷或租赁合同、共同名下汽车/大件资产、双方共同支付水电煤网与保险账单、养老金受益人指定。',
                pitfall: '只开一个从不使用的“空壳联名账户”缺乏说服力，应体现日常真实收支往来。',
                translation: '英文原件或附英文摘要翻译。',
              },
              {
                id: '820-house',
                name: '② 共同家庭生活证据（Nature of Household）',
                spec: '双人署名的租房合同或房贷文件、寄往同一住址的双方信件/账单/驾照地址、共同分担家务与育儿的书面陈述。',
                pitfall: '地址记录前后矛盾或长期分居无合理解释易触发关系真实性核查。',
                translation: '英文原件/陈述。',
              },
              {
                id: '820-social',
                name: '③ 社交认可与 2 份 Form 888 证人陈述',
                spec: '至少 2 位年满 18 周岁、熟悉双方关系的亲友填写 Form 888（若证人为澳籍/PR 须附其护照或出生证）；辅以不同时间段双人及与亲友合照、共同旅行机票酒店、联名请柬与社交活动记录。',
                pitfall: '切忌只放两人自拍——移民局重点看“第三方社会圈是否普遍知晓并认可你们的关系”。',
                translation: 'Form 888 须英文填写。',
              },
              {
                id: '820-commit',
                name: '④ 关系发展史陈述与长期承诺（Nature of Commitment）',
                spec: '申请人与担保人分别撰写的关系时间线陈述（相识时间地点、感情升温、同居/结婚节点、分开期间联系记录、未来长期规划），可附通话/聊天截图与遗嘱。',
                pitfall: '双方各自陈述中的关键日期、地点与事件细节必须严密吻合，切忌前后打架！',
                translation: '英文撰写。',
              },
            ],
          },
        ],
      },
      {
        key: '820-defacto',
        label: '事实同居（De Facto）',
        groups: [
          {
            label: '同居 12 个月或关系注册证明',
            items: [
              {
                id: '820-df-12m',
                name: '满 12 个月真实同居证据链',
                spec: '覆盖递签前连续 12 个月的同址租约、水电网络账单、联名账户消费记录与共同生活证明（单纯恋爱或网恋期间不计入 12 个月同居期）。',
                pitfall: '同居刚满 11 个月零几天就抢先递交会被直接判定不满足 12 个月门槛。',
                translation: '英文原件。',
              },
              {
                id: '820-df-reg',
                name: '州政府关系注册证（Relationship Certificate）',
                spec: '如尚未同居满 12 个月，可在 NSW、VIC、QLD、SA、TAS、ACT 等州政府 BDM 办理同居关系注册，依法豁免 12 个月同居时长要求（但仍须证明真实持续关系）。',
                pitfall: '西澳（WA）与北领地（NT）目前不提供可用于移民豁免的州级关系注册，需提前规划。',
                translation: '澳洲州政府英文原件。',
              },
            ],
          },
        ],
      },
      {
        key: '820-schedule3',
        label: '无实质签证（Schedule 3 特殊通道）',
        groups: [
          {
            label: '递签有效性硬性附件（缺一即判 Invalid）',
            items: [
              {
                id: '820-s3-statdec',
                name: '2 份 6 周内签署的 Commonwealth Statutory Declaration',
                spec: '若递交时未持实质签证（如仅持过桥签或曾有拒签/s 48 限制），递交时必须同步附 2 位澳籍/PR/合格新西兰公民在 6 周内签署的联邦法定声明（Commonwealth Statutory Declaration）及其澳籍/PR 护照或出生证。',
                pitfall: '极其致命的红线：移民局官网明确指出 Form 888 不能替代 Commonwealth Statutory Declaration！漏交将直接判为无效申请！',
                translation: '使用联邦律政部官方英文表格并按规见证签署。',
              },
              {
                id: '820-s3-compelling',
                name: 'Schedule 3 迫切与同情理由（Compelling Reasons）全案论证',
                spec: '提交详细法律陈述与客观佐证（如共同生育澳籍子女、担保人严重健康/经济依赖、长期真实关系等），请求豁免无实质签证限制。',
                pitfall: '属于高难度豁免案件，务必在递交前由专业团队完成全案评估与证据定型。',
                translation: '全英文法律陈述及 NAATI 翻译件。',
              },
            ],
          },
        ],
      },
    ],
    fees: [
      {
        payer: '移民局（Home Affairs）',
        item: '820 + 801 两阶段合并申请费 + 境内申请费（一次缴纳）',
        amount: [
          '常规主申请人：基础 A$11,710 + 境内费 A$1,500 = A$13,210（不再另收 801 政府费）',
          '18 岁及以上随行子女：基础 A$5,860 + 境内费 A$1,500 = A$7,360',
          '18 岁以下随行子女：基础 A$2,935 + 境内费 A$1,500 = A$4,435',
          '现持 300 未婚夫妻签转 820：基础 A$1,955 + 境内费 A$1,500 = A$3,455',
        ],
      },
      {
        payer: '第三方机构',
        item: '双方无犯罪证明（AFP + 境外）、Bupa 体检、NAATI 翻译',
        amount: ['AFP 约 A$56/人；Bupa 体检约 A$420–A$480；NAATI 翻译按件数计费'],
      },
      {
        payer: 'UTOO 优途留学',
        item: '四大维度证据梳理、关系陈述双审、820 + 801 全程跟进',
        amount: ['含 Stage 1 与 Stage 2 分阶段透明服务报价'],
        action: { label: '预约配偶签顾问评估', type: 'chat', advisorKey: 'visa' },
      },
    ],
    feeFootnote: '自 2026 年 10 月 1 日起刷卡无手续费；2026 年 11 月 28 日起境内递交 820 须每人另缴 A$1,500 境内申请费（境外递交 309 可省此项费用）。',
    feeCalculatorLink: false,
    faqs: [
      {
        q: '递交 820 后，等待期间可以工作、读书和享受 Medicare 医保吗？',
        a: '可以。在现实质签证到期前递交 820，原签证到期后 BVA 自动生效，通常没有任何工作或学习限制；同时凭 820 递签回执即可向 Services Australia 申请澳洲公费医疗 Medicare（过渡蓝卡）以及免费的 AMEP 成人移民英语课程。',
      },
      {
        q: '820 和 309 差了 A$1,500 境内费，应该选境内还是境外递交？',
        a: '如果人已在澳洲境内、希望立刻拿 BVA 合法工作、使用 Medicare 且享有 MD124 最高优先审理队列，选 820 境内递交体验最稳妥；如果人目前在海外且不急于立即赴澳工作，选 309 可节省 A$1,500/人 境内附加费，且 309 获批时境内外均可下签。',
      },
      {
        q: '801 永居还要再交一次签证费吗？什么时候能转永居？',
        a: '不用再交政府申请费，递交 820 时缴纳的费用已同时覆盖 820 临居与 801 永居。自递交 820 申请之日起满 2 年即可进入 801 永居评估；若递签时双方已处于“长期关系”（满 3 年，或满 2 年且育有共同子女），有机会跳过等待直接双下签（820+801 同时获批）。',
      },
      {
        q: '820 配偶签被拒了可以向 ART 上诉吗？',
        a: '可以。境内 820 被拒享有 28 天 ART 复审权。根据 ART 2025-26 财年官方统计，820 配偶签拒签复审推翻/发回率高达 61%（因为双方可以在复审期间补充更充分的关系与共同生活证据）。',
      },
    ],
    faqLinks: [
      { label: '查看 309 境外配偶签证页（免 A$1,500 境内费）', type: 'visa', visaKey: '309-offshore' },
      { label: '查看 AFP 澳洲无犯罪证明（Code 33）办理教程', type: 'post', postId: 'guide-visa-07-afp-police-check' },
      { label: '查看配偶签 ART 61% 推翻率官方数据', type: 'art', sectionId: 'art-outcomes' },
    ],
    whyUtoo: [
      { title: 'Immi 四大维度证据矩阵化整理', desc: '将零散的聊天记录、账单、合照与 Form 888 按移民局审案官逻辑编码归档（ImmiAccount 每人限 100 份附件，精准整合不超限）。' },
      { title: '排雷 Schedule 3 / 8503 / 担保限额', desc: '提前核验双方历史签证与过往担保记录，避开致命无效递交雷区。' },
      { title: '820 → 801 两阶段全周期护航', desc: '不仅帮您稳拿 820 临居与 Medicare，2 年后同步提醒并跟进 801 永居补料直至 PR 下签。' },
      { title: '真实案例与拒签上诉双线支撑', desc: '遇到补料（s 56）或复杂历史情况均有成熟应对经验。' },
    ],
  },

  {
    key: '309-offshore',
    subclass: '309/100',
    shortLabel: '309 境外配偶签证',
    title: '309 境外配偶签证（309 / 100 两步转永居）',
    en: 'Subclass 309 / 100 Offshore Partner Visa',
    subtitle: '澳籍公民、澳洲 PR 或合格新西兰公民的配偶 / 事实伴侣在澳洲境外递交。免收 A$1,500 境内申请费，递签时人在境外、获批时境内外均可下签！',
    policyAlert: '境外递交 309/100 主申政府费 A$11,710（免收 2026 年 11 月起实施的 A$1,500 境内申请费），一笔覆盖临居 309 与永居 100。下签时无需强制身处境外，且获批 309 即享无限工作权与 Medicare。',
    switchTarget: { key: '820-onshore', label: '人已在澳洲境内？看 820 境内配偶签证页' },
    immiUrl: 'https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/partner-offshore/provisional-309',
    stats: [
      { label: '主申请人政府费', value: 'A$11,710', sub: '境外递交免 A$1,500 境内费（含 100）' },
      { label: '309 临居审理周期', value: '19 个月', sub: '50% 约 19 月 / 90% 约 31 月（2026-12-31）' },
      { label: '100 永居审理周期', value: '9 个月', sub: '递签满 2 年起算；90% 约 19 个月' },
      { label: 'ART 复审推翻率', value: '65%', sub: '2025-26 财年最高（由澳境内担保人提）' },
    ],
    stepsTitle: '在澳洲境外递交 309 / 100 配偶签证，分五步',
    steps: [
      {
        no: 1,
        title: '确认递交地点与关系资格（已婚或满 12 个月事实伴侣）',
        desc: '递交 309/100 时，主申请人及所有随行家庭成员必须身处澳洲境外；若为事实伴侣（De Facto）须满足 12 个月同居或在澳洲认可州登记关系。',
      },
      {
        no: 2,
        title: '整理四大维度关系材料与异地维系证据',
        desc: '按财务、家庭、社交（2 份 Form 888）、长期承诺四维度建档；若双方因跨国暂时分居，重点补充定期转账/共同开支、往返探访机票、持续通话记录与未来共同安家计划。',
      },
      {
        no: 3,
        title: '境外在线递交 Stage 1 并由担保人提交 Sponsorship',
        desc: '通过 ImmiAccount 递交 309/100 合并申请并支付 A$11,710 获取 TRN，澳洲担保人随即关联递交担保申请并上传澳籍/PR 身份证明与无犯罪记录。',
      },
      {
        no: 4,
        title: '按需配合体检、无犯罪及等待期探亲安排',
        desc: '注意：境外递交 309 不会自动签发过桥签证；等待期间如需赴澳团聚，可另外规划 600 访客签证入境（获批 309 时人无论在澳境内或境外均可直接下签！）。',
      },
      {
        no: 5,
        title: '获批 309 登陆澳洲，满 2 年冲刺 100 永居',
        desc: '若在境外获批，须在批签信规定的首次入境截止日（First Entry Arrive By）前登陆澳洲；获批 309 即享全职工作、学习与 Medicare，递签满 2 年后评估 100 永居。',
      },
    ],
    processingDate: '2026 年 12 月 31 日（移民局官方配偶签审理数据）',
    processingTimes: [
      { stream: '309 境外配偶临居（Stage 1）', p50: '19 个月', p90: '31 个月' },
      { stream: '100 境外配偶永居（满 2 年起算 Stage 2）', p50: '9 个月', p90: '19 个月' },
    ],
    processingFooterLink: { label: '查看 309 配偶签 ART 65% 推翻率统计', target: { view: 'visa', tab: 'art' } },
    checklistScenarios: [
      {
        key: '309-married',
        label: '已婚配偶（境外递交）',
        groups: [
          {
            label: '申请人与担保人基础文件',
            items: [
              {
                id: '309-id',
                name: '申请人护照、出生公证、户口本与婚姻证',
                spec: '彩色扫描件，含所有曾用名或前段婚姻离婚证/判决书公证；未满 18 岁随行子女须附出生证及非同行父/母的 Form 1229 同意书。',
                pitfall: '前段婚姻未彻底办妥离婚手续或未如实披露既往婚史将导致直接拒签。',
                translation: '境外翻译件须由翻译员注明英文全名、地址、电话及翻译资质。',
              },
              {
                id: '309-sponsor',
                name: '澳籍/PR 担保人身份证明与无犯罪证明',
                spec: '澳洲护照/公民纸/PR 批准信 + 担保人 AFP 澳洲无犯罪及近 10 年海外居住满 12 个月国家的无犯罪证明。',
                pitfall: '如担保人在过去 5 年内担保过前配偶，或一生已担保过 2 次配偶，须先核查担保配额限制。',
                translation: '英文原件或正规翻译。',
              },
            ],
          },
          {
            label: '跨国/四大维度核心关系证据',
            items: [
              {
                id: '309-four-pillars',
                name: '财务、家庭、社交（2 份 Form 888）与长期承诺证据',
                spec: '含共同银行/汇款凭证、同住租约或跨国互访机票酒店记录、与双方父母朋友合影、2 份 18 岁以上证人 Form 888 及双方各自撰写的详尽关系陈述。',
                pitfall: '跨国申请最怕“只有一张结婚证、缺少持续共同生活与经济支持痕迹”，务必系统呈现每次相聚与日常维系证据。',
                translation: '中文票据/聊天记录关键节选配英文说明。',
              },
              {
                id: '309-health-police',
                name: '申请人无犯罪公证与指定医院体检',
                spec: '中国无犯罪记录证明及英文公证，以及递签后凭 HAP ID 前往国内 33 家移民局指定体检中心完成移民体检。',
                pitfall: '建议结合审理进度在顾问指导下卡准 12 个月有效期办理，避免临近下签时过期重做。',
                translation: '公证处出具中英文公证件。',
              },
            ],
          },
        ],
      },
      {
        key: '309-defacto',
        label: '事实同居（De Facto 境外）',
        groups: [
          {
            label: '同居证明与豁免材料',
            items: [
              {
                id: '309-df-proof',
                name: '12 个月同居连续证据（或澳洲州关系注册）',
                spec: '证明递交前至少已共同生活 12 个月（租约、水电单、居委会/物业证明、共同消费流水）；如曾短暂分开须解释原因并提供持续联系证据。',
                pitfall: '短期旅游同住几周通常不被认定为建立永久性事实同居（De Facto）。',
                translation: '中文居住证明需附英文翻译。',
              },
            ],
          },
        ],
      },
    ],
    fees: [
      {
        payer: '移民局（Home Affairs）',
        item: '309 + 100 两阶段合并申请费（境外递交，免 A$1,500 境内费）',
        amount: [
          '主申请人：A$11,710（一笔涵盖 309 临居 + 100 永居，省 A$1,500 境内附加费）',
          '18 岁及以上随行子女：A$5,860 / 人',
          '18 岁以下随行子女：A$2,935 / 人',
          '担保人申请：免费（Nil）',
        ],
      },
      {
        payer: '第三方机构',
        item: '公证翻译、无犯罪证明、国内指定医院体检',
        amount: ['国内移民体检约 RMB ¥1,100–¥1,500；公证及翻译按件计费'],
      },
      {
        payer: 'UTOO 优途留学',
        item: '309 + 100 境外全案建档、异地证据链策划与全程跟进',
        amount: ['分阶段透明收费，含等待期探亲 600 协同建议'],
        action: { label: '咨询 309 配偶签顾问', type: 'chat', advisorKey: 'visa' },
      },
    ],
    feeFootnote: '自 2026 年 7 月 1 日起，太平洋岛国与东帝汶护照持有人享有优惠费率；自 2026 年 10 月 1 日起无信用卡支付附加费。',
    feeCalculatorLink: false,
    faqs: [
      {
        q: '递交 309 后等待期间，可以拿旅游签去澳洲看望配偶吗？获批时必须出境吗？',
        a: '可以另外申请 600 旅游签证赴澳短期团聚（需满足真实访客要求）。更重要的是，根据现行法规，309 获批时申请人无论身处澳洲境内还是境外都可以直接下签，不再像多年前那样必须离境等下签！',
      },
      {
        q: '309 境外配偶签被拒了能上诉吗？',
        a: '可以！根据《移民法》s 338(5)，境外递交且由澳洲公民/PR 担保的 309 配偶签被拒后，可由澳洲境内的担保人在 28 天内向 ART 行政复审仲裁庭申请复审。2025-26 财年 309 拒签复审推翻/发回率高达 65%，位居全签证类别之首。',
      },
      {
        q: '309 下签后就能享受澳洲 Medicare 医保和全职工作吗？',
        a: '可以。获批 309 临居签证登陆澳洲后，即可享受无限制的全职工作权、自由学习权、免费 AMEP 英语课程（符合条件者）以及澳洲公费医疗 Medicare。',
      },
    ],
    faqLinks: [
      { label: '查看 820 境内配偶签证页', type: 'visa', visaKey: '820-onshore' },
      { label: '查看 ART 配偶签复审数据与流程', type: 'art', sectionId: 'art-outcomes' },
    ],
    whyUtoo: [
      { title: '跨国关系证据痛点精准补强', desc: '擅长处理中澳异地分居、国内材料公证与跨国资金往来证明，逻辑清晰经得起电调检验。' },
      { title: '820 vs 309 省钱与排期双维度比选', desc: '结合 MD124 优先级与 A$1,500 境内费差额，帮夫妻选出成本与团聚速度的最优平衡方案。' },
      { title: '等待期 600 探亲与首次登陆全衔接', desc: '同步规划等待期团聚签证，提醒 First Entry 日期与登陆后 Medicare 办理。' },
      { title: '309 → 100 两年永居节点主动提醒', desc: '全程追踪 100 永居资格日，协助补齐最新两年关系证明顺利转 PR。' },
    ],
  },

  {
    key: '485-graduate',
    subclass: '485',
    shortLabel: '485 毕业生工签',
    title: '485 毕业生临时工作签证（PHEW / PVEW）',
    en: 'Subclass 485 Temporary Graduate Visa',
    subtitle: '澳洲留学毕业后衔接全职工作与技术移民的核心签证。须在完课 6 个月内、年龄 ≤ 35 岁（研究硕博/HK-BNO < 50）于澳洲境内递交。',
    policyAlert: '2026 年 7 月 1 日起主申基础费涨至 A$5,750，2026 年 11 月 28 日起境内递交另加 A$1,500/人 境内申请费（合计 A$7,250）！英语成绩（雅思 6.5/5.5 或 PTE 55）有效期仅 12 个月，务必备齐全部材料后再点提交。',
    switchTarget: { key: '500-onshore', label: '还在读本科/硕士？看 500 境内学生签证页' },
    immiUrl: 'https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/temporary-graduate-485/post-higher-education-work',
    stats: [
      { label: '境内主申政府费', value: 'A$7,250', sub: '基础 A$5,750 + 境内费 A$1,500' },
      { label: '高教通道中位审理', value: '20 天', sub: '90% 约 3 个月内（职教通道 64 天）' },
      { label: '年龄上限', value: '≤ 35 岁', sub: '研究硕博 / 香港及 BNO 护照 < 50 岁' },
      { label: '签证有效期', value: '1.5–4 年', sub: '偏远地区毕业可再申二签 +1–2 年' },
    ],
    stepsTitle: '澳洲毕业生申请 485 工签，分五步（严守完课 6 个月死线）',
    steps: [
      {
        no: 1,
        title: '确认澳洲学习要求（ASR）与完课日期',
        desc: '须满足至少 2 学年（92 周 CRICOS 注册、实际在澳就读不少于 16 个月）澳洲学习要求；以学校官方完成信上的 Course Completion Date 起算 6 个月内必须递交（不是毕业典礼日期！）。',
      },
      {
        no: 2,
        title: '递交前取得 12 个月内有效英语成绩 + 申请 AFP 无犯罪',
        desc: '英语要求雅思总分 6.5（单项不低于 5.5）或 PTE 总分 55（听40/读42/写41/说39），仅 12 个月有效（接受 IELTS OSR 单科重考）；并在递交 485 前一日或当天务必先提交 AFP Code 33 申请并拿到回执！',
        action: { label: 'AFP 澳洲无犯罪证明申请教程', type: 'post', postId: 'guide-visa-07-afp-police-check' },
      },
      {
        no: 3,
        title: '购买 485 专用 OVHC 健康保险',
        desc: '递交 485 必须提供符合 8501 条款的 OVHC 访客/工签健康保险购买凭证（不能只靠旧 OSHC 敷衍，以免下签前被补料或因无保单被拒）。',
      },
      {
        no: 4,
        title: '核对 2026 年 10 月家属携带新规并在线递交',
        desc: '须身处澳洲境内且持有（或过去 6 个月内曾持）合格 500 学签；2026 年 10 月 2 日起 485 携家属规则亦同步收紧（一般要求家属在 2026-10-02 已持 500 副申或符合豁免）。',
      },
      {
        no: 5,
        title: '同步启动职业评估与 2027 绿卡打分规划',
        desc: '485 下签后即享全职无限制工作权，建议立即规划 PY 职业年、NAATI CCL、工作经验积累及 189 / 190 / 491 / 482 绿卡路径。',
        action: { label: '测算 2027 绿卡双轨打分', type: 'nav', target: { view: 'visa', tab: 'calculators' } },
      },
    ],
    processingDate: '2027 年 1 月（移民局全球审理周期口径）',
    processingTimes: [
      { stream: '高等教育后工作通道（PHEW）', p50: '20 天', p90: '3 个月内（94 天）' },
      { stream: '职业教育后工作通道（PVEW）', p50: '64 天', p90: '4 个月内（122 天）' },
    ],
    processingFooterLink: { label: '打开 2027 绿卡双轨打分器', target: { view: 'visa', tab: 'calculators' } },
    checklistScenarios: [
      {
        key: '485-phew',
        label: '高等教育通道（PHEW · 本硕博）',
        groups: [
          {
            label: 'Time of Application 法定硬门槛（递交当天缺一即拒！）',
            items: [
              {
                id: '485-comp',
                name: '学校完成信（Completion Letter）+ 官方成绩单',
                spec: '明确标注课程名称、CRICOS 代码、实际起止日期、全英文授课及正式完课日期，证明满足 2 年澳洲学习要求（ASR）。',
                pitfall: '千万不要把毕业典礼日期错当成完课日期，超过完课 6 个月递交直接无效！',
                translation: '澳洲校方英文原件。',
              },
              {
                id: '485-eng',
                name: '12 个月内有效英语成绩（雅思 6.5/5.5 或 PTE 55）',
                spec: '递交前 12 个月内线下考场取得：雅思总分 6.5（单项 ≥ 5.5）或 PTE 总分 55（听40/读42/写41/说39）。',
                pitfall: '485 英语成绩有效期仅 1 年（不是 2 年或 3 年！），且必须在递签前已出分。',
                translation: '官方英文成绩单。',
              },
              {
                id: '485-afp',
                name: 'AFP 澳洲无犯罪证明（Code 33）申请回执或证书',
                spec: '必须在递交 485 签证申请前（至少提前 1 天为佳）已向澳洲联邦警察提交 Code 33 移民类申请，并上传回执编号。',
                pitfall: '全澳 485 最高发“冤枉拒签”原因：先递交 485 再去申 AFP，哪怕晚 1 天都会直接拒签！',
                translation: 'AFP 官方英文回执/证书。',
              },
              {
                id: '485-ovhc',
                name: '485 专用健康保险凭证（OVHC）',
                spec: '递交时须提供已生效或衔接原 OSHC 的 OVHC 保单凭证（Allianz / Bupa / Medibank / nib 等）。',
                pitfall: '未上传保险凭证可能无法满足 Time of Application 要求。',
                translation: '英文保单 PDF。',
              },
            ],
          },
        ],
      },
      {
        key: '485-pvew',
        label: '职业教育通道（PVEW · 技工/Diploma）',
        groups: [
          {
            label: 'PVEW 专属附加要求',
            items: [
              {
                id: '485-psa',
                name: '中长期紧缺职业（MLTSSL）职业预评估回执（如 TRA PSA）',
                spec: '毕业专业须紧密对应 MLTSSL 清单职业（如厨师、木工、汽修、电工等），且在递交 485 前已提交职业评估机构预评估（Provisional Skills Assessment）申请并取得回执。',
                pitfall: '未先递交职业预评估就提交 485 PVEW 将导致直接拒签。',
                translation: '评估机构官方英文回执。',
              },
            ],
          },
        ],
      },
      {
        key: '485-second',
        label: '偏远地区二签（Second PHEW）',
        groups: [
          {
            label: '偏远地区再续 1–2 年必备',
            items: [
              {
                id: '485-reg-res',
                name: '偏远地区院校毕业 + 持首签在偏远地区居住满 2 年证明',
                spec: 'Cat 2 城市（珀斯、阿德莱德、黄金海岸等）可再续 1 年；Cat 3 偏远乡镇（塔州偏远、达尔文、卧龙岗等）可再续 2 年；须提供满 2 年租约、水电单与银行账单。',
                pitfall: '必须在第一张 485 有效期内且在偏远地区持续居住满 2 年后方可递交。',
                translation: '英文原件。',
              },
            ],
          },
        ],
      },
    ],
    fees: [
      {
        payer: '移民局（Home Affairs）',
        item: '485 申请费 + 境内申请费（2026-11-28 起执行）',
        amount: [
          'PHEW / PVEW 主申请人：基础 A$5,750 + 境内费 A$1,500 = A$7,250',
          '18 岁及以上符合条件副申：基础 A$2,875 + 境内费 A$1,500 = A$4,375',
          '18 岁以下符合条件副申：基础 A$1,450 + 境内费 A$1,500 = A$2,950',
          '偏远地区二签（Second PHEW）主申：基础 A$2,265 + 境内费 A$1,500 = A$3,765',
        ],
      },
      {
        payer: '保险与第三方',
        item: 'OVHC 工签健康险、AFP 无犯罪、体检、职业预评估（PVEW）',
        amount: ['OVHC 约 A$80–A$150/月；AFP 约 A$56；Bupa 体检约 A$420–A$480'],
      },
      {
        payer: 'UTOO 优途留学',
        item: '485 递签核检 + 毕业后 2027 PR 绿卡规划全案',
        amount: ['透明报价，严守 AFP/英语/保险三大递签零失误红线'],
        action: { label: '联系顾问核对 485 材料', type: 'chat', advisorKey: 'visa' },
      },
    ],
    feeFootnote: '485 申请费已于 2026 年 3 月、7 月及 11 月连续三次调整，合计主申现为 A$7,250；如因漏交 AFP 回执或错选通道被拒，政府费不退且上诉需另付 A$3,727，务必递前双人复核。',
    feeCalculatorLink: false,
    faqs: [
      {
        q: '485 工签可以批多久？',
        a: '高等教育通道（PHEW）：本科及授课型硕士通常 2 年，研究型硕士及博士（PhD）为 3 年（香港/BNO 护照可达 5 年）；职业教育通道（PVEW）为 18 个月；符合偏远地区学习与居住条件可再申 1–2 年二签。',
      },
      {
        q: '485 被拒了能上诉吗？',
        a: '境内递交的 485 被拒享有 28 天 ART 复审权（2025-26 财年推翻/发回率 42%），但如果是因为递交前未申请 AFP 或未取得合格英语成绩这类“Time of Application 硬条款”被拒，即使上诉也很难补救，因此递前核检远比事后补救重要。',
      },
    ],
    faqLinks: [
      { label: '查看 AFP 澳洲无犯罪证明（Code 33）申请教程', type: 'post', postId: 'guide-visa-07-afp-police-check' },
      { label: '测算 2027 绿卡双轨打分（189 / 190 / 491）', type: 'nav', target: { view: 'visa', tab: 'calculators' } },
      { label: '查看 ART 拒签上诉指南', type: 'art' },
    ],
    whyUtoo: [
      { title: '杜绝 AFP / 英语 / OVHC 三大秒拒坑', desc: '72 小时递前逐项复核清单，保护您 A$7,250 政府申请费不白费。' },
      { title: '485 与 PR 职业评估无缝衔接', desc: '递签同时启动 ACS / EA / VETASSESS / CPA / ANMAC 职业评估与州担排期测算。' },
      { title: '偏远地区二签居住证据提前布局', desc: '指导首签期间保留合规租约与消费轨迹，为后续 +1–2 年二签打牢基础。' },
      { title: '学业未完课或延毕应急预案', desc: '若遇最后一学期挂科险情，第一时间联动斑马讲师补考/申诉保毕业节点。' },
    ],
  },
];
