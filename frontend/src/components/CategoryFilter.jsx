import React from 'react';
import { CATEGORY_ICONS } from '../lib/categories';

export default function CategoryFilter({ categories, active, onChange }) {
  return (
    <div className="flex gap-2 flex-wrap">
      {categories.map((cat) => {
        const isActive = active === cat;
        return (
          <button
            key={cat}
            onClick={() => onChange(cat)}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
              isActive
                ? 'bg-[#1B1F2E] text-white shadow-md shadow-slate-900/15 scale-[1.02]'
                : 'bg-white text-slate-600 border border-slate-200 hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900'
            }`}
          >
            <span className="text-base leading-none">{CATEGORY_ICONS[cat]}</span>
            {cat}
          </button>
        );
      })}
    </div>
  );
}
