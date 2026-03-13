import React, { useMemo } from 'react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

function CustomTooltip({ active, payload, label, options, colors }) {
  if (active && payload && payload.length) {
    return (
      <div className="bg-[#23262b] border border-[#32363e] rounded-lg p-3 shadow-lg min-w-[220px]">
        <div className="text-xs text-gray-400 mb-2">{label}</div>
        {payload.map((entry, idx) => {
          const option = options?.find(opt => opt.label === entry.name || opt.label === entry.dataKey) || {};
          return (
            <div key={idx} className="flex items-center gap-2 mb-1">
              <span className="px-2 py-1 rounded font-semibold text-xs" style={{background: colors[idx % colors.length], color: '#fff'}}>
                {entry.name || entry.dataKey}
              </span>
              <span className="text-white font-bold text-sm">{entry.value}%</span>
            </div>
          );
        })}
      </div>
    );
  }
  return null;
}

export default function ChartPanel({ market }) {
  // Génération de fausses données historiques pour simuler l'évolution du marché
  const data = useMemo(() => {
    if (!market?.options) return [];
    
    const history = [];
    const points = 50; // Nombre de points sur le graphique

    for (let i = 0; i < points; i++) {
      const point = { name: i };
      market.options.forEach(option => {
        // Simulation: on part d'une valeur aléatoire et on converge vers le vrai pourcentage
        const volatility = 20; // Amplitude des variations
        const progress = i / (points - 1); // 0 au début, 1 à la fin
        
        // La valeur oscille mais finit exactement au pourcentage actuel (option.percentage)
        const randomVar = (Math.random() - 0.5) * volatility * (1 - progress);
        point[option.label] = Math.max(1, Math.min(99, option.percentage + randomVar));
      });
      history.push(point);
    }
    return history;
  }, [market]);

  // Couleurs pour les différentes courbes (Vert Polymarket, Rouge, Bleu, Jaune)
  const COLORS = ['#00bfa5', '#e15241', '#3b82f6', '#f59e0b'];

  return (
    <div className="flex-1 bg-[#2c2f36] rounded-lg p-6 border border-[#32363e]">
      <div className="flex items-start gap-4 mb-6">
        {market?.image && (
          <img src={market.image} alt={market.title} className="w-12 h-12 rounded-full" />
        )}
        <div>
          <h1 className="text-2xl font-bold text-white">{market?.title}</h1>
          <div className="flex gap-4 mt-2 text-sm text-gray-400">
            <span>Vol. {market?.volume}</span>
            <span className="text-[#00bfa5]">En cours</span>
          </div>
        </div>
      </div>
      
      <div className="h-[400px] w-full mt-4">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#32363e" vertical={false} />
            <XAxis dataKey="name" hide />
            <YAxis 
              domain={[0, 100]} 
              orientation="right" 
              tick={{ fill: '#8b949e', fontSize: 12 }} 
              axisLine={false}
              tickLine={false}
              tickFormatter={(value) => `${value}%`}
            />
            <Tooltip 
              content={<CustomTooltip options={market?.options} colors={COLORS} />} 
            />
            {market?.options?.map((option, index) => (
              <Line 
                key={option.label}
                type="monotone" 
                dataKey={option.label} 
                stroke={COLORS[index % COLORS.length]} 
                strokeWidth={3} 
                dot={false} 
              />
            ))}
      </LineChart>
      </ResponsiveContainer>
    </div>
    </div>
  );
}

