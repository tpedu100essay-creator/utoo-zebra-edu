import React from 'react';
import { ASSETS } from '../data/assets';

/**
 * Crisp inline vector recreation of the user's exact UTOO 优途留学 logo (golden playful U + eyeglasses TOO + 优途留学)
 * paired optionally with the 斑马讲师 emblem.
 */
export function UtooLogo({ dark = false, showZebra = false, compact = false }) {
  const ink = dark ? '#FFFFFF' : '#14181F';
  const subInk = dark ? 'rgba(255,255,255,0.78)' : '#1E2430';
  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      <div className="inline-flex items-center gap-2">
        <svg
          width={compact ? 94 : 112}
          height={compact ? 32 : 38}
          viewBox="0 0 220 74"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-label="UTOO"
        >
          {/* Golden yellow playful U with top two square dots and bottom smile arc */}
          <rect x="6" y="8" width="11" height="10" rx="1.5" fill="#F2B807" />
          <rect x="33" y="8" width="11" height="10" rx="1.5" fill="#F2B807" />
          <path
            d="M11.5 23V40C11.5 48.284 18.216 55 26.5 55C34.784 55 41.5 48.284 41.5 40V23"
            stroke="#F2B807"
            strokeWidth="11"
            strokeLinecap="butt"
          />
          <path
            d="M15 65C22.2 61.2 30.8 61.2 38 65"
            stroke="#F2B807"
            strokeWidth="5.5"
            strokeLinecap="round"
          />
          {/* Bold T */}
          <path d="M56 14H92V23.5H79V61H69V23.5H56V14Z" fill={ink} />
          {/* Eyeglasses OO */}
          <circle cx="122" cy="39" r="21" stroke={ink} strokeWidth="10" />
          <circle cx="176" cy="39" r="21" stroke={ink} strokeWidth="10" />
          <rect x="142" y="34" width="14" height="9" rx="2" fill={ink} />
        </svg>
        <div className="flex flex-col leading-none">
          <span
            className="font-extrabold tracking-tight"
            style={{ color: subInk, fontSize: compact ? '13px' : '15px', lineHeight: 1.12 }}
          >
            优途留学
          </span>
          <span
            className="text-[10px] font-semibold tracking-wider uppercase mt-0.5"
            style={{ color: dark ? '#F5C400' : '#087FF5' }}
          >
            UTOO EDU
          </span>
        </div>
      </div>

      {showZebra && (
        <>
          <span
            className="h-6 w-px mx-0.5"
            style={{ background: dark ? 'rgba(255,255,255,0.22)' : '#D5E3F3' }}
          />
          <div className="inline-flex items-center gap-1.5">
            <img
              src={ASSETS.logoZebra}
              alt="斑马讲师"
              className="w-8 h-8 rounded-lg object-cover ring-2 ring-[#F5C400]/70 shadow-sm"
            />
            <div className="hidden sm:flex flex-col leading-none">
              <span
                className="text-[13px] font-extrabold tracking-tight"
                style={{ color: ink }}
              >
                斑马讲师
              </span>
              <span
                className="text-[9px] font-bold tracking-wider uppercase mt-0.5"
                style={{ color: dark ? '#F5C400' : '#B88900' }}
              >
                1V1 TUTORING
              </span>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
