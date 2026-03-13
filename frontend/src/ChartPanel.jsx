import React from 'react';
import { Share, Code, Bookmark } from 'lucide-react';

export default function ChartPanel({ market }) {
  return (
    <div className="flex flex-col gap-6">
      {/* Header du graphique */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img src={market.iconUrl} alt="icon" className="w-12 h-12 rounded-lg bg-white p-1" />
          <div>
            <div className="text-sm text-gray-400">Sports • Football</div>
            <h2 className="text-2xl font-bold">{market.title}</h2>
          </div>
        </div>
        <div className="flex gap-4 text-gray-400">
          <Code size={20} className="cursor-pointer hover:text-white" />
          <Share size={20} className="cursor-pointer hover:text-white" />
          <Bookmark size={20} className="cursor-pointer hover:text-white" />
        </div>
      </div>

      {/* Zone du Graphique (Placeholder) */}
      <div className="bg-[#181a1f] border border-[#32363e] rounded-xl h-[300px] flex items-center justify-center text-gray-500">
        [Zone pour le graphique - Utilise Recharts ou Chart.js pour l'implémenter]
      </div>

      {/* Liste détaillée des options sous le graphique */}
      <div className="flex flex-col gap-2">
        {market.options.map((opt, i) => (
          <div key={i} className="flex items-center justify-between p-4 bg-[#22252b] border border-[#32363e] rounded-xl">
            <div className="font-semibold text-lg">{opt.label}</div>
            <div className="flex items-center gap-6">
              <span className="text-xl font-bold">{opt.percentage}%</span>
              <div className="flex gap-2">
                <button className="bg-[#1c3326] text-[#2db36b] px-6 py-2 rounded-lg font-semibold text-sm hover:bg-[#234030]">
                  Acheter Oui {opt.percentage}¢
                </button>
                <button className="bg-[#3b2326] text-[#e6505a] px-6 py-2 rounded-lg font-semibold text-sm hover:bg-[#4a2c30]">
                  Acheter Non {100 - opt.percentage}¢
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}