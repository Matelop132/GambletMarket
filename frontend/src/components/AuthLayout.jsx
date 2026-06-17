import React from 'react';
import { Flame, Gift, Shield, Users } from 'lucide-react';
import { Link } from 'react-router-dom';

const perks = [
  { icon: Gift, text: '1 000 points offerts à l\'inscription' },
  { icon: Shield, text: 'Aucun enjeu financier réel' },
  { icon: Users, text: '800+ prédicteurs actifs' },
];

export default function AuthLayout({ children }) {
  return (
    <div className="min-h-screen flex bg-slate-50">
      <div className="hidden lg:flex lg:w-[44%] xl:w-[42%] relative overflow-hidden bg-[#1B1F2E] text-white flex-col justify-between p-12">
        <div className="absolute inset-0">
          <div className="absolute top-20 right-10 w-72 h-72 bg-[#801E00]/40 rounded-full blur-[100px]" />
          <div className="absolute bottom-20 left-10 w-56 h-56 bg-emerald-500/20 rounded-full blur-[80px]" />
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
              backgroundSize: '32px 32px',
            }}
          />
        </div>

        <div className="relative">
          <Link to="/" className="inline-flex items-center gap-3 group">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#801E00] to-[#c43a1a] flex items-center justify-center shadow-lg shadow-[#801E00]/30">
              <Flame className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold tracking-tight">Predictly</span>
          </Link>
        </div>

        <div className="relative space-y-6">
          <h2 className="text-4xl xl:text-5xl font-bold leading-[1.15] tracking-tight">
            Pariez sur<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff6b4a] to-[#801E00]">
              l'avenir
            </span>
            <br />
            sans risque.
          </h2>
          <p className="text-slate-400 text-base leading-relaxed max-w-sm">
            Rejoignez la communauté et testez vos intuitions avec des points virtuels 100% gratuits.
          </p>

          <ul className="space-y-3 pt-2">
            {perks.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-3 text-sm text-slate-300">
                <span className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center">
                  <Icon className="w-4 h-4 text-[#ff6b4a]" />
                </span>
                {text}
              </li>
            ))}
          </ul>
        </div>

        <p className="relative text-xs text-slate-500">
          © Predictly — Marchés de prédiction conformes
        </p>
      </div>

      <div className="flex-1 flex items-center justify-center p-6 sm:p-10">
        <div className="w-full max-w-md animate-fade-up">
          <div className="card p-8 sm:p-10">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
