import React from 'react';
import MarketCard from './MarketCard';

export default function MarketGrid({ markets, onBet }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
      {markets.map((market, index) => (
        <MarketCard
          key={market.id}
          data={market}
          onBet={onBet}
          index={index}
        />
      ))}
    </div>
  );
}
