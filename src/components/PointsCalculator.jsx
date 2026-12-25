import React, { useState, useMemo } from 'react';
import { Calculator, RotateCcw, MessageCircle, Info } from 'lucide-react';

export function PointsCalculator({ onOpenChat }) {
  const [scheme, setScheme] = useState('current'); // 'current' | '2027'
  const [visa, setVisa] = useState('189'); // '189' | '190' | '491'
  const [age, setAge] = useState('25-29');
  const [english, setEnglish] = useState('proficient');
  const [edu, setEdu] = useState('bachelor');
  const [auWork, setAuWork] = useState('1'); // years
  const [osWork, setOsWork] = useState('0');
  const [ausStudy, setAusStudy] = useState(true);
  const [regional, setRegional] = useState(false);
  const [stem, setStem] = useState(false);
  const [py, setPy] = useState(false);
  const [ccl, setCcl] = useState(false);
  const [partner, setPartner] = useState('single');

  const calc = useMemo(() => {
    const items = [];
    if (scheme === 'current') {
      const agePts = { '18-20': 25, '21-24': 25, '25-29': 30, '30-32': 30, '33-39': 25, '40-44': 15 }[age] || 0;
      const engPts = { competent: 0, proficient: 10, superior: 20 }[english] || 0;
      const eduPts = { phd: 20, bachelor: 15, diploma: 10, none: 0 }[edu] || 0;
      const auWorkPts = { '0': 0, '1': 5, '3': 10, '5': 15, '8': 20 }[auWork] || 0;
      const osWorkPts = { '0': 0, '3': 5, '5': 10, '8': 15 }[osWork] || 0;
      const workPts = Math.min(20, auWorkPts + osWorkPts);
      const studyPts = ausStudy ? 5 : 0;
      const regPts = ausStudy && regional ? 5 : 0;
      const stemPts = stem ? 10 : 0;
      const pyPts = py ? 5 : 0;
      const cclPts = ccl ? 5 : 0;
      const partnerPts = { single: 10, skilled: 10, engOnly: 5, other: 0 }[partner] || 0;
      const visaPts = visa === '190' ? 5 : visa === '491' ? 15 : 0;

      items.push(
        ['年龄得分', agePts],
        ['英语水平', engPts],
        ['最高学历', eduPts],
        ['境内外工作经验（合并上限20）', workPts],
        ['澳洲 2 学年学习', studyPts],
        ['偏远地区学习', regPts],
        ['澳洲 STEM 研究硕博', stemPts],
        ['PY 职业年', pyPts],
        ['NAATI CCL 社区语言', cclPts],
        ['配偶 / 单身加分', partnerPts],
        [`${visa} 担保加分`, visaPts],
      );
    } else {
      // 2027-07-01 New Points Test Reform (F2026L01742)
      const agePts = { '18-20': 35, '21-24': 40, '25-29': 40, '30-32': 32, '33-39': 20, '40-44': 6 }[age] || 0;
      const engPts = { competent: 0, proficient: 20, superior: 40 }[english] || 0;
      const eduPts = { phd: 50, bachelor: 20, diploma: 10, none: 0 }[edu] || 0;
      const has24m = Number(auWork) >= 3 || Number(osWork) >= 3 || (Number(auWork) >= 1 && Number(osWork) >= 3);
      const workPts = has24m ? 20 : 0;
      const studyPts = ausStudy ? 5 : 0;
      const regPts = visa !== '189' && ausStudy && regional ? 5 : 0;
      const cclPts = ccl ? 5 : 0;
      const partnerPts = { single: 20, skilled: 15, engOnly: 10, other: 0 }[partner] || 0;
      const visaPts = visa === '189' ? 0 : 15; // Mid-tier illustration (Groups 1–5: 5–25 pts TBA)

      items.push(
        ['年龄得分（2027新表）', agePts],
        ['英语水平（翻倍权重）', engPts],
        ['学历 / 博士或优先技能', eduPts],
        ['近10年满24个月高技能工作', workPts],
        ['澳洲 2 学年学习', studyPts],
        ['偏远地区学习（仅190/491）', regPts],
        ['社区语言（待部长细节确认）', cclPts],
        ['配偶 / 单身加分（最高20）', partnerPts],
        [`${visa} 州担保分档估算（5–25分）`, visaPts],
      );
    }
    const total = items.reduce((s, [, v]) => s + v, 0);
    return { items, total };
  }, [scheme, visa, age, english, edu, auWork, osWork, ausStudy, regional, stem, py, ccl, partner]);

  const reset = () => {
    setAge('25-29');
    setEnglish('proficient');
    setEdu('bachelor');
    setAuWork('1');
    setOsWork('0');
    setAusStudy(true);
    setRegional(false);
    setStem(false);
    setPy(false);
    setCcl(false);
    setPartner('single');
  };

  return (
    <div className="rounded-[28px] bg-white border border-[#dce9f6] shadow-[0_14px_40px_rgba(8,52,112,0.07)] overflow-hidden">
      {/* Top Bar */}
      <div className="p-6 sm:p-7 bg-gradient-to-r from-[#062e63] via-[#074494] to-[#087ff5] text-white flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 text-[11px] font-extrabold tracking-widest uppercase text-[#f5c400] mb-1.5">
            <Calculator className="w-4 h-4" />
            <span>SKILLED MIGRATION POINTS SIMULATOR</span>
          </div>
          <h3 className="text-[22px] sm:text-[26px] font-extrabold">澳洲技术移民永居打分器（189 / 190 / 491）</h3>
          <p className="text-[13px] text-white/85 mt-1">
            同步支持「现行打分表」与「2027-07-01 新打分表（F2026L01742）」实时对比测算。
          </p>
        </div>

        {/* Dual Scheme Switcher */}
        <div className="inline-flex p-1 rounded-full bg-white/15 backdrop-blur-md self-start">
          <button
            type="button"
            onClick={() => setScheme('current')}
            className={`px-4 py-2 rounded-full text-[12.5px] font-extrabold transition-all cursor-pointer ${
              scheme === 'current' ? 'bg-[#f5c400] text-[#101828]' : 'text-white hover:bg-white/10'
            }`}
          >
            现行打分表（2027.7前）
          </button>
          <button
            type="button"
            onClick={() => setScheme('2027')}
            className={`px-4 py-2 rounded-full text-[12.5px] font-extrabold transition-all cursor-pointer ${
              scheme === '2027' ? 'bg-[#f5c400] text-[#101828]' : 'text-white hover:bg-white/10'
            }`}
          >
            2027.7 新表估算
          </button>
        </div>
      </div>

      <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-7">
        {/* Left Inputs */}
        <div className="lg:col-span-8 space-y-5">
          {/* Visa Target */}
          <div>
            <label className="text-[13px] font-extrabold text-[#101828] block mb-2">1. 目标技术移民签证类别</label>
            <div className="grid grid-cols-3 gap-2.5">
              {[
                { k: '189', label: '189 独立技术', sub: '无州担加分' },
                { k: '190', label: '190 州担保', sub: scheme === 'current' ? '+5 分' : '分档加分' },
                { k: '491', label: '491 偏远地区', sub: scheme === 'current' ? '+15 分' : '分档加分' },
              ].map((v) => (
                <button
                  key={v.k}
                  type="button"
                  onClick={() => setVisa(v.k)}
                  className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                    visa === v.k
                      ? 'bg-[#eaf5ff] border-[#087ff5] ring-2 ring-[#087ff5]/20'
                      : 'bg-[#f8fbff] border-[#e2ebf6] hover:border-[#087ff5]/40'
                  }`}
                >
                  <div className="text-[14px] font-extrabold text-[#101828]">{v.label}</div>
                  <div className="text-[11.5px] font-semibold text-[#087ff5] mt-0.5">{v.sub}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Age & English */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-[13px] font-extrabold text-[#101828] block mb-1.5">2. 年龄段（获邀时须 &lt;45 岁）</label>
              <select
                value={age}
                onChange={(e) => setAge(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#f6faff] border border-[#d6e6fa] text-[13.5px] font-semibold text-[#101828] focus:border-[#087ff5] focus:outline-none"
              >
                <option value="18-20">18 – 20 岁</option>
                <option value="21-24">21 – 24 岁（2027新表40分巅峰）</option>
                <option value="25-29">25 – 29 岁（双表高分区）</option>
                <option value="30-32">30 – 32 岁</option>
                <option value="33-39">33 – 39 岁</option>
                <option value="40-44">40 – 44 岁</option>
              </select>
            </div>
            <div>
              <label className="text-[13px] font-extrabold text-[#101828] block mb-1.5">3. 英语成绩水平</label>
              <select
                value={english}
                onChange={(e) => setEnglish(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#f6faff] border border-[#d6e6fa] text-[13.5px] font-semibold text-[#101828] focus:border-[#087ff5] focus:outline-none"
              >
                <option value="competent">雅思 4个6 / PTE 50（Competent）</option>
                <option value="proficient">雅思 4个7 / PTE 65（Proficient）</option>
                <option value="superior">雅思 4个8 / PTE 79（Superior）</option>
              </select>
            </div>
          </div>

          {/* Education & Partner */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-[13px] font-extrabold text-[#101828] block mb-1.5">4. 最高受认可学历</label>
              <select
                value={edu}
                onChange={(e) => setEdu(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#f6faff] border border-[#d6e6fa] text-[13.5px] font-semibold text-[#101828] focus:border-[#087ff5] focus:outline-none"
              >
                <option value="phd">博士学位 PhD</option>
                <option value="bachelor">本科 / 授课硕士</option>
                <option value="diploma">澳洲 Diploma / 技工三级及以上证书</option>
                <option value="none">其他 / 无</option>
              </select>
            </div>
            <div>
              <label className="text-[13px] font-extrabold text-[#101828] block mb-1.5">5. 配偶 / 单身加分</label>
              <select
                value={partner}
                onChange={(e) => setPartner(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#f6faff] border border-[#d6e6fa] text-[13.5px] font-semibold text-[#101828] focus:border-[#087ff5] focus:outline-none"
              >
                <option value="single">单身 / 配偶为澳洲公民或 PR</option>
                <option value="skilled">配偶具备职评 + 英语达标（或高学历）</option>
                <option value="engOnly">配偶仅英语达标</option>
                <option value="other">配偶暂不满足加分条件</option>
              </select>
            </div>
          </div>

          {/* Work Experience */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-[13px] font-extrabold text-[#101828] block mb-1.5">6. 澳洲提名相关工作经验（近10年）</label>
              <select
                value={auWork}
                onChange={(e) => setAuWork(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#f6faff] border border-[#d6e6fa] text-[13.5px] font-semibold text-[#101828]"
              >
                <option value="0">不满 1 年</option>
                <option value="1">1 – 3 年（+5分）</option>
                <option value="3">3 – 5 年（+10分）</option>
                <option value="5">5 – 8 年（+15分）</option>
                <option value="8">8 年及以上（+20分）</option>
              </select>
            </div>
            <div>
              <label className="text-[13px] font-extrabold text-[#101828] block mb-1.5">7. 海外提名相关工作经验（近10年）</label>
              <select
                value={osWork}
                onChange={(e) => setOsWork(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#f6faff] border border-[#d6e6fa] text-[13.5px] font-semibold text-[#101828]"
              >
                <option value="0">不满 3 年</option>
                <option value="3">3 – 5 年（+5分）</option>
                <option value="5">5 – 8 年（+10分）</option>
                <option value="8">8 年及以上（+15分）</option>
              </select>
            </div>
          </div>

          {/* Bonus Checkboxes */}
          <div>
            <label className="text-[13px] font-extrabold text-[#101828] block mb-2">8. 澳洲学习与专项加分项</label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {[
                { label: '满足澳洲 2 学年（92周）学习', checked: ausStudy, onChange: setAusStudy, disabled: false },
                { label: '偏远地区学习与居住（须先满2学年）', checked: regional, onChange: setRegional, disabled: !ausStudy },
                { label: 'NAATI CCL 社区语言考试', checked: ccl, onChange: setCcl, disabled: false },
                { label: scheme === '2027' ? 'PY 职业年（2027新表已取消）' : 'PY 职业年（IT/会计/工程）', checked: py, onChange: setPy, disabled: scheme === '2027' },
                { label: scheme === '2027' ? '澳洲 STEM 研究硕博（2027已取消）' : '澳洲 STEM 研究型硕博（2年）', checked: stem, onChange: setStem, disabled: scheme === '2027' },
              ].map((box, i) => (
                <label
                  key={i}
                  className={`flex items-center gap-2.5 p-3 rounded-xl border text-[13px] font-semibold cursor-pointer ${
                    box.disabled
                      ? 'bg-slate-50 border-slate-200 text-slate-400 cursor-not-allowed'
                      : box.checked
                        ? 'bg-[#eaf5ff] border-[#087ff5] text-[#062e63]'
                        : 'bg-white border-[#e2ebf6] text-[#344054]'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={box.checked && !box.disabled}
                    disabled={box.disabled}
                    onChange={(e) => box.onChange(e.target.checked)}
                    className="w-4 h-4 accent-[#087ff5]"
                  />
                  <span>{box.label}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Right Live Score Summary */}
        <div className="lg:col-span-4">
          <div className="rounded-[22px] bg-gradient-to-br from-[#f6faff] to-[#eaf4ff] border border-[#cfe4fc] p-6 sticky top-24">
            <div className="flex items-center justify-between">
              <span className="text-[12px] font-extrabold uppercase tracking-wider text-[#087ff5]">
                {scheme === 'current' ? '现行表总分' : '2027 新表估算'}
              </span>
              <button
                type="button"
                onClick={reset}
                className="inline-flex items-center gap-1 text-[12px] font-bold text-[#64748b] hover:text-[#087ff5] cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>重置</span>
              </button>
            </div>

            <div className="mt-3 flex items-baseline gap-2">
              <span className="text-[58px] font-black text-[#087ff5] leading-none num-tnum">
                {calc.total}
              </span>
              <span className="text-[16px] font-bold text-[#475467]">分</span>
              <span
                className={`ml-auto px-3 py-1 rounded-full text-[12px] font-extrabold ${
                  calc.total >= 65
                    ? 'bg-[#dcfce7] text-[#15803d]'
                    : 'bg-[#fef3c7] text-[#b45309]'
                }`}
              >
                {calc.total >= 65 ? '已达 65 分递交线' : '未满 65 分门槛'}
              </span>
            </div>

            <div className="mt-4 space-y-1.5 border-t border-[#d6e6fa] pt-4">
              {calc.items.map(([label, pts]) => (
                <div key={label} className="flex items-center justify-between text-[12.5px]">
                  <span className="text-[#475467]">{label}</span>
                  <span className={`font-extrabold num-tnum ${pts > 0 ? 'text-[#101828]' : 'text-slate-400'}`}>
                    +{pts}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-4 p-3 rounded-xl bg-white/80 border border-[#dce9f6] text-[11.5px] text-[#475467] flex items-start gap-2">
              <Info className="w-4 h-4 text-[#087ff5] shrink-0 mt-0.5" />
              <span>65 分仅为递交 EOI 最低门槛，实际获邀分数因职业（护理/幼教/木工/IT/会计）与州担保政策差异很大。</span>
            </div>

            <button
              type="button"
              onClick={() => onOpenChat('visa')}
              className="mt-4 w-full py-3 rounded-xl bg-[#f5c400] hover:bg-[#ffcf1a] text-[#101828] font-extrabold text-[13.5px] inline-flex items-center justify-center gap-2 shadow-sm transition-colors cursor-pointer"
            >
              <MessageCircle className="w-4 h-4" />
              <span>加签证顾问 Vessine 核对分数</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
