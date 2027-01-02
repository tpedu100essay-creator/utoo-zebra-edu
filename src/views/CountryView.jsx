import React, { useState, useMemo } from 'react';
import {
  Globe,
  Calendar,
  Award,
  PlaneLanding,
  Stethoscope,
  Search,
  CheckCircle2,
  MessageCircle,
  GraduationCap,
} from 'lucide-react';
import { COUNTRY_DATA, MAJOR_GROUPS } from '../data/countryAndTutoringData';
import { LANDING_PACKAGES, CHINA_MEDICAL_CENTRES } from '../data/ausStudyVisaData';

export function CountryView({ onOpenChat }) {
  const [countryKey, setCountryKey] = useState('au'); // 'au' | 'nz'
  const [degreeLevel, setDegreeLevel] = useState('ug'); // 'ug' | 'pg'
  const [clinicQuery, setClinicQuery] = useState('');

  const data = COUNTRY_DATA[countryKey] || COUNTRY_DATA.au;
  const grading = data.grading[degreeLevel];
  const calendar = data.calendar[degreeLevel];

  const filteredClinics = useMemo(() => {
    const q = clinicQuery.trim().toLowerCase();
    if (!q) return CHINA_MEDICAL_CENTRES;
    return CHINA_MEDICAL_CENTRES.filter(
      (c) =>
        c.city.toLowerCase().includes(q) ||
        c.clinics.some((name) => name.toLowerCase().includes(q))
    );
  }, [clinicQuery]);

  const toneStyle = {
    gold: 'bg-[#fff8d6] border-[#f5c400] text-[#8a6500]',
    blue: 'bg-[#eaf5ff] border-[#087ff5]/40 text-[#0462ca]',
    sky: 'bg-[#f0f9ff] border-[#bae6fd] text-[#0369a1]',
    slate: 'bg-[#f8fafc] border-[#e2e8f0] text-[#475467]',
    red: 'bg-[#fff1f2] border-[#fecdd3] text-[#be123c]',
  };

  return (
    <div className="pt-[78px] bg-white min-h-screen">
      {/* Country Toggle Hero */}
      <section className="py-12 sm:py-16 bg-[#f6faff] blue-grid border-b border-[#dce9f6]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#cce4ff] mb-4">
                <Globe className="w-4 h-4 text-[#087ff5]" />
                <span className="text-[11.5px] font-extrabold tracking-[0.22em] uppercase text-[#087ff5]">
                  {data.badge}
                </span>
              </div>
              <h1 className="text-[32px] sm:text-[44px] font-extrabold text-[#101828] tracking-tight leading-tight">
                {data.heroTitle}
              </h1>
              <p className="mt-3 text-[15.5px] text-[#475467] max-w-2xl leading-relaxed">
                {data.heroSub}
              </p>
            </div>

            {/* AU / NZ Country Switcher */}
            <div className="inline-flex p-1.5 rounded-full bg-white border border-[#cce4ff] shadow-xs shrink-0 self-start lg:self-end">
              {[
                { key: 'au', label: '澳大利亚 · Australia' },
                { key: 'nz', label: '新西兰 · New Zealand' },
              ].map((c) => {
                const active = countryKey === c.key;
                return (
                  <button
                    key={c.key}
                    type="button"
                    onClick={() => setCountryKey(c.key)}
                    className={`px-5 py-2.5 rounded-full text-[14px] font-extrabold transition-all cursor-pointer ${
                      active
                        ? 'bg-gradient-to-r from-[#087ff5] to-[#0462ca] text-white shadow-sm'
                        : 'text-[#475467] hover:text-[#087ff5]'
                    }`}
                  >
                    {c.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 py-12 space-y-16">
        {/* =====================================================
            1. COVERED UNIVERSITIES & 5 MAJOR GROUPS
           ===================================================== */}
        <section id="country-schools" className="scroll-mt-24">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <h2 className="text-[24px] sm:text-[28px] font-extrabold text-[#101828] flex items-center gap-2">
                <GraduationCap className="w-6 h-6 text-[#087ff5]" />
                <span>{data.name}重点覆盖院校清单</span>
              </h2>
              <p className="text-[14px] text-[#475467] mt-1">
                支持从申请拿 Offer 到全专业 1 对 1 同步课程辅导、论文精讲与学术申诉。
              </p>
            </div>
            <button
              type="button"
              onClick={() => onOpenChat('study')}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#eaf5ff] hover:bg-[#087ff5] text-[#087ff5] hover:text-white text-[13px] font-bold transition-colors cursor-pointer self-start sm:self-auto"
            >
              <MessageCircle className="w-4 h-4" />
              <span>查询更多院校录取要求</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {data.universities.map((u) => (
              <div
                key={u.en}
                className="rounded-2xl bg-[#f6faff] border border-[#dce9f6] hover:border-[#087ff5] p-4 transition-colors"
              >
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className="font-mono text-[12px] font-extrabold text-[#087ff5] bg-white px-2 py-0.5 rounded border border-[#dce9f6]">
                    {u.qs}
                  </span>
                  <span className="text-[11.5px] font-bold text-[#64748b]">{u.city}</span>
                </div>
                <div className="text-[15.5px] font-extrabold text-[#101828]">{u.name}</div>
                <div className="text-[11.5px] text-[#64748b] truncate mt-0.5">{u.en}</div>
              </div>
            ))}
          </div>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-3">
            {MAJOR_GROUPS.map((g) => (
              <div key={g.group} className="rounded-2xl bg-white border border-[#dce9f6] p-4">
                <div className="text-[13.5px] font-extrabold text-[#087ff5] mb-2">{g.group}</div>
                <div className="flex flex-wrap gap-1.5">
                  {g.items.map((item) => (
                    <span key={item} className="px-2 py-0.5 rounded-md bg-[#f6faff] text-[11.5px] font-semibold text-[#344054]">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* =====================================================
            2. UG vs PG GRADING SCALE & 12-MONTH ACADEMIC CALENDAR
           ===================================================== */}
        <section id="country-calendar" className="scroll-mt-24 rounded-[30px] bg-[#f6faff] border border-[#dce9f6] p-6 sm:p-9 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-[11.5px] font-extrabold uppercase tracking-[0.22em] text-[#087ff5]">
                GRADING & 12-MONTH ACADEMIC CALENDAR
              </span>
              <h2 className="mt-1 text-[24px] sm:text-[30px] font-extrabold text-[#101828]">
                {data.name}大学评分体系与 12 个月全学年校历
              </h2>
            </div>

            <div className="inline-flex p-1 rounded-full bg-white border border-[#dce9f6] self-start">
              {[
                { key: 'ug', label: '本科 Undergraduate' },
                { key: 'pg', label: '硕士 Postgraduate' },
              ].map((d) => (
                <button
                  key={d.key}
                  type="button"
                  onClick={() => setDegreeLevel(d.key)}
                  className={`px-4 py-2 rounded-full text-[13px] font-extrabold transition-all cursor-pointer ${
                    degreeLevel === d.key
                      ? 'bg-[#f5c400] text-[#101828] shadow-xs'
                      : 'text-[#475467] hover:text-[#101828]'
                  }`}
                >
                  {d.label}
                </button>
              ))}
            </div>
          </div>

          {/* Grading Breakdown & Honours/HD Tiers */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-5 rounded-2xl bg-white border border-[#dce9f6] p-5">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-[16px] font-extrabold text-[#101828] flex items-center gap-2">
                  <Award className="w-4 h-4 text-[#087ff5]" />
                  <span>常见课程成绩构成权重</span>
                </h3>
                <span className="text-[12px] font-extrabold px-2.5 py-0.5 rounded-full bg-[#eaf5ff] text-[#087ff5]">
                  {grading.passLine}
                </span>
              </div>
              <div className="space-y-2.5">
                {grading.composition.map((row) => (
                  <div
                    key={row.label}
                    className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-[#f6faff] text-[13.5px]"
                  >
                    <span className="font-semibold text-[#344054]">{row.label}</span>
                    <span className="font-extrabold text-[#087ff5] num-tnum">{row.pct}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7 rounded-2xl bg-white border border-[#dce9f6] p-5">
              <h3 className="text-[16px] font-extrabold text-[#101828] mb-4">
                {data.name} {degreeLevel === 'ug' ? '本科荣誉/等级' : '硕士学位等级'}分数段对照
              </h3>
              <div className="space-y-2.5">
                {grading.tiers.map((t) => (
                  <div
                    key={t.grade}
                    className={`flex items-center justify-between px-4 py-3 rounded-xl border text-[13.5px] font-bold ${
                      toneStyle[t.tone] || toneStyle.slate
                    }`}
                  >
                    <span>{t.grade}</span>
                    <span className="font-mono font-extrabold num-tnum">{t.range}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 12-Month Academic Calendar Grid (Jan - Dec) */}
          <div>
            <h3 className="text-[18px] font-extrabold text-[#101828] mb-4 flex items-center gap-2">
              <Calendar className="w-5 h-5 text-[#087ff5]" />
              <span>{data.name} {degreeLevel === 'ug' ? '本科' : '硕士'} 1–12 月核心学业节点日历</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              {calendar.map((m) => {
                const isExam = m.phase.includes('考试') || m.phase.includes('冲刺') || m.phase.includes('复习');
                return (
                  <div
                    key={m.m}
                    className={`rounded-2xl p-4 border transition-all ${
                      isExam
                        ? 'bg-gradient-to-br from-[#fffbeb] to-white border-[#f5c400]/70'
                        : 'bg-white border-[#dce9f6]'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2.5">
                      <span className="text-[18px] font-extrabold text-[#087ff5] font-mono">{m.m}</span>
                      <span
                        className={`text-[11px] font-extrabold px-2.5 py-0.5 rounded-full ${
                          isExam
                            ? 'bg-[#f5c400] text-[#101828]'
                            : 'bg-[#eaf5ff] text-[#087ff5]'
                        }`}
                      >
                        {m.phase}
                      </span>
                    </div>
                    <ul className="space-y-1.5 text-[13px] text-[#344054]">
                      {m.items.map((it) => (
                        <li key={it} className="flex items-start gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#087ff5] mt-1.5 shrink-0" />
                          <span>{it}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* =====================================================
            3. 3 AUSTRALIAN LANDING ANJIA PACKAGES
           ===================================================== */}
        <section id="country-arrival" className="scroll-mt-24">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="inline-flex items-center gap-1.5 text-[11.5px] font-extrabold uppercase tracking-[0.22em] text-[#087ff5]">
                <PlaneLanding className="w-4 h-4" />
                AUSTRALIA LANDING & ARRIVAL PACKAGES
              </span>
              <h2 className="mt-1.5 text-[26px] sm:text-[34px] font-extrabold text-[#101828]">
                澳洲落地安家 3 大全护航套餐
              </h2>
              <p className="mt-1.5 text-[14.5px] text-[#475467]">
                覆盖接机、电话卡、银行开户、TFN/ABN 税号、OSHC 报销绑定、驾照翻译与租房买车对接。
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {LANDING_PACKAGES.map((pkg, idx) => (
              <div
                key={pkg.name}
                className={`rounded-[26px] p-6 sm:p-7 flex flex-col justify-between border ${
                  idx === 0
                    ? 'bg-gradient-to-br from-[#087ff5] to-[#062e63] text-white border-[#087ff5] shadow-[0_20px_50px_rgba(8,127,245,0.22)]'
                    : 'bg-white border-[#dce9f6] shadow-xs'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span
                      className={`text-[11.5px] font-extrabold px-3 py-1 rounded-full ${
                        idx === 0 ? 'bg-[#f5c400] text-[#101828]' : 'bg-[#eaf5ff] text-[#087ff5]'
                      }`}
                    >
                      {pkg.badge}
                    </span>
                    <span
                      className={`text-[12px] font-bold ${
                        idx === 0 ? 'text-[#f5c400]' : 'text-[#8a6500]'
                      }`}
                    >
                      {pkg.promo}
                    </span>
                  </div>
                  <h3 className={`text-[22px] font-extrabold ${idx === 0 ? 'text-white' : 'text-[#101828]'}`}>
                    {pkg.name}
                  </h3>
                  <div className={`mt-2 text-[28px] font-extrabold num-tnum ${idx === 0 ? 'text-[#f5c400]' : 'text-[#087ff5]'}`}>
                    {pkg.price}
                  </div>
                  <ul className="mt-5 space-y-2.5 text-[13.5px]">
                    {pkg.items.map((it) => (
                      <li key={it} className="flex items-start gap-2">
                        <CheckCircle2
                          className={`w-4 h-4 shrink-0 mt-0.5 ${
                            idx === 0 ? 'text-[#f5c400]' : 'text-[#087ff5]'
                          }`}
                        />
                        <span className={idx === 0 ? 'text-white/90' : 'text-[#344054]'}>{it}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenChat('study')}
                  className={`mt-6 w-full py-3 rounded-xl font-extrabold text-[14px] transition-colors cursor-pointer ${
                    idx === 0
                      ? 'bg-[#f5c400] hover:bg-[#ffcf1a] text-[#101828]'
                      : 'bg-[#101828] hover:bg-[#087ff5] text-white'
                  }`}
                >
                  预约该落地套餐
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* =====================================================
            4. SEARCHABLE 33 CHINA DESIGNATED MEDICAL CENTRES
           ===================================================== */}
        <section id="country-medical" className="scroll-mt-24 rounded-[28px] bg-[#f6faff] border border-[#dce9f6] p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <h2 className="text-[22px] font-extrabold text-[#101828] flex items-center gap-2">
                <Stethoscope className="w-5 h-5 text-[#087ff5]" />
                <span>中国大陆 33 家澳洲移民局指定体检中心检索</span>
              </h2>
              <p className="text-[13.5px] text-[#475467] mt-1">
                递交 500/485/600 等签证生成 HAP ID 体检信后，可就近预约以下官方指定诊所（含京沪穗宁深蓉杭渝等 14 城）。
              </p>
            </div>
            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 text-[#64748b] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={clinicQuery}
                onChange={(e) => setClinicQuery(e.target.value)}
                placeholder="输入城市或医院名（如 上海 / 成都）"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-[#dce9f6] focus:border-[#087ff5] focus:outline-none text-[13.5px]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredClinics.map((c) => (
              <div key={c.city} className="rounded-2xl bg-white border border-[#e3eefb] p-4">
                <div className="text-[15px] font-extrabold text-[#087ff5] mb-2">{c.city}</div>
                <ul className="space-y-1.5 text-[13px] text-[#344054]">
                  {c.clinics.map((clinic) => (
                    <li key={clinic} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#f5c400] mt-1.5 shrink-0" />
                      <span>{clinic}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
