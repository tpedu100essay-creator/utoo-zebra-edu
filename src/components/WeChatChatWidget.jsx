import React, { useState, useRef, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { MessageCircle, X, Send, Copy, Check, ArrowUp, GraduationCap, ShieldCheck, BookOpen, Scale } from 'lucide-react';
import { ADVISORS, ADVISOR_LIST, routeMessageToAdvisor } from '../data/advisors';

const QUICK_TOPICS = [
  { label: '澳洲选校 / 转学 / RPL', key: 'study' },
  { label: '500学签 / 485 / 绿卡', key: 'visa' },
  { label: '斑马讲师 1对1 辅导', key: 'tutoring' },
  { label: '挂科 / 学术不端申诉', key: 'appeal' },
];

export function WeChatChatWidget({ isOpen, initialAdvisorKey, onOpen, onClose }) {
  const [selectedKey, setSelectedKey] = useState(initialAdvisorKey || 'study');
  const [input, setInput] = useState('');
  const [copiedId, setCopiedId] = useState('');
  const [messages, setMessages] = useState([]);
  const bottomRef = useRef(null);

  useEffect(() => {
    const key = initialAdvisorKey || 'study';
    setSelectedKey(key);
    const adv = ADVISORS[key] || ADVISORS.study;
    setMessages([
      {
        id: `init-${key}-${Date.now()}`,
        from: 'advisor',
        advisor: adv,
        text: adv.greeting,
      },
    ]);
  }, [initialAdvisorKey, isOpen]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const copyWechat = (wechat) => {
    navigator.clipboard?.writeText(wechat).catch(() => {});
    setCopiedId(wechat);
    setTimeout(() => setCopiedId(''), 2200);
  };

  const handleSend = (textOverride, forcedKey) => {
    const raw = (textOverride ?? input).trim();
    if (!raw) return;
    const matched = forcedKey ? ADVISORS[forcedKey] : routeMessageToAdvisor(raw, selectedKey);
    setSelectedKey(matched.key);
    setInput('');

    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, from: 'user', text: raw },
      {
        id: `a-${Date.now() + 1}`,
        from: 'advisor',
        advisor: matched,
        text: `已收到您的问题！本网站为展示站，为了更高效、保密地为您提供 1 对 1 方案，请直接添加【${matched.brand} · ${matched.role}】微信，备注您的学校/需求即可优先对接：`,
      },
    ]);
  };

  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <>
      {/* Desktop/Tablet Right Floating Quick Dock (Frosted blueprint floating capsule) */}
      <div className="hidden sm:flex fixed right-4 bottom-5 z-30 flex-col gap-1.5 p-1.5 rounded-2xl bg-[#f4f9ff]/95 backdrop-blur-xl border border-[#cce4ff] shadow-[0_14px_38px_rgba(5,55,115,0.16)]">
        {[
          { key: 'study', label: '留学', icon: GraduationCap, accent: 'text-[#087ff5]' },
          { key: 'visa', label: '签证', icon: ShieldCheck, accent: 'text-[#087ff5]' },
          { key: 'tutoring', label: '辅导', icon: BookOpen, accent: 'text-[#b58300]' },
          { key: 'appeal', label: '申诉', icon: Scale, accent: 'text-[#d9480f]' },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.key}
              type="button"
              onClick={() => onOpen(item.key)}
              className="w-12 h-12 rounded-xl bg-white hover:bg-[#087ff5] text-[#101828] hover:text-white border border-[#e3eefb] flex flex-col items-center justify-center gap-0.5 transition-all duration-200 cursor-pointer group shadow-xs"
              title={`联系${item.label}微信顾问`}
            >
              <Icon className={`w-4 h-4 ${item.accent} group-hover:text-[#f5c400] transition-colors`} />
              <span className="text-[10.5px] font-bold leading-none">{item.label}</span>
            </button>
          );
        })}
        <button
          type="button"
          onClick={scrollTop}
          className="w-12 h-9 rounded-xl bg-[#eaf5ff] hover:bg-[#101828] text-[#087ff5] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
          aria-label="返回顶部"
          title="返回顶部"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      </div>

      {/* Mobile Compact Floating WeChat FAB (zero card overlap on 390px viewports) */}
      {!isOpen && (
        <button
          type="button"
          onClick={() => onOpen(selectedKey || 'study')}
          className="sm:hidden fixed right-3.5 bottom-4 z-30 inline-flex items-center gap-2 px-4 py-3 rounded-full bg-gradient-to-r from-[#087ff5] to-[#0462ca] text-white font-extrabold text-[13px] shadow-[0_12px_30px_rgba(8,127,245,0.38)] border border-white/30 cursor-pointer"
          aria-label="打开微信顾问分流客服"
        >
          <span className="w-2 h-2 rounded-full bg-[#f5c400]" />
          <MessageCircle className="w-4 h-4" />
          <span>微信顾问</span>
        </button>
      )}

      {/* Interactive Zero-API WeChat Routing Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 360, damping: 30 }}
            className="fixed right-3 sm:right-20 bottom-5 z-50 w-[min(410px,calc(100vw-24px))] h-[min(600px,calc(100vh-100px))] bg-white rounded-[24px] shadow-[0_24px_80px_rgba(6,46,99,0.28)] border border-[#dce9f6] flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="shrink-0 bg-gradient-to-r from-[#087ff5] to-[#0458be] px-5 py-4 text-white">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-full bg-[#f5c400] text-[#101828] flex items-center justify-center font-extrabold shadow-sm">
                    <MessageCircle className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[15px] font-extrabold leading-tight">UTOO × 斑马讲师 专属客服</div>
                    <div className="text-[11.5px] text-white/85 flex items-center gap-1.5 mt-0.5">
                      <span className="w-2 h-2 rounded-full bg-[#4ade80]" />
                      <span>发送任意需求，自动匹配专属微信号</span>
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center cursor-pointer"
                  aria-label="关闭咨询窗口"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* 4 Advisor Switch Pills */}
              <div className="mt-3 grid grid-cols-4 gap-1.5">
                {ADVISOR_LIST.map((adv) => (
                  <button
                    key={adv.key}
                    type="button"
                    onClick={() => {
                      setSelectedKey(adv.key);
                      setMessages((prev) => [
                        ...prev,
                        {
                          id: `sw-${adv.key}-${Date.now()}`,
                          from: 'advisor',
                          advisor: adv,
                          text: adv.greeting,
                        },
                      ]);
                    }}
                    className={`py-1.5 px-1 rounded-lg text-[11px] font-bold transition-all cursor-pointer truncate ${
                      selectedKey === adv.key
                        ? 'bg-[#f5c400] text-[#101828] shadow-sm'
                        : 'bg-white/15 text-white hover:bg-white/25'
                    }`}
                  >
                    {adv.key === 'study' ? '留学顾问' : adv.key === 'visa' ? '签证顾问' : adv.key === 'tutoring' ? '斑马辅导' : '申诉专员'}
                  </button>
                ))}
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3.5 bg-[#f6faff]">
              {messages.map((m) =>
                m.from === 'user' ? (
                  <div key={m.id} className="flex justify-end">
                    <div className="max-w-[82%] px-3.5 py-2.5 rounded-2xl rounded-tr-sm bg-[#087ff5] text-white text-[13.5px] leading-relaxed shadow-xs">
                      {m.text}
                    </div>
                  </div>
                ) : (
                  <div key={m.id} className="flex items-start gap-2.5">
                    <img
                      src={m.advisor.avatar}
                      alt={m.advisor.role}
                      className="w-9 h-9 rounded-full object-cover ring-2 ring-white shadow-sm shrink-0 mt-0.5"
                    />
                    <div className="flex-1 min-w-0 space-y-2">
                      <div className="px-3.5 py-2.5 rounded-2xl rounded-tl-sm bg-white border border-[#dce9f6] text-[#1e293b] text-[13px] leading-relaxed shadow-xs">
                        {m.text}
                      </div>
                      {/* Prominent WeChat Copy Card */}
                      <div className="rounded-2xl bg-white border-2 border-[#f5c400] p-3 shadow-sm">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[11px] font-extrabold px-2 py-0.5 rounded-full bg-[#087ff5]/10 text-[#087ff5]">
                            {m.advisor.brand} · {m.advisor.role}
                          </span>
                          <span className="text-[10.5px] font-semibold text-[#64748b]">添加微信直聊</span>
                        </div>
                        <div className="mt-2 flex items-center justify-between gap-2 bg-[#fffbeb] px-3 py-2 rounded-xl border border-[#f5c400]/40">
                          <div>
                            <div className="text-[10.5px] text-[#64748b] font-medium">官方微信号 WeChat ID</div>
                            <div className="text-[16px] font-extrabold font-mono text-[#101828] tracking-wide">
                              {m.advisor.wechat}
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => copyWechat(m.advisor.wechat)}
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-[12px] font-bold bg-[#101828] hover:bg-[#087ff5] text-white transition-colors cursor-pointer shrink-0"
                          >
                            {copiedId === m.advisor.wechat ? <Check className="w-3.5 h-3.5 text-[#f5c400]" /> : <Copy className="w-3.5 h-3.5" />}
                            <span>{copiedId === m.advisor.wechat ? '已复制' : '一键复制'}</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                )
              )}
              <div ref={bottomRef} />
            </div>

            {/* Quick Prompt Chips */}
            <div className="shrink-0 px-3.5 pt-2.5 pb-1.5 bg-white border-t border-[#e6effa] flex flex-wrap gap-1.5">
              {QUICK_TOPICS.map((t) => (
                <button
                  key={t.key}
                  type="button"
                  onClick={() => handleSend(`我想咨询：${t.label}`, t.key)}
                  className="px-2.5 py-1 rounded-full text-[11.5px] font-semibold bg-[#f0f7ff] hover:bg-[#087ff5] text-[#087ff5] hover:text-white transition-colors cursor-pointer"
                >
                  {t.label}
                </button>
              ))}
            </div>

            {/* Input Form */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              className="shrink-0 p-3 bg-white flex items-center gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="输入院校或问题，立即获取对应顾问微信..."
                className="flex-1 px-3.5 py-2.5 rounded-xl bg-[#f6faff] border border-[#dce9f6] focus:border-[#087ff5] focus:outline-none text-[13.5px] text-[#101828]"
              />
              <button
                type="submit"
                className="px-4 py-2.5 rounded-xl bg-[#087ff5] hover:bg-[#0462ca] text-white font-bold text-[13px] inline-flex items-center gap-1.5 transition-colors cursor-pointer shrink-0"
              >
                <Send className="w-4 h-4" />
                <span>发送</span>
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
