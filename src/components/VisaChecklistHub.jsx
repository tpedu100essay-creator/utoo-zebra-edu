import React, { useState, useMemo, useEffect } from 'react';
import {
  ListOrdered,
  ClipboardCheck,
  DollarSign,
  HelpCircle,
  ShieldCheck,
  ChevronUp,
  ChevronDown,
  ArrowRight,
  Printer,
  CheckSquare,
  Square,
  Check,
  ExternalLink,
  AlertTriangle,
  MessageCircle,
  Sparkles,
  FileText,
  X,
  Copy,
} from 'lucide-react';
import { COMMON_VISA_CHECKLISTS } from '../data/visaChecklistsData';

const FOCUS_TABS = [
  { key: 'steps', label: '申请步骤', icon: ListOrdered },
  { key: 'materials', label: '要哪些材料', icon: ClipboardCheck },
  { key: 'fees', label: '要花多少钱', icon: DollarSign },
  { key: 'faqs', label: '常见问题', icon: HelpCircle },
  { key: 'why', label: '为什么选择 UTOO 优途', icon: ShieldCheck },
];

export function VisaChecklistHub({
  selectedVisaKey = '500-onshore',
  onSelectVisa,
  onNavigate,
  onOpenChat,
  onOpenArticle,
  onSwitchVisaTab,
  postLookup,
}) {
  const visa = useMemo(
    () => COMMON_VISA_CHECKLISTS.find((v) => v.key === selectedVisaKey) || COMMON_VISA_CHECKLISTS[0],
    [selectedVisaKey]
  );

  const [prioritySection, setPrioritySection] = useState('materials');
  const [collapsed, setCollapsed] = useState({});
  const [scenarioKey, setScenarioKey] = useState(visa.checklistScenarios[0].key);
  const [activeSampleItem, setActiveSampleItem] = useState(null);
  const [checkMode, setCheckMode] = useState(false);
  const [checkedIds, setCheckedIds] = useState({});
  const [copiedChecklist, setCopiedChecklist] = useState(false);
  const [openFaqIdx, setOpenFaqIdx] = useState(0);

  // Sync scenario & reset sample preview whenever visa changes
  useEffect(() => {
    setScenarioKey(visa.checklistScenarios[0].key);
    setActiveSampleItem(null);
    setCheckMode(false);
    setCheckedIds({});
    setOpenFaqIdx(0);
  }, [visa]);

  const activeScenario = useMemo(
    () => visa.checklistScenarios.find((s) => s.key === scenarioKey) || visa.checklistScenarios[0],
    [visa, scenarioKey]
  );

  const allScenarioItems = useMemo(
    () => activeScenario.groups.flatMap((g) => g.items),
    [activeScenario]
  );

  const checkedCount = useMemo(
    () => allScenarioItems.filter((it) => checkedIds[it.id]).length,
    [allScenarioItems, checkedIds]
  );

  const orderedSections = useMemo(() => {
    const base = ['steps', 'materials', 'fees', 'faqs', 'why'];
    return [prioritySection, ...base.filter((k) => k !== prioritySection)];
  }, [prioritySection]);

  const handleSelectPriority = (key) => {
    setPrioritySection(key);
    setCollapsed((prev) => ({ ...prev, [key]: false }));
  };

  const toggleCollapse = (key) => {
    setCollapsed((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleMaterialClick = (item) => {
    if (checkMode) {
      setCheckedIds((prev) => ({ ...prev, [item.id]: !prev[item.id] }));
    } else {
      setActiveSampleItem((prev) => (prev?.id === item.id ? null : item));
    }
  };

  const handleCopyChecklistAndChat = () => {
    const ready = allScenarioItems.filter((it) => checkedIds[it.id]).map((it) => `✓ ${it.name}`);
    const missing = allScenarioItems.filter((it) => !checkedIds[it.id]).map((it) => `○ ${it.name}`);
    const summary = [
      `【UTOO 优途签证材料自检】${visa.title}（${activeScenario.label}）`,
      `已有材料（${ready.length} 项）：${ready.length ? ready.join('；') : '暂未勾选'}`,
      `待补材料（${missing.length} 项）：${missing.length ? missing.join('；') : '已全部备齐'}`,
      `请签证顾问 Vessine 帮我核对！`,
    ].join('\n');
    navigator.clipboard?.writeText(summary).catch(() => {});
    setCopiedChecklist(true);
    setTimeout(() => setCopiedChecklist(false), 2600);
    onOpenChat('visa');
  };

  const handleLinkAction = (link) => {
    if (!link) return;
    if (link.type === 'visa' && link.visaKey) {
      onSelectVisa(link.visaKey);
      window.scrollTo({ top: 140, behavior: 'smooth' });
    } else if (link.type === 'art') {
      onNavigate({ view: 'visa', tab: 'art', sectionId: link.sectionId || null });
    } else if (link.type === 'nav' && link.target) {
      onNavigate(link.target);
    } else if (link.type === 'chat') {
      onOpenChat(link.advisorKey || 'visa');
    } else if (link.type === 'post' && link.postId && postLookup) {
      const found = postLookup.get(link.postId);
      if (found) onOpenArticle(found);
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Visa Quick Switcher Strip */}
      <div className="rounded-[24px] bg-[#f6faff] border border-[#dce9f6] p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div className="text-[12px] font-extrabold text-[#475467] flex items-center gap-2">
            <span className="text-[#087ff5]">签证与绿卡</span>
            <span className="text-[#98a2b3]">/</span>
            <span className="text-[#667085]">签证申请清单</span>
            <span className="text-[#98a2b3]">/</span>
            <span className="text-[#101828]">{visa.title}</span>
          </div>
          <a
            href={visa.immiUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[12px] font-bold text-[#087ff5] hover:underline"
          >
            <span>核对 Immi 移民局官方原页</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="flex flex-wrap gap-2">
          {COMMON_VISA_CHECKLISTS.map((v) => {
            const active = v.key === visa.key;
            return (
              <button
                key={v.key}
                type="button"
                onClick={() => onSelectVisa(v.key)}
                className={`px-3.5 py-2 rounded-xl text-[13px] font-bold transition-all cursor-pointer ${
                  active
                    ? 'bg-[#0b1f44] text-white shadow-md ring-2 ring-[#f5c400]/70'
                    : 'bg-white text-[#344054] border border-[#dce9f6] hover:border-[#087ff5] hover:text-[#087ff5]'
                }`}
              >
                {v.shortLabel}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Visa Title + 4 KPI Cards + Policy Alert */}
      <div className="rounded-[26px] bg-white border border-[#dce9f6] p-6 sm:p-8 shadow-sm">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#eaf5ff] text-[#087ff5] text-[11.5px] font-extrabold mb-2">
              <span>Subclass {visa.subclass}</span>
              <span>·</span>
              <span>{visa.en}</span>
            </div>
            <h2 className="text-[28px] sm:text-[36px] font-extrabold text-[#101828] tracking-tight leading-tight">
              {visa.title}
            </h2>
            <p className="mt-2 text-[14.5px] text-[#475467] leading-relaxed max-w-3xl">
              {visa.subtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenChat('visa')}
            className="shrink-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#f5c400] hover:bg-[#e5b500] text-[#101828] text-[13.5px] font-extrabold shadow-sm transition-colors cursor-pointer"
          >
            <MessageCircle className="w-4 h-4" />
            <span>顾问评估资格：Vessine</span>
          </button>
        </div>

        {/* 4 KPI Stat Boxes */}
        <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {visa.stats.map((st) => (
            <div
              key={st.label}
              className="rounded-2xl bg-[#f8fbff] border border-[#dce9f6] px-4 py-3.5 hover:border-[#087ff5]/50 transition-colors"
            >
              <div className="text-[12px] font-semibold text-[#667085]">{st.label}</div>
              <div className="mt-1 text-[23px] sm:text-[25px] font-extrabold text-[#101828] num-tnum leading-tight">
                {st.value}
              </div>
              <div className="mt-1 text-[11.5px] text-[#475467] leading-snug">{st.sub}</div>
            </div>
          ))}
        </div>

        {/* Policy Alert + Opposite Stream Switch */}
        <div className="mt-4 rounded-2xl bg-[#fffbeb] border border-[#f5c400]/60 px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
          <div className="flex items-start gap-2 text-[13px] text-[#7a4f01] leading-relaxed">
            <AlertTriangle className="w-4 h-4 text-[#d97706] shrink-0 mt-0.5" />
            <span>{visa.policyAlert}</span>
          </div>
          {visa.switchTarget && (
            <button
              type="button"
              onClick={() => onSelectVisa(visa.switchTarget.key)}
              className="shrink-0 inline-flex items-center gap-1 text-[13px] font-extrabold text-[#087ff5] hover:underline cursor-pointer"
            >
              <span>{visa.switchTarget.label}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* "你最想先看什么？" Smart Focus Reordering Selector */}
      <div className="rounded-[24px] bg-white border border-[#dce9f6] p-5 sm:p-6 shadow-sm">
        <div className="text-[18px] font-extrabold text-[#101828]">你最想先看什么？</div>
        <p className="text-[13px] text-[#667085] mt-0.5">
          选一个，这部分自动排到最前面展开；其他模块也都在下方随时可看。
        </p>
        <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
          {FOCUS_TABS.map((tab) => {
            const Icon = tab.icon;
            const active = prioritySection === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => handleSelectPriority(tab.key)}
                className={`flex items-center justify-center gap-2 px-3.5 py-3 rounded-2xl text-[13.5px] font-extrabold transition-all cursor-pointer ${
                  active
                    ? 'bg-[#0b1f44] text-white shadow-[0_10px_24px_rgba(11,31,68,0.22)] ring-2 ring-[#f5c400]/75'
                    : 'bg-[#f8fbff] text-[#1e293b] border border-[#dce9f6] hover:border-[#087ff5] hover:text-[#087ff5]'
                }`}
              >
                <Icon className={`w-4 h-4 shrink-0 ${active ? 'text-[#f5c400]' : 'text-[#087ff5]'}`} />
                <span className="truncate">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Dynamically Ordered Collapsible Content Sections */}
      <div className="space-y-4">
        {orderedSections.map((secKey) => {
          const isCollapsed = !!collapsed[secKey];
          const isTop = prioritySection === secKey;

          if (secKey === 'materials') {
            return (
              <div
                key="materials"
                className={`rounded-[24px] bg-white border transition-all overflow-hidden ${
                  isTop ? 'border-[#087ff5] shadow-[0_14px_38px_rgba(8,127,245,0.10)]' : 'border-[#dce9f6]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleCollapse('materials')}
                  className="w-full px-6 py-4 flex items-center justify-between gap-3 bg-[#f8fbff]/70 border-b border-[#eef4fb] cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <span className="w-9 h-9 rounded-xl bg-[#eaf5ff] text-[#087ff5] flex items-center justify-center">
                      <ClipboardCheck className="w-5 h-5" />
                    </span>
                    <div className="text-left">
                      <div className="text-[17px] font-extrabold text-[#101828]">材料清单</div>
                      <div className="text-[12px] text-[#667085]">
                        点任一项查看样板与核验要求，或切换勾选模式一键发给专员
                      </div>
                    </div>
                  </div>
                  {isCollapsed ? (
                    <ChevronDown className="w-5 h-5 text-[#667085]" />
                  ) : (
                    <ChevronUp className="w-5 h-5 text-[#087ff5]" />
                  )}
                </button>

                {!isCollapsed && (
                  <div className="p-6 space-y-5">
                    {/* Scenario Switcher */}
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="inline-flex flex-wrap p-1 rounded-xl bg-[#f1f5f9] border border-[#dce9f6] gap-1">
                        {visa.checklistScenarios.map((sc) => {
                          const active = sc.key === activeScenario.key;
                          return (
                            <button
                              key={sc.key}
                              type="button"
                              onClick={() => {
                                setScenarioKey(sc.key);
                                setActiveSampleItem(null);
                              }}
                              className={`px-3.5 py-1.5 rounded-lg text-[13px] font-bold transition-all cursor-pointer ${
                                active
                                  ? 'bg-white text-[#087ff5] shadow-sm'
                                  : 'text-[#475467] hover:text-[#101828]'
                              }`}
                            >
                              {sc.label}
                            </button>
                          );
                        })}
                      </div>

                      {checkMode && (
                        <div className="text-[12.5px] font-extrabold text-[#087ff5] bg-[#eaf5ff] px-3 py-1.5 rounded-full">
                          已勾选 {checkedCount} / {allScenarioItems.length} 项材料
                        </div>
                      )}
                    </div>

                    {/* Material Rows */}
                    <div className="divide-y divide-[#eef4fb] border-y border-[#eef4fb]">
                      {activeScenario.groups.map((grp) => (
                        <div key={grp.label} className="py-4 grid md:grid-cols-[180px_1fr] gap-3 items-start">
                          <div className="text-[13.5px] font-extrabold text-[#1e293b] pt-1.5">
                            {grp.label}
                          </div>
                          <div className="flex flex-wrap gap-2.5">
                            {grp.items.map((item) => {
                              const isChecked = !!checkedIds[item.id];
                              const isSelected = activeSampleItem?.id === item.id;
                              return (
                                <button
                                  key={item.id}
                                  type="button"
                                  onClick={() => handleMaterialClick(item)}
                                  className={`group text-left inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border text-[13px] font-bold transition-all cursor-pointer ${
                                    checkMode
                                      ? isChecked
                                        ? 'bg-[#ecfdf3] border-[#16a34a] text-[#14532d]'
                                        : 'bg-white border-[#dce9f6] text-[#344054] hover:border-[#087ff5]'
                                      : isSelected
                                        ? 'bg-[#087ff5] border-[#087ff5] text-white shadow-sm'
                                        : 'bg-[#fffdf4] border-[#f5c400]/70 text-[#101828] hover:border-[#087ff5] hover:bg-[#f0f7ff]'
                                  }`}
                                >
                                  {checkMode &&
                                    (isChecked ? (
                                      <CheckSquare className="w-4 h-4 text-[#16a34a] shrink-0" />
                                    ) : (
                                      <Square className="w-4 h-4 text-[#98a2b3] shrink-0" />
                                    ))}
                                  <div>
                                    <div className="leading-snug">{item.name}</div>
                                    {item.tag && (
                                      <div
                                        className={`text-[11px] font-semibold mt-0.5 ${
                                          isSelected ? 'text-white/90' : 'text-[#087ff5]'
                                        }`}
                                      >
                                        {item.tag}
                                      </div>
                                    )}
                                  </div>
                                  {!checkMode && (
                                    <ArrowRight
                                      className={`w-3.5 h-3.5 shrink-0 transition-transform group-hover:translate-x-0.5 ${
                                        isSelected ? 'text-[#f5c400]' : 'text-[#087ff5]'
                                      }`}
                                    />
                                  )}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Inline Sample & Specification Preview Drawer */}
                    {activeSampleItem && !checkMode && (
                      <div className="rounded-2xl bg-[#f6faff] border border-[#9cc9ff] p-4 sm:p-5 space-y-2.5">
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex items-center gap-2 text-[15px] font-extrabold text-[#0b1f44]">
                            <FileText className="w-4 h-4 text-[#087ff5] shrink-0" />
                            <span>样板与核验要求：{activeSampleItem.name}</span>
                          </div>
                          <button
                            type="button"
                            onClick={() => setActiveSampleItem(null)}
                            className="p-1 rounded-lg hover:bg-white text-[#667085] cursor-pointer"
                            aria-label="关闭样板说明"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                        <p className="text-[13.5px] text-[#344054] leading-relaxed">
                          <span className="font-extrabold text-[#087ff5]">准备标准：</span>
                          {activeSampleItem.spec}
                        </p>
                        <p className="text-[13px] text-[#9a3412] bg-[#fff7ed] border border-[#fed7aa] rounded-xl px-3.5 py-2 leading-relaxed">
                          <span className="font-extrabold">高频避坑：</span>
                          {activeSampleItem.pitfall}
                        </p>
                        <div className="text-[12.5px] text-[#475467]">
                          <span className="font-extrabold text-[#101828]">翻译规范：</span>
                          {activeSampleItem.translation}
                        </div>
                      </div>
                    )}

                    {/* Bottom Action Bar */}
                    <div className="space-y-3">
                      <div className="text-[13px] text-[#475467]">
                        <span className="font-extrabold text-[#101828]">材料没有英文版的，UTOO 优途也可协助安排 NAATI 认证翻译。</span>
                        <span className="block text-[12px] text-[#667085] mt-0.5">
                          点任一项看样板要求。实际材料清单按境内外、随行家属与个人背景略有差异，递交前以顾问核定为准。
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-2.5">
                        <button
                          type="button"
                          onClick={() => window.print()}
                          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0b1f44] text-white text-[13px] font-bold hover:bg-[#16346e] transition-colors cursor-pointer"
                        >
                          <Printer className="w-4 h-4" />
                          <span>打印清单</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            setCheckMode((v) => !v);
                            setActiveSampleItem(null);
                          }}
                          className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-[13px] font-bold border transition-all cursor-pointer ${
                            checkMode
                              ? 'bg-[#eaf5ff] border-[#087ff5] text-[#087ff5]'
                              : 'bg-white border-[#dce9f6] text-[#101828] hover:border-[#087ff5]'
                          }`}
                        >
                          <CheckSquare className="w-4 h-4" />
                          <span>{checkMode ? '退出勾选模式（恢复点看样板）' : '勾选已有材料，发给专员'}</span>
                        </button>

                        {checkMode && (
                          <button
                            type="button"
                            onClick={handleCopyChecklistAndChat}
                            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#f5c400] hover:bg-[#e5b500] text-[#101828] text-[13px] font-extrabold shadow-sm cursor-pointer"
                          >
                            {copiedChecklist ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                            <span>
                              {copiedChecklist
                                ? '清单已复制！已为您唤起顾问窗口'
                                : `复制自检结果（${checkedCount}/${allScenarioItems.length}）并联系 Vessine`}
                            </span>
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          }

          if (secKey === 'steps') {
            return (
              <div
                key="steps"
                className={`rounded-[24px] bg-white border transition-all overflow-hidden ${
                  isTop ? 'border-[#087ff5] shadow-[0_14px_38px_rgba(8,127,245,0.10)]' : 'border-[#dce9f6]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleCollapse('steps')}
                  className="w-full px-6 py-4 flex items-center justify-between gap-3 bg-[#f8fbff]/70 border-b border-[#eef4fb] cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <span className="w-9 h-9 rounded-xl bg-[#eaf5ff] text-[#087ff5] flex items-center justify-center">
                      <ListOrdered className="w-5 h-5" />
                    </span>
                    <div className="text-left">
                      <div className="text-[17px] font-extrabold text-[#101828]">申请步骤与官方审理周期</div>
                      <div className="text-[12px] text-[#667085]">{visa.stepsTitle}</div>
                    </div>
                  </div>
                  {isCollapsed ? (
                    <ChevronDown className="w-5 h-5 text-[#667085]" />
                  ) : (
                    <ChevronUp className="w-5 h-5 text-[#087ff5]" />
                  )}
                </button>

                {!isCollapsed && (
                  <div className="p-6 grid lg:grid-cols-12 gap-8">
                    {/* Left: 5 Numbered Steps */}
                    <div className="lg:col-span-7 space-y-4">
                      <div className="text-[15px] font-extrabold text-[#101828]">{visa.stepsTitle}</div>
                      <div className="divide-y divide-[#eef4fb]">
                        {visa.steps.map((s) => (
                          <div key={s.no} className="py-3.5 first:pt-1 flex items-start gap-3.5">
                            <span className="w-7 h-7 rounded-full bg-[#0b1f44] text-[#f5c400] text-[12.5px] font-extrabold flex items-center justify-center shrink-0 mt-0.5">
                              {s.no}
                            </span>
                            <div className="min-w-0">
                              <div className="text-[14.5px] font-extrabold text-[#101828]">{s.title}</div>
                              <p className="text-[13px] text-[#475467] leading-relaxed mt-1">{s.desc}</p>
                              {s.action && (
                                <button
                                  type="button"
                                  onClick={() => handleLinkAction(s.action)}
                                  className="mt-1.5 inline-flex items-center gap-1 text-[12.5px] font-extrabold text-[#087ff5] hover:underline cursor-pointer"
                                >
                                  <span>{s.action.label}</span>
                                  <ArrowRight className="w-3.5 h-3.5" />
                                </button>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Right: Processing Time Table */}
                    <div className="lg:col-span-5">
                      <div className="rounded-2xl bg-[#f8fbff] border border-[#dce9f6] p-5">
                        <div className="text-[15px] font-extrabold text-[#101828] mb-3">移民局要审多久</div>
                        <div className="overflow-x-auto">
                          <table className="w-full text-left text-[13px]">
                            <thead>
                              <tr className="border-b border-[#dce9f6] text-[11.5px] text-[#667085]">
                                <th className="py-2 pr-2 font-bold">课程 / 通道类别</th>
                                <th className="py-2 px-2 font-bold">50% 结案</th>
                                <th className="py-2 pl-2 font-bold">90% 结案</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-[#eef4fb]">
                              {visa.processingTimes.map((pt) => (
                                <tr key={pt.stream}>
                                  <td className="py-2.5 pr-2 font-bold text-[#101828]">{pt.stream}</td>
                                  <td className="py-2.5 px-2 font-extrabold text-[#087ff5] whitespace-nowrap">
                                    {pt.p50}
                                  </td>
                                  <td className="py-2.5 pl-2 text-[#475467] whitespace-nowrap">{pt.p90}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                        <p className="mt-3 text-[11.5px] text-[#667085] leading-relaxed">
                          来源：澳大利亚移民局全球签证审理周期工具（{visa.processingDate}）。为近期已决案件实测时长，非个案承诺。
                        </p>
                        {visa.processingFooterLink && (
                          <button
                            type="button"
                            onClick={() => onNavigate(visa.processingFooterLink.target)}
                            className="mt-3 inline-flex items-center gap-1 text-[12.5px] font-extrabold text-[#087ff5] hover:underline cursor-pointer"
                          >
                            <span>{visa.processingFooterLink.label}</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          }

          if (secKey === 'fees') {
            return (
              <div
                key="fees"
                className={`rounded-[24px] bg-white border transition-all overflow-hidden ${
                  isTop ? 'border-[#087ff5] shadow-[0_14px_38px_rgba(8,127,245,0.10)]' : 'border-[#dce9f6]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleCollapse('fees')}
                  className="w-full px-6 py-4 flex items-center justify-between gap-3 bg-[#f8fbff]/70 border-b border-[#eef4fb] cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <span className="w-9 h-9 rounded-xl bg-[#eaf5ff] text-[#087ff5] flex items-center justify-center">
                      <DollarSign className="w-5 h-5" />
                    </span>
                    <div className="text-left">
                      <div className="text-[17px] font-extrabold text-[#101828]">费用明细</div>
                      <div className="text-[12px] text-[#667085]">政府签证费、保险、第三方与服务费一目了然</div>
                    </div>
                  </div>
                  {isCollapsed ? (
                    <ChevronDown className="w-5 h-5 text-[#667085]" />
                  ) : (
                    <ChevronUp className="w-5 h-5 text-[#087ff5]" />
                  )}
                </button>

                {!isCollapsed && (
                  <div className="p-6 space-y-4">
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-[13.5px]">
                        <thead>
                          <tr className="border-b border-[#dce9f6] text-[12px] text-[#667085]">
                            <th className="py-2.5 pr-4 font-bold w-[170px]">付给谁</th>
                            <th className="py-2.5 px-4 font-bold">什么钱</th>
                            <th className="py-2.5 pl-4 font-bold">多少（AUD 澳元口径）</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#eef4fb]">
                          {visa.fees.map((row) => (
                            <tr key={row.payer} className="align-top">
                              <td className="py-3.5 pr-4 font-bold text-[#475467] whitespace-nowrap">
                                {row.payer}
                              </td>
                              <td className="py-3.5 px-4 font-extrabold text-[#101828]">{row.item}</td>
                              <td className="py-3.5 pl-4 text-[#344054] space-y-1">
                                {row.amount.map((line) => (
                                  <div key={line} className="leading-relaxed">
                                    {line}
                                  </div>
                                ))}
                                {row.action && (
                                  <button
                                    type="button"
                                    onClick={() => handleLinkAction(row.action)}
                                    className="mt-1 inline-flex items-center gap-1 text-[12.5px] font-extrabold text-[#087ff5] hover:underline cursor-pointer"
                                  >
                                    <span>{row.action.label}</span>
                                    <ArrowRight className="w-3.5 h-3.5" />
                                  </button>
                                )}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    <div className="rounded-2xl bg-[#f6faff] border border-[#dce9f6] px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[12.5px] text-[#475467]">
                      <span className="leading-relaxed">{visa.feeFootnote}</span>
                      {visa.feeCalculatorLink && (
                        <button
                          type="button"
                          onClick={() => onSwitchVisaTab('calculators')}
                          className="shrink-0 inline-flex items-center gap-1 font-extrabold text-[#087ff5] hover:underline cursor-pointer"
                        >
                          <span>打开完整费用计算器</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          }

          if (secKey === 'faqs') {
            return (
              <div
                key="faqs"
                className={`rounded-[24px] bg-white border transition-all overflow-hidden ${
                  isTop ? 'border-[#087ff5] shadow-[0_14px_38px_rgba(8,127,245,0.10)]' : 'border-[#dce9f6]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleCollapse('faqs')}
                  className="w-full px-6 py-4 flex items-center justify-between gap-3 bg-[#f8fbff]/70 border-b border-[#eef4fb] cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <span className="w-9 h-9 rounded-xl bg-[#eaf5ff] text-[#087ff5] flex items-center justify-center">
                      <HelpCircle className="w-5 h-5" />
                    </span>
                    <div className="text-left">
                      <div className="text-[17px] font-extrabold text-[#101828]">常见问题（FAQ）</div>
                      <div className="text-[12px] text-[#667085]">对照最新 2026–2027 澳洲移民局官方法规逐条解答</div>
                    </div>
                  </div>
                  {isCollapsed ? (
                    <ChevronDown className="w-5 h-5 text-[#667085]" />
                  ) : (
                    <ChevronUp className="w-5 h-5 text-[#087ff5]" />
                  )}
                </button>

                {!isCollapsed && (
                  <div className="p-6 space-y-4">
                    <div className="divide-y divide-[#eef4fb]">
                      {visa.faqs.map((faq, idx) => {
                        const expanded = openFaqIdx === idx || openFaqIdx === -1;
                        return (
                          <div key={faq.q} className="py-3.5 first:pt-0">
                            <button
                              type="button"
                              onClick={() => setOpenFaqIdx(expanded ? -2 : idx)}
                              className="w-full text-left flex items-center justify-between gap-3 cursor-pointer"
                            >
                              <span className="text-[14.5px] font-extrabold text-[#101828]">{faq.q}</span>
                              {expanded ? (
                                <ChevronUp className="w-4 h-4 text-[#087ff5] shrink-0" />
                              ) : (
                                <ChevronDown className="w-4 h-4 text-[#667085] shrink-0" />
                              )}
                            </button>
                            {expanded && (
                              <p className="mt-2 text-[13.5px] text-[#475467] leading-relaxed">{faq.a}</p>
                            )}
                          </div>
                        );
                      })}
                    </div>

                    {visa.faqLinks?.length > 0 && (
                      <div className="pt-3 border-t border-[#eef4fb] flex flex-wrap gap-3">
                        {visa.faqLinks.map((lk) => (
                          <button
                            key={lk.label}
                            type="button"
                            onClick={() => handleLinkAction(lk)}
                            className="inline-flex items-center gap-1 text-[13px] font-extrabold text-[#087ff5] hover:underline cursor-pointer"
                          >
                            <span>{lk.label}</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          }

          // 'why' — Why choose UTOO 优途
          return (
            <div
              key="why"
              className={`rounded-[24px] bg-white border transition-all overflow-hidden ${
                isTop ? 'border-[#087ff5] shadow-[0_14px_38px_rgba(8,127,245,0.10)]' : 'border-[#dce9f6]'
              }`}
            >
              <button
                type="button"
                onClick={() => toggleCollapse('why')}
                className="w-full px-6 py-4 flex items-center justify-between gap-3 bg-[#f8fbff]/70 border-b border-[#eef4fb] cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <span className="w-9 h-9 rounded-xl bg-[#fff8dc] text-[#b47b00] flex items-center justify-center">
                    <ShieldCheck className="w-5 h-5" />
                  </span>
                  <div className="text-left">
                    <div className="text-[17px] font-extrabold text-[#101828]">为什么选择 UTOO 优途留学</div>
                    <div className="text-[12px] text-[#667085]">UTOO 优途留学 × 斑马讲师全周期透明服务保障</div>
                  </div>
                </div>
                {isCollapsed ? (
                  <ChevronDown className="w-5 h-5 text-[#667085]" />
                ) : (
                  <ChevronUp className="w-5 h-5 text-[#087ff5]" />
                )}
              </button>

              {!isCollapsed && (
                <div className="p-6 space-y-5">
                  <div className="grid sm:grid-cols-2 gap-4">
                    {visa.whyUtoo.map((w) => (
                      <div
                        key={w.title}
                        className="rounded-2xl bg-[#f8fbff] border border-[#dce9f6] p-4"
                      >
                        <div className="flex items-center gap-2 text-[14.5px] font-extrabold text-[#101828]">
                          <Sparkles className="w-4 h-4 text-[#f5c400] shrink-0" />
                          <span>{w.title}</span>
                        </div>
                        <p className="mt-1.5 text-[13px] text-[#475467] leading-relaxed">{w.desc}</p>
                      </div>
                    ))}
                  </div>
                  <div className="rounded-2xl bg-gradient-to-r from-[#0b1f44] to-[#087ff5] text-white p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <div className="text-[15.5px] font-extrabold">
                        不确定自己是否符合 {visa.shortLabel} 2027 最新门槛？
                      </div>
                      <p className="text-[13px] text-white/85 mt-0.5">
                        发一下当前签证批准信或学历背景，UTOO 优途签证顾问为您免费核查豁免条款、费用与时间线。
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onOpenChat('visa')}
                      className="shrink-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#f5c400] hover:bg-[#e5b500] text-[#101828] font-extrabold text-[13.5px] cursor-pointer"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>添加签证顾问：Vessine</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
