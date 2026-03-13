import React from 'react';
import ChartPanel from './ChartPanel';
import TradeSidebar from './TradeSidebar';

export default function MarketDetail({ market }) {
  return (
    <div className="flex flex-col lg:flex-row gap-8 max-w-7xl mx-auto w-full">
      {/* Partie gauche : Titre, Graphique, Liste des options */}
      <div className="flex-1 flex flex-col gap-8">
        <ChartPanel market={market} />
        
        {/* Liste des options */}
        <div className="bg-[#2c2f36] rounded-xl border border-[#32363e] overflow-hidden">
          <div className="px-6 py-4 border-b border-[#32363e] flex justify-between items-center bg-[#22252b]">
            <span className="font-semibold text-gray-200">Outcomes</span>
            <span className="text-sm text-gray-400 font-medium">% Chance</span>
          </div>
          <div className="divide-y divide-[#32363e]">
            {market?.options?.map((option, index) => (
              <div key={index} className="px-6 py-4 flex justify-between items-center hover:bg-[#32363e] transition-colors cursor-pointer group">
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${index === 0 ? 'bg-[#0e4a3e] text-[#00bfa5]' : 'bg-[#2c2f36] border border-[#32363e] text-gray-400'}`}>
                    {index + 1}
                  </div>
                  <span className="font-medium text-white group-hover:text-gray-200">{option.label}</span>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-[#00bfa5] font-bold">{option.percentage}%</span>
                  <button className="bg-[#0e4a3e] hover:bg-[#135c4e] text-[#00bfa5] px-4 py-1.5 rounded-lg text-sm font-semibold transition-colors opacity-0 group-hover:opacity-100">
                    Trade
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Partie droite : Le panneau de trading */}
      <div className="w-full lg:w-[360px] flex-shrink-0">
        <div className="sticky top-6">
          <TradeSidebar market={market} />
        </div>
      </div>
    </div>
  );
}