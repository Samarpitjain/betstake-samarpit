import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Home,
  Gamepad2,
  Trophy,
  Wallet,
  User,
  Search,
  Bell,
  Menu,
  X,
  ChevronDown,
  LogOut,
  Settings,
  History,
} from 'lucide-react';
import { useAuthStore } from '@/store/useAuthStore';

const navLinks = [
  { to: '/', label: 'Dashboard', icon: Home },
  { to: '/games', label: 'Games', icon: Gamepad2 },
  { to: '/leaderboard', label: 'Leaderboard', icon: Trophy },
  { to: '/wallet', label: 'Wallet', icon: Wallet },
];

export default function Navbar() {
  const { pathname } = useLocation();
  const { user, isAuthenticated, logout } = useAuthStore();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass-heavy h-16">
      <div className="max-w-[1440px] mx-auto h-full px-6 flex items-center justify-between">
        {/* Left: Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-lg bg-gradient-primary flex items-center justify-center">
            <Gamepad2 size={18} className="text-white" />
          </div>
          <span className="text-h3 font-bold text-text-primary hidden sm:block">
            Bet<span className="gradient-text">Stake</span>
          </span>
        </Link>

        {/* Center: Navigation */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map(({ to, label, icon: Icon }) => {
            const isActive = pathname === to || (to !== '/' && pathname.startsWith(to));
            return (
              <Link
                key={to}
                to={to}
                className={`flex items-center gap-2 px-4 py-2 rounded-btn text-body font-medium transition-all duration-200 ${
                  isActive
                    ? 'text-white bg-surface-3'
                    : 'text-text-secondary hover:text-text-primary hover:bg-surface-2'
                }`}
              >
                <Icon size={16} className={isActive ? 'text-primary-light' : ''} />
                {label}
              </Link>
            );
          })}
        </nav>

        {/* Right: Actions */}
        <div className="flex items-center gap-3">
          {/* Search */}
          <button className="p-2 rounded-btn text-text-secondary hover:text-text-primary hover:bg-surface-2 transition-all">
            <Search size={18} />
          </button>

          {/* Notifications */}
          <button className="relative p-2 rounded-btn text-text-secondary hover:text-text-primary hover:bg-surface-2 transition-all">
            <Bell size={18} />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-primary rounded-full shadow-glow-primary" />
          </button>

          {isAuthenticated ? (
            <>
              {/* Balance */}
              <div className="hidden lg:flex items-center gap-2 px-4 py-2 rounded-pill bg-success/10 ghost-border">
                <Wallet size={14} className="text-success" />
                <span className="text-label font-semibold text-success tabular-nums">
                  ${(12450).toLocaleString('en-US', { minimumFractionDigits: 2 })}
                </span>
              </div>

              {/* Profile Dropdown */}
              <div className="relative">
                <button
                  onClick={() => setProfileOpen(!profileOpen)}
                  className="flex items-center gap-2 p-1.5 rounded-btn hover:bg-surface-2 transition-all"
                >
                  <div className="w-8 h-8 rounded-full bg-gradient-primary flex items-center justify-center">
                    <User size={14} className="text-white" />
                  </div>
                  <ChevronDown size={14} className={`text-text-muted transition-transform ${profileOpen ? 'rotate-180' : ''}`} />
                </button>

                {profileOpen && (
                  <>
                    <div className="fixed inset-0 z-40" onClick={() => setProfileOpen(false)} />
                    <div className="absolute right-0 top-full mt-2 w-56 card-glass z-50 p-2 animate-scale-in">
                      <div className="px-3 py-2 border-b border-white/5 mb-1">
                        <p className="text-body font-semibold text-text-primary">{user?.username || 'Player'}</p>
                        <p className="text-label-xs text-text-muted">{user?.email || 'player@betstake.com'}</p>
                      </div>
                      <Link to="/profile" className="flex items-center gap-3 px-3 py-2 rounded-btn text-body text-text-secondary hover:text-text-primary hover:bg-surface-3 transition-all" onClick={() => setProfileOpen(false)}>
                        <User size={14} /> Profile
                      </Link>
                      <Link to="/history" className="flex items-center gap-3 px-3 py-2 rounded-btn text-body text-text-secondary hover:text-text-primary hover:bg-surface-3 transition-all" onClick={() => setProfileOpen(false)}>
                        <History size={14} /> History
                      </Link>
                      <Link to="/admin" className="flex items-center gap-3 px-3 py-2 rounded-btn text-body text-text-secondary hover:text-text-primary hover:bg-surface-3 transition-all" onClick={() => setProfileOpen(false)}>
                        <Settings size={14} /> Settings
                      </Link>
                      <button
                        onClick={() => { logout(); setProfileOpen(false); }}
                        className="w-full flex items-center gap-3 px-3 py-2 rounded-btn text-body text-error hover:bg-error/10 transition-all mt-1 border-t border-white/5 pt-2"
                      >
                        <LogOut size={14} /> Logout
                      </button>
                    </div>
                  </>
                )}
              </div>
            </>
          ) : (
            <div className="flex items-center gap-2">
              <Link to="/login" className="btn-ghost btn-sm">Sign In</Link>
              <Link to="/register" className="btn-primary btn-sm">Sign Up</Link>
            </div>
          )}

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden p-2 rounded-btn text-text-secondary hover:text-text-primary hover:bg-surface-2 transition-all"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {mobileOpen && (
        <div className="md:hidden glass-heavy border-t border-white/5 animate-slide-up">
          <nav className="max-w-[1440px] mx-auto px-6 py-4 flex flex-col gap-1">
            {navLinks.map(({ to, label, icon: Icon }) => {
              const isActive = pathname === to;
              return (
                <Link
                  key={to}
                  to={to}
                  className={`flex items-center gap-3 px-4 py-3 rounded-btn text-body font-medium transition-all ${
                    isActive
                      ? 'text-white bg-surface-3'
                      : 'text-text-secondary hover:text-text-primary hover:bg-surface-2'
                  }`}
                  onClick={() => setMobileOpen(false)}
                >
                  <Icon size={18} className={isActive ? 'text-primary-light' : ''} />
                  {label}
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
