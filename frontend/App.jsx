import React, { useState } from 'react';
import MarketGrid from './components/MarketGrid';
import MarketDetail from './components/MarketDetail';
import { marketsData } from './data/mockData';

export default function App() {
  const [selectedMarket, setSelectedMarket] = useState(null);

  // Filtres fictifs
  const filters = ["Tous", "Sport", "Tech", "Finance", "Politique", "Science", "Culture"];
  const [activeFilter, setActiveFilter] = useState("Tous");

  return (
    <div className="min-h-screen bg-[#f5f5f7] text-[#222] font-sans">
      {/* Header style Predictly */}
      <header className="flex items-center justify-between px-8 py-4 bg-white border-b border-[#e5e5e7]">
        <div className="flex items-center gap-4">
          <img 
            src="https://upload.wikimedia.org/wikipedia/commons/6/6e/Flag_of_France.png" 
            alt="logo" 
            className="w-8 h-8 rounded-full cursor-pointer" 
            onClick={() => setSelectedMarket(null)}
          />
          <span 
            className="text-lg font-bold cursor-pointer hover:text-[#223a7a]"
            onClick={() => setSelectedMarket(null)}
          >Predictly</span>
          <button className="bg-[#223a7a] text-white px-4 py-2 rounded font-semibold text-sm flex items-center gap-2">
            <span role="img" aria-label="marchés">📊</span> Marchés
          </button>
          <button className="bg-transparent text-[#223a7a] px-4 py-2 rounded font-semibold text-sm">Profil</button>
        </div>
        <div className="flex items-center gap-3">
          <span className="bg-[#e5f7e5] text-[#2db36b] px-3 py-1 rounded font-bold text-sm">🪙 1 000 pts</span>
          <button className="bg-[#c93f2f] text-white px-4 py-2 rounded font-semibold text-sm">+ Créer</button>
          <button className="bg-white border border-[#e5e5e7] text-[#222] px-4 py-2 rounded font-semibold text-sm">Déconnexion</button>
        </div>
      </header>

      <main className="px-8 py-6">
        {!selectedMarket && (
          <>
            <h2 className="text-2xl font-bold mb-2">Marchés de prédiction</h2>
            <div className="text-gray-500 mb-6 text-sm">{marketsData.length} marchés • @d</div>
            <div className="flex gap-2 mb-8">
              {filters.map(f => (
                <button
                  key={f}
                  className={`px-4 py-2 rounded-full font-semibold text-sm ${activeFilter === f ? 'bg-[#223a7a] text-white' : 'bg-[#f5f5f7] text-[#222] border border-[#e5e5e7]'}`}
                  onClick={() => setActiveFilter(f)}
                >{f}</button>
              ))}
            </div>
          </>
        )}
        {selectedMarket ? (
          <MarketDetail market={selectedMarket} />
        ) : (
          <MarketGrid markets={marketsData} onSelectMarket={setSelectedMarket} />
        )}
      </main>
    </div>
  );
}