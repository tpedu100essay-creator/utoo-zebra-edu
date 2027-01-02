import React, { useState, useMemo, useEffect } from 'react';
import {
  ShieldCheck,
  Search,
  AlertTriangle,
  CheckCircle2,
  MessageCircle,
  Clock,
  FileSearch,
  Globe2,
  Scale,
  ArrowUpRight,
  BookOpenCheck,
} from 'lucide-react';
import {
  CORE_VISAS,
  ALL_30_VISAS_DIRECTORY,
  VISA_CONDITIONS,
  STATE_QUOTAS_2026_27,
  DAMA_REGIONS,
  EOI_TOP_OCCUPATIONS,
} from '../data/ausStudyVisaData';
import {
  VISA_PROCESSING_TIMES_78,
  GRANT_RATE_STATS,
  ART_FCFCOA_DATA,
  SKILLED_LISTS_SUMMARY,
  MANDATORY_482_GROUPS,
  REGIONAL_AREAS_COMPARISON,
  EXTRA_EXAMS_AND_PY,
  STUDENT_VISA_8_STEPS,
} from '../data/ausDeepData';
import {
  VISA_PRACTICAL_GUIDES,
  SCHOOL_PRACTICAL_GUIDES,
  ALL_PRACTICAL_GUIDES,
} from '../data/practicalGuidesData';
import { PointsCalculator } from '../components/PointsCalculator';
import { StudyCostCalculator } from '../components/StudyCostCalculator';
import { VisaChecklistHub } from '../components/VisaChecklistHub';
import { ArtAppealView } from '../components/ArtAppealView';

const VISA_TABS = [
  { key: 'checklists', label: '签证申请清单', badge: '500/600/820/309/485' },
  { key: 'art', label: 'ART 拒签上诉 & 学签新规', badge: '原 AAT' },
  { key: 'calculators', label: '双轨打分 & 资金计算器', badge: '2027 新政' },
  { key: 'core', label: '6 大核心签证详解', badge: '30 类目录' },
  { key: 'processing', label: '官方审理周期查询', badge: `${VISA_PROCESSING_TIMES_78.length} 条全量` },
  { key: 'conditions', label: '签证条款速查', badge: `${VISA_CONDITIONS.length} 条条款` },
  { key: 'guides', label: '实操图解攻略库', badge: `${ALL_PRACTICAL_GUIDES.length} 篇图文` },
  { key: 'pr', label: 'EOI · 州担 · DAMA · 上诉', badge: '全量政策数据' },
];

export function VisaPRView({ navRequest, onNavigate, onOpenChat, onOpenArticle, postLookup }) {
  const [activeTab, setActiveTab] = useState(
    navRequest?.view === 'visa' && navRequest?.tab ? navRequest.tab : 'checklists'
  );
  const [checklistVisaKey, setChecklistVisaKey] = useState(
    navRequest?.view === 'visa' && navRequest?.visaKey ? navRequest.visaKey : '500-onshore'
  );
  const [selectedVisaId, setSelectedVisaId] = useState(CORE_VISAS[0].id);
  const [procQuery, setProcQuery] = useState('');
  const [condQuery, setCondQuery] = useState('');
  const [guideGroup, setGuideGroup] = useState('all'); // 'all' | 'visa' | 'school'
  const [guideQuery, setGuideQuery] = useState('');

  useEffect(() => {
    if (navRequest?.view === 'visa') {
      if (navRequest.tab) setActiveTab(navRequest.tab);
      if (navRequest.visaKey) setChecklistVisaKey(navRequest.visaKey);
    }
  }, [navRequest]);

  const selectedVisa = CORE_VISAS.find((v) => v.id === selectedVisaId) || CORE_VISAS[0];

  const filteredProc = useMemo(() => {
    const q = procQuery.trim().toLowerCase();
    if (!q) return VISA_PROCESSING_TIMES_78;
    return VISA_PROCESSING_TIMES_78.filter(
      ([sub, name]) => sub.toLowerCase().includes(q) || name.toLowerCase().includes(q)
    );
  }, [procQuery]);

  const filteredCond = useMemo(() => {
    const q = condQuery.trim().toLowerCase();
    if (!q) return VISA_CONDITIONS;
    return VISA_CONDITIONS.filter(
      ([code, desc]) => code.includes(q) || desc.toLowerCase().includes(q)
    );
  }, [condQuery]);

  const filteredGuides = useMemo(() => {
    const q = guideQuery.trim().toLowerCase();
    return ALL_PRACTICAL_GUIDES.filter((g) => {
      if (guideGroup !== 'all' && g.group !== guideGroup) return false;
      if (q) {
        const hay = `${g.title} ${g.summary} ${g.category} ${g.code}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [guideGroup, guideQuery]);

  return (
    <div className="pt-[78px] bg-white min-h-screen">
      {/* Header */}
      <section className="py-12 sm:py-16 bg-[#f6faff] blue-grid border-b border-[#dce9f6]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#cce4ff] mb-4">
                <ShieldCheck className="w-4 h-4 text-[#087ff5]" />
                <span className="text-[11.5px] font-extrabold tracking-[0.22em] uppercase text-[#087ff5]">
                  UTOO VISA & SKILLED MIGRATION CENTER
                </span>
              </div>
              <h1 className="text-[32px] sm:text-[44px] font-extrabold text-[#101828] tracking-tight leading-tight">
                澳洲签证申请清单、ART 上诉与<span className="text-[#087ff5]">2027 绿卡规划中枢</span>
              </h1>
              <p className="mt-3 text-[15.5px] text-[#475467] max-w-2xl leading-relaxed">
                内置 500/600/820/309/485 常见签证官方清单与材料自检、ART（原 AAT）拒签上诉指南与 2026 学签书面审理新规、2027 双轨打分器、78 项审理周期与 121 条条款库。
              </p>
            </div>
            <button
              type="button"
              onClick={() => onOpenChat('visa')}
              className="shrink-0 inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-gradient-to-r from-[#087ff5] to-[#0462ca] text-white font-extrabold text-[14.5px] shadow-[0_12px_30px_rgba(8,127,245,0.28)] hover:-translate-y-0.5 transition-all cursor-pointer"
            >
              <MessageCircle className="w-4 h-4 text-[#f5c400]" />
              <span>签证顾问微信：Vessine</span>
            </button>
          </div>

          <div className="mt-8 flex flex-wrap gap-2">
            {VISA_TABS.map((t) => {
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
            TAB 0A: COMMON VISA CHECKLISTS HUB (500/600/820/309/485)
           ===================================================== */}
        {activeTab === 'checklists' && (
          <VisaChecklistHub
            selectedVisaKey={checklistVisaKey}
            onSelectVisa={setChecklistVisaKey}
            onNavigate={onNavigate}
            onOpenChat={onOpenChat}
            onOpenArticle={onOpenArticle}
            onSwitchVisaTab={setActiveTab}
            postLookup={postLookup}
          />
        )}

        {/* =====================================================
            TAB 0B: ART / AAT REFUSAL APPEAL & 2026 STUDENT REFORM
           ===================================================== */}
        {activeTab === 'art' && (
          <ArtAppealView
            onNavigate={onNavigate}
            onOpenChat={onOpenChat}
            onOpenArticle={onOpenArticle}
          />
        )}

        {/* =====================================================
            TAB 1: LIVE POINTS CALCULATOR + STUDY COST CALCULATOR
           ===================================================== */}
        {activeTab === 'calculators' && (
          <div className="space-y-12">
            <PointsCalculator onOpenChat={onOpenChat} />
            <StudyCostCalculator onOpenChat={onOpenChat} />
          </div>
        )}

        {/* =====================================================
            TAB 2: 6 CORE VISAS DETAIL SWITCHER + 30-VISA DIRECTORY
           ===================================================== */}
        {activeTab === 'core' && (
          <div className="space-y-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Selector Rail */}
              <div className="lg:col-span-4 space-y-2.5">
                {CORE_VISAS.map((v) => {
                  const active = v.id === selectedVisa.id;
                  return (
                    <button
                      key={v.id}
                      type="button"
                      onClick={() => setSelectedVisaId(v.id)}
                      className={`w-full text-left p-4 rounded-2xl border transition-all cursor-pointer ${
                        active
                          ? 'bg-gradient-to-r from-[#087ff5] to-[#0462ca] text-white border-[#087ff5] shadow-md'
                          : 'bg-[#f6faff] text-[#101828] border-[#dce9f6] hover:border-[#087ff5]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`text-[11px] font-extrabold px-2 py-0.5 rounded ${
                            active ? 'bg-[#f5c400] text-[#101828]' : 'bg-white text-[#087ff5]'
                          }`}
                        >
                          Subclass {v.subclass}
                        </span>
                        <span className={`text-[11.5px] font-bold ${active ? 'text-white/85' : 'text-[#64748b]'}`}>
                          {v.category}
                        </span>
                      </div>
                      <div className="mt-2 text-[15.5px] font-extrabold leading-snug">{v.name}</div>
                      <div className={`mt-1 text-[12.5px] font-semibold num-tnum ${active ? 'text-[#f5c400]' : 'text-[#087ff5]'}`}>
                        官方费参考：{v.feeMain}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Selected Visa Deep Panel */}
              <div className="lg:col-span-8 rounded-[28px] bg-white border border-[#dce9f6] p-6 sm:p-8 shadow-[0_14px_40px_rgba(8,52,112,0.06)] flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-3">
                    <span className="px-3 py-1 rounded-full bg-[#087ff5] text-white text-[12px] font-extrabold">
                      Subclass {selectedVisa.subclass}
                    </span>
                    <span className="px-3 py-1 rounded-full bg-[#eaf5ff] text-[#087ff5] text-[12px] font-bold">
                      {selectedVisa.category}
                    </span>
                  </div>
                  <h2 className="text-[24px] sm:text-[28px] font-extrabold text-[#101828]">
                    {selectedVisa.name}
                  </h2>

                  <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                    <div className="p-4 rounded-2xl bg-[#f6faff] border border-[#e3eefb]">
                      <div className="text-[11.5px] font-bold text-[#64748b]">政府申请费（主申）</div>
                      <div className="mt-1 text-[19px] font-extrabold text-[#087ff5] num-tnum">
                        {selectedVisa.feeMain}
                      </div>
                    </div>
                    <div className="p-4 rounded-2xl bg-[#f6faff] border border-[#e3eefb]">
                      <div className="text-[11.5px] font-bold text-[#64748b]">50% 审理中位参考</div>
                      <div className="mt-1 text-[14.5px] font-extrabold text-[#101828]">
                        {selectedVisa.median}
                      </div>
                    </div>
                    <div className="p-4 rounded-2xl bg-[#f6faff] border border-[#e3eefb]">
                      <div className="text-[11.5px] font-bold text-[#64748b]">签证有效期 / 居留</div>
                      <div className="mt-1 text-[13.5px] font-bold text-[#101828]">
                        {selectedVisa.stay}
                      </div>
                    </div>
                  </div>

                  <p className="mt-4 text-[13.5px] text-[#475467] bg-[#f8fafc] px-4 py-3 rounded-xl border border-[#e2e8f0]">
                    <strong className="text-[#101828]">费用构成明细：</strong>
                    {selectedVisa.feeDetail}
                  </p>

                  <div className="mt-4 p-4 rounded-2xl bg-[#fff8e6] border border-[#f5c400]/65 flex items-start gap-3">
                    <AlertTriangle className="w-5 h-5 text-[#b58300] shrink-0 mt-0.5" />
                    <div className="text-[13.5px] text-[#344054] leading-relaxed">
                      <strong className="text-[#101828]">2026–27 关键红线提示：</strong>
                      {selectedVisa.alert}
                    </div>
                  </div>

                  <div className="mt-6">
                    <h3 className="text-[15.5px] font-extrabold text-[#101828] mb-3">核心申请材料清单</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {selectedVisa.checklist.map((item) => (
                        <div
                          key={item}
                          className="flex items-start gap-2 text-[13.5px] text-[#344054] bg-[#f6faff] px-3.5 py-2.5 rounded-xl"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#087ff5] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-7 pt-5 border-t border-[#eef4fb] flex flex-wrap items-center justify-between gap-3">
                  <span className="text-[13px] text-[#475467]">
                    需个性化核对境内/境外豁免条件与材料模板？
                  </span>
                  <button
                    type="button"
                    onClick={() => onOpenChat('visa')}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#f5c400] hover:bg-[#e5b500] text-[#101828] font-extrabold text-[13.5px] cursor-pointer transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>咨询签证顾问 Vessine</span>
                  </button>
                </div>
              </div>
            </div>

            {/* 30-Visa Full Directory */}
            <div className="rounded-[26px] bg-[#f6faff] border border-[#dce9f6] p-6 sm:p-8">
              <h2 className="text-[20px] font-extrabold text-[#101828] mb-1">
                澳洲 30 大常见签证全目录
              </h2>
              <p className="text-[13.5px] text-[#475467] mb-5">
                除 6 大高频签证外，以下全系列学生、雇主担保、家庭团聚、打工度假与过桥签证均可联系签证顾问 Vessine 获取最新评估。
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                {ALL_30_VISAS_DIRECTORY.map((grp) => (
                  <div key={grp.group} className="rounded-2xl bg-white border border-[#e3eefb] p-4">
                    <div className="text-[13.5px] font-extrabold text-[#087ff5] mb-2.5">{grp.group}</div>
                    <ul className="space-y-1.5 text-[12.5px] text-[#344054] font-medium">
                      {grp.items.map((v) => (
                        <li key={v} className="flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#f5c400] shrink-0" />
                          <span>{v}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* =====================================================
            TAB 3: SEARCHABLE OFFICIAL VISA PROCESSING TIMES
           ===================================================== */}
        {activeTab === 'processing' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-[22px] font-extrabold text-[#101828] flex items-center gap-2">
                  <Clock className="w-5 h-5 text-[#087ff5]" />
                  <span>澳洲移民局官方签证审理周期速查（单位：天）</span>
                </h2>
                <p className="text-[13.5px] text-[#475467] mt-1">
                  数据快照更新至 2026 年 12 月，展示 25% / 50%（中位）/ 75% / 90% 四分位审理天数。
                </p>
              </div>
              <div className="relative w-full sm:w-80">
                <Search className="w-4 h-4 text-[#64748b] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={procQuery}
                  onChange={(e) => setProcQuery(e.target.value)}
                  placeholder="搜索签证号或名称（如 500 / 485 / 189 / 配偶）"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#f6faff] border border-[#dce9f6] focus:border-[#087ff5] focus:bg-white focus:outline-none text-[13.5px]"
                />
              </div>
            </div>

            <div className="rounded-[24px] border border-[#dce9f6] overflow-x-auto bg-white">
              <table className="w-full text-left border-collapse min-w-[660px]">
                <thead>
                  <tr className="bg-[#f6faff] text-[12px] font-extrabold text-[#475467] border-b border-[#dce9f6]">
                    <th className="py-3.5 px-4">类别号</th>
                    <th className="py-3.5 px-4">签证通道</th>
                    <th className="py-3.5 px-4 text-right">25% 获批</th>
                    <th className="py-3.5 px-4 text-right text-[#087ff5]">50% 中位</th>
                    <th className="py-3.5 px-4 text-right">75% 获批</th>
                    <th className="py-3.5 px-4 text-right">90% 获批</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#eef4fb] text-[13.5px]">
                  {filteredProc.map(([sub, name, p25, p50, p75, p90], idx) => (
                    <tr key={`${sub}-${idx}`} className="hover:bg-[#f6faff]/70">
                      <td className="py-3 px-4 font-mono font-extrabold text-[#087ff5]">{sub}</td>
                      <td className="py-3 px-4 font-semibold text-[#101828]">{name}</td>
                      <td className="py-3 px-4 text-right num-tnum text-[#475467]">{p25} 天</td>
                      <td className="py-3 px-4 text-right num-tnum font-extrabold text-[#087ff5]">{p50} 天</td>
                      <td className="py-3 px-4 text-right num-tnum text-[#475467]">{p75} 天</td>
                      <td className="py-3 px-4 text-right num-tnum text-[#64748b]">{p90} 天</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* =====================================================
            TAB 4: COMPLETE 121 VISA CONDITIONS LIVE SEARCH
           ===================================================== */}
        {activeTab === 'conditions' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-[22px] font-extrabold text-[#101828] flex items-center gap-2">
                  <FileSearch className="w-5 h-5 text-[#087ff5]" />
                  <span>澳洲全量 {VISA_CONDITIONS.length} 条签证条款（8101–8626）实时检索</span>
                </h2>
                <p className="text-[13.5px] text-[#475467] mt-1">
                  收到下签信或查看 VEVO 时，直接输入 4 位条款号（如 8105、8202、8501、8503、8533）立即查看中文含义。
                </p>
              </div>
              <div className="relative w-full sm:w-80">
                <Search className="w-4 h-4 text-[#64748b] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={condQuery}
                  onChange={(e) => setCondQuery(e.target.value)}
                  placeholder="输入条款号或关键词（如 8105 / 工作 / 保险 / 偏远）"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#f6faff] border border-[#dce9f6] focus:border-[#087ff5] focus:bg-white focus:outline-none text-[13.5px]"
                />
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {['8105', '8202', '8501', '8503', '8533', '8579', '8607'].map((hot) => (
                <button
                  key={hot}
                  type="button"
                  onClick={() => setCondQuery(hot)}
                  className="px-3 py-1 rounded-full bg-[#eaf5ff] hover:bg-[#087ff5] text-[#087ff5] hover:text-white text-[12px] font-mono font-extrabold transition-colors cursor-pointer"
                >
                  高频 {hot}
                </button>
              ))}
              {condQuery && (
                <button
                  type="button"
                  onClick={() => setCondQuery('')}
                  className="px-3 py-1 rounded-full bg-[#f1f5f9] text-[#475467] text-[12px] font-bold cursor-pointer"
                >
                  显示全部 {VISA_CONDITIONS.length} 条
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {filteredCond.map(([code, desc]) => (
                <div
                  key={code}
                  className="rounded-2xl bg-[#f6faff] border border-[#dce9f6] p-4 flex items-start gap-3"
                >
                  <span className="shrink-0 px-2.5 py-1 rounded-lg bg-[#087ff5] text-white font-mono text-[12.5px] font-extrabold">
                    {code}
                  </span>
                  <p className="text-[13px] text-[#344054] leading-relaxed font-medium">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* =====================================================
            TAB 5: EOI TOP OCCUPATIONS + 8 STATE QUOTAS + 13 DAMA + ART APPEALS
           ===================================================== */}
        {activeTab === 'pr' && (
          <div className="space-y-12">
            {/* 8 State Quotas 2026-27 */}
            <div>
              <h2 className="text-[22px] font-extrabold text-[#101828] mb-2 flex items-center gap-2">
                <Globe2 className="w-5 h-5 text-[#087ff5]" />
                <span>2026–27 财年全澳 8 州 / 领地州担保配额与开放状态</span>
              </h2>
              <p className="text-[13.5px] text-[#475467] mb-4">
                含 190 / 491 开放状态、本财年初始配额及上财年配额对比（部分州分阶段公布正式配额）。
              </p>
              <div className="rounded-[24px] border border-[#dce9f6] overflow-x-auto bg-white">
                <table className="w-full text-left border-collapse min-w-[700px]">
                  <thead>
                    <tr className="bg-[#f6faff] text-[12px] font-extrabold text-[#475467] border-b border-[#dce9f6]">
                      <th className="py-3.5 px-4">州 / 领地</th>
                      <th className="py-3.5 px-4">190 状态</th>
                      <th className="py-3.5 px-4">491 状态</th>
                      <th className="py-3.5 px-4">26-27 190 配额</th>
                      <th className="py-3.5 px-4">26-27 491 配额</th>
                      <th className="py-3.5 px-4">上财年参考</th>
                      <th className="py-3.5 px-4 text-right">DAMA 数量</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#eef4fb] text-[13.5px]">
                    {STATE_QUOTAS_2026_27.map((s) => (
                      <tr key={s.state} className="hover:bg-[#f6faff]/70">
                        <td className="py-3 px-4 font-extrabold text-[#101828]">{s.state}</td>
                        <td className="py-3 px-4 font-semibold text-[#087ff5]">{s.s190}</td>
                        <td className="py-3 px-4 text-[#475467]">{s.s491}</td>
                        <td className="py-3 px-4 font-bold num-tnum text-[#101828]">{s.q190}</td>
                        <td className="py-3 px-4 font-bold num-tnum text-[#101828]">{s.q491}</td>
                        <td className="py-3 px-4 text-[#64748b] num-tnum">{s.prev}</td>
                        <td className="py-3 px-4 text-right font-extrabold text-[#9a7000] num-tnum">
                          {s.damas} 个
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* EOI Top Occupations & 13 DAMA Regions */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-6 space-y-4">
                <h2 className="text-[20px] font-extrabold text-[#101828]">
                  热门职业 SkillSelect EOI 排队热度参考
                </h2>
                <div className="space-y-2.5">
                  {EOI_TOP_OCCUPATIONS.map((occ) => (
                    <div
                      key={occ.code}
                      className="rounded-2xl bg-[#f6faff] border border-[#dce9f6] p-4 flex items-center justify-between gap-3"
                    >
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-[11.5px] font-extrabold text-[#087ff5] bg-white px-2 py-0.5 rounded border border-[#dce9f6]">
                            ANZSCO {occ.code}
                          </span>
                          <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-[#fff8d6] text-[#8a6500]">
                            {occ.priority}
                          </span>
                        </div>
                        <div className="mt-1.5 text-[14.5px] font-extrabold text-[#101828]">{occ.name}</div>
                      </div>
                      <div className="text-right shrink-0 text-[12px] text-[#475467]">
                        <div>189 排队：<strong className="text-[#087ff5] num-tnum">{occ.q189.toLocaleString()}</strong></div>
                        <div>190 排队：<strong className="text-[#101828] num-tnum">{occ.q190.toLocaleString()}</strong></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-6 space-y-4">
                <h2 className="text-[20px] font-extrabold text-[#101828]">
                  全澳 13 大偏远地区劳工协议（DAMA）
                </h2>
                <div className="space-y-2">
                  {DAMA_REGIONS.map((d) => (
                    <div
                      key={d.name}
                      className="rounded-2xl bg-white border border-[#dce9f6] px-4 py-3 flex items-center justify-between gap-3"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className="px-2 py-0.5 rounded-md bg-[#087ff5] text-white text-[11px] font-extrabold shrink-0">
                          {d.state}
                        </span>
                        <span className="text-[13.5px] font-bold text-[#101828] truncate">{d.name}</span>
                      </div>
                      <span className="shrink-0 text-[12.5px] font-extrabold text-[#087ff5] num-tnum">
                        {d.count} 职业
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* 4 Skilled Lists & Mandatory 482 Assessments */}
            <div className="space-y-4">
              <h2 className="text-[20px] font-extrabold text-[#101828]">澳洲 4 大技术职业清单（1,238 个 ANZSCO 职评职业）</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                {SKILLED_LISTS_SUMMARY.map((l) => (
                  <div key={l.code} className="rounded-2xl bg-[#f6faff] border border-[#dce9f6] p-4">
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="font-mono text-[13px] font-extrabold bg-[#087ff5] text-white px-2.5 py-0.5 rounded-md">{l.code}</span>
                      <span className="text-[16px] font-extrabold text-[#087ff5] num-tnum">{l.count} 职业</span>
                    </div>
                    <div className="text-[11.5px] font-bold text-[#64748b] mt-1">适用：{l.visas}</div>
                    <p className="text-[12.5px] text-[#344054] mt-1.5 leading-relaxed">{l.desc}</p>
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {MANDATORY_482_GROUPS.map((m) => (
                  <div key={m.authority} className="rounded-2xl bg-white border border-[#dce9f6] p-4">
                    <div className="text-[14px] font-extrabold text-[#101828]">{m.authority}</div>
                    <div className="text-[12px] text-[#087ff5] font-semibold mt-0.5">{m.note}</div>
                    <p className="text-[12.5px] text-[#475467] mt-1.5 leading-relaxed">{m.items}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Category 2 vs Category 3 Regional + PY / CCL / CASPer */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-6 space-y-3">
                <h2 className="text-[20px] font-extrabold text-[#101828]">澳洲偏远地区分类（Category 2 vs Category 3）</h2>
                {REGIONAL_AREAS_COMPARISON.map((r) => (
                  <div key={r.type} className="rounded-2xl bg-[#f6faff] border border-[#dce9f6] p-4 space-y-2">
                    <div className="text-[15px] font-extrabold text-[#062e63]">{r.type}</div>
                    <p className="text-[12.5px] text-[#475467] leading-relaxed">{r.cities}</p>
                    <ul className="space-y-1 text-[12.5px] font-semibold text-[#087ff5]">
                      {r.benefits.map((b) => <li key={b}>• {b}</li>)}
                    </ul>
                  </div>
                ))}
              </div>
              <div className="lg:col-span-6 space-y-3">
                <h2 className="text-[20px] font-extrabold text-[#101828]">移民加分与入学专项考试（PY / CCL / CASPer）</h2>
                {EXTRA_EXAMS_AND_PY.map((ex) => (
                  <div key={ex.name} className="rounded-2xl bg-white border border-[#dce9f6] p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                      <span className="text-[14.5px] font-extrabold text-[#101828]">{ex.name}</span>
                      <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#fff8d6] text-[#8a6500]">{ex.badge}</span>
                    </div>
                    <div className="text-[12px] font-bold text-[#087ff5] mb-1">费用参考：{ex.cost}</div>
                    <p className="text-[12.5px] text-[#475467] leading-relaxed">{ex.summary}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* 8-Step Student Visa Flowchart & Grant Rate Stats */}
            <div className="rounded-[26px] bg-[#f6faff] border border-[#dce9f6] p-6 sm:p-8 space-y-6">
              <div>
                <h2 className="text-[20px] font-extrabold text-[#101828]">500 学生签证 8 步标准流程与官方批签率（{GRANT_RATE_STATS.period}）</h2>
                <p className="text-[13px] text-[#475467] mt-1">
                  整体境外批签率 <strong className="text-[#087ff5]">{GRANT_RATE_STATS.overall.rate}</strong>（获批 {GRANT_RATE_STATS.overall.granted} / 决定 {GRANT_RATE_STATS.overall.total}）；其中<strong>中国大陆批签率高达 94.5%</strong>（全球决策量第一）。
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {STUDENT_VISA_8_STEPS.map((st) => (
                  <div key={st.s} className="rounded-xl bg-white border border-[#e3eefb] p-3.5">
                    <span className="text-[11px] font-mono font-bold text-[#087ff5]">STEP {st.s}</span>
                    <div className="text-[14px] font-extrabold text-[#101828] mt-1">{st.title}</div>
                    <p className="text-[12px] text-[#475467] mt-1 leading-relaxed">{st.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* 38 Practical Guides Clickable Index */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              <div className="lg:col-span-5 rounded-2xl bg-white border border-[#dce9f6] p-5">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <h3 className="text-[16px] font-extrabold text-[#087ff5]">
                    {VISA_PRACTICAL_GUIDES.length} 篇签证实操图解攻略
                  </h3>
                  <button
                    type="button"
                    onClick={() => {
                      setGuideGroup('visa');
                      setActiveTab('guides');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="text-[11.5px] font-bold text-[#087ff5] hover:underline cursor-pointer whitespace-nowrap"
                  >
                    卡片视图 →
                  </button>
                </div>
                <ul className="space-y-1.5 text-[13px]">
                  {VISA_PRACTICAL_GUIDES.map((g) => (
                    <li key={g.id}>
                      <a
                        href={`#post/${g.id}`}
                        onClick={(e) => {
                          e.preventDefault();
                          onOpenArticle?.(g);
                        }}
                        className="group flex items-center justify-between gap-2 px-2.5 py-2 rounded-xl hover:bg-[#f0f7ff] text-[#344054] hover:text-[#087ff5] transition-colors"
                      >
                        <span className="flex items-start gap-2 min-w-0">
                          <span className="text-[11px] font-mono font-bold text-[#087ff5] mt-0.5 shrink-0">
                            {g.num}
                          </span>
                          <span className="font-semibold group-hover:underline leading-snug">
                            {g.title}
                          </span>
                        </span>
                        <span className="shrink-0 inline-flex items-center gap-0.5 text-[11px] font-bold text-[#087ff5] opacity-75 group-hover:opacity-100 whitespace-nowrap">
                          <span>查看步骤</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="lg:col-span-7 rounded-2xl bg-white border border-[#dce9f6] p-5">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <h3 className="text-[16px] font-extrabold text-[#087ff5]">
                    {SCHOOL_PRACTICAL_GUIDES.length} 篇澳洲名校选课 / Accept / Defer / 退费攻略
                  </h3>
                  <button
                    type="button"
                    onClick={() => {
                      setGuideGroup('school');
                      setActiveTab('guides');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="text-[11.5px] font-bold text-[#087ff5] hover:underline cursor-pointer whitespace-nowrap"
                  >
                    卡片视图 →
                  </button>
                </div>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-[12.5px]">
                  {SCHOOL_PRACTICAL_GUIDES.map((g) => (
                    <li key={g.id}>
                      <a
                        href={`#post/${g.id}`}
                        onClick={(e) => {
                          e.preventDefault();
                          onOpenArticle?.(g);
                        }}
                        className="group flex items-start justify-between gap-1.5 px-2.5 py-2 rounded-xl hover:bg-[#f0f7ff] text-[#344054] hover:text-[#087ff5] transition-colors h-full"
                      >
                        <span className="flex items-start gap-1.5 min-w-0">
                          <span className="text-[10.5px] font-mono font-bold text-[#087ff5] mt-0.5 shrink-0">
                            {g.num}
                          </span>
                          <span className="font-semibold group-hover:underline leading-snug">
                            {g.title}
                          </span>
                        </span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-[#087ff5] shrink-0 mt-0.5 opacity-60 group-hover:opacity-100" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* ART / FCFCOA Visa Refusal Appeal Exact 2025-26 Statistics */}
            <div className="rounded-[26px] bg-[#0b1f44] text-white p-6 sm:p-8 space-y-6">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div>
                  <div className="inline-flex items-center gap-2 text-[#f5c400] text-[12px] font-bold mb-2">
                    <Scale className="w-4 h-4" />
                    <span>澳洲行政复核仲裁庭（ART）& 联邦巡回法院（FCFCOA）实测数据</span>
                  </div>
                  <h3 className="text-[22px] font-extrabold">拒签上诉硬线与 2025–26 财年官方翻案率</h3>
                  <p className="mt-1.5 text-[13.5px] text-slate-300 leading-relaxed">
                    ART：{ART_FCFCOA_DATA.art.deadline} · 标准费 {ART_FCFCOA_DATA.art.fee} · {ART_FCFCOA_DATA.art.rule2026}。
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenChat('visa')}
                  className="shrink-0 inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#f5c400] hover:bg-[#ffcf1a] text-[#101828] font-extrabold text-[13.5px] cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>紧急评估拒签 / 上诉</span>
                </button>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                {ART_FCFCOA_DATA.art.stats2526.map((s) => (
                  <div key={s.label} className="rounded-xl bg-white/10 border border-white/15 p-3.5">
                    <div className="text-[11.5px] text-slate-300">{s.label}</div>
                    <div className="text-[15px] font-extrabold text-[#f5c400] mt-1">{s.rate}</div>
                    <div className="text-[11px] text-slate-400 mt-0.5">{s.value}</div>
                  </div>
                ))}
              </div>
              <div className="text-[12.5px] text-slate-300 border-t border-white/15 pt-4">
                FCFCOA 司法审查：{ART_FCFCOA_DATA.fcfcoa.scope} · 期限 {ART_FCFCOA_DATA.fcfcoa.deadline} · 立案费 {ART_FCFCOA_DATA.fcfcoa.filingFee} / 开庭费 {ART_FCFCOA_DATA.fcfcoa.hearingFee} · {ART_FCFCOA_DATA.fcfcoa.adverseCost}。
              </div>
            </div>
          </div>
        )}

        {/* =====================================================
            DEDICATED TAB: 38 PRACTICAL GUIDES LIBRARY
           ===================================================== */}
        {activeTab === 'guides' && (
          <div className="space-y-6">
            <div className="rounded-[24px] bg-[#f6faff] border border-[#dce9f6] p-5 sm:p-6 space-y-4">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div>
                  <h2 className="text-[22px] font-extrabold text-[#101828] flex items-center gap-2">
                    <BookOpenCheck className="w-5 h-5 text-[#087ff5]" />
                    <span>澳洲签证与名校实操图解攻略库（{ALL_PRACTICAL_GUIDES.length} 篇全量可点开）</span>
                  </h2>
                  <p className="text-[13.5px] text-[#475467] mt-1">
                    每篇均附完整分步操作流程、操作前准备清单、避坑要点及官方直达链接；支持点击直开居中桌面文档框或复制 `#post/...` 分享链接。
                  </p>
                </div>
                <div className="relative w-full lg:w-80">
                  <Search className="w-4 h-4 text-[#64748b] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={guideQuery}
                    onChange={(e) => setGuideQuery(e.target.value)}
                    placeholder="搜索攻略（如 ImmiAccount / AFP / 墨大 / 退费）"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-[#dce9f6] focus:border-[#087ff5] focus:outline-none text-[13.5px]"
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-2">
                  {[
                    { key: 'all', label: `全部 (${ALL_PRACTICAL_GUIDES.length})` },
                    { key: 'visa', label: `签证与体检攻略 (${VISA_PRACTICAL_GUIDES.length})` },
                    { key: 'school', label: `名校选课·延期·退费 (${SCHOOL_PRACTICAL_GUIDES.length})` },
                  ].map((f) => (
                    <button
                      key={f.key}
                      type="button"
                      onClick={() => setGuideGroup(f.key)}
                      className={`px-4 py-1.5 rounded-full text-[13px] font-bold transition-colors cursor-pointer ${
                        guideGroup === f.key
                          ? 'bg-[#087ff5] text-white'
                          : 'bg-white text-[#475467] border border-[#dce9f6] hover:border-[#087ff5]'
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
                <span className="text-[13px] font-semibold text-[#64748b]">
                  当前显示 <strong className="text-[#087ff5] num-tnum">{filteredGuides.length}</strong> 篇
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredGuides.map((g) => (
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
                      <span
                        className={`font-mono text-[11px] font-bold px-2.5 py-0.5 rounded-md ${
                          g.group === 'visa'
                            ? 'bg-[#eaf5ff] text-[#087ff5]'
                            : 'bg-[#fff8d6] text-[#8a6500]'
                        }`}
                      >
                        {g.badge}
                      </span>
                      <span className="text-[11.5px] font-semibold text-[#64748b]">
                        {g.sections.length} 步教程
                      </span>
                    </div>
                    <h3 className="text-[16px] font-extrabold text-[#101828] group-hover:text-[#087ff5] leading-snug transition-colors">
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
