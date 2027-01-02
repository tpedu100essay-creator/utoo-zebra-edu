import React from 'react';
import {
  Scale,
  AlertOctagon,
  CheckCircle2,
  XCircle,
  MessageCircle,
  Clock,
  FileText,
  ArrowRight,
} from 'lucide-react';
import { ASSETS } from '../data/assets';
import { APPEAL_8_TYPES, APPEAL_8_STEPS } from '../data/countryAndTutoringData';
import { NEWS_ARTICLES } from '../data/mentorsAndReviews';
import { MentorFlipSection } from '../components/MentorFlipSection';
import { ServiceTeamAccordion } from '../components/ServiceTeamAccordion';

export function AppealView({ onOpenArticle, onOpenChat }) {
  const appealArticles = NEWS_ARTICLES.filter((a) =>
    ['qa-uq-sc-defer', 'qa-aus-misconduct', 'story-appeal-team'].includes(a.id)
  );

  return (
    <div className="pt-[78px] bg-white min-h-screen">
      {/* Emergency Appeal Hero */}
      <section className="py-14 sm:py-20 bg-gradient-to-br from-[#0b1f44] via-[#062e63] to-[#087ff5] text-white relative overflow-hidden">
        <div className="dot-grid absolute inset-0 opacity-25 pointer-events-none" />
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#f5c400] text-[#101828] text-[12px] font-extrabold mb-5">
              <AlertOctagon className="w-4 h-4" />
              <span>6V1 学术申诉急救中心 · 黄金 5–20 天窗口极速响应</span>
            </div>
            <h1 className="text-[34px] sm:text-[48px] font-extrabold tracking-tight leading-[1.12]">
              挂科、学术不端、SC 延期或 Show Cause？
              <br />
              <span className="text-[#f5c400]">用政策逻辑与完整证据链守住学籍</span>
            </h1>
            <p className="mt-4 text-[16px] text-white/85 leading-relaxed max-w-2xl">
              切勿在情绪焦虑时草率回复校方邮件。我们的申诉团队将第一时间核查所在高校最新 Policy 条款、梳理完整举证材料、双审英文申诉信并同步把关 500 学签 CoE 合规风险。
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onOpenChat('appeal')}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#f5c400] hover:bg-[#ffcf1a] text-[#101828] font-extrabold text-[15px] shadow-lg cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" />
                <span>辅导申诉专员微信：A-Nonfish</span>
              </button>
              <div className="inline-flex items-center gap-2 px-4 py-3 rounded-full bg-white/12 border border-white/20 text-[13px] font-bold">
                <Clock className="w-4 h-4 text-[#f5c400]" />
                <span>收到校方邮件请立即截图评估截止日</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 gap-3.5">
            <div className="rounded-[24px] bg-white/12 backdrop-blur-md border border-white/20 p-3">
              <img
                src={ASSETS.appealZebraStrategist}
                alt="金边斑马申诉策略专家"
                className="w-full aspect-[4/4.5] object-cover object-top rounded-[18px]"
              />
              <div className="mt-3 px-1">
                <div className="text-[14px] font-extrabold text-[#f5c400]">Victor · 核心申诉策略</div>
                <div className="text-[11.5px] text-white/80">挂科复议 / Show Cause / 听证模拟</div>
              </div>
            </div>
            <div className="rounded-[24px] bg-white/12 backdrop-blur-md border border-white/20 p-3">
              <img
                src={ASSETS.appealKoalaPolicy}
                alt="蓝边考拉特殊情况与撤课专家"
                className="w-full aspect-[4/4.5] object-cover object-top rounded-[18px]"
              />
              <div className="mt-3 px-1">
                <div className="text-[14px] font-extrabold text-[#7cc4ff]">Nora · 特殊情况与撤课</div>
                <div className="text-[11.5px] text-white/80">SC / EC / 无痕撤课 / 证据链核验</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8 Appeal Types */}
      <section id="appeal-scenarios" className="scroll-mt-20 py-16 sm:py-20">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-[11.5px] font-extrabold tracking-[0.26em] uppercase text-[#087ff5]">
              8 ACADEMIC APPEAL SCENARIOS
            </span>
            <h2 className="mt-2 text-[30px] sm:text-[40px] font-extrabold text-[#101828]">
              8 大高频学业危机<span className="text-[#087ff5]">精准应对方案</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {APPEAL_8_TYPES.map((item) => (
              <div
                key={item.code}
                className="rounded-[24px] bg-[#f6faff] hover:bg-white border border-[#dce9f6] hover:border-[#087ff5] p-5 transition-all hover:shadow-[0_16px_38px_rgba(8,127,245,0.12)] flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="font-mono text-[13px] font-extrabold text-[#087ff5]">
                      CASE {item.code}
                    </span>
                    <span className="text-[11px] font-extrabold px-2.5 py-0.5 rounded-full bg-[#fff8d6] text-[#8a6500]">
                      {item.badge}
                    </span>
                  </div>
                  <h3 className="text-[18px] font-extrabold text-[#101828]">{item.title}</h3>
                  <p className="mt-2 text-[13.5px] text-[#475467] leading-relaxed">{item.desc}</p>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenChat('appeal')}
                  className="mt-5 w-full py-2.5 rounded-xl bg-white hover:bg-[#087ff5] text-[#087ff5] hover:text-white border border-[#cce4ff] text-[12.5px] font-bold transition-colors cursor-pointer"
                >
                  免费评估申诉可行性
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Passive vs Active Comparison + 8-Step Workflow */}
      <section className="py-16 bg-[#f6faff] border-y border-[#dce9f6]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 space-y-14">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-[26px] bg-white border border-rose-200 p-6 sm:p-7">
              <div className="flex items-center gap-2 text-rose-600 font-extrabold text-[16px] mb-4">
                <XCircle className="w-5 h-5" />
                <span>消极应对 / 自行盲目申诉常见雷区</span>
              </div>
              <ul className="space-y-3 text-[14px] text-[#475467]">
                <li>• 未核对 5–20 天截止期限，错过一审黄金提交窗口直接丧失救济资格。</li>
                <li>• 申诉信通篇情感道歉、缺乏校规条款援引与客观医疗/突发证据链。</li>
                <li>• 涉学术不端听证会盲目全盘认错或逻辑前后矛盾，导致处罚升级为停学/开除。</li>
                <li>• 忽视停学/撤课对 500 学签 CoE 状态的影响，引发次生签证风波。</li>
              </ul>
            </div>

            <div className="rounded-[26px] bg-white border border-[#087ff5]/40 p-6 sm:p-7 shadow-[0_14px_38px_rgba(8,127,245,0.08)]">
              <div className="flex items-center gap-2 text-[#087ff5] font-extrabold text-[16px] mb-4">
                <CheckCircle2 className="w-5 h-5" />
                <span>UTOO × 斑马 6V1 专业介入的核心优势</span>
              </div>
              <ul className="space-y-3 text-[14px] text-[#344054] font-medium">
                <li>• 接案即锁死精确截止时间，按目标院校最新 Handbook 精准定位突破条款。</li>
                <li>• 证据教练逐项核验证明文件规范度，同科导师补充学术创作脉络与评分分析。</li>
                <li>• 资深英文文书双审 + 1 对 1 全真听证模拟预演，从容回应委员追问。</li>
                <li>• 同步联动 UTOO 签证顾问把关 CoE 与学签边界，提前规划安全兜底路径。</li>
              </ul>
            </div>
          </div>

          {/* 8-Step Appeal Pipeline */}
          <div id="appeal-process" className="scroll-mt-24">
            <h2 className="text-[24px] font-extrabold text-[#101828] mb-6 flex items-center gap-2">
              <Scale className="w-5 h-5 text-[#087ff5]" />
              <span>8 步标准化申诉交付流程</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {APPEAL_8_STEPS.map((st) => (
                <div key={st.step} className="rounded-2xl bg-white border border-[#dce9f6] p-5">
                  <span className="inline-block px-2.5 py-1 rounded-lg bg-[#087ff5] text-white font-mono text-[12px] font-extrabold mb-2.5">
                    STEP {st.step}
                  </span>
                  <div className="text-[15.5px] font-extrabold text-[#101828]">{st.title}</div>
                  <p className="mt-1.5 text-[13px] text-[#475467] leading-relaxed">{st.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Quick-Read Editorial Policy Guides (Open in Desktop DocumentModal!) */}
          <div id="appeal-articles" className="scroll-mt-24">
            <h2 className="text-[22px] font-extrabold text-[#101828] mb-2">
              必读申诉与学术诚信防坑图文专栏（点击当前页弹窗阅读）
            </h2>
            <p className="text-[14px] text-[#475467] mb-5">
              包含昆士兰大学（UQ）延期规则拆解、澳洲学术不端追诉期辟谣与 6V1 团队审核实录。
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {appealArticles.map((art) => (
                <article
                  key={art.id}
                  onClick={() => onOpenArticle(art)}
                  className="group rounded-[22px] bg-white border border-[#dce9f6] hover:border-[#087ff5] overflow-hidden cursor-pointer shadow-xs hover:shadow-lg transition-all flex flex-col"
                >
                  <div className="aspect-[16/9] overflow-hidden bg-[#eaf5ff] relative">
                    <img
                      src={art.cover}
                      alt={art.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/92 text-[#087ff5] text-[11px] font-extrabold">
                      {art.badge}
                    </span>
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="text-[15.5px] font-extrabold text-[#101828] group-hover:text-[#087ff5] leading-snug">
                        {art.title}
                      </h3>
                      <p className="mt-2 text-[13px] text-[#475467] line-clamp-2">{art.summary}</p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-[#eef4fb] flex items-center justify-between text-[12.5px] font-bold text-[#087ff5]">
                      <span className="inline-flex items-center gap-1">
                        <FileText className="w-3.5 h-3.5" />
                        弹窗展开阅读
                      </span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6V1 Team Accordion & Appeal Specialists 3D Flip */}
      <ServiceTeamAccordion defaultMode="6v1" onOpenChat={onOpenChat} />
      <MentorFlipSection defaultTab="appeals" onOpenChat={onOpenChat} compactHeader />
    </div>
  );
}
