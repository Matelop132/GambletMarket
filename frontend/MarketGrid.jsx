import React from 'react';
import MarketCard from './MarketCard';

export default function MarketGrid({ markets, onSelectMarket }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {markets.map((market) => (
        <MarketCard key={market.id} data={market} onClick={() => onSelectMarket(market)} />
      ))}
    </div>
  );
}