import React, { useState } from 'react';
import { Copy, Check, MessageCircle, ArrowUpRight, ShieldAlert } from 'lucide-react';
import { UtooLogo } from './BrandLogo';
import { NAV_ITEMS } from './Navbar';
import { ADVISOR_LIST } from '../data/advisors';

export function Footer({ onNavigate, onOpenChat }) {
  const [copiedId, setCopiedId] = useState('');

  const copyId = (id) => {
    navigator.clipboard?.writeText(id).catch(() => {});
    setCopiedId(id);
    setTimeout(() => setCopiedId(''), 2000);
  };

  return (
    <footer className="bg-[#0b1526] text-white relative overflow-hidden border-t border-white/10">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 w-[520px] h-[520px] rounded-full opacity-20 blur-3xl"
        style={{ background: 'radial-gradient(circle, #087ff5 0%, transparent 70%)' }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 left-0 w-[420px] h-[420px] rounded-full opacity-15 blur-3xl"
        style={{ background: 'radial-gradient(circle, #f5c400 0%, transparent 70%)' }}
      />

      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 pt-16 pb-10 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <UtooLogo dark showZebra />
            <p className="text-[14px] text-slate-300 leading-relaxed max-w-sm">
              <strong className="text-white">UTOO 优途留学</strong> 专注澳大利亚与新西兰院校申请、转学/平行加读、RPL 认证、500/485/配偶/技术移民签证规划与落地安家；旗下课业辅导品牌{' '}
              <strong className="text-[#f5c400]">斑马讲师</strong> 提供 1 对 1 同步辅导、论文精讲、考前冲刺与 6V1 学业申诉护航。
            </p>
            <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/6 border border-white/10 text-[12px] text-slate-300">
              <span className="w-2 h-2 rounded-full bg-[#4ade80]" />
              <span>纯前端精选资讯与工具展示站 · 全程 1 对 1 微信专属对接</span>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-3">
            <h3 className="text-[12px] font-extrabold uppercase tracking-[0.22em] text-[#f5c400] mb-4">
              站点导航 · QUICK LINKS
            </h3>
            <ul className="grid grid-cols-2 lg:grid-cols-1 gap-2.5">
              {NAV_ITEMS.map((item) => (
                <li key={item.key}>
                  <button
                    type="button"
                    onClick={() => {
                      onNavigate(item.key);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="group inline-flex items-center gap-1.5 text-[14px] text-slate-300 hover:text-white transition-colors cursor-pointer"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 text-[#f5c400] transition-all" />
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* 4 Official WeChat Advisors */}
          <div className="lg:col-span-5">
            <h3 className="text-[12px] font-extrabold uppercase tracking-[0.22em] text-[#f5c400] mb-4">
              官方客服微信 · DIRECT WECHAT
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {ADVISOR_LIST.map((adv) => {
                const isGold = adv.accent === 'gold';
                const copied = copiedId === adv.wechat;
                return (
                  <div
                    key={adv.key}
                    className="rounded-2xl bg-white/5 hover:bg-white/8 border border-white/10 p-3.5 transition-colors flex flex-col justify-between gap-2.5"
                  >
                    <div className="flex items-center gap-2.5">
                      <img
                        src={adv.avatar}
                        alt={adv.role}
                        className={`w-10 h-10 rounded-full object-cover ring-2 ${
                          isGold ? 'ring-[#f5c400]' : 'ring-[#2e9bff]'
                        }`}
                      />
                      <div className="min-w-0">
                        <div className="text-[12px] font-bold text-slate-300 truncate">{adv.brand}</div>
                        <div className="text-[13.5px] font-extrabold text-white truncate">{adv.role}</div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between gap-1.5 pt-2 border-t border-white/10">
                      <span className="text-[12px] font-mono font-bold text-[#f5c400] whitespace-nowrap">
                        {adv.wechat}
                      </span>
                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          onClick={() => copyId(adv.wechat)}
                          className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[10.5px] font-bold bg-white/10 hover:bg-[#f5c400] text-white hover:text-[#101828] transition-colors cursor-pointer"
                          title="复制微信号"
                        >
                          {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                          <span>{copied ? '已复制' : '复制'}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => onOpenChat(adv.key)}
                          className="p-1.5 rounded-lg bg-[#087ff5] hover:bg-[#1d90ff] text-white transition-colors cursor-pointer"
                          title={`咨询${adv.role}`}
                          aria-label={`咨询${adv.role}`}
                        >
                          <MessageCircle className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Compliance & Bottom Bar */}
        <div className="pt-7 flex flex-col md:flex-row md:items-center justify-between gap-4 text-[12px] text-slate-400">
          <div className="flex items-start gap-2 max-w-3xl leading-relaxed">
            <ShieldAlert className="w-4 h-4 text-[#f5c400] shrink-0 mt-0.5" />
            <span>
              合规与信息提示：本站课程、签证政府费、审理周期及 2027 技术移民新打分表数据均整理自澳大利亚政府公开资料（快照更新至 2026 年 12 月），仅供留学与学业规划参考；UTOO 优途留学与斑马讲师为独立留学规划与课业辅导咨询机构，并非政府部门或 RTO 颁证实体，具体录取、签证与校方申诉结果均以院校及官方最新政策为准。
            </span>
          </div>
          <div className="shrink-0 text-slate-400 font-medium">
            © 2026 UTOO 优途留学 × 斑马讲师
          </div>
        </div>
      </div>
    </footer>
  );
}
