import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X, Clock, Calendar, Check, Copy, BookOpenCheck, Sparkles, Link2, ExternalLink, ClipboardList } from 'lucide-react';
import { ADVISORS } from '../data/advisors';

/**
 * macOS / Desktop Document Window Reader Modal
 * Pops up centered on the current page (does NOT fill fullscreen) with blurred dimmed backdrop,
 * delivering a refined floating desktop document reader for pure editorial news articles.
 */
export function DocumentModal({ article, onClose, onOpenChat }) {
  const [copied, setCopied] = useState(false);
  const [linkCopied, setLinkCopied] = useState(false);

  useEffect(() => {
    if (!article) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [article, onClose]);

  const advisor = article ? ADVISORS[article.advisorKey] || ADVISORS.study : null;

  const handleCopy = () => {
    if (!advisor) return;
    navigator.clipboard?.writeText(advisor.wechat).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleCopyLink = () => {
    if (!article) return;
    const shareUrl = `${window.location.origin}${window.location.pathname}#post/${article.id}`;
    navigator.clipboard?.writeText(shareUrl).catch(() => {});
    setLinkCopied(true);
    setTimeout(() => setLinkCopied(false), 2000);
  };

  return (
    <AnimatePresence>
      {article && (
        <motion.div
          key="doc-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          style={{
            background: 'rgba(8, 17, 34, 0.72)',
            backdropFilter: 'blur(12px)',
            WebkitBackdropFilter: 'blur(12px)',
          }}
          role="dialog"
          aria-modal="true"
          aria-label={article.title}
        >
          <motion.div
            key={article.id}
            initial={{ opacity: 0, scale: 0.92, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 16 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[880px] max-h-[84vh] bg-white rounded-[24px] shadow-[0_32px_100px_rgba(4,24,64,0.48)] border border-white/60 flex flex-col overflow-hidden"
          >
            {/* Desktop Document Window Chrome Bar */}
            <div className="shrink-0 px-5 sm:px-6 py-3.5 bg-[#0d1729] text-white flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="hidden sm:flex items-center gap-1.5 shrink-0">
                  <span className="w-3 h-3 rounded-full bg-[#ff5f57]" />
                  <span className="w-3 h-3 rounded-full bg-[#f5c400]" />
                  <span className="w-3 h-3 rounded-full bg-[#28c840]" />
                </div>
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#087ff5] text-white shrink-0">
                  {article.badge}
                </span>
                <span className="text-[12px] text-white/70 truncate font-medium">
                  {article.code} · UTOO × 斑马讲师 深度图文专栏
                </span>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/12 hover:bg-white/22 text-white text-[11.5px] font-bold transition-colors cursor-pointer whitespace-nowrap"
                  title="复制本帖直达链接"
                >
                  {linkCopied ? <Check className="w-3.5 h-3.5 text-[#f5c400]" /> : <Link2 className="w-3.5 h-3.5" />}
                  <span>{linkCopied ? '已复制链接' : '复制本帖链接'}</span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center text-white transition-colors cursor-pointer shrink-0"
                  aria-label="关闭文档阅读窗口"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Scrollable Document Body */}
            <div className="flex-1 overflow-y-auto px-5 sm:px-9 py-6 sm:py-8">
              <div className="relative rounded-[18px] overflow-hidden mb-6 border border-[#dce9f6] aspect-[16/8.2] bg-[#eaf5ff]">
                <img
                  src={article.cover}
                  alt={article.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#062e63]/65 via-transparent to-transparent" />
                <div className="absolute bottom-3.5 left-4 right-4 flex flex-wrap items-center gap-3 text-white text-[12px] font-semibold">
                  <span className="inline-flex items-center gap-1.5 bg-white/18 backdrop-blur-md px-3 py-1 rounded-full">
                    <Calendar className="w-3.5 h-3.5 text-[#f5c400]" />
                    {article.date}
                  </span>
                  <span className="inline-flex items-center gap-1.5 bg-white/18 backdrop-blur-md px-3 py-1 rounded-full">
                    <Clock className="w-3.5 h-3.5 text-[#f5c400]" />
                    {article.readTime}
                  </span>
                </div>
              </div>

              <h2 className="text-[22px] sm:text-[28px] font-extrabold text-[#101828] leading-snug tracking-tight">
                {article.title}
              </h2>
              <p className="mt-3 text-[15px] text-[#475467] leading-relaxed bg-[#f6faff] border-l-4 border-[#087ff5] px-4 py-3 rounded-r-xl">
                {article.summary}
              </p>

              {article.officialLinks?.length > 0 && (
                <div className="mt-5 rounded-2xl bg-[#f0f7ff] border border-[#cce4ff] p-4">
                  <div className="flex items-center gap-2 text-[13px] font-extrabold text-[#062e63] mb-2.5">
                    <ExternalLink className="w-4 h-4 text-[#087ff5]" />
                    <span>官方直达办理入口 / 权威链接</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {article.officialLinks.map((lnk) => (
                      <a
                        key={lnk.url}
                        href={lnk.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white hover:bg-[#087ff5] text-[#087ff5] hover:text-white border border-[#cce4ff] text-[12.5px] font-bold transition-colors"
                      >
                        <span>{lnk.label}</span>
                        <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                      </a>
                    ))}
                  </div>
                </div>
              )}

              {article.prepItems?.length > 0 && (
                <div className="mt-5 rounded-2xl bg-[#f8fafc] border border-[#e2e8f0] p-4">
                  <div className="flex items-center gap-2 text-[13px] font-extrabold text-[#101828] mb-2.5">
                    <ClipboardList className="w-4 h-4 text-[#087ff5]" />
                    <span>操作前准备清单</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {article.prepItems.map((it) => (
                      <span
                        key={it}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-[#dce9f6] text-[12.5px] font-medium text-[#344054]"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#f5c400] shrink-0" />
                        <span>{it}</span>
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-7 space-y-6">
                {article.sections.map((sec, idx) => (
                  <div key={idx}>
                    <h3 className="text-[17px] sm:text-[18px] font-bold text-[#062e63] flex items-center gap-2">
                      <span className="w-6 h-6 rounded-lg bg-[#087ff5]/12 text-[#087ff5] text-[12px] font-extrabold inline-flex items-center justify-center shrink-0">
                        0{idx + 1}
                      </span>
                      <span>{sec.heading}</span>
                    </h3>
                    <p className="mt-2.5 text-[15px] text-[#344054] leading-[1.85]">
                      {sec.body}
                    </p>
                  </div>
                ))}
              </div>

              {article.takeaways?.length > 0 && (
                <div className="mt-7 rounded-2xl bg-gradient-to-br from-[#fffbeb] to-[#f6faff] border border-[#f5c400]/45 p-5">
                  <div className="flex items-center gap-2 text-[14px] font-extrabold text-[#101828] mb-3">
                    <BookOpenCheck className="w-4 h-4 text-[#087ff5]" />
                    <span>核心实操要点速记</span>
                  </div>
                  <ul className="space-y-2">
                    {article.takeaways.map((tip, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-[14px] text-[#344054] leading-relaxed">
                        <span className="w-5 h-5 rounded-full bg-[#f5c400] text-[#101828] text-[11px] font-extrabold inline-flex items-center justify-center shrink-0 mt-0.5">
                          {i + 1}
                        </span>
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Bottom Advisor WeChat Dock */}
            {advisor && (
              <div className="shrink-0 px-5 sm:px-7 py-4 bg-[#f6faff] border-t border-[#dce9f6] flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <img
                    src={advisor.avatar}
                    alt={advisor.role}
                    className="w-11 h-11 rounded-full object-cover ring-2 ring-[#087ff5]/30"
                  />
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-[14px] font-bold text-[#101828]">{advisor.brand} · {advisor.role}</span>
                      <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-[#f5c400]/25 text-[#8a6500]">
                        1对1 答疑
                      </span>
                    </div>
                    <p className="text-[12.5px] text-[#475467]">
                      微信：<strong className="text-[#087ff5] font-mono">{advisor.wechat}</strong>（遇到同类情况直接加微信评估）
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-[13px] font-bold bg-[#f5c400] hover:bg-[#e5b600] text-[#101828] transition-colors cursor-pointer"
                  >
                    {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                    <span>{copied ? '已复制微信号' : `复制 ${advisor.wechat}`}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenChat(advisor.key);
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-[13px] font-bold bg-[#087ff5] hover:bg-[#0462ca] text-white transition-colors cursor-pointer"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>在线咨询</span>
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
