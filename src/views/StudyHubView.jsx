import React, { useState, useMemo, useEffect } from 'react';
import {
  Search,
  GraduationCap,
  Award,
  Wrench,
  BookOpen,
  ArrowRightLeft,
  MessageCircle,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
  FileCheck,
  Filter,
  ArrowUpRight,
} from 'lucide-react';
import {
  SUBJECT_CATEGORIES,
  FEATURED_COURSES,
  RPL_INDUSTRY_LIST,
  RPL_COURSES,
  SHORT_COURSES,
  AQF_LEVELS,
  QS_2027_AU,
} from '../data/ausStudyVisaData';
import {
  JOB_CERT_PROFILES,
  TRANSFER_7_STAGES,
  RPL_FAQS,
  TRANSFER_FAQS,
  ASSESSING_AUTHORITIES,
  PUBLIC_SERVICE_FEES,
} from '../data/ausDeepData';
import { SCHOOL_PRACTICAL_GUIDES } from '../data/practicalGuidesData';

const STUDY_TABS = [
  { key: 'courses', label: 'CRICOS 精选选校', badge: '24,600+ 库' },
  { key: 'rpl', label: 'RPL 经验换证', badge: '140 项全目录' },
  { key: 'short', label: '澳洲上岗小课程', badge: '18 项证书' },
  { key: 'rankings', label: '2027 QS & AQF', badge: '澳校/学历' },
  { key: 'transfer', label: '转学 · 平行加读 · 校务', badge: '12月新政' },
  { key: 'guides', label: '名校选课 · 延期 · 退费攻略', badge: `${SCHOOL_PRACTICAL_GUIDES.length} 篇图文` },
];

export function StudyHubView({ navRequest, onOpenChat, onOpenArticle }) {
  const [activeTab, setActiveTab] = useState(
    navRequest?.view === 'study' && navRequest?.tab ? navRequest.tab : 'courses'
  );
  const [schoolGuideQuery, setSchoolGuideQuery] = useState('');

  useEffect(() => {
    if (navRequest?.view === 'study' && navRequest?.tab) {
      setActiveTab(navRequest.tab);
    }
  }, [navRequest]);

  // CRICOS Filter States
  const [courseQuery, setCourseQuery] = useState('');
  const [courseLevel, setCourseLevel] = useState('全部');
  const [courseCity, setCourseCity] = useState('全部');
  const [courseSubject, setCourseSubject] = useState('全部');
  const [onlyG8, setOnlyG8] = useState(false);

  // RPL Filter States
  const [rplIndustry, setRplIndustry] = useState('全部行业');
  const [rplQuery, setRplQuery] = useState('');

  // Short Courses Filter State
  const [shortCat, setShortCat] = useState('全部');

  const filteredCourses = useMemo(() => {
    const q = courseQuery.trim().toLowerCase();
    return FEATURED_COURSES.filter((c) => {
      if (courseLevel !== '全部' && c.level !== courseLevel) return false;
      if (courseCity !== '全部' && !c.city.includes(courseCity)) return false;
      if (courseSubject !== '全部' && c.subject !== courseSubject) return false;
      if (onlyG8 && !c.g8) return false;
      if (q) {
        const hay = `${c.code} ${c.name} ${c.en} ${c.school} ${c.city} ${c.subject}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [courseQuery, courseLevel, courseCity, courseSubject, onlyG8]);

  const filteredRpl = useMemo(() => {
    const q = rplQuery.trim().toLowerCase();
    return RPL_COURSES.filter((r) => {
      if (rplIndustry !== '全部行业' && r.industry !== rplIndustry) return false;
      if (q) {
        const hay = `${r.code} ${r.name} ${r.industry}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [rplIndustry, rplQuery]);

  const shortCategories = useMemo(
    () => ['全部', ...Array.from(new Set(SHORT_COURSES.map((s) => s.category)))],
    []
  );

  const filteredShort = useMemo(
    () => (shortCat === '全部' ? SHORT_COURSES : SHORT_COURSES.filter((s) => s.category === shortCat)),
    [shortCat]
  );

  return (
    <div className="pt-[78px] bg-white min-h-screen">
      {/* Top Blueprint Header */}
      <section className="py-12 sm:py-16 bg-[#f6faff] blue-grid border-b border-[#dce9f6]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#cce4ff] mb-4">
                <GraduationCap className="w-4 h-4 text-[#087ff5]" />
                <span className="text-[11.5px] font-extrabold tracking-[0.22em] uppercase text-[#087ff5]">
                  UTOO AUSTRALIA STUDY & RPL HUB
                </span>
              </div>
              <h1 className="text-[32px] sm:text-[44px] font-extrabold text-[#101828] tracking-tight leading-tight">
                澳洲选校、RPL 经验换证与<span className="text-[#087ff5]">平行加读中枢</span>
              </h1>
              <p className="mt-3 text-[15.5px] text-[#475467] max-w-2xl leading-relaxed">
                汇聚 24,600+ CRICOS 课程结构与精选专业、全量 140 项澳洲 RPL 职业资格认证、18 项高薪上岗小课程、2027 QS 澳校排名及 12 个月转学合规攻略。
              </p>
            </div>
            <button
              type="button"
              onClick={() => onOpenChat('study')}
              className="shrink-0 inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-gradient-to-r from-[#087ff5] to-[#0462ca] text-white font-extrabold text-[14.5px] shadow-[0_12px_30px_rgba(8,127,245,0.28)] hover:-translate-y-0.5 transition-all cursor-pointer"
            >
              <MessageCircle className="w-4 h-4 text-[#f5c400]" />
              <span>留学顾问微信：every008899</span>
            </button>
          </div>

          {/* Sub-Navigation Pills */}
          <div className="mt-8 flex flex-wrap gap-2">
            {STUDY_TABS.map((t) => {
              const active = activeTab === t.key;
              return (
                <button
                  key={t.key}
                  type="button"
                  onClick={() => setActiveTab(t.key)}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-[13.5px] font-bold transition-all cursor-pointer ${
                    active
                      ? 'bg-[#087ff5] text-white shadow-md'
                      : 'bg-white text-[#344054] border border-[#dce9f6] hover:border-[#087ff5]'
                  }`}
                >
                  <span>{t.label}</span>
                  <span
                    className={`text-[10.5px] px-2 py-0.5 rounded-full font-extrabold ${
                      active ? 'bg-[#f5c400] text-[#101828]' : 'bg-[#eaf5ff] text-[#087ff5]'
                    }`}
                  >
                    {t.badge}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 py-12">
        {/* =====================================================
            TAB 1: CRICOS COURSES + 66 SUBJECT CATEGORIES
           ===================================================== */}
        {activeTab === 'courses' && (
          <div className="space-y-10">
            {/* Search & Filters */}
            <div className="rounded-[24px] bg-[#f6faff] border border-[#dce9f6] p-5 sm:p-6 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
                <div className="md:col-span-5 relative">
                  <Search className="w-4 h-4 text-[#64748b] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={courseQuery}
                    onChange={(e) => setCourseQuery(e.target.value)}
                    placeholder="搜索课程代码、学校、专业中英文（如 墨尔本 / 护理 / 002167E）"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-[#dce9f6] focus:border-[#087ff5] focus:outline-none text-[14px]"
                  />
                </div>
                <select
                  value={courseLevel}
                  onChange={(e) => setCourseLevel(e.target.value)}
                  className="md:col-span-2 px-3 py-2.5 rounded-xl bg-white border border-[#dce9f6] text-[13.5px] font-semibold text-[#101828]"
                >
                  {['全部', '本科', '研究生', '专科/VET', '语言/其他'].map((v) => (
                    <option key={v} value={v}>学历：{v}</option>
                  ))}
                </select>
                <select
                  value={courseCity}
                  onChange={(e) => setCourseCity(e.target.value)}
                  className="md:col-span-2 px-3 py-2.5 rounded-xl bg-white border border-[#dce9f6] text-[13.5px] font-semibold text-[#101828]"
                >
                  {['全部', '悉尼', '墨尔本', '布里斯班', '堪培拉', '阿德莱德'].map((v) => (
                    <option key={v} value={v}>城市：{v}</option>
                  ))}
                </select>
                <select
                  value={courseSubject}
                  onChange={(e) => setCourseSubject(e.target.value)}
                  className="md:col-span-3 px-3 py-2.5 rounded-xl bg-white border border-[#dce9f6] text-[13.5px] font-semibold text-[#101828]"
                >
                  <option value="全部">学科大类：全部（6大类66方向）</option>
                  {SUBJECT_CATEGORIES.map((s) => (
                    <option key={s.group} value={s.group}>{s.group}</option>
                  ))}
                </select>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <label className="inline-flex items-center gap-2 text-[13.5px] font-bold text-[#101828] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={onlyG8}
                    onChange={(e) => setOnlyG8(e.target.checked)}
                    className="w-4 h-4 accent-[#087ff5]"
                  />
                  <span>仅看澳洲八大（Group of Eight）</span>
                </label>
                <span className="text-[13px] font-semibold text-[#475467]">
                  当前匹配 <strong className="text-[#087ff5] num-tnum">{filteredCourses.length}</strong> 门代表课程（全库支持顾问人工检索 24,600+ CRICOS 注册课程）
                </span>
              </div>
            </div>

            {/* Course Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredCourses.map((c) => (
                <div
                  key={c.code}
                  className="rounded-[22px] bg-white border border-[#dce9f6] hover:border-[#087ff5] p-5 shadow-[0_8px_24px_rgba(8,52,112,0.05)] hover:shadow-[0_16px_38px_rgba(8,127,245,0.12)] transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="px-2.5 py-0.5 rounded-md bg-[#eaf5ff] text-[#087ff5] font-mono text-[11.5px] font-extrabold">
                        CRICOS {c.code}
                      </span>
                      <div className="flex items-center gap-1.5">
                        {c.g8 && (
                          <span className="px-2 py-0.5 rounded-full bg-[#f5c400] text-[#101828] text-[10.5px] font-extrabold">
                            澳洲八大
                          </span>
                        )}
                        <span className="px-2 py-0.5 rounded-full bg-[#f1f5f9] text-[#475467] text-[10.5px] font-bold">
                          审理 {c.priority}
                        </span>
                      </div>
                    </div>
                    <h3 className="text-[17px] font-extrabold text-[#101828] leading-snug">{c.name}</h3>
                    <div className="text-[12px] text-[#64748b] mt-0.5">{c.en}</div>
                    <div className="mt-3 flex flex-wrap gap-1.5 text-[12px] font-semibold">
                      <span className="px-2.5 py-1 rounded-lg bg-[#f6faff] text-[#062e63]">{c.school}</span>
                      <span className="px-2.5 py-1 rounded-lg bg-[#f6faff] text-[#475467]">{c.city}</span>
                      <span className="px-2.5 py-1 rounded-lg bg-[#f6faff] text-[#475467]">{c.level}</span>
                    </div>
                  </div>

                  <div className="mt-4 pt-4 border-t border-[#eef4fb] flex items-end justify-between gap-3">
                    <div>
                      <div className="text-[11px] text-[#64748b]">参考年学费 / 学制 / 雅思</div>
                      <div className="text-[18px] font-extrabold text-[#087ff5] num-tnum">
                        A${c.fee.toLocaleString()}
                        <span className="text-[12px] text-[#475467] font-semibold ml-1.5">
                          · {c.duration}
                        </span>
                      </div>
                      <div className="text-[11.5px] text-[#64748b]">语言参考：{c.ielts}</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => onOpenChat('study')}
                      className="px-3.5 py-2 rounded-xl bg-[#101828] hover:bg-[#087ff5] text-white text-[12px] font-bold transition-colors cursor-pointer shrink-0"
                    >
                      免费评估
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* 66 Subject Categories Map */}
            <div className="rounded-[26px] bg-[#f6faff] border border-[#dce9f6] p-6 sm:p-8">
              <h2 className="text-[20px] font-extrabold text-[#101828] mb-1">
                6 大热门学科方向 · 66 个细分专业一键筛选
              </h2>
              <p className="text-[13.5px] text-[#475467] mb-5">
                点击任意学科方向，快速筛选对应课程或咨询顾问获取完整 CRICOS 院校清单与免申请费政策。
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {SUBJECT_CATEGORIES.map((cat) => (
                  <div key={cat.group} className="rounded-2xl bg-white border border-[#e3eefb] p-4">
                    <button
                      type="button"
                      onClick={() => setCourseSubject(cat.group)}
                      className="text-[14.5px] font-extrabold text-[#087ff5] hover:underline cursor-pointer mb-2.5 block"
                    >
                      {cat.group} ({cat.items.length})
                    </button>
                    <div className="flex flex-wrap gap-1.5">
                      {cat.items.map((item) => (
                        <button
                          key={item}
                          type="button"
                          onClick={() => {
                            setCourseSubject('全部');
                            setCourseQuery(item.split(' ')[0]);
                          }}
                          className="px-2.5 py-1 rounded-lg bg-[#f6faff] hover:bg-[#087ff5] text-[#344054] hover:text-white text-[12px] font-semibold transition-colors cursor-pointer"
                        >
                          {item}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* =====================================================
            TAB 2: COMPLETE 140 RPL QUALIFICATIONS LIVE SEARCH
           ===================================================== */}
        {activeTab === 'rpl' && (
          <div className="space-y-8">
            {/* RPL Intro Banner */}
            <div className="rounded-[26px] bg-gradient-to-br from-[#087ff5] to-[#062e63] text-white p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-8">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#f5c400] text-[#101828] text-[11.5px] font-extrabold mb-3">
                  <Award className="w-3.5 h-3.5" />
                  Recognition of Prior Learning · 全澳 140 项正规 RTO 认证目录
                </span>
                <h2 className="text-[24px] sm:text-[30px] font-extrabold">
                  工作经验直换全澳认可学历证书（无需重复上课）
                </h2>
                <p className="mt-2 text-[14.5px] text-white/85 leading-relaxed">
                  只要具备相关行业实操经验（海内外皆可评估），通过整理证明材料提交澳洲正规 RTO 评估审核，通常 2–4 周获发全澳认可的 AQF 证书，成绩与资质可在官方 USI 系统核验。适合求职加薪、建筑/技工执照申请及职业评估铺垫。
                </p>
              </div>
              <div className="lg:col-span-4 rounded-2xl bg-white/12 border border-white/20 p-4 space-y-2 text-[13px]">
                <div className="font-extrabold text-[#f5c400]">RPL 5 步透明流程</div>
                <div>1. 核对目标证书代码与经验年限</div>
                <div>2. 整理工作照/视频/雇主证明证据包</div>
                <div>3. 对接合规 RTO 评估官审核</div>
                <div>4. 获批签发全澳正规学历证书</div>
                <div>5. USI 官方记录实时查验真伪</div>
              </div>
            </div>

            {/* Industry Filter & Live Search */}
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
                <div className="relative flex-1 max-w-lg">
                  <Search className="w-4 h-4 text-[#64748b] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={rplQuery}
                    onChange={(e) => setRplQuery(e.target.value)}
                    placeholder="输入证书代码或中文名（如 SIT30821 / 木工 / 护理 / 汽修 / BSB50120）"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#f6faff] border border-[#dce9f6] focus:border-[#087ff5] focus:bg-white focus:outline-none text-[14px]"
                  />
                </div>
                <div className="text-[13.5px] font-bold text-[#475467]">
                  共检索到 <span className="text-[#087ff5] text-[17px] num-tnum">{filteredRpl.length}</span> / {RPL_COURSES.length} 项 RPL 资格证书
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {RPL_INDUSTRY_LIST.map((ind) => {
                  const active = rplIndustry === ind;
                  return (
                    <button
                      key={ind}
                      type="button"
                      onClick={() => setRplIndustry(ind)}
                      className={`px-3.5 py-1.5 rounded-full text-[12.5px] font-bold transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#087ff5] text-white'
                          : 'bg-[#f6faff] text-[#475467] border border-[#dce9f6] hover:border-[#087ff5]'
                      }`}
                    >
                      {ind}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 140 RPL Table / Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {filteredRpl.map((r) => (
                <div
                  key={r.code}
                  className="rounded-2xl bg-white border border-[#dce9f6] hover:border-[#087ff5] p-4 flex items-center justify-between gap-3 transition-all"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-mono text-[12px] font-extrabold text-[#087ff5] bg-[#eaf5ff] px-2 py-0.5 rounded">
                        {r.code}
                      </span>
                      <span className="text-[11px] font-semibold text-[#64748b]">{r.industry}</span>
                      {r.fastTrack && (
                        <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-[#f5c400] text-[#101828]">
                          热门极速
                        </span>
                      )}
                    </div>
                    <div className="text-[14.5px] font-extrabold text-[#101828] truncate" title={r.name}>
                      {r.name}
                    </div>
                    <div className="text-[12px] text-[#64748b] mt-0.5">
                      参考评估费：<strong className="text-[#101828] num-tnum">A${r.estPrice.toLocaleString()} 起</strong>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenChat('study')}
                    className="shrink-0 px-3 py-1.5 rounded-xl bg-[#f6faff] hover:bg-[#087ff5] text-[#087ff5] hover:text-white text-[12px] font-bold border border-[#dce9f6] transition-colors cursor-pointer"
                  >
                    评估资格
                  </button>
                </div>
              ))}
            </div>

            {/* RPL Core FAQs & ASQA Compliance Transparency */}
            <div className="rounded-[24px] bg-[#f6faff] border border-[#dce9f6] p-6 sm:p-8 space-y-5">
              <div>
                <h3 className="text-[20px] font-extrabold text-[#101828]">RPL 经验认证常见问答（含 ASQA 监管合规提示）</h3>
                <p className="text-[13.5px] text-[#475467] mt-1">
                  公开数据统计自 2017 年来 ASQA 累计作出 28 起批量撤证决定（涉及 25 家 RTO，近两年占 18 起）。我们严格筛选 <span className="font-mono font-bold">training.gov.au</span> 合规发证机构。
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {RPL_FAQS.map((f) => (
                  <div key={f.q} className="rounded-2xl bg-white border border-[#e3eefb] p-4">
                    <div className="text-[14px] font-extrabold text-[#062e63]">{f.q}</div>
                    <p className="mt-1.5 text-[13px] text-[#475467] leading-relaxed">{f.a}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* =====================================================
            TAB 3: 18 AUSTRALIAN SHORT COURSES
           ===================================================== */}
        {activeTab === 'short' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-[24px] font-extrabold text-[#101828]">
                  澳洲 18 项高薪兼职与上岗速成小课程
                </h2>
                <p className="text-[14px] text-[#475467] mt-1">
                  1–2 天快速拿证，涵盖建筑白卡、叉车 LF/LO、咖啡师、食品安全、急救 CPR、安保与护工发药证。
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {shortCategories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setShortCat(cat)}
                    className={`px-3.5 py-1.5 rounded-full text-[12.5px] font-bold cursor-pointer ${
                      shortCat === cat
                        ? 'bg-[#087ff5] text-white'
                        : 'bg-[#f6faff] text-[#475467] border border-[#dce9f6]'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredShort.map((s) => (
                <div
                  key={s.code}
                  className="rounded-[22px] bg-white border border-[#dce9f6] hover:border-[#087ff5] p-5 flex flex-col justify-between shadow-xs"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2.5">
                      <span className="font-mono text-[11.5px] font-extrabold text-[#087ff5] bg-[#eaf5ff] px-2.5 py-0.5 rounded-md">
                        {s.code}
                      </span>
                      <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#fff8d6] text-[#8a6500]">
                        {s.days}
                      </span>
                    </div>
                    <h3 className="text-[16.5px] font-extrabold text-[#101828]">{s.name}</h3>
                    <p className="mt-1.5 text-[13px] text-[#475467]">{s.note}</p>
                  </div>
                  <div className="mt-4 pt-3.5 border-t border-[#eef4fb] flex items-center justify-between">
                    <span className="text-[17px] font-extrabold text-[#087ff5] num-tnum">{s.price}</span>
                    <button
                      type="button"
                      onClick={() => onOpenChat('study')}
                      className="px-3.5 py-1.5 rounded-xl bg-[#101828] hover:bg-[#087ff5] text-white text-[12px] font-bold cursor-pointer transition-colors"
                    >
                      预约报名
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* 12 Job Profiles with Hourly Wages & Certs */}
            <div className="pt-4 space-y-4">
              <h3 className="text-[20px] font-extrabold text-[#101828]">澳洲 12 大高薪兼职/技工岗位薪资与持证对照</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                {JOB_CERT_PROFILES.map((j) => (
                  <div key={j.job} className="rounded-2xl bg-[#f6faff] border border-[#dce9f6] p-4">
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="text-[14.5px] font-extrabold text-[#101828]">{j.job}</span>
                      <span className="text-[12.5px] font-extrabold text-[#087ff5] num-tnum whitespace-nowrap">{j.salary}</span>
                    </div>
                    <div className="text-[12.5px] text-[#344054]">必备：{j.req}</div>
                    <div className="text-[12px] text-[#64748b] mt-0.5">加分：{j.bonus}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* =====================================================
            TAB 4: 2027 QS AUSTRALIA RANKINGS + AQF 1-10
           ===================================================== */}
        {activeTab === 'rankings' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-6 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-[22px] font-extrabold text-[#101828]">
                  2027 QS 世界大学排名 · 澳洲 Top 14
                </h2>
                <span className="text-[12px] font-bold px-2.5 py-1 rounded-full bg-[#fff8d6] text-[#8a6500]">
                  八大全进前 100
                </span>
              </div>
              <div className="rounded-[24px] border border-[#dce9f6] overflow-hidden bg-white">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-[#f6faff] text-[12px] font-extrabold text-[#475467] border-b border-[#dce9f6]">
                      <th className="py-3 px-4">QS 排名</th>
                      <th className="py-3 px-4">澳洲高校</th>
                      <th className="py-3 px-4">城市</th>
                      <th className="py-3 px-4 text-right">趋势</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#eef4fb] text-[13.5px]">
                    {QS_2027_AU.map((u) => (
                      <tr key={u.en} className="hover:bg-[#f6faff]/70">
                        <td className="py-3 px-4 font-extrabold text-[#087ff5] num-tnum">#{u.rank}</td>
                        <td className="py-3 px-4">
                          <div className="font-bold text-[#101828] flex items-center gap-1.5">
                            <span>{u.name}</span>
                            {u.g8 && (
                              <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#f5c400] text-[#101828] font-extrabold">
                                G8
                              </span>
                            )}
                          </div>
                          <div className="text-[11.5px] text-[#64748b]">{u.en}</div>
                        </td>
                        <td className="py-3 px-4 text-[#475467]">{u.city}</td>
                        <td className="py-3 px-4 text-right font-bold">
                          <span
                            className={
                              u.change.startsWith('+')
                                ? 'text-emerald-600'
                                : u.change.startsWith('-')
                                ? 'text-amber-600'
                                : 'text-[#64748b]'
                            }
                          >
                            {u.change}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-[22px] font-extrabold text-[#101828]">
                  澳洲学历框架 AQF 1–10 级对照表
                </h2>
                <span className="text-[12px] font-bold px-2.5 py-1 rounded-full bg-[#eaf5ff] text-[#087ff5]">
                  影响续签豁免层级
                </span>
              </div>
              <div className="space-y-2.5">
                {AQF_LEVELS.map((a) => (
                  <div
                    key={a.level}
                    className="rounded-2xl bg-[#f6faff] border border-[#dce9f6] p-4 flex items-center justify-between gap-4"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="px-2.5 py-0.5 rounded-md bg-[#087ff5] text-white text-[11px] font-extrabold">
                          {a.level}
                        </span>
                        <span className="text-[14.5px] font-extrabold text-[#101828]">{a.title}</span>
                      </div>
                      <div className="text-[12.5px] text-[#475467] mt-1">{a.stage}</div>
                    </div>
                    <span className="shrink-0 text-[12.5px] font-bold text-[#062e63] bg-white px-3 py-1 rounded-full border border-[#dce9f6]">
                      {a.duration}
                    </span>
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:col-span-12 pt-4">
              <h2 className="text-[20px] font-extrabold text-[#101828] mb-4">澳洲 8 大职业评估机构认证课程库</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                {ASSESSING_AUTHORITIES.map((a) => (
                  <div key={a.code} className="rounded-2xl bg-[#f6faff] border border-[#dce9f6] p-4">
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="font-mono text-[13px] font-extrabold text-white bg-[#087ff5] px-2.5 py-0.5 rounded-md">{a.code}</span>
                      <span className="text-[11.5px] font-bold text-[#64748b]">{a.pages}</span>
                    </div>
                    <p className="text-[13px] text-[#344054] font-semibold mt-2 leading-snug">{a.name}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* =====================================================
            TAB 5: TRANSFER / PARALLEL STUDY (12-MONTH RULE) + 4 SCHOOL SERVICES
           ===================================================== */}
        {activeTab === 'transfer' && (
          <div className="space-y-10">
            <div className="rounded-[26px] bg-[#fff8e6] border border-[#f5c400]/70 p-6 flex items-start gap-3.5">
              <AlertTriangle className="w-6 h-6 text-[#b58300] shrink-0 mt-0.5" />
              <div>
                <h3 className="text-[17px] font-extrabold text-[#101828]">
                  2026–2027 转学限制期新政预警：主课前 12 个月锁定期
                </h3>
                <p className="mt-1 text-[14px] text-[#475467] leading-relaxed">
                  自 2026 年 10 月起至 2027 年 6 月 30 日，澳洲高校主课转学限制期由原 6 个月临时延长至{' '}
                  <strong className="text-[#101828]">12 个月</strong>（中小学维持 6 个月）。未满 12 个月转学或新增平行课程，必须先向原校申请并获批{' '}
                  <strong className="text-[#101828]">Release Letter（释放信）</strong>；满 12 个月后符合条件可合规评估「平行加读」，在不取消原主课与 500 学签的前提下同步修读木工/厨师/商科等高性价比课程。
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="rounded-[24px] bg-[#f6faff] border border-[#dce9f6] p-6">
                <div className="flex items-center gap-2 text-[#087ff5] font-extrabold text-[15px] mb-3">
                  <ArrowRightLeft className="w-5 h-5" />
                  <span>澳洲常规转学（Transfer）核心要点</span>
                </div>
                <ul className="space-y-2.5 text-[14px] text-[#344054]">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#087ff5] shrink-0 mt-0.5" />
                    <span>跨层级降级转读（如本科/硕士降读 VET）可能触发重新申请 500 签证及境外递交要求，切忌盲目退课。</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#087ff5] shrink-0 mt-0.5" />
                    <span>未满 12 个月需准备有说服力的学业匹配度/专业调整说明争取 Release Letter。</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#087ff5] shrink-0 mt-0.5" />
                    <span>全程衔接新旧 CoE 与 OSHC 保险，防止签证出现 Gap 触发条件 8202 违规。</span>
                  </li>
                </ul>
              </div>

              <div className="rounded-[24px] bg-[#f6faff] border border-[#dce9f6] p-6">
                <div className="flex items-center gap-2 text-[#9a7000] font-extrabold text-[15px] mb-3">
                  <Sparkles className="w-5 h-5 text-[#f5c400]" />
                  <span>平行加读（Concurrent Study）高阶玩法</span>
                </div>
                <ul className="space-y-2.5 text-[14px] text-[#344054]">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#b58300] shrink-0 mt-0.5" />
                    <span>主课读满 12 个月后，可评估在不影响现有主课学签的情况下加读技工/移民紧缺证书。</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#b58300] shrink-0 mt-0.5" />
                    <span>提前布局木工、烹饪、护理或商科等职评课程，毕业时同时手握名校学位 + 移民技能。</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#b58300] shrink-0 mt-0.5" />
                    <span>由 UTOO 留学顾问与签证顾问联审时间表，确保符合 PRISMS 与学校出勤双重合规。</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* 4 Essential School Administrative Services */}
            <div>
              <h2 className="text-[22px] font-extrabold text-[#101828] mb-5">
                在澳 4 大高频校务协助服务
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  {
                    title: '释放信申请（Release Letter）',
                    desc: '未满 12 个月转校必需文件，协助梳理合规理由、准备新校 Conditional Offer 与申诉复议。',
                    key: 'study',
                  },
                  {
                    title: 'Show Cause 挂科解释信',
                    desc: '连续挂科或出勤不达标收到警告信时，协助撰写结构化解释信与听证准备，保住学籍与 CoE。',
                    key: 'appeal',
                  },
                  {
                    title: '官方成绩单与完成信办理',
                    desc: '指导通过 My eQuals 调取认证电子成绩单、完成信（Completion Letter）与学分减免材料。',
                    key: 'study',
                  },
                  {
                    title: '休学 / 延期入学（LOA / Defer）',
                    desc: '因医疗、家庭或特殊情况需休学时，规范走校方审批并同步评估对 500 学签停居留影响。',
                    key: 'appeal',
                  },
                ].map((svc) => (
                  <div
                    key={svc.title}
                    className="rounded-2xl bg-white border border-[#dce9f6] p-5 flex flex-col justify-between shadow-xs"
                  >
                    <div>
                      <FileCheck className="w-6 h-6 text-[#087ff5] mb-3" />
                      <h3 className="text-[16px] font-extrabold text-[#101828]">{svc.title}</h3>
                      <p className="mt-2 text-[13px] text-[#475467] leading-relaxed">{svc.desc}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onOpenChat(svc.key)}
                      className="mt-4 w-full py-2 rounded-xl bg-[#eaf5ff] hover:bg-[#087ff5] text-[#087ff5] hover:text-white text-[12.5px] font-bold transition-colors cursor-pointer"
                    >
                      立即微信对接办理
                    </button>
                  </div>
                ))}
              </div>
            </div>
            {/* 7-Stage Practical Case: Master + Carpentry Concurrent CoE */}
            <div className="rounded-[26px] bg-[#f6faff] border border-[#dce9f6] p-6 sm:p-8 space-y-5">
              <div>
                <h2 className="text-[20px] font-extrabold text-[#101828]">实战路径案例：墨尔本 Master 主课 + 平行加读木工（CPC30220）7 阶段全流程</h2>
                <p className="text-[13.5px] text-[#475467] mt-1">
                  避坑提示：TRA PSA 获批前工时不计入下一步；雇主须具 ABN 与 WorkCover 且按 PAYG 发薪（不可纯 ABN）。
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                {TRANSFER_7_STAGES.map((st) => (
                  <div key={st.s} className="rounded-2xl bg-white border border-[#e3eefb] p-4">
                    <span className="inline-block px-2 py-0.5 rounded bg-[#087ff5] text-white font-mono text-[11px] font-bold mb-2">
                      阶段 {st.s}
                    </span>
                    <div className="text-[14.5px] font-extrabold text-[#101828]">{st.title}</div>
                    <p className="mt-1 text-[12.5px] text-[#475467] leading-relaxed">{st.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Transfer FAQs */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {TRANSFER_FAQS.map((f) => (
                <div key={f.q} className="rounded-2xl bg-white border border-[#dce9f6] p-4">
                  <div className="text-[14px] font-extrabold text-[#062e63]">{f.q}</div>
                  <p className="mt-1.5 text-[13px] text-[#475467] leading-relaxed">{f.a}</p>
                </div>
              ))}
            </div>

            {/* Transparent Reference Service Fees Table */}
            <div className="space-y-4">
              <h2 className="text-[20px] font-extrabold text-[#101828]">透明参考服务费一览表（不含官方政府费与学校学费）</h2>
              <div className="rounded-[22px] border border-[#dce9f6] overflow-x-auto bg-white">
                <table className="w-full text-left border-collapse min-w-[620px]">
                  <thead>
                    <tr className="bg-[#f6faff] text-[12px] font-extrabold text-[#475467] border-b border-[#dce9f6]">
                      <th className="py-3 px-4">业务分类</th>
                      <th className="py-3 px-4">服务项目</th>
                      <th className="py-3 px-4">参考价格</th>
                      <th className="py-3 px-4">说明</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#eef4fb] text-[13px]">
                    {PUBLIC_SERVICE_FEES.map((row) => (
                      <tr key={row.item} className="hover:bg-[#f6faff]/60">
                        <td className="py-2.5 px-4 font-bold text-[#087ff5]">{row.cat}</td>
                        <td className="py-2.5 px-4 font-semibold text-[#101828]">{row.item}</td>
                        <td className="py-2.5 px-4 font-extrabold text-[#101828] num-tnum whitespace-nowrap">{row.price}</td>
                        <td className="py-2.5 px-4 text-[#64748b]">{row.note}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Compact Clickable School Guides Quick-List */}
            <div className="rounded-[24px] bg-[#f6faff] border border-[#dce9f6] p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-[18px] font-extrabold text-[#101828]">
                  高频校务实操图文直达（共 {SCHOOL_PRACTICAL_GUIDES.length} 篇）
                </h3>
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab('guides');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="text-[13px] font-bold text-[#087ff5] hover:underline cursor-pointer"
                >
                  展开完整搜索攻略库 →
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                {SCHOOL_PRACTICAL_GUIDES.slice(0, 9).map((g) => (
                  <a
                    key={g.id}
                    href={`#post/${g.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onOpenArticle?.(g);
                    }}
                    className="group flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-white border border-[#e3eefb] hover:border-[#087ff5] text-[13px] font-bold text-[#344054] hover:text-[#087ff5] transition-colors"
                  >
                    <span className="truncate">{g.num} · {g.title}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 shrink-0 text-[#087ff5]" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* =====================================================
            TAB 6: 26 AUSTRALIAN UNIVERSITY PRACTICAL GUIDES
           ===================================================== */}
        {activeTab === 'guides' && (
          <div className="space-y-6">
            <div className="rounded-[24px] bg-[#f6faff] border border-[#dce9f6] p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div>
                <h2 className="text-[22px] font-extrabold text-[#101828]">
                  {SCHOOL_PRACTICAL_GUIDES.length} 篇澳洲名校选课 / Accept / Defer / 退费实操攻略
                </h2>
                <p className="text-[13.5px] text-[#475467] mt-1">
                  点击任意一篇即弹出居中桌面文档框阅读完整分步流程、官方门户入口与避坑要点。
                </p>
              </div>
              <div className="relative w-full lg:w-80">
                <Search className="w-4 h-4 text-[#64748b] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={schoolGuideQuery}
                  onChange={(e) => setSchoolGuideQuery(e.target.value)}
                  placeholder="搜索学校或主题（如 墨大 / 悉大 / UNSW / 退费）"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-[#dce9f6] focus:border-[#087ff5] focus:outline-none text-[13.5px]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {SCHOOL_PRACTICAL_GUIDES.filter((g) => {
                const q = schoolGuideQuery.trim().toLowerCase();
                if (!q) return true;
                return `${g.title} ${g.summary} ${g.badge}`.toLowerCase().includes(q);
              }).map((g) => (
                <a
                  key={g.id}
                  href={`#post/${g.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onOpenArticle?.(g);
                  }}
                  className="group rounded-2xl bg-white border border-[#dce9f6] hover:border-[#087ff5] p-5 shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2.5">
                      <span className="font-mono text-[11px] font-bold px-2.5 py-0.5 rounded-md bg-[#fff8d6] text-[#8a6500]">
                        {g.badge}
                      </span>
                      <span className="text-[11.5px] font-semibold text-[#64748b]">
                        {g.sections.length} 步教程
                      </span>
                    </div>
                    <h3 className="text-[16px] font-extrabold text-[#101828] group-hover:text-[#087ff5] leading-snug">
                      {g.title}
                    </h3>
                    <p className="mt-2 text-[13px] text-[#475467] leading-relaxed line-clamp-2">
                      {g.summary}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-[#eef4fb] flex items-center justify-between text-[12px] font-bold text-[#087ff5]">
                    <span>点击打开图文步骤</span>
                    <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
