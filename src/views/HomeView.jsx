import React, { useState, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Calculator,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  FileText,
  Globe,
  GraduationCap,
  MessageCircle,
  Scale,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react';
import { ASSETS } from '../data/assets';
import { ADVISOR_LIST } from '../data/advisors';
import { NEWS_ARTICLES } from '../data/mentorsAndReviews';
import {
  ACADEMIC_SUPPORT_TABS,
  PARTNER_UNIVERSITIES_ROW1,
  PARTNER_UNIVERSITIES_ROW2,
} from '../data/countryAndTutoringData';
import { GLOBAL_11_REGIONS } from '../data/globalServicesData';
import {
  JOURNEY_10_STAGES,
  CASE_ARCHIVE_COUNTS,
  RESEARCH_REPORTS_33,
  GRANT_RATE_STATS,
  NOSC_STATUS,
} from '../data/ausDeepData';
import {
  VISA_PRACTICAL_GUIDES,
  SCHOOL_PRACTICAL_GUIDES,
  ALL_PRACTICAL_GUIDES,
  DETAILED_VISA_CASES,
} from '../data/practicalGuidesData';
import { MentorFlipSection } from '../components/MentorFlipSection';
import { ServiceTeamAccordion } from '../components/ServiceTeamAccordion';
import { TestimonialsSection } from '../components/TestimonialsSection';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const NEWS_CATEGORIES = ['全部精选', '学员蜕变', '澳洲政策', '学术问答', '走进我们', '澳洲留学', '国际课程', '留学规划'];

const ORBIT_NODES = [
  { img: ASSETS.mentorZebraCs, ring: 'ring-[#f5c400]', pos: 'top-0 left-1/2 -translate-x-1/2 -translate-y-1/2' },
  { img: ASSETS.mentorKoalaFinance, ring: 'ring-[#2e9bff]', pos: 'top-1/2 right-0 translate-x-1/2 -translate-y-1/2' },
  { img: ASSETS.mentorZebraArch, ring: 'ring-[#f5c400]', pos: 'bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2' },
  { img: ASSETS.mentorKoalaBusiness, ring: 'ring-[#2e9bff]', pos: 'top-1/2 left-0 -translate-x-1/2 -translate-y-1/2' },
];

const HEATMAP_WEEKS = [
  [1, 1, 2, 2, 3, 2, 1],
  [2, 2, 3, 4, 3, 2, 2],
  [1, 2, 2, 3, 4, 4, 3],
  [2, 3, 4, 4, 3, 2, 1],
];

const SCENE_THUMBS = [
  ASSETS.roleScenePlanner,
  ASSETS.roleSceneTutor,
  ASSETS.roleSceneManager,
  ASSETS.roleSceneQuality,
];

export function HomeView({ onNavigate, onOpenArticle, onOpenChat }) {
  const containerRef = useRef(null);
  const [journeyIdx, setJourneyIdx] = useState(0);
  const [supportTab, setSupportTab] = useState('arrive');
  const [newsMode, setNewsMode] = useState('stories'); // 'stories' | 'reports' | 'guides'
  const [newsCategory, setNewsCategory] = useState('全部精选');
  const [reportFilter, setReportFilter] = useState('全部');
  const [guideFilter, setGuideFilter] = useState('all'); // 'all' | 'visa' | 'school'
  const [copiedWechat, setCopiedWechat] = useState('');

  useGSAP(
    () => {
      gsap.from('.hero-stagger', {
        y: 22,
        opacity: 0,
        duration: 0.65,
        stagger: 0.07,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      gsap.from('.bento-card', {
        y: 28,
        opacity: 0,
        duration: 0.58,
        stagger: 0.07,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.bento-grid-wrap',
          start: 'top 84%',
          once: true,
        },
      });
    },
    { scope: containerRef }
  );

  const activeStage = JOURNEY_10_STAGES[journeyIdx];
  const activeSupport =
    ACADEMIC_SUPPORT_TABS.find((t) => t.key === supportTab) || ACADEMIC_SUPPORT_TABS[0];

  const filteredNews =
    newsCategory === '全部精选'
      ? NEWS_ARTICLES
      : NEWS_ARTICLES.filter((a) => a.category === newsCategory);

  const filteredReports =
    reportFilter === '全部'
      ? RESEARCH_REPORTS_33
      : RESEARCH_REPORTS_33.filter((r) => r.type === reportFilter);

  const filteredGuides =
    guideFilter === 'all'
      ? ALL_PRACTICAL_GUIDES
      : ALL_PRACTICAL_GUIDES.filter((g) => g.group === guideFilter);

  const copyWechat = (id) => {
    navigator.clipboard?.writeText(id).catch(() => {});
    setCopiedWechat(id);
    setTimeout(() => setCopiedWechat(''), 2000);
  };

  const go = (viewKey) => {
    onNavigate(viewKey);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div ref={containerRef} className="bg-white text-[#101828]">
      {/* =========================================================
          1. HERO — Clean Editorial Blueprint (No AI clutter or glow spam)
         ========================================================= */}
      <section className="relative pt-[106px] pb-14 sm:pt-[122px] sm:pb-20 bg-[#f6faff] blue-grid border-b border-[#dce9f6]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6">
              <div className="hero-stagger inline-flex items-center gap-2 text-[13px] font-bold text-[#087ff5] mb-5">
                <span className="w-6 h-[2px] bg-[#087ff5]" />
                <span>UTOO 优途留学 × 斑马讲师 · 澳新留学与学业全周期护航</span>
              </div>

              <h1 className="hero-stagger text-[38px] sm:text-[50px] lg:text-[54px] font-extrabold tracking-tight leading-[1.12] text-[#101828]">
                从<span className="text-[#087ff5]">澳洲名校录取</span>
                <br />
                到毕业高分与永居规划
              </h1>

              <p className="hero-stagger mt-5 text-[16px] text-[#475467] leading-[1.8] max-w-xl">
                完整融合澳洲 24,600+ CRICOS 课程库、140 项 RPL 经验认证、78 类官方审理周期、121 条签证条款与 33 篇深度政策研报；配套斑马讲师 12 大院系硕博 1 对 1 同步辅导与 6V1 学术申诉团队。
              </p>

              <div className="hero-stagger mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onOpenChat('study')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-[15px] font-bold text-white bg-[#087ff5] hover:bg-[#0462ca] shadow-[0_10px_24px_rgba(8,127,245,0.28)] transition-all cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>联系顾问定制方案</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => go('visa')}
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full text-[14.5px] font-bold text-[#101828] bg-[#f5c400] hover:bg-[#e5b500] transition-all cursor-pointer"
                >
                  <Calculator className="w-4 h-4" />
                  <span>2027 绿卡双轨打分器</span>
                </button>
              </div>

              <div className="hero-stagger mt-8 grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {[
                  { view: 'study', label: '澳洲选校 · RPL', sub: '140项认证/18小课', icon: GraduationCap },
                  { view: 'visa', label: '签证与绿卡', sub: '78审理周期/121条款', icon: ShieldCheck },
                  { view: 'tutoring', label: '斑马 1V1 辅导', sub: '17大服务/12导师', icon: BookOpen },
                  { view: 'appeal', label: '学业申诉急救', sub: '8类场景/6V1专班', icon: Scale },
                ].map((q) => {
                  const Icon = q.icon;
                  return (
                    <button
                      key={q.view}
                      type="button"
                      onClick={() => go(q.view)}
                      className="group text-left p-3 rounded-xl bg-white border border-[#dce9f6] hover:border-[#087ff5] transition-all cursor-pointer"
                    >
                      <Icon className="w-4 h-4 text-[#087ff5] mb-2" />
                      <div className="text-[13px] font-bold text-[#101828] group-hover:text-[#087ff5] transition-colors">
                        {q.label}
                      </div>
                      <div className="text-[11px] text-[#64748b] mt-0.5">{q.sub}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-6 hero-stagger">
              <div className="rounded-[24px] p-2.5 bg-white border border-[#dce9f6] shadow-[0_20px_56px_rgba(6,46,99,0.1)]">
                <div className="relative rounded-[18px] overflow-hidden aspect-[16/10.4] bg-[#eaf5ff]">
                  <img
                    src={ASSETS.heroCampus}
                    alt="UTOO 优途留学与斑马讲师卡通考拉和斑马团队"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#062e63]/68 via-transparent to-transparent" />
                  <div className="absolute bottom-3.5 inset-x-3.5 grid grid-cols-3 gap-2">
                    {[
                      { num: '24,620', label: 'CRICOS 注册课程' },
                      { num: '78 类', label: '官方审理周期库' },
                      { num: '33 篇', label: '政策研报全收录' },
                    ].map((s) => (
                      <div
                        key={s.label}
                        className="rounded-xl bg-white/95 px-3 py-2.5 border border-white/80"
                      >
                        <div className="text-[16px] sm:text-[18px] font-extrabold text-[#087ff5] num-tnum leading-tight">
                          {s.num}
                        </div>
                        <div className="text-[11px] font-semibold text-[#475467] mt-0.5 truncate">
                          {s.label}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Clean 2x2 Official WeChat Advisors (zero truncation) */}
                <div className="mt-2.5 grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {ADVISOR_LIST.map((adv) => {
                    const isGold = adv.accent === 'gold';
                    return (
                      <button
                        key={adv.key}
                        type="button"
                        onClick={() => onOpenChat(adv.key)}
                        className="flex items-center gap-2.5 px-3 py-2 rounded-xl bg-[#f6faff] hover:bg-[#eaf5ff] border border-[#dce9f6] hover:border-[#087ff5] transition-all text-left cursor-pointer"
                      >
                        <img
                          src={adv.avatar}
                          alt={adv.role}
                          className={`w-9 h-9 rounded-full object-cover shrink-0 ring-2 ${
                            isGold ? 'ring-[#f5c400]' : 'ring-[#2e9bff]'
                          }`}
                        />
                        <div className="min-w-0 flex-1">
                          <div className="text-[12px] font-bold text-[#101828] leading-tight">
                            {adv.role}
                          </div>
                          <div className="text-[11.5px] font-mono font-bold text-[#087ff5] mt-0.5">
                            微信：{adv.wechat}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          2. 10-STAGE STUDENT JOURNEY TIMELINE (From Dream to PR)
         ========================================================= */}
      <section id="home-journey" className="scroll-mt-20 py-16 sm:py-20 bg-white border-b border-[#eef4fb]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <div className="text-[12px] font-bold text-[#087ff5] tracking-wider mb-1.5">
                留学全周期旅程 · 10 个关键节点
              </div>
              <h2 className="text-[28px] sm:text-[36px] font-extrabold text-[#101828] tracking-tight">
                从梦想出发，到<span className="text-[#087ff5]">毕业与澳洲永居</span>
              </h2>
            </div>
            <div className="text-[13px] font-semibold text-[#64748b]">
              点击任意节点查看对应阶段的攻略与工具入口
            </div>
          </div>

          {/* 10 Interactive Stage Buttons */}
          <div className="grid grid-cols-2 sm:grid-cols-5 lg:grid-cols-10 gap-2 mb-6">
            {JOURNEY_10_STAGES.map((st, idx) => {
              const active = journeyIdx === idx;
              return (
                <button
                  key={st.no}
                  type="button"
                  onClick={() => setJourneyIdx(idx)}
                  className={`p-3 rounded-xl border text-center transition-all cursor-pointer ${
                    active
                      ? 'bg-[#087ff5] text-white border-[#087ff5] shadow-sm'
                      : 'bg-[#f6faff] text-[#344054] border-[#dce9f6] hover:border-[#087ff5]'
                  }`}
                >
                  <div className={`text-[10.5px] font-mono font-bold ${active ? 'text-[#f5c400]' : 'text-[#94a3b8]'}`}>
                    {st.no}/10
                  </div>
                  <div className="text-[13.5px] font-extrabold mt-0.5 whitespace-nowrap">
                    {st.label}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Stage Editorial Card */}
          <div className="rounded-2xl bg-[#f6faff] border border-[#dce9f6] p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="max-w-3xl">
              <div className="flex items-center gap-3 mb-2">
                <span className="px-2.5 py-0.5 rounded-md bg-[#087ff5] text-white font-mono text-[12px] font-bold">
                  STAGE {activeStage.no}
                </span>
                <span className="text-[12px] font-bold text-[#64748b] uppercase tracking-widest">
                  {activeStage.en}
                </span>
              </div>
              <h3 className="text-[22px] sm:text-[26px] font-extrabold text-[#101828]">
                {activeStage.label}：{activeStage.tag}
              </h3>
              <p className="mt-2 text-[15px] text-[#475467] leading-relaxed">{activeStage.text}</p>
            </div>
            <button
              type="button"
              onClick={() => (activeStage.view === 'home' ? onOpenChat('study') : go(activeStage.view))}
              className="shrink-0 inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white hover:bg-[#087ff5] text-[#087ff5] hover:text-white border border-[#cce4ff] font-bold text-[14px] transition-colors cursor-pointer"
            >
              <span>{activeStage.view === 'home' ? '联系专属顾问规划' : `进入「${activeStage.tag}」`}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* =========================================================
          3. IN NUMBERS — 6-Card Bento (Disciplined Editorial Data)
         ========================================================= */}
      <section className="py-18 sm:py-22 bg-white">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-10">
            <div>
              <div className="text-[12px] font-bold text-[#087ff5] tracking-wider mb-1.5">
                核心数据与服务实力
              </div>
              <h2 className="text-[28px] sm:text-[38px] font-extrabold tracking-tight text-[#101828]">
                用可查证的官方数据与<span className="text-[#087ff5]">标准化体系</span>说话
              </h2>
            </div>
            <p className="text-[14.5px] text-[#475467] max-w-md leading-relaxed">
              所有课程数量、签证批签率、审理中位数与州担保配额均基于澳大利亚政府公开快照（更新至 2026 年 12 月）。
            </p>
          </div>

          <div className="bento-grid-wrap grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5">
            {/* Bento 1: CRICOS & Grant Rate Curve */}
            <div className="bento-card lg:col-span-5 rounded-[26px] bg-gradient-to-br from-[#087ff5] to-[#0458be] text-white p-7 flex flex-col justify-between relative overflow-hidden">
              <div className="dot-grid absolute inset-0 opacity-25 pointer-events-none" />
              <div className="relative z-10">
                <div className="inline-flex items-center gap-1.5 text-[12px] font-bold text-[#f5c400]">
                  <TrendingUp className="w-4 h-4" />
                  <span>澳洲官校数据库 · 2026-12 快照</span>
                </div>
                <div className="mt-3 flex items-baseline gap-2.5">
                  <span className="text-[44px] sm:text-[50px] font-extrabold num-tnum leading-none">24,620</span>
                  <span className="text-[14px] font-bold text-white/90">门 CRICOS 课程</span>
                </div>
                <p className="mt-2 text-[13.5px] text-white/85 leading-relaxed">
                  覆盖 1,543 所注册院校、13,145 家 RTO 机构（生效中 3,932 家）与 1,238 个 ANZSCO 职评职业。
                </p>
              </div>
              <div className="relative z-10 mt-6 rounded-2xl bg-white/12 border border-white/16 p-4">
                <div className="flex items-center justify-between text-[11.5px] font-semibold text-white/90 mb-2">
                  <span>中国大陆学签批签率（境外口径）</span>
                  <span className="text-[#f5c400] font-extrabold num-tnum">{GRANT_RATE_STATS.byCountry[0].rate}%</span>
                </div>
                <div className="space-y-2 text-[11.5px]">
                  {GRANT_RATE_STATS.bySector.map((s) => (
                    <div key={s.name} className="space-y-1">
                      <div className="flex justify-between">
                        <span className="text-white/85">{s.name}</span>
                        <span className="font-bold num-tnum">{s.rate}%</span>
                      </div>
                      <div className="h-1.5 rounded-full bg-white/20 overflow-hidden">
                        <div className="h-full rounded-full bg-[#f5c400]" style={{ width: `${s.rate}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Bento 2: Orbiting Dual-Mascot Mentor Network */}
            <div className="bento-card lg:col-span-4 rounded-[26px] bg-[#f6faff] border border-[#dce9f6] p-7 flex flex-col justify-between">
              <div>
                <div className="text-[12px] font-bold text-[#087ff5]">双品牌严选师资库</div>
                <div className="mt-2.5 text-[34px] sm:text-[38px] font-extrabold text-[#101828] num-tnum leading-none">
                  12 位硕博 + 6 位申诉
                </div>
                <p className="mt-2 text-[13.5px] text-[#475467]">
                  金边斑马理工/设计/申诉专家 × 蓝边考拉商科/金融/法学/护理导师。
                </p>
              </div>
              <div className="my-5 flex items-center justify-center">
                <div className="relative w-44 h-44 flex items-center justify-center">
                  <div className="orbit-ring absolute inset-0 rounded-full border-2 border-dashed border-[#087ff5]/25">
                    {ORBIT_NODES.map((node, idx) => (
                      <div
                        key={idx}
                        className={`orbit-item absolute ${node.pos} w-11 h-11 rounded-full bg-white p-0.5 shadow-sm ring-2 ${node.ring}`}
                      >
                        <img src={node.img} alt="导师卡通头像" className="w-full h-full rounded-full object-cover" />
                      </div>
                    ))}
                  </div>
                  <div className="w-20 h-20 rounded-full bg-[#087ff5] text-white flex flex-col items-center justify-center shadow-md">
                    <span className="text-[15px] font-extrabold leading-none">1V1</span>
                    <span className="text-[10px] text-[#f5c400] font-bold mt-1">同科匹配</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Bento 3: NOSC Cap & Priority Providers */}
            <div className="bento-card lg:col-span-3 rounded-[26px] bg-[#0d1f3c] text-white p-7 flex flex-col justify-between">
              <div>
                <div className="text-[12px] font-bold text-[#f5c400]">国际生配额监控（NOSC）</div>
                <div className="mt-2.5 text-[34px] font-extrabold num-tnum leading-none">
                  {NOSC_STATUS.providers.total} 所机构
                </div>
                <p className="mt-2 text-[13px] text-slate-300 leading-relaxed">
                  PRISMS 实时优先级：P1 优先 {NOSC_STATUS.providers.p1} 所 / P2 常规 {NOSC_STATUS.providers.p2} 所 / P3 放缓 {NOSC_STATUS.providers.p3} 所。
                </p>
              </div>
              <div className="mt-5 space-y-3 text-[12px]">
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-slate-300">高等教育额度已用</span>
                    <span className="font-bold text-[#f5c400] num-tnum">{NOSC_STATUS.he.pct}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-white/15 overflow-hidden">
                    <div className="h-full bg-[#087ff5] rounded-full" style={{ width: `${NOSC_STATUS.he.pct}%` }} />
                  </div>
                  <div className="text-[11px] text-slate-400 mt-1 num-tnum">{NOSC_STATUS.he.used} / {NOSC_STATUS.he.cap}</div>
                </div>
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-slate-300">VET 职教额度估算</span>
                    <span className="font-bold text-[#f5c400] num-tnum">{NOSC_STATUS.vet.pct}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-white/15 overflow-hidden">
                    <div className="h-full bg-[#f5c400] rounded-full" style={{ width: `${NOSC_STATUS.vet.pct}%` }} />
                  </div>
                  <div className="text-[11px] text-slate-400 mt-1 num-tnum">{NOSC_STATUS.vet.used} / {NOSC_STATUS.vet.cap}</div>
                </div>
              </div>
            </div>

            {/* Bento 4: Semester Heatmap */}
            <div className="bento-card lg:col-span-4 rounded-[26px] bg-white border border-[#dce9f6] p-7 flex flex-col justify-between">
              <div>
                <div className="text-[12px] font-bold text-[#087ff5]">全学期 DDL 节奏管控</div>
                <h3 className="mt-2 text-[21px] font-extrabold text-[#101828]">12 个月校历节点预警</h3>
                <p className="mt-1.5 text-[13.5px] text-[#475467]">标出 Census Date、期中论文、Final 冲刺与 SC 申请窗口。</p>
              </div>
              <div className="mt-5 p-4 rounded-xl bg-[#f6faff] border border-[#e3eefb]">
                <div className="space-y-2">
                  {HEATMAP_WEEKS.map((row, rIdx) => (
                    <div key={rIdx} className="grid grid-cols-7 gap-2">
                      {row.map((lvl, cIdx) => (
                        <div
                          key={cIdx}
                          className={`h-6 rounded-md ${
                            lvl === 1 ? 'bg-[#dceeff]' : lvl === 2 ? 'bg-[#7dc0ff]' : lvl === 3 ? 'bg-[#087ff5]' : 'bg-[#f5c400]'
                          }`}
                        />
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Bento 5: 3-Step Appeal Stack */}
            <div className="bento-card lg:col-span-4 rounded-[26px] bg-gradient-to-br from-[#087ff5] to-[#0462ca] text-white p-7 flex flex-col justify-between">
              <div>
                <div className="text-[12px] font-bold text-[#f5c400]">6V1 学术申诉护航</div>
                <h3 className="mt-2 text-[21px] font-extrabold">三步抢占黄金申诉窗口</h3>
                <p className="mt-1.5 text-[13.5px] text-white/85">覆盖挂科、学术不端听证、撤课与 Show Cause。</p>
              </div>
              <div className="mt-5 space-y-2">
                {[
                  { n: '01', t: '锁定院校 Policy 条款与截止红线' },
                  { n: '02', t: '梳理合规证据链 + 同科导师审核' },
                  { n: '03', t: '英文文书双审 + 听证模拟 + CoE 联动' },
                ].map((s) => (
                  <div key={s.n} className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl bg-white/14">
                    <span className="w-6 h-6 rounded-md bg-[#f5c400] text-[#101828] text-[11px] font-extrabold flex items-center justify-center shrink-0">
                      {s.n}
                    </span>
                    <span className="text-[12.5px] font-semibold">{s.t}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Bento 6: 98% Satisfaction Semi-Circular Gauge */}
            <div className="bento-card lg:col-span-4 rounded-[26px] bg-white border border-[#dce9f6] p-7 flex flex-col justify-between">
              <div>
                <div className="text-[12px] font-bold text-[#087ff5]">透明服务与口碑交付</div>
                <h3 className="mt-2 text-[21px] font-extrabold text-[#101828]">每一步进度清晰可见</h3>
              </div>
              <div className="mt-3 flex flex-col items-center">
                <svg viewBox="0 0 220 118" className="w-48 h-26">
                  <path d="M 20 105 A 90 90 0 0 1 200 105" fill="none" stroke="#eaf5ff" strokeWidth="16" strokeLinecap="round" />
                  <path d="M 20 105 A 90 90 0 0 1 196 86" fill="none" stroke="url(#gaugeGrad)" strokeWidth="16" strokeLinecap="round" />
                  <defs>
                    <linearGradient id="gaugeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#087ff5" />
                      <stop offset="100%" stopColor="#f5c400" />
                    </linearGradient>
                  </defs>
                  <text x="110" y="88" textAnchor="middle" className="fill-[#101828] font-extrabold text-[34px] num-tnum">98%</text>
                  <text x="110" y="108" textAnchor="middle" className="fill-[#64748b] font-bold text-[11px]">学员课业与咨询满意度</text>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          4. GLOBAL 11 COUNTRIES & REGIONS COVERAGE
         ========================================================= */}
      <section id="home-global" className="scroll-mt-20 py-16 bg-[#f6faff] blue-grid border-y border-[#dce9f6]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <div className="text-[12px] font-bold text-[#087ff5] tracking-wider mb-1.5">
                全球服务版图 · 11 个国家与地区
              </div>
              <h2 className="text-[28px] sm:text-[36px] font-extrabold text-[#101828]">
                主力深耕澳新，同步覆盖<span className="text-[#087ff5]">全球主流英语高校</span>
              </h2>
            </div>
            <button
              type="button"
              onClick={() => go('country')}
              className="inline-flex items-center gap-1.5 text-[14px] font-bold text-[#087ff5] hover:underline cursor-pointer"
            >
              <span>查看澳新评分标准与 12 个月校历</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
            {GLOBAL_11_REGIONS.map((reg) => (
              <button
                key={reg.key}
                type="button"
                onClick={() => (reg.active ? go('country') : onOpenChat('tutoring'))}
                className={`text-left p-4 rounded-2xl border transition-all cursor-pointer ${
                  reg.active
                    ? 'bg-white border-[#087ff5] shadow-xs hover:shadow-md'
                    : 'bg-white/85 border-[#dce9f6] hover:border-[#087ff5]'
                }`}
              >
                <div className="flex items-center justify-between gap-1 mb-1.5">
                  <Globe className={`w-4 h-4 ${reg.active ? 'text-[#087ff5]' : 'text-[#94a3b8]'}`} />
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      reg.active ? 'bg-[#087ff5] text-white' : 'bg-[#f1f5f9] text-[#475467]'
                    }`}
                  >
                    {reg.badge}
                  </span>
                </div>
                <div className="text-[15px] font-extrabold text-[#101828]">{reg.name}</div>
                <div className="text-[11px] text-[#64748b] mt-0.5">{reg.en}</div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          5. ACADEMIC SUPPORT 4-TAB GALLERY + UNIVERSITY DUAL MARQUEE
         ========================================================= */}
      <section className="py-18 sm:py-22 bg-white">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="text-center max-w-2xl mx-auto mb-9">
            <div className="text-[12px] font-bold text-[#087ff5] tracking-wider mb-1.5">
              留学与课业全阶段支持
            </div>
            <h2 className="text-[28px] sm:text-[38px] font-extrabold text-[#101828] tracking-tight">
              四个关键阶段，<span className="text-[#087ff5]">一站无缝衔接</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
            {ACADEMIC_SUPPORT_TABS.map((tab) => {
              const active = supportTab === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setSupportTab(tab.key)}
                  className={`relative px-5 py-2.5 rounded-full text-[14px] font-bold transition-colors cursor-pointer ${
                    active ? 'text-white' : 'text-[#344054] bg-[#f6faff] border border-[#dce9f6] hover:border-[#087ff5]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="support-tab-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-[#087ff5]"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeSupport.key}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24 }}
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {activeSupport.cards.map((card, i) => (
                  <div
                    key={card.title}
                    onClick={() => go(card.view)}
                    className="scene-card group rounded-[20px] bg-white border border-[#dce9f6] hover:border-[#087ff5] overflow-hidden shadow-xs hover:shadow-lg transition-all cursor-pointer flex flex-col"
                  >
                    <div className="relative h-42 overflow-hidden bg-[#eaf5ff]">
                      <img
                        src={SCENE_THUMBS[i % SCENE_THUMBS.length]}
                        alt={card.title}
                        className="scene-card-img w-full h-full object-cover"
                      />
                      <span
                        className={`absolute top-3 left-3 px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                          card.badge.includes('斑马') || card.badge.includes('申诉')
                            ? 'bg-[#f5c400] text-[#101828]'
                            : 'bg-[#087ff5] text-white'
                        }`}
                      >
                        {card.badge}
                      </span>
                    </div>
                    <div className="p-5 flex-1 flex flex-col justify-between">
                      <div>
                        <h3 className="text-[16.5px] font-extrabold text-[#101828] group-hover:text-[#087ff5] transition-colors">
                          {card.title}
                        </h3>
                        <p className="mt-2 text-[13px] text-[#475467] leading-relaxed">{card.desc}</p>
                      </div>
                      <div className="mt-4 pt-3 border-t border-[#eef4fb] flex items-center justify-between text-[12.5px] font-bold text-[#087ff5]">
                        <span>查看详情</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Dual University Marquee */}
          <div className="mt-12 space-y-2.5 marquee-pause overflow-hidden">
            <div className="overflow-hidden">
              <div className="hmarquee-track gap-2.5">
                {[...PARTNER_UNIVERSITIES_ROW1, ...PARTNER_UNIVERSITIES_ROW1].map((uni, i) => (
                  <span key={`r1-${i}`} className="px-4 py-2 rounded-full bg-[#f6faff] border border-[#dce9f6] text-[13px] font-bold text-[#101828] whitespace-nowrap">
                    {uni}
                  </span>
                ))}
              </div>
            </div>
            <div className="overflow-hidden">
              <div className="hmarquee-track reverse gap-2.5">
                {[...PARTNER_UNIVERSITIES_ROW2, ...PARTNER_UNIVERSITIES_ROW2].map((uni, i) => (
                  <span key={`r2-${i}`} className="px-4 py-2 rounded-full bg-[#f6faff] border border-[#e3eefb] text-[13px] font-bold text-[#344054] whitespace-nowrap">
                    {uni}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          6. RECENT VISA APPROVALS & 701-CASE ARCHIVE
         ========================================================= */}
      <section id="home-cases" className="scroll-mt-20 py-16 sm:py-20 bg-[#f6faff] border-y border-[#dce9f6]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <div className="text-[12px] font-bold text-[#087ff5] tracking-wider mb-1.5">
                真实获批速递 · 公开案例参考
              </div>
              <h2 className="text-[28px] sm:text-[36px] font-extrabold text-[#101828]">
                精选签证获批案例与 <span className="text-[#087ff5] num-tnum">701 例</span>分类档案
              </h2>
            </div>
            <button
              type="button"
              onClick={() => go('visa')}
              className="inline-flex items-center gap-1.5 text-[14px] font-bold text-[#087ff5] hover:underline cursor-pointer"
            >
              <span>查看 78 类官方审理周期</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-7">
            {DETAILED_VISA_CASES.map((c) => (
              <a
                key={c.id}
                href={`#post/${c.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  onOpenArticle(c);
                }}
                className="group rounded-2xl bg-white border border-[#dce9f6] hover:border-[#087ff5] p-5 flex flex-col justify-between shadow-xs hover:shadow-md transition-all"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="px-2.5 py-0.5 rounded-md bg-[#eaf5ff] text-[#087ff5] text-[11px] font-bold">
                      {c.badge}
                    </span>
                    <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                      {c.date.slice(5)}
                    </span>
                  </div>
                  <h3 className="text-[15.5px] font-extrabold text-[#101828] group-hover:text-[#087ff5] leading-snug transition-colors">
                    {c.title}
                  </h3>
                  <p className="mt-2 text-[13px] text-[#475467] leading-relaxed line-clamp-3">
                    {c.summary}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-[#eef4fb] flex items-center justify-between text-[12px] text-[#087ff5] font-bold">
                  <span className="inline-flex items-center gap-1">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    查看获批复盘
                  </span>
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </a>
            ))}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {CASE_ARCHIVE_COUNTS.map((item) => (
              <div key={item.label} className="rounded-xl bg-white border border-[#dce9f6] px-4 py-3 text-center">
                <div className="text-[22px] font-extrabold text-[#087ff5] num-tnum">{item.count}</div>
                <div className="text-[12px] font-semibold text-[#475467] mt-0.5">{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          7. 3D FLIP MENTOR CARDS (12 Tutors + 6 Appeal Specialists)
         ========================================================= */}
      <MentorFlipSection defaultTab="tutors" onOpenChat={onOpenChat} />

      {/* =========================================================
          8. 5V1 / 6V1 EXPANDING SERVICE TEAM ACCORDION
         ========================================================= */}
      <ServiceTeamAccordion defaultMode="5v1" onOpenChat={onOpenChat} />

      {/* =========================================================
          9. TESTIMONIALS — UTOO×Zebra Watermarked WeChat + 3-Col Marquee
         ========================================================= */}
      <TestimonialsSection />

      {/* =========================================================
          10. NEWSROOM & 33 RESEARCH REPORTS (Centered Document Modal)
         ========================================================= */}
      <section id="news" className="py-18 sm:py-22 bg-[#f6faff] blue-grid border-t border-[#dce9f6]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
            <div>
              <div className="text-[12px] font-bold text-[#087ff5] tracking-wider mb-1.5">
                资讯专栏与深度政策研报库
              </div>
              <h2 className="text-[28px] sm:text-[38px] font-extrabold text-[#101828] tracking-tight">
                {newsMode === 'stories'
                  ? '精选图文故事与留学攻略'
                  : newsMode === 'reports'
                  ? '全量 33 篇政策解读与研究报告'
                  : `全量 ${ALL_PRACTICAL_GUIDES.length} 篇签证与名校实操图解攻略`}
              </h2>
              <p className="mt-2 text-[14.5px] text-[#475467]">
                点击任意文章、研报或实操攻略，直接在当前页弹出居中桌面文档框阅读（支持官方入口直达与复制链接）。
              </p>
            </div>

            <div className="inline-flex flex-wrap p-1 rounded-2xl sm:rounded-full bg-white border border-[#cce4ff] self-start gap-1">
              <button
                type="button"
                onClick={() => setNewsMode('stories')}
                className={`px-4 py-2 rounded-full text-[13px] font-bold cursor-pointer transition-all whitespace-nowrap ${
                  newsMode === 'stories' ? 'bg-[#087ff5] text-white' : 'text-[#475467]'
                }`}
              >
                精选图文 ({NEWS_ARTICLES.length})
              </button>
              <button
                type="button"
                onClick={() => setNewsMode('reports')}
                className={`px-4 py-2 rounded-full text-[13px] font-bold cursor-pointer transition-all whitespace-nowrap ${
                  newsMode === 'reports' ? 'bg-[#087ff5] text-white' : 'text-[#475467]'
                }`}
              >
                政策与研报 ({RESEARCH_REPORTS_33.length})
              </button>
              <button
                type="button"
                onClick={() => setNewsMode('guides')}
                className={`px-4 py-2 rounded-full text-[13px] font-bold cursor-pointer transition-all whitespace-nowrap ${
                  newsMode === 'guides' ? 'bg-[#087ff5] text-white' : 'text-[#475467]'
                }`}
              >
                实操图解攻略 ({ALL_PRACTICAL_GUIDES.length})
              </button>
            </div>
          </div>

          {newsMode === 'stories' ? (
            <>
              <div className="flex flex-wrap gap-2 mb-7">
                {NEWS_CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setNewsCategory(cat)}
                    className={`px-4 py-1.5 rounded-full text-[13px] font-bold transition-all cursor-pointer ${
                      newsCategory === cat
                        ? 'bg-[#087ff5] text-white'
                        : 'bg-white text-[#475467] border border-[#dce9f6] hover:border-[#087ff5]'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
                {filteredNews.map((article) => (
                  <a
                    key={article.id}
                    href={`#post/${article.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onOpenArticle(article);
                    }}
                    className="group rounded-[20px] bg-white border border-[#dce9f6] hover:border-[#087ff5] overflow-hidden shadow-xs hover:shadow-lg transition-all cursor-pointer flex flex-col"
                  >
                    <div className="relative aspect-[16/10] overflow-hidden bg-[#eaf5ff]">
                      <img
                        src={article.cover}
                        alt={article.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                      <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-white/95 text-[#087ff5]">
                        {article.category}
                      </span>
                    </div>
                    <div className="p-5 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between text-[11.5px] font-semibold text-[#64748b] mb-2">
                          <span>{article.date}</span>
                          <span className="inline-flex items-center gap-1">
                            <Clock className="w-3 h-3 text-[#087ff5]" />
                            {article.readTime}
                          </span>
                        </div>
                        <h3 className="text-[15.5px] font-extrabold text-[#101828] group-hover:text-[#087ff5] leading-snug line-clamp-2">
                          {article.title}
                        </h3>
                        <p className="mt-2 text-[13px] text-[#475467] leading-relaxed line-clamp-3">
                          {article.summary}
                        </p>
                      </div>
                      <div className="mt-4 pt-3 border-t border-[#eef4fb] flex items-center justify-between text-[12.5px] font-bold text-[#087ff5]">
                        <span>打开文档阅读</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            </>
          ) : newsMode === 'reports' ? (
            <>
              <div className="flex flex-wrap gap-2 mb-6">
                {['全部', '研究报告', '政策解读'].map((f) => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setReportFilter(f)}
                    className={`px-4 py-1.5 rounded-full text-[13px] font-bold cursor-pointer ${
                      reportFilter === f
                        ? 'bg-[#087ff5] text-white'
                        : 'bg-white text-[#475467] border border-[#dce9f6]'
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredReports.map((rep) => (
                  <a
                    key={rep.id}
                    href={`#post/${rep.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onOpenArticle({ ...rep, cover: ASSETS.newsCoverAus });
                    }}
                    className="group rounded-2xl bg-white border border-[#dce9f6] hover:border-[#087ff5] p-5 cursor-pointer flex flex-col justify-between transition-all hover:shadow-md"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2.5">
                        <span className="font-mono text-[11px] font-bold px-2 py-0.5 rounded bg-[#eaf5ff] text-[#087ff5]">
                          {rep.code}
                        </span>
                        <span className="text-[11.5px] text-[#64748b] font-semibold">{rep.date}</span>
                      </div>
                      <h3 className="text-[15.5px] font-extrabold text-[#101828] group-hover:text-[#087ff5] leading-snug">
                        {rep.title}
                      </h3>
                      <p className="mt-2 text-[13px] text-[#475467] leading-relaxed line-clamp-2">
                        {rep.summary}
                      </p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-[#eef4fb] flex items-center justify-between text-[12px] font-bold text-[#087ff5]">
                      <span className="inline-flex items-center gap-1">
                        <FileText className="w-3.5 h-3.5" />
                        {rep.type} · 弹窗阅读
                      </span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </a>
                ))}
              </div>
            </>
          ) : (
            <>
              <div className="flex flex-wrap gap-2 mb-6">
                {[
                  { key: 'all', label: `全部 (${ALL_PRACTICAL_GUIDES.length})` },
                  { key: 'visa', label: `签证与体检 (${VISA_PRACTICAL_GUIDES.length})` },
                  { key: 'school', label: `名校选课与校务 (${SCHOOL_PRACTICAL_GUIDES.length})` },
                ].map((f) => (
                  <button
                    key={f.key}
                    type="button"
                    onClick={() => setGuideFilter(f.key)}
                    className={`px-4 py-1.5 rounded-full text-[13px] font-bold cursor-pointer ${
                      guideFilter === f.key
                        ? 'bg-[#087ff5] text-white'
                        : 'bg-white text-[#475467] border border-[#dce9f6]'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredGuides.map((g) => (
                  <a
                    key={g.id}
                    href={`#post/${g.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onOpenArticle(g);
                    }}
                    className="group rounded-2xl bg-white border border-[#dce9f6] hover:border-[#087ff5] p-5 cursor-pointer flex flex-col justify-between transition-all hover:shadow-md"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2.5">
                        <span
                          className={`font-mono text-[11px] font-bold px-2.5 py-0.5 rounded-md ${
                            g.group === 'visa'
                              ? 'bg-[#eaf5ff] text-[#087ff5]'
                              : 'bg-[#fff8d6] text-[#8a6500]'
                          }`}
                        >
                          {g.badge}
                        </span>
                        <span className="text-[11.5px] text-[#64748b] font-semibold">
                          {g.sections.length} 步教程
                        </span>
                      </div>
                      <h3 className="text-[15.5px] font-extrabold text-[#101828] group-hover:text-[#087ff5] leading-snug">
                        {g.title}
                      </h3>
                      <p className="mt-2 text-[13px] text-[#475467] leading-relaxed line-clamp-2">
                        {g.summary}
                      </p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-[#eef4fb] flex items-center justify-between text-[12px] font-bold text-[#087ff5]">
                      <span className="inline-flex items-center gap-1">
                        <FileText className="w-3.5 h-3.5" />
                        点击打开图文步骤
                      </span>
                      <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </div>
                  </a>
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      {/* =========================================================
          11. BOTTOM CONVERSION BANNER — 4 Official WeChat Advisors
         ========================================================= */}
      <section className="py-16 bg-white">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="rounded-[28px] bg-gradient-to-br from-[#087ff5] to-[#062e63] text-white p-8 sm:p-11 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5">
              <h2 className="text-[28px] sm:text-[34px] font-extrabold leading-tight">
                预约 1 对 1 免费初步评估
              </h2>
              <p className="mt-3 text-[15px] text-white/85 leading-relaxed">
                无需注册账号或填写冗长表单，一键复制对应顾问微信号，备注您的学校与需求即可快速对接。
              </p>
              <button
                type="button"
                onClick={() => onOpenChat('study')}
                className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#f5c400] hover:bg-[#ffcf1a] text-[#101828] font-extrabold text-[14px] cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" />
                <span>打开微信顾问分流窗口</span>
              </button>
            </div>
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {ADVISOR_LIST.map((adv) => {
                const isGold = adv.accent === 'gold';
                const copied = copiedWechat === adv.wechat;
                return (
                  <div
                    key={adv.key}
                    className="rounded-2xl bg-white/12 border border-white/18 p-4 flex flex-col justify-between gap-2.5"
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={adv.avatar}
                        alt={adv.role}
                        className={`w-11 h-11 rounded-full object-cover shrink-0 ring-2 ${
                          isGold ? 'ring-[#f5c400]' : 'ring-[#7cc4ff]'
                        }`}
                      />
                      <div className="min-w-0">
                        <div className="text-[11px] font-bold text-[#f5c400]">{adv.brand}</div>
                        <div className="text-[14.5px] font-extrabold text-white truncate">{adv.role}</div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between gap-2 pt-2 border-t border-white/15">
                      <span className="text-[13px] font-mono font-bold text-white">{adv.wechat}</span>
                      <button
                        type="button"
                        onClick={() => copyWechat(adv.wechat)}
                        className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-[11.5px] font-bold bg-white text-[#101828] hover:bg-[#f5c400] transition-colors cursor-pointer"
                      >
                        {copied ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                        <span>{copied ? '已复制' : '复制微信'}</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
