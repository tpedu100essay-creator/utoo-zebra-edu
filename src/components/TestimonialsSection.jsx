import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, ZoomIn, X, Star, CheckCircle } from 'lucide-react';
import { CHAT_SHOWCASES, TESTIMONIAL_COLUMNS } from '../data/mentorsAndReviews';
import { ASSETS } from '../data/assets';
import { UtooLogo } from './BrandLogo';

function BrandedChatCard({ chat, large = false }) {
  return (
    <div className={`relative bg-[#f5f7fb] rounded-[20px] overflow-hidden border border-white/80 flex flex-col ${large ? 'p-5 sm:p-6' : 'p-3.5 h-full'} utoo-chat-watermark`}>
      {/* Repeating Subtle UTOO x Zebra Brand Watermark Overlay (ZERO competitor watermark!) */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 flex items-center justify-center overflow-hidden opacity-[0.08] -rotate-18"
      >
        <div className="flex flex-col items-center gap-1 scale-110">
          <UtooLogo showZebra />
          <span className="text-[11px] font-extrabold tracking-[0.28em] text-[#062e63]">
            UTOO 优途留学 × 斑马讲师 · 真实学员反馈
          </span>
        </div>
      </div>

      {/* Chat Top Header */}
      <div className="relative z-10 flex items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-[#e2e8f0]">
        <div className="flex items-center gap-2 min-w-0">
          <img src={ASSETS.logoZebra} alt="斑马讲师" className="w-7 h-7 rounded-lg object-cover ring-1 ring-[#f5c400]" />
          <div className="min-w-0">
            <div className="text-[12.5px] font-extrabold text-[#101828] truncate">{chat.school}</div>
            <div className="text-[10.5px] font-semibold text-[#087ff5] truncate">{chat.tag}</div>
          </div>
        </div>
        <span className="text-[10px] font-semibold text-[#64748b] shrink-0">{chat.date}</span>
      </div>

      {/* Messages */}
      <div className={`relative z-10 flex-1 space-y-2.5 ${large ? 'text-[14px]' : 'text-[11.5px]'} overflow-y-auto`}>
        {chat.messages.map((m, i) =>
          m.from === 'student' ? (
            <div key={i} className="flex items-start gap-2">
              <div className="w-6 h-6 rounded-full bg-[#087ff5]/15 text-[#087ff5] font-extrabold text-[10.5px] flex items-center justify-center shrink-0 mt-0.5">
                学
              </div>
              <div className="bg-white border border-[#e2ebf6] text-[#1e293b] px-3 py-2 rounded-2xl rounded-tl-sm shadow-2xs leading-relaxed max-w-[84%]">
                {m.text}
              </div>
            </div>
          ) : (
            <div key={i} className="flex items-start justify-end gap-2">
              <div className="bg-[#95ec69] text-[#101828] font-medium px-3 py-2 rounded-2xl rounded-tr-sm shadow-2xs leading-relaxed max-w-[84%]">
                {m.text}
              </div>
              <img
                src={ASSETS.mentorKoalaBusiness}
                alt="顾问"
                className="w-6 h-6 rounded-full object-cover ring-1 ring-[#087ff5]/40 shrink-0 mt-0.5"
              />
            </div>
          )
        )}
      </div>

      {/* Brand Footer Stamp */}
      <div className="relative z-10 mt-2.5 pt-2 border-t border-[#e2e8f0] flex items-center justify-between text-[10px] font-bold text-[#64748b]">
        <span className="inline-flex items-center gap-1 text-[#087ff5]">
          <CheckCircle className="w-3 h-3" />
          <span>UTOO 优途留学 × 斑马讲师 脱敏实录</span>
        </span>
        <span className="px-2 py-0.5 rounded bg-[#f5c400]/25 text-[#8a6500]">{chat.advisorTag}</span>
      </div>
    </div>
  );
}

export function TestimonialsSection() {
  const [idx, setIdx] = useState(0);
  const [zoomed, setZoomed] = useState(false);

  const currentChat = CHAT_SHOWCASES[idx];
  const prev = () => setIdx((i) => (i - 1 + CHAT_SHOWCASES.length) % CHAT_SHOWCASES.length);
  const next = () => setIdx((i) => (i + 1) % CHAT_SHOWCASES.length);

  return (
    <section className="py-20 sm:py-24 relative overflow-hidden">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Heading + UTOO Branded WeChat Praise Frame (380x460 spirit) */}
          <div className="lg:col-span-4 flex flex-col">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#dce9f6] shadow-xs self-start mb-4">
              <span className="text-[11px] font-extrabold tracking-[0.26em] uppercase text-[#087ff5]">
                TESTIMONIALS
              </span>
            </div>
            <h2 className="text-[32px] sm:text-[42px] font-extrabold text-[#101828] tracking-tight leading-tight">
              学员<span className="text-[#087ff5]">真实好评</span>
            </h2>
            <p className="mt-3 text-[14.5px] text-[#475467] leading-relaxed">
              每一份顺利下签的喜悦、每一次期末提分与申诉翻盘的反馈，都是 UTOO 优途留学与斑马讲师持续打磨交付的动力。
            </p>

            {/* Brand Blue-Gold Chat Showcase Frame */}
            <div className="mt-6 rounded-[28px] p-4 bg-gradient-to-br from-[#2b8fff] via-[#087ff5] to-[#0a56c9] shadow-[0_20px_50px_rgba(8,100,220,0.28)] flex flex-col h-[460px]">
              <div className="relative flex-1 min-h-0">
                <BrandedChatCard chat={currentChat} />
                <button
                  type="button"
                  onClick={() => setZoomed(true)}
                  className="absolute bottom-3 right-3 z-20 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/95 hover:bg-[#f5c400] text-[#087ff5] hover:text-[#101828] text-[11.5px] font-extrabold shadow-md border border-[#d6e6fa] transition-colors cursor-pointer"
                >
                  <ZoomIn className="w-3.5 h-3.5" />
                  <span>点击放大查看</span>
                </button>
              </div>

              {/* Carousel Controls */}
              <div className="mt-3.5 flex items-center justify-between px-1">
                <div className="flex items-center gap-1.5">
                  {CHAT_SHOWCASES.map((c, i) => (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => setIdx(i)}
                      aria-label={`切换到第 ${i + 1} 条好评`}
                      className={`h-2 rounded-full transition-all cursor-pointer ${
                        i === idx ? 'w-6 bg-[#f5c400]' : 'w-2 bg-white/45 hover:bg-white/75'
                      }`}
                    />
                  ))}
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={prev}
                    className="w-8 h-8 rounded-full border border-white/40 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
                    aria-label="上一条好评"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={next}
                    className="w-8 h-8 rounded-full border border-white/40 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
                    aria-label="下一条好评"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Signature 3-Column Bidirectional Infinite Vertical Marquee */}
          <div className="lg:col-span-8 lg:pt-14">
            <div className="vmarquee-wrap vmarquee-mask h-[520px] sm:h-[580px] overflow-hidden grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
              {TESTIMONIAL_COLUMNS.map((col, colIdx) => {
                const dur = colIdx === 0 ? '42s' : colIdx === 1 ? '50s' : '56s';
                const doubled = [...col, ...col];
                return (
                  <div
                    key={colIdx}
                    className={`overflow-hidden ${colIdx === 1 ? 'hidden sm:block' : ''} ${colIdx === 2 ? 'hidden xl:block' : ''}`}
                  >
                    <ul
                      className={`vmarquee-col space-y-4 ${colIdx === 1 ? 'reverse' : ''}`}
                      style={{ '--dur': dur }}
                    >
                      {doubled.map((item, i) => (
                        <li
                          key={`${colIdx}-${i}`}
                          className="rounded-2xl bg-white border border-[#e3eefb] p-5 shadow-[0_6px_20px_rgba(8,52,112,0.05)] hover:-translate-y-1 hover:border-[#087ff5]/40 transition-all duration-300"
                        >
                          <div className="flex items-center justify-between gap-2 mb-3">
                            <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-[#eaf5ff] text-[#087ff5]">
                              {item.tag}
                            </span>
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-bold bg-[#fff7d6] text-[#b57c00]">
                              <Star className="w-3 h-3 fill-[#f5c400] text-[#f5c400]" />
                              5.0 满分推荐
                            </span>
                          </div>
                          <p className="text-[13.5px] text-[#344054] leading-[1.7]">{item.text}</p>
                          <div className="mt-4 pt-3 border-t border-[#f1f5f9] flex items-center gap-2.5">
                            <div
                              className={`w-8 h-8 rounded-full font-extrabold text-[13px] flex items-center justify-center shrink-0 ${
                                colIdx === 1
                                  ? 'bg-[#f5c400] text-[#101828]'
                                  : 'bg-[#087ff5] text-white'
                              }`}
                            >
                              {item.initial}
                            </div>
                            <div>
                              <div className="text-[13px] font-bold text-[#101828] leading-none">
                                {item.student}
                              </div>
                              <div className="text-[11.5px] text-[#64748b] mt-1 leading-none">
                                {item.school}
                              </div>
                            </div>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox Modal when clicking "点击放大查看" */}
      <AnimatePresence>
        {zoomed && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setZoomed(false)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            style={{ background: 'rgba(8,17,34,0.74)', backdropFilter: 'blur(10px)' }}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-[540px] bg-gradient-to-br from-[#2b8fff] to-[#0a56c9] p-4 rounded-[26px] shadow-2xl relative"
            >
              <button
                type="button"
                onClick={() => setZoomed(false)}
                className="absolute -top-3 -right-3 w-9 h-9 rounded-full bg-[#101828] text-white hover:bg-[#f5c400] hover:text-[#101828] flex items-center justify-center shadow-lg cursor-pointer"
                aria-label="关闭大图"
              >
                <X className="w-4 h-4" />
              </button>
              <BrandedChatCard chat={currentChat} large />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
