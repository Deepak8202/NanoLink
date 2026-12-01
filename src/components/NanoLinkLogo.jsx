import React from 'react';
import { Link2 } from 'lucide-react';

export const NanoLinkLogo = ({ size = 'md' }) => {
  const iconBox = size === 'sm' ? 'w-7 h-7 rounded-lg' : 'w-8 h-8 rounded-full';
  const iconSize = size === 'sm' ? 15 : 16;
  const textSize = size === 'sm' ? 'text-base' : 'text-lg';

  return (
    <div className="flex items-center gap-2.5 select-none">
      <div
        className={`${iconBox} bg-[#2563EB] text-white flex items-center justify-center shadow-[0_2px_10px_rgba(37,99,235,0.28)] shrink-0`}
      >
        <Link2 size={iconSize} strokeWidth={2.3} />
      </div>
      <span className={`${textSize} font-bold tracking-tight text-slate-900`}>
        Nano<span className="text-[#2563EB]">Link</span>
      </span>
    </div>
  );
};
