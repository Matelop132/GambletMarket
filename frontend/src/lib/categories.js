const CATEGORY_STYLES = {
  Sport: 'bg-blue-50 text-blue-700 ring-blue-100',
  Trade: 'bg-violet-50 text-violet-700 ring-violet-100',
  Finance: 'bg-emerald-50 text-emerald-700 ring-emerald-100',
  Politique: 'bg-purple-50 text-purple-700 ring-purple-100',
  Sciences: 'bg-cyan-50 text-cyan-700 ring-cyan-100',
  Culture: 'bg-amber-50 text-amber-700 ring-amber-100',
};

export function getCategoryStyle(category) {
  return CATEGORY_STYLES[category] || 'bg-slate-50 text-slate-600 ring-slate-100';
}

export const CATEGORY_ICONS = {
  Tout: '✦',
  Sport: '⚽',
  Trade: '📈',
  Finance: '💰',
  Politique: '🏛️',
  Sciences: '🔬',
  Culture: '🎭',
};
