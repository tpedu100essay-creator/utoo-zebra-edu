import React, { useState } from 'react';
import { ShieldCheck, CheckCircle2, MessageCircle } from 'lucide-react';
import { SERVICE_ROLES_5V1, SERVICE_ROLES_6V1 } from '../data/mentorsAndReviews';

export function ServiceTeamAccordion({ defaultMode = '5v1', onOpenChat }) {
  const [mode, setMode] = useState(defaultMode);
  const [activeIdx, setActiveIdx] = useState(defaultMode === '5v1' ? 0 : 1);

  const roles = mode === '5v1' ? SERVICE_ROLES_5V1 : SERVICE_ROLES_6V1;
  const valuePoints =
    mode === '5v1'
      ? [
          { title: '专人专岗，不靠一人包办', desc: '留学规划、作业督学、专业授课、师资审核与售后反馈各司其职，告别“一个顾问管到底”的顾此失彼。' },
          { title: '全链路衔接，没有空档期', desc: '从澳洲/新西兰选校拿 Offer、开学选课预习到期末高分冲刺，各阶段资料无缝同步。' },
          { title: '进度看得见，问题有回音', desc: '每周拆解作业与考试节点，排课或换师需求即时响应，过程完全透明。' },
        ]
      : [
          { title: '多重把关，不是一人定稿', desc: '策略专家、同科导师与文书复核官联合审校，确保申诉逻辑严密、无低级表述硬伤。' },
          { title: '先锁死截止日，再定方案', desc: '第一时间核对校方 5–20 天黄金窗口与政策依据，同步联动评估 500 学签与 CoE 风险。' },
          { title: '客观评估，全流程同步', desc: '每封校方沟通与提交节点实时同步给学生本人，坚持合规透明、拒绝不切实际的口头承诺。' },
        ];

  return (
    <section className="py-20 sm:py-24 bg-gradient-to-b from-white via-[#f6faff] to-white border-y border-[#e3eefb]">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#eaf5ff] border border-[#cfe5ff] mb-4">
              <ShieldCheck className="w-3.5 h-3.5 text-[#087ff5]" />
              <span className="text-[11px] font-extrabold tracking-[0.26em] uppercase text-[#087ff5]">
                SERVICE TEAM ARCHITECTURE
              </span>
            </div>
            <h2 className="text-[30px] sm:text-[42px] font-extrabold text-[#101828] tracking-tight leading-[1.15]">
              {mode === '5v1' ? (
                <>
                  <span className="text-[#087ff5]">5V1</span> 全链路服务体系，贯穿海外学业全周期
                </>
              ) : (
                <>
                  <span className="text-[#087ff5]">6V1</span> 专业申诉团队，全流程守护学籍与成绩
                </>
              )}
            </h2>
          </div>

          <div className="inline-flex p-1.5 rounded-full bg-[#eef5ff] border border-[#d6e6fa] self-start lg:self-auto">
            <button
              type="button"
              onClick={() => {
                setMode('5v1');
                setActiveIdx(0);
              }}
              className={`px-5 py-2.5 rounded-full text-[13.5px] font-bold transition-all cursor-pointer ${
                mode === '5v1'
                  ? 'bg-[#087ff5] text-white shadow-md'
                  : 'text-[#475467] hover:text-[#101828]'
              }`}
            >
              5V1 全链路伴学服务
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('6v1');
                setActiveIdx(1);
              }}
              className={`px-5 py-2.5 rounded-full text-[13.5px] font-bold transition-all cursor-pointer ${
                mode === '6v1'
                  ? 'bg-[#101828] text-[#f5c400] shadow-md'
                  : 'text-[#475467] hover:text-[#101828]'
              }`}
            >
              6V1 专业申诉团队
            </button>
          </div>
        </div>

        {/* Signature Horizontal Flex-Grow Expanding Role Gallery */}
        <div className={`role-gallery ${mode === '6v1' ? 'is-6v1' : ''}`}>
          {roles.map((r, idx) => {
            const active = activeIdx === idx;
            return (
              <div
                key={`${mode}-${r.no}`}
                onMouseEnter={() => setActiveIdx(idx)}
                onClick={() => setActiveIdx(idx)}
                className={`role-card ${active ? 'is-active shadow-[0_24px_60px_rgba(8,127,245,0.24)] border-2 border-[#087ff5]' : 'border border-[#dce9f6] bg-[#eaf4ff]'}`}
              >
                {/* Solid Brand Blue Gradient Canvas when active */}
                <div
                  className={`absolute inset-0 transition-opacity duration-300 ${
                    active
                      ? 'opacity-100 bg-gradient-to-br from-[#2793ff] via-[#087ff5] to-[#0558c4]'
                      : 'opacity-0'
                  }`}
                />

                {/* Cartoon Zebra/Koala Office Scene Photo */}
                <div className="role-card-photo">
                  <img
                    src={r.image}
                    alt={r.title}
                    className={`w-full h-full object-cover ${active ? 'scale-105' : 'scale-100'} transition-transform duration-700`}
                  />
                  {!active && (
                    <div className="absolute inset-0 bg-gradient-to-t from-[#06459b]/90 via-[#087ff5]/25 to-transparent" />
                  )}
                </div>

                {/* Collapsed Front Label */}
                <div
                  className={`absolute inset-x-0 bottom-0 p-4 text-white text-center transition-all duration-300 ${
                    active ? 'opacity-0 translate-y-4 pointer-events-none' : 'opacity-100 translate-y-0'
                  }`}
                >
                  <div className="text-[12px] font-extrabold tracking-widest text-[#f5c400] num-tnum">
                    {r.no} / {r.total}
                  </div>
                  <div className="mt-1 text-[16px] font-extrabold leading-snug">{r.title}</div>
                </div>

                {/* Expanded Panel Content */}
                <div
                  className={`relative z-10 h-full p-5 sm:p-7 flex flex-col justify-between text-white max-w-[72%] sm:max-w-[64%] transition-all duration-400 ${
                    active ? 'opacity-100 translate-y-0 delay-150' : 'opacity-0 translate-y-3 pointer-events-none'
                  }`}
                >
                  <div className="min-h-0">
                    <div className="inline-flex items-center gap-2 text-[11px] font-extrabold tracking-[0.22em] uppercase text-[#f5c400]">
                      <span>SERVICE ROLE {r.no}</span>
                      <ShieldCheck className="w-3.5 h-3.5" />
                    </div>
                    <h3 className="mt-1.5 text-[22px] sm:text-[26px] font-extrabold tracking-tight leading-snug">
                      {r.title}
                    </h3>
                    <p className="mt-1.5 text-[13.5px] sm:text-[14px] text-white/92 font-medium leading-snug">
                      {r.subtitle}
                    </p>

                    <div className="my-3.5 h-px bg-white/25" />

                    <div className="space-y-3">
                      <div>
                        <div className="text-[11.5px] font-extrabold text-[#f5c400] flex items-center gap-1.5">
                          <span className="num-tnum">01</span>
                          <span>服务职责</span>
                        </div>
                        <p className="mt-1 text-[13px] sm:text-[13.5px] text-white/92 leading-relaxed">
                          {r.duty}
                        </p>
                      </div>
                      <div>
                        <div className="text-[11.5px] font-extrabold text-[#f5c400] flex items-center gap-1.5">
                          <span className="num-tnum">02</span>
                          <span>服务重点</span>
                        </div>
                        <p className="mt-1 text-[13px] font-bold text-white">
                          {r.focus}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-3 pt-3.5 border-t border-white/20 shrink-0">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onOpenChat(r.advisorKey);
                      }}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#f5c400] hover:bg-[#ffd026] text-[#101828] font-extrabold text-[12.5px] whitespace-nowrap shrink-0 transition-colors cursor-pointer shadow-sm"
                    >
                      <MessageCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>对接该环节顾问</span>
                    </button>
                    <span className="text-[12px] font-bold text-white/85 num-tnum whitespace-nowrap hidden xl:inline">
                      专人负责 · {r.no}/{r.total}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* 3 Value Pillars Row */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
          {valuePoints.map((vp, idx) => (
            <div
              key={idx}
              className="rounded-2xl bg-white border border-[#dce9f6] p-5 shadow-xs hover:border-[#087ff5]/45 transition-colors"
            >
              <div className="flex items-center gap-2 text-[15px] font-extrabold text-[#101828]">
                <CheckCircle2 className="w-4 h-4 text-[#087ff5] shrink-0" />
                <span>{vp.title}</span>
              </div>
              <p className="mt-2 text-[13.5px] text-[#475467] leading-relaxed">{vp.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
