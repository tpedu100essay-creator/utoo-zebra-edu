import React, { useState, useRef } from 'react';
import { ChevronLeft, ChevronRight, Sparkles, MessageCircle, RotateCw } from 'lucide-react';
import { MENTOR_TUTORS, APPEAL_SPECIALISTS } from '../data/mentorsAndReviews';

export function MentorFlipSection({ defaultTab = 'tutors', onOpenChat, compactHeader = false }) {
  const [tab, setTab] = useState(defaultTab);
  const [flippedId, setFlippedId] = useState(null);
  const railRef = useRef(null);

  const list = tab === 'tutors' ? MENTOR_TUTORS : APPEAL_SPECIALISTS;

  const scrollRail = (dir) => {
    if (!railRef.current) return;
    railRef.current.scrollBy({ left: dir * 340, behavior: 'smooth' });
  };

  return (
    <section className="py-20 sm:py-24 relative overflow-hidden">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Header Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#dce9f6] shadow-xs mb-4">
              <span className="w-2 h-2 rounded-full bg-[#f5c400]" />
              <span className="text-[11px] font-extrabold tracking-[0.26em] uppercase text-[#087ff5]">
                ZEBRA & KOALA MENTORS
              </span>
            </div>
            <h2 className="text-[30px] sm:text-[42px] font-extrabold text-[#101828] tracking-tight leading-[1.15]">
              {compactHeader ? '严选同校硕博导师与申诉专家' : (
                <>
                  金边斑马 × 蓝边考拉，
                  <span className="text-[#087ff5]">严选名校硕博师资</span>
                </>
              )}
            </h2>
            <p className="mt-3 text-[15.5px] text-[#475467] max-w-2xl">
              悬停或轻点任意导师卡片触发 <strong className="text-[#101828]">3D 翻转</strong>，查看完整院校履历、授课风格与擅长科目，支持一键匹配同专业导师。
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Dual Tab Switch */}
            <div className="inline-flex p-1 rounded-full bg-white border border-[#dce9f6] shadow-xs">
              <button
                type="button"
                onClick={() => {
                  setTab('tutors');
                  setFlippedId(null);
                }}
                className={`px-5 py-2 rounded-full text-[13.5px] font-bold transition-all cursor-pointer ${
                  tab === 'tutors'
                    ? 'bg-[#087ff5] text-white shadow-sm'
                    : 'text-[#475467] hover:text-[#101828]'
                }`}
              >
                斑马讲师 · 辅导导师 ({MENTOR_TUTORS.length})
              </button>
              <button
                type="button"
                onClick={() => {
                  setTab('appeals');
                  setFlippedId(null);
                }}
                className={`px-5 py-2 rounded-full text-[13.5px] font-bold transition-all cursor-pointer ${
                  tab === 'appeals'
                    ? 'bg-[#101828] text-[#f5c400] shadow-sm'
                    : 'text-[#475467] hover:text-[#101828]'
                }`}
              >
                资深申诉专家 ({APPEAL_SPECIALISTS.length})
              </button>
            </div>

            {/* Rail Controls */}
            <div className="hidden sm:flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollRail(-1)}
                className="w-10 h-10 rounded-full bg-white border border-[#dce9f6] hover:border-[#087ff5] hover:text-[#087ff5] flex items-center justify-center transition-colors cursor-pointer"
                aria-label="向左浏览导师"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => scrollRail(1)}
                className="w-10 h-10 rounded-full bg-white border border-[#dce9f6] hover:border-[#087ff5] hover:text-[#087ff5] flex items-center justify-center transition-colors cursor-pointer"
                aria-label="向右浏览导师"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* 300x460 Horizontal Flip Card Rail */}
        <div
          ref={railRef}
          className="flex gap-5 overflow-x-auto overflow-y-hidden no-scrollbar pb-3 pt-2 snap-x snap-mandatory scroll-smooth"
        >
          {list.map((m) => {
            const isZebra = m.mascotType === 'zebra';
            const isFlipped = flippedId === m.id;
            return (
              <div
                key={m.id}
                onClick={() => setFlippedId(isFlipped ? null : m.id)}
                className={`flip-scene shrink-0 w-[300px] h-[460px] snap-start cursor-pointer ${isFlipped ? 'is-flipped' : ''}`}
              >
                <div className="flip-card-inner">
                  {/* FRONT FACE — Preserving exact 300x460 studio card layout & proportions */}
                  <article className="flip-face bg-[#eaf3ff] border border-[#d6e6fa] shadow-[0_14px_34px_rgba(8,52,112,0.08)]">
                    <img
                      src={m.avatar}
                      alt={`${m.name} - ${m.academy}`}
                      className="w-full h-full object-cover object-top"
                    />
                    {/* Top Academy Pill */}
                    <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                      <span
                        className={`px-3.5 py-1.5 rounded-full text-[12px] font-extrabold shadow-sm ${
                          tab === 'appeals'
                            ? 'bg-[#101828] text-[#f5c400]'
                            : isZebra
                              ? 'bg-[#f5c400] text-[#101828]'
                              : 'bg-[#087ff5] text-white'
                        }`}
                      >
                        {m.academy}
                      </span>
                      <span className="w-7 h-7 rounded-full bg-white/85 backdrop-blur-sm text-[#087ff5] flex items-center justify-center shadow-xs" title="悬停或点击翻转查看介绍">
                        <RotateCw className="w-3.5 h-3.5" />
                      </span>
                    </div>

                    {/* Bottom Blue Gradient Nameplate */}
                    <div className="absolute inset-x-0 bottom-0 pt-20 pb-5 px-5 bg-gradient-to-t from-[#0450b2] via-[#087ff5]/85 to-transparent text-white">
                      <div className="flex items-baseline justify-between gap-2">
                        <h3 className="text-[28px] font-extrabold tracking-tight leading-none">{m.name}</h3>
                        <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-white/20 backdrop-blur-sm">
                          {isZebra ? '斑马导师' : '考拉导师'}
                        </span>
                      </div>
                      <p className="mt-2 text-[13px] text-white/95 font-medium leading-snug line-clamp-2">
                        {m.degree}
                      </p>
                    </div>
                  </article>

                  {/* BACK FACE — Electric Blue Luxury Gradient + Subtle Dot Layer */}
                  <article
                    className="flip-face flip-face-back bg-[#087ff5] text-white p-6 flex flex-col justify-between shadow-[0_18px_46px_rgba(4,83,184,0.34)] border border-[#3aa0ff]/40"
                    style={{
                      backgroundImage:
                        'radial-gradient(rgba(255, 255, 255, 0.22) 1px, transparent 1.2px), linear-gradient(135deg, #2b95ff 0%, #087ff5 52%, #0453b8 100%)',
                      backgroundSize: '16px 16px, 100% 100%',
                    }}
                  >
                    <div>
                      <div className="flex items-center gap-3.5">
                        <img
                          src={m.avatar}
                          alt={m.name}
                          className={`w-14 h-14 rounded-full object-cover object-top ring-2 shadow-md shrink-0 ${
                            isZebra ? 'ring-[#f5c400]' : 'ring-white/80'
                          }`}
                        />
                        <div className="min-w-0">
                          <h3 className="text-[22px] font-extrabold leading-tight">{m.name}</h3>
                          <span className="inline-block mt-0.5 text-[12px] font-bold text-[#f5c400]">
                            {m.academy}
                          </span>
                        </div>
                      </div>

                      <div className="mt-4 text-[13px] font-semibold text-white/95 bg-white/12 backdrop-blur-xs rounded-xl px-3.5 py-2 border border-white/15">
                        {m.degree}
                      </div>

                      <p className="mt-4 text-[13.5px] leading-[1.72] text-white/92">
                        • {m.bio}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-white/20">
                      <div className="text-[11.5px] font-bold text-white/75 mb-2 flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5 text-[#f5c400]" />
                        <span>擅长领域与科目</span>
                      </div>
                      <div className="flex flex-wrap gap-1.5 mb-4">
                        {m.subjects.slice(0, 5).map((s) => (
                          <span
                            key={s}
                            className="px-2.5 py-1 rounded-full text-[11.5px] font-semibold bg-white/16 border border-white/20 text-white"
                          >
                            {s}
                          </span>
                        ))}
                      </div>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onOpenChat(m.advisorKey);
                        }}
                        className="w-full py-2.5 rounded-xl bg-[#f5c400] hover:bg-[#ffcf1a] text-[#101828] font-extrabold text-[13px] inline-flex items-center justify-center gap-1.5 shadow-md transition-colors cursor-pointer"
                      >
                        <MessageCircle className="w-4 h-4" />
                        <span>{tab === 'appeals' ? '微信预约申诉专家' : '微信匹配同专业导师'}</span>
                      </button>
                    </div>
                  </article>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
