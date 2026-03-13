import React, { useState, useEffect } from 'react';

export default function TradeSidebar({ market }) {
  const [amount, setAmount] = useState('');
  const [selectedTab, setSelectedTab] = useState('buy');
  const [selectedOutcome, setSelectedOutcome] = useState(market?.options?.[0]?.label || '');

  // Met à jour la sélection par défaut si le marché change
  useEffect(() => {
    if (market?.options?.length > 0) {
      setSelectedOutcome(market.options[0].label);
    }
  }, [market]);

  const isBinary = market?.options?.length === 2;

  return (
    <div className="bg-[#2c2f36] rounded-xl border border-[#32363e] overflow-hidden flex flex-col shadow-xl">
      {/* Header Buy/Sell */}
      <div className="flex border-b border-[#32363e]">
        <button 
          className={`flex-1 py-3 font-bold text-sm transition-colors ${selectedTab === 'buy' ? 'text-[#00bfa5] border-b-2 border-[#00bfa5] bg-[#1c2e2a]' : 'text-gray-400 hover:text-gray-200 hover:bg-[#32363e]'}`}
          onClick={() => setSelectedTab('buy')}
        >
          Buy
        </button>
        <button 
          className={`flex-1 py-3 font-bold text-sm transition-colors ${selectedTab === 'sell' ? 'text-[#e15241] border-b-2 border-[#e15241] bg-[#2e1c1c]' : 'text-gray-400 hover:text-gray-200 hover:bg-[#32363e]'}`}
          onClick={() => setSelectedTab('sell')}
        >
          Sell
        </button>
      </div>

      <div className="p-5 flex flex-col gap-6">
        {/* Outcome Selector */}
        <div>
          <div className="flex justify-between items-center mb-2">
            <span className="text-gray-400 text-xs font-semibold uppercase tracking-wider">Outcome</span>
          </div>
          
          {isBinary ? (
            // Affichage Boutons pour les marchés Oui/Non (Design original)
            <div className="flex gap-2 bg-[#1a1d24] p-1 rounded-lg">
              {market?.options?.map((option) => {
                const isSelected = selectedOutcome === option.label;
                // Détection simple pour les couleurs Oui/Non
                const isYes = ['Oui', 'Yes', 'OUI'].includes(option.label);
                const isNo = ['Non', 'No', 'NON'].includes(option.label);
                
                let activeClass = "bg-[#2c2f36] text-white border-gray-500 shadow-md";
                if (isYes) activeClass = "bg-[#0e4a3e] text-[#00bfa5] border-[#0e4a3e] shadow-[0_0_10px_rgba(0,191,165,0.2)]";
                if (isNo) activeClass = "bg-[#4a2121] text-[#e15241] border-[#4a2121] shadow-[0_0_10px_rgba(225,82,65,0.2)]";

                return (
                  <button 
                    key={option.label}
                    className={`flex-1 py-2 px-3 rounded-md font-semibold text-sm flex justify-between items-center transition-all border ${isSelected ? activeClass : 'border-transparent text-gray-400 hover:bg-[#2c2f36]'}`}
                    onClick={() => setSelectedOutcome(option.label)}
                  >
                    <span>{option.label}</span>
                    <span>{option.percentage}%</span>
                  </button>
                );
              })}
            </div>
          ) : (
            // Affichage Dropdown pour les marchés complexes (ex: Coupe du Monde)
            <div className="relative">
              <select
                value={selectedOutcome}
                onChange={(e) => setSelectedOutcome(e.target.value)}
                className="w-full bg-[#1a1d24] border border-[#32363e] rounded-lg py-3 px-4 text-white font-semibold text-sm focus:outline-none focus:border-outcome-yes appearance-none transition-colors"
              >
                {market?.options?.map((option) => (
                  <option key={option.label} value={option.label}>
                    {option.label}
                  </option>
                ))}
              </select>
              <div className="absolute inset-y-0 right-0 flex items-center px-3 pointer-events-none">
                <svg className="w-4 h-4 fill-current text-gray-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
              </div>
            </div>
          )}
        </div>

        {/* Amount Input */}
        <div>
          <div className="flex justify-between items-center mb-2">
             <span className="text-gray-400 text-xs font-semibold uppercase tracking-wider">Amount</span>
             <span className="text-gray-500 text-xs">Balance: $0.00</span>
          </div>
          <div className="relative">
            <input 
              type="number" 
              placeholder="0"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full bg-[#1a1d24] border border-[#32363e] rounded-lg py-3 px-4 text-white font-bold text-lg focus:outline-none focus:border-[#00bfa5] transition-colors placeholder-gray-600 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
            />
            <div className="absolute right-4 top-1/2 -translate-y-1/2">
                <span className="text-gray-400 font-bold">USDC</span>
            </div>
          </div>
        </div>

        {/* Action Button */}
        <button className={`w-full py-3 rounded-lg font-bold text-white shadow-lg transition-transform active:scale-[0.98] ${selectedTab === 'buy' ? 'bg-outcome-yes hover:bg-outcome-yesHover' : 'bg-outcome-no hover:bg-outcome-noHover'}`}>
            {selectedTab === 'buy' ? 'Buy' : 'Sell'} "{selectedOutcome}"
        </button>
        
        <p className="text-center text-xs text-gray-500">
            By trading you agree to the Terms of Service.
        </p>
      </div>
    </div>
  );
}