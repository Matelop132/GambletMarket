import React from 'react';
import { TrendingUp, Users } from 'lucide-react';
import { getCategoryStyle } from '../lib/categories';

function ProbabilityBar({ label, percentage, variant }) {
  const isYes = variant === 'yes';

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <span className={`text-xs font-semibold uppercase tracking-wide ${isYes ? 'text-emerald-700' : 'text-red-600'}`}>
          {label}
        </span>
        <span className="text-sm font-bold text-slate-900 tabular-nums">{percentage}%</span>
      </div>
      <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-700 ease-out ${
            isYes
              ? 'bg-gradient-to-r from-emerald-400 to-emerald-600'
              : 'bg-gradient-to-r from-red-300 to-red-500'
          }`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}

export default function MarketCard({ data, onBet, index = 0 }) {
  const yesOption = data.options.find((o) => o.label === 'Oui') || data.options[0];
  const noOption = data.options.find((o) => o.label === 'Non') || data.options[1];
  const categoryStyle = getCategoryStyle(data.category);

  const handleBet = (e, side) => {
    e.stopPropagation();
    onBet?.(data, side);
  };

  return (
    <article
      className="card card-hover p-5 flex flex-col h-full animate-fade-up"
      style={{ animationDelay: `${index * 60}ms` }}
    >
      <div className="flex items-start justify-between gap-3 mb-4">
        <span className={`inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-semibold ring-1 ${categoryStyle}`}>
          {data.category}
        </span>
        <div className="flex items-center gap-1.5 text-xs text-slate-400">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 live-dot" />
          Live
        </div>
      </div>

      <h3 className="text-[15px] font-semibold leading-snug text-slate-900 line-clamp-3 mb-5 flex-grow">
        {data.title}
      </h3>

      <div className="space-y-3.5 mb-5">
        <ProbabilityBar label="Oui" percentage={yesOption?.percentage ?? 50} variant="yes" />
        <ProbabilityBar label="Non" percentage={noOption?.percentage ?? 50} variant="no" />
      </div>

      <div className="flex gap-2 mb-4">
        <button
          onClick={(e) => handleBet(e, 'yes')}
          className="flex-1 py-2.5 rounded-xl text-sm font-semibold bg-emerald-50 text-emerald-700 border border-emerald-100 hover:bg-emerald-100 hover:border-emerald-200 active:scale-[0.98] transition-all"
        >
          Oui
        </button>
        <button
          onClick={(e) => handleBet(e, 'no')}
          className="flex-1 py-2.5 rounded-xl text-sm font-semibold bg-red-50 text-red-600 border border-red-100 hover:bg-red-100 hover:border-red-200 active:scale-[0.98] transition-all"
        >
          Non
        </button>
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-slate-100 text-xs text-slate-400">
        <span className="flex items-center gap-1">
          <TrendingUp className="w-3.5 h-3.5" />
          {data.volume} pts
        </span>
        {data.bets_count > 0 && (
          <span className="flex items-center gap-1">
            <Users className="w-3.5 h-3.5" />
            {data.bets_count} paris
          </span>
        )}
      </div>
    </article>
  );
}
