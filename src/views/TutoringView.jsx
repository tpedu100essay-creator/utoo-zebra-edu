import React from 'react';
import {
  BookOpen,
  CheckCircle2,
  MessageCircle,
  Sparkles,
  Zap,
  Target,
  Award,
  Layers,
} from 'lucide-react';
import { ASSETS } from '../data/assets';
import { TUTORING_9_SERVICES, MAJOR_GROUPS } from '../data/countryAndTutoringData';
import { TUTORING_17_MATRIX } from '../data/globalServicesData';
import { MentorFlipSection } from '../components/MentorFlipSection';
import { ServiceTeamAccordion } from '../components/ServiceTeamAccordion';

export function TutoringView({ onOpenChat }) {
  return (
    <div className="pt-[78px] bg-white min-h-screen">
      {/* Flagship Zebra Hero */}
      <section className="py-14 sm:py-20 bg-[#f6faff] blue-grid border-b border-[#dce9f6] relative overflow-hidden">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 text-[13px] font-bold text-[#087ff5] mb-4">
              <img src={ASSETS.logoZebra} alt="斑马讲师" className="w-6 h-6 rounded-md object-cover ring-1 ring-[#f5c400]" />
              <span>斑马讲师 · 1V1 课业辅导与学术支持体系（17 项核心服务）</span>
            </div>
            <h1 className="text-[34px] sm:text-[48px] font-extrabold text-[#101828] tracking-tight leading-[1.12]">
              告别听不懂 Lecture 与熬夜改论文，
              <br />
              <span className="text-[#087ff5]">同校硕博 1 对 1 稳拿 HD</span>
            </h1>
            <p className="mt-4 text-[16px] text-[#475467] leading-relaxed max-w-2xl">
              作为 UTOO 优途留学旗下专属学术辅导品牌，斑马讲师汇聚澳新八大及全球名校 12 大院系硕博导师，覆盖「出国前准备 4 项 → 出国后护航 9 项 → 国际课程 4 项」完整提分闭环。
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onOpenChat('tutoring')}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#f5c400] hover:bg-[#e5b500] text-[#101828] font-extrabold text-[15px] shadow-md transition-all cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" />
                <span>添加斑马讲师微信：Meteorolite_one</span>
              </button>
              <button
                type="button"
                onClick={() => onOpenChat('tutoring')}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white hover:bg-[#eaf5ff] text-[#087ff5] border border-[#cce4ff] font-bold text-[14.5px] transition-colors cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                <span>发课程大纲免费试匹配导师</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-[24px] bg-white p-3.5 border border-[#dce9f6] shadow-[0_20px_54px_rgba(8,52,112,0.1)]">
              <div className="grid grid-cols-2 gap-3">
                {[
                  { img: ASSETS.mentorZebraCs, name: 'Ethan · 计算机/工程' },
                  { img: ASSETS.mentorKoalaFinance, name: 'Claire · 金融/计量' },
                  { img: ASSETS.mentorZebraMath, name: 'Owen · 统计/高数' },
                  { img: ASSETS.mentorKoalaBusiness, name: 'Hannah · 商科/分析' },
                ].map((m) => (
                  <div key={m.name} className="rounded-xl overflow-hidden bg-[#f6faff] border border-[#e3eefb]">
                    <div className="aspect-[4/3.6] overflow-hidden">
                      <img src={m.img} alt={m.name} className="w-full h-full object-cover object-top" />
                    </div>
                    <div className="px-3 py-2 text-[12px] font-bold text-[#101828] truncate">
                      {m.name}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Complete 17 Academic Tutoring Services Matrix */}
      <section id="tutoring-services" className="scroll-mt-20 py-16 sm:py-20">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 space-y-12">
          <div className="text-center max-w-2xl mx-auto">
            <div className="text-[12px] font-bold text-[#087ff5] tracking-wider mb-1.5">
              全阶段学术辅导矩阵
            </div>
            <h2 className="text-[30px] sm:text-[40px] font-extrabold text-[#101828]">
              斑马讲师 <span className="text-[#087ff5]">17 项核心辅导服务</span>
            </h2>
          </div>

          <div className="space-y-10">
            {TUTORING_17_MATRIX.map((grp) => (
              <div key={grp.group} className="space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-3 border-b border-[#dce9f6]">
                  <h3 className="text-[20px] font-extrabold text-[#101828]">{grp.group}</h3>
                  <span className="text-[13.5px] text-[#475467]">{grp.subtitle}</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {grp.items.map((svc, idx) => (
                    <div
                      key={svc.title}
                      className="rounded-2xl bg-[#f6faff] hover:bg-white border border-[#dce9f6] hover:border-[#087ff5] p-5 transition-all flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <span className="w-6 h-6 rounded-md bg-[#087ff5] text-white text-[11px] font-bold inline-flex items-center justify-center shrink-0">
                            {idx + 1}
                          </span>
                          <h4 className="text-[16px] font-extrabold text-[#101828]">{svc.title}</h4>
                        </div>
                        <p className="text-[13.5px] text-[#475467] leading-relaxed">{svc.desc}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onOpenChat('tutoring')}
                        className="mt-4 w-full py-2 rounded-xl bg-white hover:bg-[#087ff5] text-[#087ff5] hover:text-white border border-[#cce4ff] text-[12.5px] font-bold transition-colors cursor-pointer"
                      >
                        咨询该项辅导
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final Exam Sprint (8h / 20h) + PTE 36 Sprint + 4-Step Closed Loop */}
      <section className="py-16 bg-[#f6faff] border-y border-[#dce9f6]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* 8h Sprint */}
            <div className="rounded-[26px] bg-white border border-[#dce9f6] p-6 flex flex-col justify-between shadow-xs">
              <div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#eaf5ff] text-[#087ff5] text-[11.5px] font-extrabold mb-3">
                  <Zap className="w-3.5 h-3.5" />
                  Final 8 小时急救冲刺
                </span>
                <h3 className="text-[22px] font-extrabold text-[#101828]">考前 3–7 天高频抢分包</h3>
                <p className="mt-2 text-[14px] text-[#475467] leading-relaxed">
                  适合临近考试、基础尚可或急需保 Pass 的同学：直击考纲 80% 核心得分点 + 历年 Past Paper 高频母题拆解。
                </p>
                <ul className="mt-4 space-y-2 text-[13.5px] text-[#344054]">
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#087ff5]" />1 对 1 极速梳理核心知识图谱</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#087ff5]" />重点题型答题模板与步骤踩分点</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#087ff5]" />考前错题急救清单与答疑</li>
                </ul>
              </div>
              <button
                type="button"
                onClick={() => onOpenChat('tutoring')}
                className="mt-6 w-full py-3 rounded-xl bg-[#087ff5] hover:bg-[#0462ca] text-white font-extrabold text-[14px] cursor-pointer"
              >
                预约 8h 急救排课
              </button>
            </div>

            {/* 20h Systematic Sprint */}
            <div className="rounded-[26px] bg-gradient-to-br from-[#087ff5] to-[#062e63] text-white p-6 flex flex-col justify-between shadow-[0_20px_50px_rgba(8,127,245,0.25)]">
              <div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#f5c400] text-[#101828] text-[11.5px] font-extrabold mb-3">
                  <Target className="w-3.5 h-3.5" />
                  Final 20 小时系统冲 HD
                </span>
                <h3 className="text-[22px] font-extrabold">2–4 周全章节精讲 + 模考闭环</h3>
                <p className="mt-2 text-[14px] text-white/85 leading-relaxed">
                  适合目标冲刺 Distinction / HD 或前期知识断层较大的同学，按「学-练-测-结」四步扎实打通全科。
                </p>
                <ul className="mt-4 space-y-2 text-[13.5px] text-white/95">
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#f5c400]" />逐章拆解 Lecture 与 Seminar 难点</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#f5c400]" />2 套全真限时模拟考 + 逐题精批</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#f5c400]" />专属学管师全程跟进复习进度</li>
                </ul>
              </div>
              <button
                type="button"
                onClick={() => onOpenChat('tutoring')}
                className="mt-6 w-full py-3 rounded-xl bg-[#f5c400] hover:bg-[#ffcf1a] text-[#101828] font-extrabold text-[14px] cursor-pointer"
              >
                定制 20h 高分冲刺计划
              </button>
            </div>

            {/* PTE 36 / Target Sprint */}
            <div className="rounded-[26px] bg-white border border-[#f5c400]/70 p-6 flex flex-col justify-between shadow-xs">
              <div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#fff8d6] text-[#8a6500] text-[11.5px] font-extrabold mb-3">
                  <Award className="w-3.5 h-3.5" />
                  PTE 36分 / 移民八炸突击班
                </span>
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="text-[22px] font-extrabold text-[#101828]">PTE 专项提分营</h3>
                  <span className="text-[22px] font-extrabold text-[#087ff5] num-tnum">¥2,000</span>
                </div>
                <p className="mt-2 text-[14px] text-[#475467] leading-relaxed">
                  面向申请 485 工签、500 语言直录或技术移民语言加分同学，紧扣最新机考评分规则高效出分。
                </p>
                <ul className="mt-4 space-y-2 text-[13.5px] text-[#344054]">
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#b58300]" />高频 WFD / RS / RA 技巧精讲</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#b58300]" />每日打卡批改 + 口语流利度纠音</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#b58300]" />支持升级 1 对 1 定制八炸冲刺</li>
                </ul>
              </div>
              <button
                type="button"
                onClick={() => onOpenChat('tutoring')}
                className="mt-6 w-full py-3 rounded-xl bg-[#101828] hover:bg-[#087ff5] text-white font-extrabold text-[14px] cursor-pointer transition-colors"
              >
                咨询 PTE 班期与试听
              </button>
            </div>
          </div>

          {/* 4-Step 学练测结 Closed Loop */}
          <div className="rounded-[26px] bg-white border border-[#dce9f6] p-6 sm:p-8">
            <h3 className="text-[20px] font-extrabold text-[#101828] mb-5 flex items-center gap-2">
              <Layers className="w-5 h-5 text-[#087ff5]" />
              <span>「学 · 练 · 测 · 结」4 步标准化提分闭环</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { step: '01 学', title: '考纲诊断 + 双语精讲', desc: '对照院校 Syllabus 定位薄弱章节，用中英双语打通核心概念与公式逻辑。' },
                { step: '02 练', title: '真题母题 + 代码/写作实操', desc: '课堂边讲边练，手把手拆解 Essay 结构、代码报错或计量建模步骤。' },
                { step: '03 测', title: '限时模考 + Rubric 批改', desc: '严格依据课程 Marking Criteria 逐项打分，提前暴露隐藏失分点。' },
                { step: '04 结', title: '错题归因 + 课后回放复盘', desc: '交付高清课堂笔记与专属复习清单，考前随时回看巩固。' },
              ].map((s) => (
                <div key={s.step} className="rounded-2xl bg-[#f6faff] border border-[#e3eefb] p-4">
                  <span className="inline-block px-2.5 py-1 rounded-lg bg-[#087ff5] text-white text-[12px] font-extrabold mb-2.5">
                    {s.step}
                  </span>
                  <div className="text-[15px] font-extrabold text-[#101828]">{s.title}</div>
                  <p className="mt-1.5 text-[13px] text-[#475467] leading-relaxed">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* 5 Major Groups */}
          <div>
            <h3 className="text-[20px] font-extrabold text-[#101828] mb-4">覆盖全澳新 5 大学科门类</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-3.5">
              {MAJOR_GROUPS.map((g) => (
                <div key={g.group} className="rounded-2xl bg-white border border-[#dce9f6] p-4">
                  <div className="text-[14px] font-extrabold text-[#087ff5] mb-2">{g.group}</div>
                  <div className="flex flex-wrap gap-1.5">
                    {g.items.map((it) => (
                      <span key={it} className="px-2 py-0.5 rounded-md bg-[#f6faff] text-[11.5px] font-semibold text-[#344054]">
                        {it}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mentor Flip & 5V1 Accordion */}
      <MentorFlipSection defaultTab="tutors" onOpenChat={onOpenChat} compactHeader />
      <div id="tutoring-team" className="scroll-mt-20">
        <ServiceTeamAccordion defaultMode="5v1" onOpenChat={onOpenChat} />
      </div>
    </div>
  );
}
