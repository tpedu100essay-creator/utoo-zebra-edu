import React, { useState, useMemo } from 'react';
import { Wallet, MessageCircle } from 'lucide-react';

/**
 * Interactive Australian Student Visa Financial Capacity Calculator (LIN 19/198 verified rates)
 */
export function StudyCostCalculator({ onOpenChat }) {
  const [withPartner, setWithPartner] = useState(false);
  const [children, setChildren] = useState(0);
  const [schoolChildren, setSchoolChildren] = useState(0);
  const [location, setLocation] = useState('overseas'); // 'australia' | 'overseas' | 'southAfrica' | 'westAfrica'
  const [tuition, setTuition] = useState(42000);
  const [paidTuition, setPaidTuition] = useState(10000);

  const result = useMemo(() => {
    const mainLiving = 29710;
    const partnerLiving = withPartner ? 10394 : 0;
    const childLiving = children * 4449;
    const schooling = Math.min(children, schoolChildren) * 13502;
    const netTuition = Math.max(0, Number(tuition || 0) - Number(paidTuition || 0));
    const headcount = 1 + (withPartner ? 1 : 0) + children;
    const perPersonTravel = { australia: 1000, overseas: 2000, southAfrica: 2500, westAfrica: 3000 }[location] || 2000;
    const travel = headcount * perPersonTravel;
    const totalAud = mainLiving + partnerLiving + childLiving + schooling + netTuition + travel;
    const altIncome = withPartner || children > 0 ? 102500 : 87856;
    return {
      mainLiving,
      partnerLiving,
      childLiving,
      schooling,
      netTuition,
      travel,
      totalAud,
      totalCny: Math.round(totalAud * 4.36),
      altIncome,
    };
  }, [withPartner, children, schoolChildren, location, tuition, paidTuition]);

  return (
    <div className="rounded-[28px] bg-white border border-[#dce9f6] shadow-[0_14px_40px_rgba(8,52,112,0.06)] p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#e5eef9]">
        <div>
          <div className="inline-flex items-center gap-1.5 text-[11.5px] font-extrabold uppercase tracking-wider text-[#087ff5]">
            <Wallet className="w-4 h-4" />
            <span>LIN 19/198 资金证明标准</span>
          </div>
          <h3 className="text-[22px] sm:text-[25px] font-extrabold text-[#101828] mt-1">
            澳洲留学 12 个月资金要求计算器
          </h3>
        </div>
        <span className="px-3 py-1 rounded-full text-[12px] font-bold bg-[#eaf5ff] text-[#087ff5]">
          官方标准：主申 A$29,710 / 年
        </span>
      </div>

      <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-7">
        <div className="lg:col-span-7 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-[13px] font-bold text-[#101828] block mb-1.5">首年课程学费（AUD）</label>
              <input
                type="number"
                min={0}
                step={1000}
                value={tuition}
                onChange={(e) => setTuition(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#f6faff] border border-[#d6e6fa] font-bold text-[#101828]"
              />
            </div>
            <div>
              <label className="text-[13px] font-bold text-[#101828] block mb-1.5">已支付学费定金（AUD，可抵扣）</label>
              <input
                type="number"
                min={0}
                step={1000}
                value={paidTuition}
                onChange={(e) => setPaidTuition(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#f6faff] border border-[#d6e6fa] font-bold text-[#101828]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="text-[13px] font-bold text-[#101828] block mb-1.5">当前递交所在地</label>
              <select
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl bg-[#f6faff] border border-[#d6e6fa] text-[13px] font-semibold"
              >
                <option value="overseas">中国 / 其他境外 (A$2,000)</option>
                <option value="australia">澳洲境内 (A$1,000)</option>
                <option value="southAfrica">非洲南部 (A$2,500)</option>
                <option value="westAfrica">非洲西部 (A$3,000)</option>
              </select>
            </div>
            <div>
              <label className="text-[13px] font-bold text-[#101828] block mb-1.5">随行子女人数</label>
              <input
                type="number"
                min={0}
                max={6}
                value={children}
                onChange={(e) => {
                  const v = Math.max(0, Number(e.target.value));
                  setChildren(v);
                  if (schoolChildren > v) setSchoolChildren(v);
                }}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#f6faff] border border-[#d6e6fa] font-bold"
              />
            </div>
            <div>
              <label className="text-[13px] font-bold text-[#101828] block mb-1.5">其中学龄子女数</label>
              <input
                type="number"
                min={0}
                max={children}
                value={schoolChildren}
                onChange={(e) => setSchoolChildren(Math.min(children, Math.max(0, Number(e.target.value))))}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#f6faff] border border-[#d6e6fa] font-bold"
              />
            </div>
          </div>

          <label className="inline-flex items-center gap-2.5 p-3 rounded-xl bg-[#f6faff] border border-[#d6e6fa] text-[13px] font-semibold text-[#101828] cursor-pointer">
            <input
              type="checkbox"
              checked={withPartner}
              onChange={(e) => setWithPartner(e.target.checked)}
              className="w-4 h-4 accent-[#087ff5]"
            />
            <span>包含随行配偶（生活费 +A$10,394；注：2026年10月新政起普通学签带配偶政策已大幅收紧）</span>
          </label>
        </div>

        <div className="lg:col-span-5 rounded-2xl bg-gradient-to-br from-[#087ff5] to-[#0453b8] text-white p-6 flex flex-col justify-between">
          <div>
            <div className="text-[12px] font-bold text-[#f5c400] uppercase tracking-wider">建议准备 12 个月资金总额</div>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-[38px] sm:text-[42px] font-black num-tnum leading-none">
                A${result.totalAud.toLocaleString()}
              </span>
            </div>
            <div className="text-[13px] text-white/80 mt-1 num-tnum">
              约合人民币 ¥{result.totalCny.toLocaleString()}（按参考汇率 4.36 估算）
            </div>

            <div className="mt-4 pt-4 border-t border-white/20 space-y-1.5 text-[12.5px]">
              <div className="flex justify-between"><span>主申请人生活费</span><span className="font-bold">A${result.mainLiving.toLocaleString()}</span></div>
              {result.partnerLiving > 0 && <div className="flex justify-between"><span>配偶生活费</span><span className="font-bold">A${result.partnerLiving.toLocaleString()}</span></div>}
              {result.childLiving > 0 && <div className="flex justify-between"><span>随行子女生活费</span><span className="font-bold">A${result.childLiving.toLocaleString()}</span></div>}
              {result.schooling > 0 && <div className="flex justify-between"><span>学龄子女学费</span><span className="font-bold">A${result.schooling.toLocaleString()}</span></div>}
              <div className="flex justify-between"><span>未付首年学费净额</span><span className="font-bold">A${result.netTuition.toLocaleString()}</span></div>
              <div className="flex justify-between"><span>往返旅费估算</span><span className="font-bold">A${result.travel.toLocaleString()}</span></div>
            </div>

            <div className="mt-4 p-3 rounded-xl bg-white/14 text-[12px] text-white/95">
              替代年收入证明方案：父母或配偶近 12 个月个人年收入 ≥ <strong className="text-[#f5c400]">A${result.altIncome.toLocaleString()}</strong>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onOpenChat('visa')}
            className="mt-5 w-full py-2.5 rounded-xl bg-[#f5c400] hover:bg-[#ffcf1a] text-[#101828] font-extrabold text-[13px] inline-flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <MessageCircle className="w-4 h-4" />
            <span>找签证顾问 Vessine 定制资金清单</span>
          </button>
        </div>
      </div>
    </div>
  );
}
