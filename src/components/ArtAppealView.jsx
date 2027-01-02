import React, { useState } from 'react';
import {
  Scale,
  Clock,
  DollarSign,
  AlertTriangle,
  FileText,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  MessageCircle,
  Sparkles,
  CheckCircle2,
  XCircle,
  ShieldAlert,
  BookOpen,
} from 'lucide-react';
import {
  ART_HERO_KPIS,
  ART_ELIGIBILITY_TABLE,
  ART_FEE_RULES,
  ART_STUDENT_NEW_RULE,
  ART_4_STEPS,
  ART_EXPEDITE_CONDITIONS,
  ART_FY2526_OUTCOMES,
  ART_PROCESSING_TIMES_12,
  ART_CONFUSED_3_STATES,
  ART_AFTER_FAILURE_PATHS,
  ART_FAQS,
  ART_OFFICIAL_SOURCES,
  ART_RELATED_MODAL_POSTS,
} from '../data/artAppealData';

export function ArtAppealView({ onNavigate, onOpenChat, onOpenArticle }) {
  const [openAfterIdx, setOpenAfterIdx] = useState(0);
  const [openFaqIdx, setOpenFaqIdx] = useState(0);

  const postMap = Object.fromEntries(ART_RELATED_MODAL_POSTS.map((p) => [p.id, p]));

  const scrollToLocal = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const relatedPages = [
    {
      label: '拒签信解读：真实拒签信逐段解读',
      highlight: true,
      onClick: () => onOpenArticle(postMap['art-refusal-letter-guide']),
    },
    {
      label: '500 境内学生签证：要求与材料',
      onClick: () => onNavigate({ view: 'visa', tab: 'checklists', visaKey: '500-onshore' }),
    },
    {
      label: '500 境外学生签证：境外被拒后怎么重新申请',
      onClick: () => onNavigate({ view: 'visa', tab: 'checklists', visaKey: '500-offshore' }),
    },
    {
      label: '联邦巡回和家庭法院（FCFCOA）：司法复核只审法律错误',
      onClick: () => onOpenArticle(postMap['art-fcfcoa-judicial-review']),
    },
    {
      label: '过桥签证 A / B / E：复审期间与逾期后的身份',
      onClick: () => onOpenArticle(postMap['art-bridging-visa-guide']),
    },
    {
      label: '866 保护签 2026-11 新规：先交 A$1,863.50 且禁申 BVB',
      onClick: () => onOpenArticle(postMap['art-ref-2026-06-protection-866']),
    },
    {
      label: '最新签证获批复盘案例（701 例档案）',
      onClick: () => onNavigate({ view: 'home', sectionId: 'home-cases' }),
    },
  ];

  return (
    <div className="space-y-10">
      {/* Hero Summary Card */}
      <div className="rounded-[28px] bg-gradient-to-br from-[#0b1f44] via-[#0e326d] to-[#087ff5] text-white p-6 sm:p-9 shadow-lg relative overflow-hidden">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/12 border border-white/20 text-[12px] font-extrabold text-[#f5c400] mb-4">
          <Scale className="w-4 h-4" />
          <span>ART · 行政复审仲裁庭 · 原 AAT（Administrative Review Tribunal）</span>
        </div>

        <h2 className="text-[28px] sm:text-[38px] font-extrabold tracking-tight leading-tight">
          澳洲签证拒签上诉指南（ART）：期限、费用、流程与 2026 学生签新规
        </h2>
        <p className="mt-3 text-[14.5px] sm:text-[15.5px] text-white/90 leading-relaxed max-w-4xl">
          签证在澳洲境内被拒或被取消，多数情况下可向行政复审仲裁庭 ART（2024 年 10 月正式接替 AAT）申请实质复审：收到拒签信后 28 天内递交并缴清 A$3,727（逾期绝对不可延长），胜诉或发回可退 50%。境外递交的普通学生签与旅游签一般无复审权。2026 年 6 月 1 日起，学生签拒签复审全面改为「书面审理」，不再开听证会。
        </p>

        <div className="mt-5 flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={() => scrollToLocal('art-eligibility')}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-white text-[#0b1f44] text-[13px] font-extrabold hover:bg-[#f0f7ff] transition-colors cursor-pointer"
          >
            <span>先看我能不能上诉</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => scrollToLocal('art-student')}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#f5c400] text-[#101828] text-[13px] font-extrabold hover:bg-[#e5b500] transition-colors cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>学生签 2026 书面审理新规</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => onOpenChat('visa')}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-white/15 border border-white/30 text-white text-[13px] font-bold hover:bg-white/25 transition-colors cursor-pointer"
          >
            <MessageCircle className="w-3.5 h-3.5 text-[#f5c400]" />
            <span>发拒签信给顾问 Vessine 免费核验</span>
          </button>
        </div>

        {/* 4 Hero KPI Tiles */}
        <div className="mt-7 grid sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {ART_HERO_KPIS.map((k) => (
            <div
              key={k.label}
              className="rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 px-4 py-3.5"
            >
              <div className="text-[12px] font-semibold text-white/75">{k.label}</div>
              <div className="mt-1 text-[24px] font-extrabold text-[#f5c400] num-tnum">{k.value}</div>
              <div className="mt-1 text-[11.5px] text-white/80 leading-snug">{k.sub}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Step 1: Eligibility Table (s 338) */}
      <section id="art-eligibility" className="scroll-mt-24 rounded-[26px] bg-white border border-[#dce9f6] p-6 sm:p-8 shadow-sm">
        <div className="text-[12px] font-extrabold text-[#087ff5] tracking-wider mb-1">第一步 · 核对复审权</div>
        <h3 className="text-[22px] sm:text-[26px] font-extrabold text-[#101828]">
          先看拒签信：有没有「复审权（Right of Merits Review）」这句话
        </h3>
        <p className="mt-2 text-[14px] text-[#475467] leading-relaxed">
          拒签信（Decision Record）末尾会写明能否向 ART 申请复审及法定期限。下表为《移民法》第 338 条通用规则，具体以你手上的决定信为准。
        </p>

        <div className="mt-5 overflow-x-auto">
          <table className="w-full text-left text-[13.5px]">
            <thead>
              <tr className="bg-[#f6faff] border-y border-[#dce9f6] text-[12px] text-[#475467]">
                <th className="py-3 px-4 font-extrabold">决定类型</th>
                <th className="py-3 px-3 font-extrabold whitespace-nowrap">能否向 ART 复审</th>
                <th className="py-3 px-3 font-extrabold whitespace-nowrap">递交期限</th>
                <th className="py-3 px-4 font-extrabold">关键法定备注</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#eef4fb]">
              {ART_ELIGIBILITY_TABLE.map((row) => (
                <tr key={row.type} className="align-top hover:bg-[#f8fbff]/70">
                  <td className="py-3.5 px-4 font-bold text-[#101828] min-w-[230px]">{row.type}</td>
                  <td className="py-3.5 px-3 whitespace-nowrap">
                    <span
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[12px] font-extrabold ${
                        row.status === 'yes'
                          ? 'bg-[#ecfdf3] text-[#15803d]'
                          : row.status === 'sponsor'
                            ? 'bg-[#eaf5ff] text-[#087ff5]'
                            : row.status === 'no'
                              ? 'bg-[#fef2f2] text-[#dc2626]'
                              : 'bg-[#f1f5f9] text-[#475467]'
                      }`}
                    >
                      {row.status === 'yes' && <CheckCircle2 className="w-3.5 h-3.5" />}
                      {row.status === 'no' && <XCircle className="w-3.5 h-3.5" />}
                      <span>{row.canReview}</span>
                    </span>
                  </td>
                  <td className="py-3.5 px-3 font-extrabold text-[#101828] whitespace-nowrap">{row.deadline}</td>
                  <td className="py-3.5 px-4 text-[#475467] leading-relaxed">{row.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-4 rounded-xl bg-[#fff7ed] border border-[#fed7aa] px-4 py-3 text-[13px] text-[#9a3412] flex items-start gap-2">
          <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>
            期限从「被通知（Notified）」当天起算，ART 法律上无权延期（s 347(5)），申请费也必须在期限内付清。没有复审权却误递申请，费用虽会退，但宝贵时间和签证衔接窗口已经白白流失。
          </span>
        </div>
      </section>

      {/* Step 2: Deadlines & Fees */}
      <section id="art-fees" className="scroll-mt-24 rounded-[26px] bg-white border border-[#dce9f6] p-6 sm:p-8 shadow-sm">
        <div className="text-[12px] font-extrabold text-[#087ff5] tracking-wider mb-1">期限与费用</div>
        <h3 className="text-[22px] sm:text-[26px] font-extrabold text-[#101828]">
          28 天、A$3,727：两条不可突破的硬线
        </h3>
        <p className="mt-2 text-[14px] text-[#475467] leading-relaxed">
          2024 年 10 月 ART 接替 AAT 后，《移民法》s 347 统一了复审期限：不在羁留中统一 28 天，在移民羁留中 14 天，不再区分旧 AAT 时代的 21 天或 7 个工作日规则。
        </p>

        <div className="mt-5 grid md:grid-cols-3 gap-4">
          <div className="rounded-2xl bg-[#f6faff] border border-[#dce9f6] p-5">
            <div className="flex items-center gap-2 text-[#087ff5] font-extrabold text-[13px]">
              <Clock className="w-4 h-4" />
              <span>不在羁留中的申请人</span>
            </div>
            <div className="mt-2 text-[30px] font-extrabold text-[#101828] num-tnum">28 天</div>
            <p className="mt-1.5 text-[13px] text-[#475467] leading-relaxed">
              自被通知决定之日起算。线上系统递交最稳妥，可随时补充证据且每份文件均生成自动回执。
            </p>
          </div>
          <div className="rounded-2xl bg-[#fef2f2] border border-[#fecaca] p-5">
            <div className="flex items-center gap-2 text-[#dc2626] font-extrabold text-[13px]">
              <ShieldAlert className="w-4 h-4" />
              <span>在移民羁留中的申请人</span>
            </div>
            <div className="mt-2 text-[30px] font-extrabold text-[#991b1b] num-tnum">14 天</div>
            <p className="mt-1.5 text-[13px] text-[#7f1d1d] leading-relaxed">
              羁留与取消类案件由 ART 自动启动优先加急审理，无需另行提交加急申请。
            </p>
          </div>
          <div className="rounded-2xl bg-[#fffdf2] border border-[#f5c400]/80 p-5">
            <div className="flex items-center gap-2 text-[#9a6b00] font-extrabold text-[13px]">
              <DollarSign className="w-4 h-4" />
              <span>移民类复审申请费</span>
            </div>
            <div className="mt-2 text-[30px] font-extrabold text-[#101828] num-tnum">A$3,727</div>
            <p className="mt-1.5 text-[13px] text-[#475467] leading-relaxed">
              期限内付清（支持 Mastercard / Visa 线上付或登记处 EFTPOS）；胜诉/发回退一半。
            </p>
          </div>
        </div>

        <div className="mt-6 overflow-x-auto">
          <table className="w-full text-left text-[13.5px]">
            <thead>
              <tr className="bg-[#f6faff] border-y border-[#dce9f6] text-[12px] text-[#475467]">
                <th className="py-3 px-4 font-extrabold w-[240px]">项目</th>
                <th className="py-3 px-3 font-extrabold whitespace-nowrap w-[130px]">金额 / 规则</th>
                <th className="py-3 px-4 font-extrabold">具体执行说明</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#eef4fb]">
              {ART_FEE_RULES.map((f) => (
                <tr key={f.item} className="align-top">
                  <td className="py-3.5 px-4 font-bold text-[#101828]">{f.item}</td>
                  <td className="py-3.5 px-3 font-extrabold text-[#087ff5] whitespace-nowrap">{f.rule}</td>
                  <td className="py-3.5 px-4 text-[#475467] leading-relaxed">{f.detail}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-[12px] text-[#667085]">
          法规出处：ART《Fees》与《Immigration and citizenship》；Migration Regulations 1994 reg 4.13、4.13A、4.31B（F2026L01448 修订，保护签新费率 2026-11-01 起生效）；Migration Act 1958 s 347。
        </p>
      </section>

      {/* Step 3: Student Visa 2026 Written Review Reform (#art-student) */}
      <section
        id="art-student"
        className="scroll-mt-24 rounded-[28px] bg-gradient-to-br from-[#f0f7ff] via-white to-[#fffdf2] border-2 border-[#087ff5] p-6 sm:p-8 shadow-[0_18px_48px_rgba(8,127,245,0.12)]"
      >
        <div className="flex flex-wrap items-center gap-2 mb-2">
          <span className="px-3 py-1 rounded-full bg-[#087ff5] text-white text-[11.5px] font-extrabold">
            学生签证 2026 重大新规
          </span>
          <span className="px-3 py-1 rounded-full bg-[#f5c400] text-[#101828] text-[11.5px] font-extrabold">
            {ART_STUDENT_NEW_RULE.effectiveDate} 正式生效
          </span>
        </div>

        <h3 className="text-[22px] sm:text-[28px] font-extrabold text-[#0b1f44] leading-snug">
          {ART_STUDENT_NEW_RULE.headline}
        </h3>
        <p className="mt-2 text-[14.5px] text-[#344054] leading-relaxed">
          {ART_STUDENT_NEW_RULE.summary}
        </p>
        <div className="mt-2 text-[12px] font-bold text-[#087ff5]">
          法规依据：{ART_STUDENT_NEW_RULE.legislation}
        </div>

        {/* 4 Key Rule Pillars */}
        <div className="mt-6 grid md:grid-cols-2 gap-4">
          {ART_STUDENT_NEW_RULE.pillars.map((p) => (
            <div
              key={p.title}
              className="rounded-2xl bg-white border border-[#dce9f6] p-5 shadow-xs"
            >
              <div className="flex items-center justify-between gap-2 mb-2">
                <h4 className="text-[15.5px] font-extrabold text-[#101828]">{p.title}</h4>
                <span className="px-2.5 py-0.5 rounded-full bg-[#eaf5ff] text-[#087ff5] text-[11px] font-extrabold shrink-0">
                  {p.badge}
                </span>
              </div>
              <p className="text-[13.5px] text-[#475467] leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>

        {/* FY25-26 Student Visa Official Stats */}
        <div className="mt-6 rounded-2xl bg-[#0b1f44] text-white p-5 sm:p-6">
          <div className="text-[13px] font-extrabold text-[#f5c400] mb-3">
            学生签（500）拒签复审官方数据（2025-26 财年 · ART 官方口径）
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {ART_STUDENT_NEW_RULE.fy2526Stats.map((st) => (
              <div
                key={st.label}
                className={`rounded-xl p-3 border ${
                  st.highlight
                    ? 'bg-[#f5c400]/15 border-[#f5c400]/60'
                    : 'bg-white/8 border-white/15'
                }`}
              >
                <div className={`text-[21px] font-extrabold num-tnum ${st.highlight ? 'text-[#f5c400]' : 'text-white'}`}>
                  {st.value}
                </div>
                <div className="mt-1 text-[11.5px] text-white/80 leading-snug">{st.label}</div>
              </div>
            ))}
          </div>
          <p className="mt-3 text-[12px] text-white/75 leading-relaxed">{ART_STUDENT_NEW_RULE.caveat}</p>
        </div>

        {/* Offshore Warning Bar */}
        <div className="mt-4 rounded-2xl bg-white border border-[#dce9f6] px-4 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[13.5px] text-[#344054]">
          <span>
            <strong className="text-[#101828]">注意：</strong>
            本节书面审理规则仅适用于「澳洲境内递交」的 500 学生签证。境外递交被拒没有复审权，出路是针对拒签信逐条补齐成绩单、本人名下经济证据与课程价值证明后重新递交。
          </span>
          <button
            type="button"
            onClick={() => onNavigate({ view: 'visa', tab: 'checklists', visaKey: '500-offshore' })}
            className="shrink-0 inline-flex items-center gap-1 font-extrabold text-[#087ff5] hover:underline cursor-pointer"
          >
            <span>看 500 境外学生签证页</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </section>

      {/* Step 4: 4-Step Process + Expedite Rules */}
      <section className="rounded-[26px] bg-white border border-[#dce9f6] p-6 sm:p-8 shadow-sm">
        <div className="text-[12px] font-extrabold text-[#087ff5] tracking-wider mb-1">标准流程</div>
        <h3 className="text-[22px] sm:text-[26px] font-extrabold text-[#101828]">
          ART 复审四步流程与加急条件
        </h3>
        <div className="mt-5 grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {ART_4_STEPS.map((st) => (
            <div key={st.no} className="rounded-2xl bg-[#f8fbff] border border-[#dce9f6] p-5">
              <div className="w-9 h-9 rounded-xl bg-[#087ff5] text-white font-extrabold text-[14px] flex items-center justify-center mb-3">
                {st.no}
              </div>
              <div className="text-[15px] font-extrabold text-[#101828]">{st.title}</div>
              <p className="mt-2 text-[13px] text-[#475467] leading-relaxed">{st.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-5 rounded-2xl bg-[#f0f7ff] border border-[#cce4ff] p-5">
          <div className="text-[14px] font-extrabold text-[#0b1f44] mb-2">
            哪些情形可以向 ART 申请优先加急审理？
          </div>
          <ul className="space-y-1.5 text-[13px] text-[#344054]">
            {ART_EXPEDITE_CONDITIONS.map((c) => (
              <li key={c} className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#087ff5] shrink-0 mt-0.5" />
                <span>{c}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Step 5: FY25-26 Caseload Outcomes Table (#art-outcomes) */}
      <section id="art-outcomes" className="scroll-mt-24 rounded-[26px] bg-white border border-[#dce9f6] p-6 sm:p-8 shadow-sm">
        <div className="text-[12px] font-extrabold text-[#087ff5] tracking-wider mb-1">官方结案数据</div>
        <h3 className="text-[22px] sm:text-[26px] font-extrabold text-[#101828]">
          各类签证 ART 复审结果统计（2025-26 财年官方口径）
        </h3>
        <p className="mt-2 text-[13.5px] text-[#475467]">
          按 ART 逐子类 caseload 报告（2025-07-01 至 2026-06-30）整理，各项比例按当年结案数计。「维持」含申请人缺席被驳回的案件。
        </p>

        <div className="mt-5 overflow-x-auto">
          <table className="w-full text-left text-[13px]">
            <thead>
              <tr className="bg-[#f6faff] border-y border-[#dce9f6] text-[12px] text-[#475467]">
                <th className="py-3 px-3.5 font-extrabold">决定类型</th>
                <th className="py-3 px-3 font-extrabold text-right">新递交</th>
                <th className="py-3 px-3 font-extrabold text-right">结案数</th>
                <th className="py-3 px-3 font-extrabold text-right text-[#087ff5]">推翻 / 发回</th>
                <th className="py-3 px-3 font-extrabold text-right">维持</th>
                <th className="py-3 px-3 font-extrabold text-right">撤回</th>
                <th className="py-3 px-3 font-extrabold text-right">无管辖等</th>
                <th className="py-3 px-3.5 font-extrabold text-right">财年末在审</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#eef4fb] num-tnum">
              {ART_FY2526_OUTCOMES.map((r) => (
                <tr
                  key={r.type}
                  className={
                    r.isTotal
                      ? 'bg-[#0b1f44] text-white font-extrabold'
                      : r.highlight
                        ? 'bg-[#f8fbff] font-bold'
                        : 'hover:bg-[#f8fbff]/60'
                  }
                >
                  <td className={`py-3 px-3.5 font-extrabold ${r.isTotal ? 'text-white' : 'text-[#101828]'}`}>
                    {r.type}
                  </td>
                  <td className="py-3 px-3 text-right">{r.lodged}</td>
                  <td className="py-3 px-3 text-right">{r.finalised}</td>
                  <td
                    className={`py-3 px-3 text-right font-extrabold ${
                      r.isTotal ? 'text-[#f5c400]' : 'text-[#087ff5]'
                    }`}
                  >
                    {r.setAside}
                  </td>
                  <td className="py-3 px-3 text-right">{r.affirm}</td>
                  <td className="py-3 px-3 text-right">{r.withdrawn}</td>
                  <td className="py-3 px-3 text-right">{r.noJuris}</td>
                  <td className="py-3 px-3.5 text-right">{r.onHand}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-4 rounded-xl bg-[#f6faff] border border-[#dce9f6] p-4 text-[13px] text-[#475467] leading-relaxed">
          <strong className="text-[#101828]">数据怎么读：</strong>
          配偶签 309（65%）与 820（61%）推翻率最高，因为关系证据可在等待复审期间持续补强；访客签 600 超过一半（55%）因「无管辖权」直接结案——大量境外被拒申请人本无复审权却盲目递交，费用退了、时间没了。学生签结案中 37% 为中途撤回，多为等待期改换其他路径。2026 年 7 月单月学生签新递交 1,640 件，明显低于上一财年月均 2,392 件。
        </div>
      </section>

      {/* Step 6: 12-Category Processing Times */}
      <section className="rounded-[26px] bg-white border border-[#dce9f6] p-6 sm:p-8 shadow-sm">
        <div className="text-[12px] font-extrabold text-[#087ff5] tracking-wider mb-1">审理周期</div>
        <h3 className="text-[22px] sm:text-[26px] font-extrabold text-[#101828]">
          从递交到结案要多久（12 类案件官方耗时表）
        </h3>
        <p className="mt-1.5 text-[13.5px] text-[#475467]">
          ART 官方按 2026-02-01 至 2026-07-31 已结案件公布（不含无管辖权案件）。
        </p>

        <div className="mt-5 grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {ART_PROCESSING_TIMES_12.map((item) => (
            <div
              key={item.cat}
              className={`rounded-2xl border px-4 py-3.5 flex items-center justify-between gap-3 ${
                item.highlight
                  ? 'bg-[#eaf5ff] border-[#087ff5]'
                  : 'bg-[#f8fbff] border-[#dce9f6]'
              }`}
            >
              <div className="text-[13.5px] font-extrabold text-[#101828]">{item.cat}</div>
              <div className="text-right shrink-0">
                <div className="text-[14px] font-extrabold text-[#087ff5]">{item.p50}</div>
                <div className="text-[11px] text-[#667085]">95%：{item.p95}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Step 7: Refused vs Cancelled vs Overstayed */}
      <section className="rounded-[26px] bg-white border border-[#dce9f6] p-6 sm:p-8 shadow-sm">
        <div className="text-[12px] font-extrabold text-[#087ff5] tracking-wider mb-1">容易混淆</div>
        <h3 className="text-[22px] sm:text-[26px] font-extrabold text-[#101828]">
          签证被拒、被取消、过期滞留：三件完全不同的事
        </h3>
        <div className="mt-5 grid md:grid-cols-3 gap-4">
          {ART_CONFUSED_3_STATES.map((st) => (
            <div
              key={st.key}
              className={`rounded-2xl border p-5 ${
                st.color === 'blue'
                  ? 'bg-[#f6faff] border-[#cce4ff]'
                  : st.color === 'amber'
                    ? 'bg-[#fffbeb] border-[#f5c400]/70'
                    : 'bg-[#fef2f2] border-[#fecaca]'
              }`}
            >
              <div className="text-[15.5px] font-extrabold text-[#101828] mb-2">{st.badge}</div>
              <p className="text-[13.5px] text-[#475467] leading-relaxed">{st.desc}</p>
            </div>
          ))}
        </div>
        <button
          type="button"
          onClick={() => onOpenArticle(postMap['art-bridging-visa-guide'])}
          className="mt-4 inline-flex items-center gap-1 text-[13.5px] font-extrabold text-[#087ff5] hover:underline cursor-pointer"
        >
          <span>查看过桥签证 A / B / E 身份衔接与逾期补救详解</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </section>

      {/* Step 8: After Missing 28 Days or Losing ART */}
      <section className="rounded-[26px] bg-white border border-[#dce9f6] p-6 sm:p-8 shadow-sm">
        <div className="text-[12px] font-extrabold text-[#087ff5] tracking-wider mb-1">兜底路径评估</div>
        <h3 className="text-[22px] sm:text-[26px] font-extrabold text-[#101828]">
          错过 28 天期限，或 ART 复审失败之后还能怎么办？
        </h3>
        <p className="mt-1.5 text-[13.5px] text-[#475467]">
          澳洲法律没有第二次实质复审，剩下的四条路径门槛都显著高于 ART，务必审慎规划。
        </p>

        <div className="mt-5 space-y-3">
          {ART_AFTER_FAILURE_PATHS.map((p, idx) => {
            const open = openAfterIdx === idx;
            return (
              <div key={p.title} className="rounded-2xl border border-[#dce9f6] bg-[#f8fbff] overflow-hidden">
                <button
                  type="button"
                  onClick={() => setOpenAfterIdx(open ? -1 : idx)}
                  className="w-full px-5 py-4 flex items-center justify-between gap-3 text-left cursor-pointer"
                >
                  <div>
                    <div className="text-[15px] font-extrabold text-[#101828]">{p.title}</div>
                    <div className="text-[12.5px] text-[#667085] mt-0.5">{p.summary}</div>
                  </div>
                  {open ? (
                    <ChevronUp className="w-4 h-4 text-[#087ff5] shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-[#667085] shrink-0" />
                  )}
                </button>
                {open && (
                  <div className="px-5 pb-4 pt-1 border-t border-[#eef4fb] bg-white text-[13.5px] text-[#475467] leading-relaxed">
                    {p.detail}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Step 9: ART FAQs */}
      <section className="rounded-[26px] bg-white border border-[#dce9f6] p-6 sm:p-8 shadow-sm">
        <div className="text-[12px] font-extrabold text-[#087ff5] tracking-wider mb-1">常见问题</div>
        <h3 className="text-[22px] sm:text-[26px] font-extrabold text-[#101828]">
          关于澳洲签证拒签上诉（ART），最常被问到的 8 件事
        </h3>

        <div className="mt-5 divide-y divide-[#eef4fb]">
          {ART_FAQS.map((faq, idx) => {
            const open = openFaqIdx === idx;
            return (
              <div key={faq.q} className="py-4 first:pt-0">
                <button
                  type="button"
                  onClick={() => setOpenFaqIdx(open ? -1 : idx)}
                  className="w-full text-left flex items-center justify-between gap-3 cursor-pointer"
                >
                  <span className="text-[15px] font-extrabold text-[#101828]">{faq.q}</span>
                  {open ? (
                    <ChevronUp className="w-4 h-4 text-[#087ff5] shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-[#667085] shrink-0" />
                  )}
                </button>
                {open && (
                  <p className="mt-2.5 text-[13.5px] text-[#475467] leading-relaxed">{faq.a}</p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Step 10: Deep Research Card + Related Pages (matching screenshot 7) + Official Sources + Honest CTA */}
      <div className="space-y-6">
        {/* Featured 866 Protection Visa Research Card */}
        <div className="rounded-[26px] bg-[#f6faff] border border-[#cce4ff] p-6 sm:p-7 flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div>
            <div className="inline-flex items-center gap-2 text-[12px] font-extrabold text-[#087ff5] mb-1.5">
              <BookOpen className="w-4 h-4" />
              <span>延伸阅读 · 政策专题 REF-2026-06（2026-11-01 生效）</span>
            </div>
            <h4 className="text-[18px] sm:text-[20px] font-extrabold text-[#101828]">
              866 保护签新规：ART 复审先交 A$1,863.50、在审禁申过桥签 B 深度解读
            </h4>
            <p className="mt-1.5 text-[13.5px] text-[#475467] leading-relaxed max-w-3xl">
              结合 F2026L01448 修订条款拆解保护签复审前置缴费、不可减免、胜诉全退以及全面封堵在审 BVB 出境通道对访客签与学签合规规划的深远影响。
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenArticle(postMap['art-ref-2026-06-protection-866'])}
            className="shrink-0 inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#087ff5] text-white text-[13.5px] font-extrabold hover:bg-[#0462ca] transition-colors cursor-pointer"
          >
            <FileText className="w-4 h-4" />
            <span>阅读完整专题报告</span>
          </button>
        </div>

        {/* Related Pages 2-Column Pill Grid */}
        <div className="rounded-[26px] bg-white border border-[#dce9f6] p-6 sm:p-8 shadow-sm">
          <h3 className="text-[22px] font-extrabold text-[#101828] text-center mb-6">相关页面</h3>
          <div className="grid sm:grid-cols-2 gap-3">
            {relatedPages.map((rp) => (
              <button
                key={rp.label}
                type="button"
                onClick={rp.onClick}
                className={`w-full text-left px-5 py-3.5 rounded-2xl border text-[14px] font-extrabold flex items-center justify-between gap-2 transition-all cursor-pointer ${
                  rp.highlight
                    ? 'bg-[#fffdf2] border-[#f5c400] text-[#9a6b00] hover:bg-[#fff8dc]'
                    : 'bg-white border-[#dce9f6] text-[#101828] hover:border-[#087ff5] hover:text-[#087ff5] hover:bg-[#f8fbff]'
                }`}
              >
                <span>{rp.label}</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>
            ))}
          </div>
        </div>

        {/* Official Sources */}
        <div className="rounded-[24px] bg-[#f8fbff] border border-[#dce9f6] p-6">
          <div className="text-[14px] font-extrabold text-[#101828] mb-3">
            本页官方数据与法规出处（均直连澳大利亚政府官方网站）
          </div>
          <div className="grid sm:grid-cols-2 gap-2.5">
            {ART_OFFICIAL_SOURCES.map((src) => (
              <a
                key={src.label}
                href={src.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-white border border-[#dce9f6] text-[12.5px] font-bold text-[#087ff5] hover:border-[#087ff5] transition-colors"
              >
                <span className="truncate">{src.label}</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0" />
              </a>
            ))}
          </div>
        </div>

        {/* Final UTOO Advisor Diagnosis CTA */}
        <div className="rounded-[28px] bg-gradient-to-r from-[#0b1f44] via-[#0d3370] to-[#087ff5] text-white p-7 sm:p-9 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <div className="text-[12px] font-extrabold text-[#f5c400] tracking-wider mb-1">
              UTOO 优途留学 · 先算清三条路，再决定是否花这 A$3,727
            </div>
            <h3 className="text-[22px] sm:text-[26px] font-extrabold leading-snug">
              把拒签信发给顾问：24 小时内核对复审权、28 天倒计时与补证胜算
            </h3>
            <p className="mt-2 text-[14px] text-white/85 leading-relaxed">
              我们帮你逐条对照原拒签信与 2026 年 6 月最新书面审理法规，客观对比「ART 复审」「离境补证重递」「合规转申其他签证」的时间与费用，绝不盲目劝你花冤枉钱。
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenChat('visa')}
            className="shrink-0 inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-[#f5c400] hover:bg-[#e5b500] text-[#101828] font-extrabold text-[15px] shadow-lg transition-all cursor-pointer"
          >
            <MessageCircle className="w-5 h-5" />
            <span>发拒签信给签证顾问：Vessine</span>
          </button>
        </div>
      </div>
    </div>
  );
}
