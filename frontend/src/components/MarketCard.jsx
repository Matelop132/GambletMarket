import React from 'react';
import { Gift, Bookmark } from 'lucide-react';

export default function MarketCard({ data, onClick }) {
  return (
    <div 
      onClick={onClick}
      className="bg-[#22252b] rounded-xl p-4 w-[340px] h-[200px] flex flex-col border border-[#32363e] hover:border-[#4d535e] transition-colors cursor-pointer"
    >
      <div className="flex items-start gap-3 mb-4">
        <img src={data.iconUrl} alt="icon" className="w-8 h-8 rounded-full bg-white object-contain p-1" />
        <h3 className="text-[15px] font-semibold leading-tight line-clamp-2">{data.title}</h3>
      </div>

      <div className="flex flex-col gap-3 flex-grow">
        {data.options.slice(0, 2).map((option, index) => (
          <div key={index} className="flex items-center justify-between text-sm">
            <span className="text-gray-300 truncate w-32">{option.label}</span>
            <div className="flex items-center gap-3">
              <span className="font-bold">{option.percentage}%</span>
              <div className="flex gap-[2px]">
                <button className="group bg-[#1c3326] text-[#2db36b] w-12 py-1 rounded-l-md font-semibold text-xs flex justify-center items-center">
                  <span className="group-hover:hidden">Oui</span>
                  <span className="hidden group-hover:block">{option.percentage}%</span>
                </button>
                <button className="group bg-[#3b2326] text-[#e6505a] w-12 py-1 rounded-r-md font-semibold text-xs flex justify-center items-center">
                  <span className="group-hover:hidden">Non</span>
                  <span className="hidden group-hover:block">{100 - option.percentage}%</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between mt-4 text-[#8b949e]">
        <span className="text-xs font-medium tracking-wide">{data.volume} Vol.</span>
        <div className="flex gap-3">
          <Gift size={16} className="hover:text-white" />
          <Bookmark size={16} className="hover:text-white" />
        </div>
      </div>
    </div>
  );
}