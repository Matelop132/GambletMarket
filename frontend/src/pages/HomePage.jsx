import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, X } from 'lucide-react';
import MarketGrid from '../components/MarketGrid';
import CategoryFilter from '../components/CategoryFilter';
import SkeletonCard from '../components/SkeletonCard';
import { api } from '../api/client';
import { useAuth } from '../context/AuthContext';
import { categories } from '../data/mockData';

const DEFAULT_BET = 50;

export default function HomePage() {
  const [activeFilter, setActiveFilter] = useState('Tout');
  const [markets, setMarkets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [betMessage, setBetMessage] = useState('');
  const [betSuccess, setBetSuccess] = useState(true);
  const { isAuthenticated, refreshUser, user } = useAuth();
  const navigate = useNavigate();

  const loadMarkets = () => {
    setLoading(true);
    setError('');

    api.getMarkets(activeFilter)
      .then(({ markets: data }) => setMarkets(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadMarkets();
  }, [activeFilter]);

  const handleBet = async (market, side) => {
    if (!isAuthenticated) {
      navigate('/login', { state: { from: '/' } });
      return;
    }

    try {
      setBetMessage('');
      await api.placeBet(market.id, { side, amount: DEFAULT_BET });
      await refreshUser();
      loadMarkets();
      setBetSuccess(true);
      setBetMessage(`Pari de ${DEFAULT_BET} pts placé sur « ${side === 'yes' ? 'Oui' : 'Non'} ».`);
    } catch (err) {
      setBetSuccess(false);
      setBetMessage(err.message);
    }
  };

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#1B1F2E] via-[#252A3A] to-[#1B1F2E] text-white">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#801E00] rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-emerald-500 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/4" />
        </div>
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8 py-12 lg:py-16">
          <div className="flex items-center gap-2 text-emerald-400 text-sm font-medium mb-4">
            <Sparkles className="w-4 h-4" />
            Plateforme de prédiction communautaire
          </div>
          <h1 className="text-3xl lg:text-4xl font-bold tracking-tight mb-3">
            Marchés de prédiction
          </h1>
          <p className="text-slate-400 text-base max-w-xl">
            Anticipez l'avenir, testez vos intuitions et rivalisez avec la communauté — 100% en points virtuels.
          </p>
          {isAuthenticated && user && (
            <div className="mt-6 inline-flex items-center gap-3 px-4 py-2.5 rounded-xl bg-white/10 border border-white/10 backdrop-blur-sm">
              <span className="text-sm text-slate-300">Votre solde</span>
              <span className="text-lg font-bold text-emerald-400 tabular-nums">
                {new Intl.NumberFormat('fr-FR').format(user.points)} pts
              </span>
            </div>
          )}
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-6 lg:px-8 py-8 -mt-6">
        <div className="card p-5 mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-5">
            <div>
              <h2 className="text-lg font-bold text-slate-900">Explorer les marchés</h2>
              <p className="text-sm text-slate-500 mt-0.5">
                {loading ? 'Chargement en cours...' : `${markets.length} marché${markets.length > 1 ? 's' : ''} actif${markets.length > 1 ? 's' : ''}`}
              </p>
            </div>
          </div>
          <CategoryFilter
            categories={categories}
            active={activeFilter}
            onChange={setActiveFilter}
          />
        </div>

        {betMessage && (
          <div
            className={`mb-6 flex items-center justify-between gap-3 px-4 py-3 rounded-xl text-sm animate-fade-up ${
              betSuccess
                ? 'bg-emerald-50 border border-emerald-200 text-emerald-800'
                : 'bg-red-50 border border-red-200 text-red-700'
            }`}
          >
            <span>{betMessage}</span>
            <button onClick={() => setBetMessage('')} className="opacity-60 hover:opacity-100">
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {error && (
          <div className="mb-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}

        {loading && (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
            {Array.from({ length: 6 }).map((_, i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        )}

        {!loading && !error && markets.length === 0 && (
          <div className="card p-12 text-center">
            <p className="text-slate-500">Aucun marché pour cette catégorie.</p>
            <p className="text-sm text-slate-400 mt-1">Essayez un autre filtre ou créez le vôtre.</p>
          </div>
        )}

        {!loading && markets.length > 0 && (
          <MarketGrid markets={markets} onBet={handleBet} />
        )}
      </main>
    </div>
  );
}
