import React, { useState } from 'react';
import { Menu, X, MessageCircle, Compass, GraduationCap, ShieldCheck, BookOpen, Scale, Globe } from 'lucide-react';
import { UtooLogo } from './BrandLogo';

export const NAV_ITEMS = [
  { key: 'home', label: '首页总览', icon: Compass },
  { key: 'study', label: '澳洲选校 · RPL', icon: GraduationCap },
  { key: 'visa', label: '签证与绿卡', icon: ShieldCheck },
  { key: 'tutoring', label: '斑马讲师辅导', icon: BookOpen },
  { key: 'appeal', label: '学业申诉急救', icon: Scale },
  { key: 'country', label: '澳新专页', icon: Globe },
];

export function Navbar({ activeView, onNavigate, onOpenChat }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (key) => {
    onNavigate(key);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="utoo-nav fixed top-0 inset-x-0 z-40 h-[78px]">
      <div className="max-w-[1320px] mx-auto h-full px-4 sm:px-6 lg:px-10 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#087ff5] rounded-xl"
          aria-label="返回 UTOO 优途留学首页"
        >
          <UtooLogo showZebra />
        </button>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center gap-1" aria-label="主导航">
          {NAV_ITEMS.map((item) => {
            const active = activeView === item.key;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => handleNav(item.key)}
                className={`relative px-3.5 py-2 rounded-full text-[14px] font-semibold transition-all duration-200 cursor-pointer whitespace-nowrap ${
                  active
                    ? 'text-[#087ff5] bg-[#087ff5]/10'
                    : 'text-[#1e293b] hover:text-[#087ff5] hover:bg-[#eaf5ff]/70'
                }`}
              >
                {item.label}
                {active && (
                  <span className="absolute left-1/2 -translate-x-1/2 -bottom-0.5 w-5 h-[3px] rounded-full bg-[#f5c400]" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right CTA & Mobile Trigger */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => onOpenChat(activeView === 'appeal' ? 'appeal' : activeView === 'tutoring' ? 'tutoring' : activeView === 'visa' ? 'visa' : 'study')}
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

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white/95 backdrop-blur-xl border-b border-[#dce9f6] px-4 py-4 shadow-xl">
          <div className="grid grid-cols-2 gap-2">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = activeView === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => handleNav(item.key)}
                  className={`flex items-center gap-2 px-3.5 py-3 rounded-xl text-[14px] font-semibold cursor-pointer ${
                    active
                      ? 'bg-[#087ff5] text-white shadow-md'
                      : 'bg-[#f6faff] text-[#101828] hover:bg-[#eaf5ff]'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.label}</span>
                </button>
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
            <MessageCircle className="w-4 h-4" />
            <span>立即对接 4 大专属微信顾问</span>
          </button>
        </div>
      )}
    </header>
  );
}
