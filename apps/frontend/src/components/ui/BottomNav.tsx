import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Gamepad2, Trophy, Wallet, User } from 'lucide-react';

const tabs = [
  { to: '/', label: 'Home', icon: Home },
  { to: '/games', label: 'Games', icon: Gamepad2 },
  { to: '/leaderboard', label: 'Board', icon: Trophy },
  { to: '/wallet', label: 'Wallet', icon: Wallet },
  { to: '/profile', label: 'Profile', icon: User },
];

export default function BottomNav() {
  const { pathname } = useLocation();

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 glass-heavy border-t border-white/5 h-14">
      <div className="flex items-center justify-around h-full px-2">
        {tabs.map(({ to, label, icon: Icon }) => {
          const isActive = pathname === to || (to !== '/' && pathname.startsWith(to));
          return (
            <Link
              key={to}
              to={to}
              className={`flex flex-col items-center gap-0.5 px-3 py-1 rounded-btn transition-all ${
                isActive ? 'text-primary-light' : 'text-text-muted'
              }`}
            >
              <Icon size={18} />
              <span className="text-[10px] font-medium">{label}</span>
              {isActive && (
                <span className="absolute bottom-1 w-1 h-1 rounded-full bg-primary shadow-glow-primary" />
              )}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
