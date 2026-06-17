import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Flame, Plus, LogOut, User, TrendingUp } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Header() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, isAuthenticated, logout } = useAuth();
  const isAuthPage = location.pathname === '/login' || location.pathname === '/register';

  if (isAuthPage) return null;

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const formattedPoints = user
    ? new Intl.NumberFormat('fr-FR').format(user.points)
    : '0';

  const navLink = (path, label, icon) => (
    <Link
      to={path}
      className={`flex items-center gap-2 px-4 py-2 rounded-xl font-medium text-sm transition-all duration-200 ${
        location.pathname === path
          ? 'bg-[#1B1F2E] text-white shadow-md shadow-slate-900/20'
          : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
      }`}
    >
      {icon}
      {label}
    </Link>
  );

  return (
    <header className="sticky top-0 z-50 glass-header border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#801E00] to-[#a32800] flex items-center justify-center shadow-md shadow-[#801E00]/25 group-hover:shadow-lg group-hover:shadow-[#801E00]/30 transition-shadow">
              <Flame className="w-5 h-5 text-white" />
            </div>
            <span className="text-lg font-bold tracking-tight text-slate-900">Predictly</span>
          </Link>

          <nav className="hidden sm:flex items-center gap-1">
            {navLink('/', 'Marchés', <TrendingUp className="w-4 h-4" />)}
            <button className="flex items-center gap-2 px-4 py-2 rounded-xl font-medium text-sm text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-all">
              <User className="w-4 h-4" />
              Profil
            </button>
          </nav>
        </div>

        <div className="flex items-center gap-2.5">
          {isAuthenticated && (
            <div className="hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-xl bg-gradient-to-r from-emerald-50 to-green-50 border border-emerald-100">
              <div className="w-2 h-2 rounded-full bg-emerald-500 live-dot" />
              <span className="text-sm font-bold text-emerald-700 tabular-nums">
                {formattedPoints} pts
              </span>
            </div>
          )}

          <Link
            to="/creer"
            className="btn-primary flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm"
          >
            <Plus className="w-4 h-4" />
            <span className="hidden sm:inline">Créer</span>
          </Link>

          {isAuthenticated ? (
            <button
              onClick={handleLogout}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-medium text-slate-600 border border-slate-200 hover:bg-slate-50 hover:border-slate-300 transition-all"
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden md:inline">Déconnexion</span>
            </button>
          ) : (
            <Link
              to="/login"
              className="px-4 py-2 rounded-xl text-sm font-semibold text-[#801E00] border border-[#801E00]/20 bg-[#801E00]/5 hover:bg-[#801E00]/10 transition-all"
            >
              Connexion
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
