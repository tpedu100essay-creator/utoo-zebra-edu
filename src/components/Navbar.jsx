import React, { useState, useEffect, useRef } from 'react';
import {
  Menu,
  X,
  MessageCircle,
  Compass,
  GraduationCap,
  ShieldCheck,
  BookOpen,
  Scale,
  Globe,
  ChevronDown,
  ChevronRight,
  Sparkles,
} from 'lucide-react';
import { UtooLogo } from './BrandLogo';

export const NAV_ITEMS = [
  {
    key: 'home',
    label: '首页总览',
    icon: Compass,
    align: 'left',
    groups: [
      {
        title: '站内全景导航',
        items: [
          { label: '品牌全景与 4 大微信顾问', desc: '留学 · 签证 · 辅导 · 申诉直达', target: { view: 'home' } },
          { label: '10 阶段留学与永居旅程', desc: '梦想出发 → 毕业高分 → PR 落地', target: { view: 'home', sectionId: 'home-journey' } },
          { label: '全球 11 国 / 地区服务版图', desc: '主力澳新 + 英美加新港同步辅导', target: { view: 'home', sectionId: 'home-global' } },
          { label: '斑马导师团队 & 获批复盘', desc: '12 大院系硕博 + 701 例案例库', target: { view: 'home', sectionId: 'home-cases' } },
          { label: '攻略资讯与 38 篇实操图解', desc: '新闻故事 · 33 篇研报 · 图解库', target: { view: 'home', sectionId: 'news' } },
        ],
      },
    ],
  },
  {
    key: 'study',
    label: '澳洲选校 · RPL',
    icon: GraduationCap,
    align: 'left',
    groups: [
      {
        title: '选校申请与校务功能',
        items: [
          { label: 'CRICOS 精选选校库', badge: '24,600+', target: { view: 'study', tab: 'courses' } },
          { label: 'RPL 经验换证目录', badge: '140 项', target: { view: 'study', tab: 'rpl' } },
          { label: '澳洲上岗小课程', badge: '18 项', target: { view: 'study', tab: 'short' } },
          { label: '2027 QS 排名 & AQF 学历对照', target: { view: 'study', tab: 'rankings' } },
          { label: '转学 · 平行加读 · 减免学分', badge: '新政', target: { view: 'study', tab: 'transfer' } },
          { label: '名校选课 · 延期 · 退费攻略', badge: '26 篇', target: { view: 'study', tab: 'guides' } },
        ],
      },
    ],
  },
  {
    key: 'visa',
    label: '签证与绿卡',
    icon: ShieldCheck,
    align: 'center',
    wide: true,
    groups: [
      {
        title: '签证申请清单（Immi 2027 口径）',
        items: [
          { label: '500 境内学生签证', badge: '2026 新规', target: { view: 'visa', tab: 'checklists', visaKey: '500-onshore' } },
          { label: '500 境外学生签证', target: { view: 'visa', tab: 'checklists', visaKey: '500-offshore' } },
          { label: '600 境外旅游签证', target: { view: 'visa', tab: 'checklists', visaKey: '600-offshore' } },
          { label: '600 境内旅游签证', target: { view: 'visa', tab: 'checklists', visaKey: '600-onshore' } },
          { label: '820 配偶签证（境内）', target: { view: 'visa', tab: 'checklists', visaKey: '820-onshore' } },
          { label: '309 境外配偶签证', target: { view: 'visa', tab: 'checklists', visaKey: '309-offshore' } },
          { label: '485 毕业生临时工签', target: { view: 'visa', tab: 'checklists', visaKey: '485-graduate' } },
        ],
      },
      {
        title: '上诉仲裁 · 工具与全套数据',
        items: [
          { label: 'ART 拒签上诉指南（原 AAT）', badge: '重点', target: { view: 'visa', tab: 'art' } },
          { label: '学生签 ART 2026 书面审理新规', badge: '必读', target: { view: 'visa', tab: 'art', sectionId: 'art-student' } },
          { label: '2027 绿卡双轨打分 & 费用计算器', target: { view: 'visa', tab: 'calculators' } },
          { label: '6 大核心签证 & 30 类全目录', target: { view: 'visa', tab: 'core' } },
          { label: '官方审理周期查询', badge: '78 条', target: { view: 'visa', tab: 'processing' } },
          { label: '签证条款速查', badge: '121 条', target: { view: 'visa', tab: 'conditions' } },
          { label: '实操图解攻略库', badge: '38 篇', target: { view: 'visa', tab: 'guides' } },
          { label: 'EOI · 州担 · DAMA 全量政策', target: { view: 'visa', tab: 'pr' } },
        ],
      },
    ],
  },
  {
    key: 'tutoring',
    label: '斑马讲师辅导',
    icon: BookOpen,
    align: 'center',
    groups: [
      {
        title: '1 对 1 课业辅导体系',
        items: [
          { label: '12 大院系硕博导师阵营', desc: '全学科匹配同校高分导师', target: { view: 'tutoring' } },
          { label: '17 项核心课业辅导服务', desc: '课程同步 · 论文 · 考前冲刺 · 代码', target: { view: 'tutoring', sectionId: 'tutoring-services' } },
          { label: '6V1 全流程陪跑保障', desc: '规划 · 督学 · 质检 · 课后答疑', target: { view: 'tutoring', sectionId: 'tutoring-team' } },
        ],
      },
    ],
  },
  {
    key: 'appeal',
    label: '学业申诉急救',
    icon: Scale,
    align: 'right',
    groups: [
      {
        title: '高校学术申诉 & 签证仲裁',
        items: [
          { label: '8 大高频学业危机申诉方案', desc: '挂科复议 · EC/SC · 听证 · 撤课', target: { view: 'appeal', sectionId: 'appeal-scenarios' } },
          { label: '8 步标准化申诉交付流程', desc: '48 小时极速响应 · 证据链构建', target: { view: 'appeal', sectionId: 'appeal-process' } },
          { label: '申诉防坑图文专栏', desc: '点击即读真实策略拆解', target: { view: 'appeal', sectionId: 'appeal-articles' } },
          { label: '签证拒签 ART 上诉（原 AAT）', badge: '28 天硬线', target: { view: 'visa', tab: 'art' } },
        ],
      },
    ],
  },
  {
    key: 'country',
    label: '澳新专页',
    icon: Globe,
    align: 'right',
    groups: [
      {
        title: '澳洲 & 新西兰专属落地服务',
        items: [
          { label: '澳新名校清单（澳洲八大 / 新西兰八校）', target: { view: 'country', sectionId: 'country-schools' } },
          { label: '评分体系与 12 个月全学年校历', target: { view: 'country', sectionId: 'country-calendar' } },
          { label: '澳洲落地安家 3 大护航套餐', desc: '接机 · 租房 · 银行 · TFN 税号', target: { view: 'country', sectionId: 'country-arrival' } },
          { label: '中国大陆 33 家移民局指定体检中心', badge: '可检索', target: { view: 'country', sectionId: 'country-medical' } },
        ],
      },
    ],
  },
];

export function Navbar({ activeView, onNavigate, onOpenChat }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState(null);
  const [mobileExpanded, setMobileExpanded] = useState('visa');
  const navRef = useRef(null);
  const closeTimerRef = useRef(null);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    const onClickOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenMenu(null);
      }
    };
    window.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onClickOutside);
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    };
  }, []);

  const handleMouseEnter = (key) => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    setOpenMenu(key);
  };

  const handleMouseLeave = () => {
    closeTimerRef.current = setTimeout(() => {
      setOpenMenu(null);
    }, 140);
  };

  const triggerNavigate = (target) => {
    setOpenMenu(null);
    setMobileOpen(false);
    onNavigate(target);
  };

  return (
    <header ref={navRef} className="utoo-nav fixed top-0 inset-x-0 z-40 h-[78px]">
      <div className="max-w-[1320px] mx-auto h-full px-4 sm:px-6 lg:px-10 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => triggerNavigate({ view: 'home' })}
          className="cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#087ff5] rounded-xl shrink-0"
          aria-label="返回 UTOO 优途留学首页"
        >
          <UtooLogo showZebra />
        </button>

        {/* Desktop Nav Links with Category Dropdowns */}
        <nav className="hidden lg:flex items-center gap-1" aria-label="主导航">
          {NAV_ITEMS.map((item) => {
            const active = activeView === item.key;
            const isOpen = openMenu === item.key;
            return (
              <div
                key={item.key}
                className="relative"
                onMouseEnter={() => handleMouseEnter(item.key)}
                onMouseLeave={handleMouseLeave}
              >
                <button
                  type="button"
                  onClick={() => triggerNavigate({ view: item.key })}
                  aria-expanded={isOpen}
                  aria-haspopup="menu"
                  className={`relative inline-flex items-center gap-1 px-3.5 py-2 rounded-full text-[14px] font-semibold transition-all duration-200 cursor-pointer whitespace-nowrap ${
                    active || isOpen
                      ? 'text-[#087ff5] bg-[#087ff5]/10'
                      : 'text-[#1e293b] hover:text-[#087ff5] hover:bg-[#eaf5ff]/70'
                  }`}
                >
                  <span>{item.label}</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#087ff5]' : 'text-[#667085]'
                    }`}
                  />
                  {active && (
                    <span className="absolute left-1/2 -translate-x-1/2 -bottom-0.5 w-6 h-[3px] rounded-full bg-[#f5c400]" />
                  )}
                </button>

                {/* Hover / Click Dropdown Panel */}
                {isOpen && (
                  <div
                    role="menu"
                    className={`absolute top-full pt-2.5 z-50 ${
                      item.align === 'right'
                        ? 'right-0'
                        : item.align === 'center'
                          ? 'left-1/2 -translate-x-1/2'
                          : 'left-0'
                    }`}
                  >
                    <div
                      className={`rounded-[22px] bg-white/98 backdrop-blur-xl border border-[#dce9f6] shadow-[0_24px_60px_rgba(8,35,84,0.16)] p-4 ${
                        item.wide ? 'w-[540px] grid grid-cols-2 gap-4' : 'w-[280px]'
                      }`}
                    >
                      {item.groups.map((group) => (
                        <div key={group.title} className="space-y-1">
                          <div className="px-3 pb-2 mb-1 text-[11.5px] font-extrabold tracking-wider text-[#667085] border-b border-[#eef4fb] flex items-center justify-between">
                            <span>{group.title}</span>
                          </div>
                          <div className="space-y-0.5">
                            {group.items.map((sub) => (
                              <button
                                key={sub.label}
                                type="button"
                                role="menuitem"
                                onClick={() => triggerNavigate(sub.target)}
                                className="w-full text-left px-3 py-2.5 rounded-xl hover:bg-[#f0f7ff] transition-colors group/item flex items-center justify-between gap-2 cursor-pointer"
                              >
                                <div className="min-w-0">
                                  <div className="text-[13.5px] font-bold text-[#101828] group-hover/item:text-[#087ff5] leading-snug flex items-center gap-1.5 flex-wrap">
                                    <span>{sub.label}</span>
                                    {sub.badge && (
                                      <span className="px-1.5 py-0.5 rounded-md bg-[#fff8dc] border border-[#f5c400]/60 text-[10px] font-extrabold text-[#9a6b00] leading-none">
                                        {sub.badge}
                                      </span>
                                    )}
                                  </div>
                                  {sub.desc && (
                                    <div className="text-[11.5px] text-[#667085] mt-0.5 truncate">
                                      {sub.desc}
                                    </div>
                                  )}
                                </div>
                                <ChevronRight className="w-3.5 h-3.5 text-[#98a2b3] group-hover/item:text-[#087ff5] group-hover/item:translate-x-0.5 transition-all shrink-0" />
                              </button>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* Right CTA & Mobile Trigger */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() =>
              onOpenChat(
                activeView === 'appeal'
                  ? 'appeal'
                  : activeView === 'tutoring'
                    ? 'tutoring'
                    : activeView === 'visa'
                      ? 'visa'
                      : 'study'
              )
            }
            className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-[13.5px] font-bold text-white bg-gradient-to-r from-[#087ff5] to-[#0462ca] hover:shadow-[0_10px_26px_rgba(8,127,245,0.34)] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer"
          >
            <span className="w-2 h-2 rounded-full bg-[#f5c400]" />
            <MessageCircle className="w-4 h-4" />
            <span>添加顾问微信</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="lg:hidden p-2.5 rounded-xl bg-white border border-[#dce9f6] text-[#101828] hover:border-[#087ff5] cursor-pointer"
            aria-label="切换导航菜单"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Categorized Accordion Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white/98 backdrop-blur-xl border-b border-[#dce9f6] px-4 py-4 shadow-2xl max-h-[82vh] overflow-y-auto">
          <div className="space-y-2">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = activeView === item.key;
              const expanded = mobileExpanded === item.key;
              return (
                <div
                  key={item.key}
                  className="rounded-2xl border border-[#dce9f6] bg-[#f8fbff] overflow-hidden"
                >
                  <div className="flex items-center">
                    <button
                      type="button"
                      onClick={() => triggerNavigate({ view: item.key })}
                      className={`flex-1 flex items-center gap-2.5 px-4 py-3 text-[14px] font-extrabold text-left cursor-pointer ${
                        active ? 'text-[#087ff5]' : 'text-[#101828]'
                      }`}
                    >
                      <Icon className="w-4 h-4 shrink-0 text-[#087ff5]" />
                      <span>{item.label}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setMobileExpanded(expanded ? null : item.key)}
                      className="px-4 py-3 text-[#475467] hover:text-[#087ff5] cursor-pointer"
                      aria-label={`展开 ${item.label} 子选项`}
                    >
                      <ChevronDown
                        className={`w-4 h-4 transition-transform ${expanded ? 'rotate-180 text-[#087ff5]' : ''}`}
                      />
                    </button>
                  </div>

                  {expanded && (
                    <div className="bg-white border-t border-[#eef4fb] px-3 py-2.5 space-y-3">
                      {item.groups.map((group) => (
                        <div key={group.title}>
                          <div className="px-2 pb-1 text-[11px] font-extrabold text-[#667085]">
                            {group.title}
                          </div>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1">
                            {group.items.map((sub) => (
                              <button
                                key={sub.label}
                                type="button"
                                onClick={() => triggerNavigate(sub.target)}
                                className="flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg text-[13px] font-semibold text-[#1e293b] hover:bg-[#eaf5ff] hover:text-[#087ff5] text-left cursor-pointer"
                              >
                                <span className="truncate">{sub.label}</span>
                                {sub.badge && (
                                  <span className="px-1.5 py-0.5 rounded bg-[#fff8dc] text-[#9a6b00] text-[10px] font-extrabold shrink-0">
                                    {sub.badge}
                                  </span>
                                )}
                              </button>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenChat('study');
            }}
            className="mt-3 w-full py-3 rounded-xl font-bold text-[#101828] bg-[#f5c400] hover:bg-[#e5b500] flex items-center justify-center gap-2 cursor-pointer"
          >
            <Sparkles className="w-4 h-4" />
            <span>立即对接 4 大专属微信顾问</span>
          </button>
        </div>
      )}
    </header>
  );
}
