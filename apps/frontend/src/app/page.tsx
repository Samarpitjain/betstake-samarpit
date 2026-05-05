import { Link } from 'react-router-dom';
import { useAuthStore } from '@/store/useAuthStore';
import GameCard from '@/components/ui/GameCard';
import Card from '@/components/ui/Card';
import {
  TrendingUp,
  Users,
  Trophy,
  Zap,
  Clock,
  ChevronRight,
  Play,
  Flame,
  Star,
  Gamepad2,
  Swords,
  Sparkles,
} from 'lucide-react';

// ============================================================
// Game data — central source of truth
// ============================================================
export const ALL_GAMES = [
  { id: 'dice', name: 'Dice', players: '2.3K', category: 'Casino Classic', isLive: true },
  { id: 'mines', name: 'Mines', players: '1.8K', category: 'Instant Win', isLive: true },
  { id: 'plinko', name: 'Plinko', players: '3.1K', category: 'Instant Win', isLive: true },
  { id: 'coinflip', name: 'Coin Flip', players: '1.5K', category: 'Casino Classic', isLive: true },
  { id: 'limbo', name: 'Limbo', players: '2.0K', category: 'Casino Classic', isLive: true },
  { id: 'balloon', name: 'Balloon', players: '1.2K', category: 'Instant Win', isLive: true },
  { id: 'crash', name: 'Crash', players: '4.5K', category: 'Multiplayer', isLive: true },
  { id: 'solocrash', name: 'Solo Crash', players: '890', category: 'Casino Classic', isLive: true },
  { id: 'rush', name: 'Rush', players: '1.1K', category: 'Instant Win', isLive: true },
  { id: 'wheel', name: 'Wheel', players: '2.7K', category: 'Casino Classic', isLive: true },
  { id: 'roulette', name: 'Roulette', players: '3.4K', category: 'Casino Classic', isLive: true },
  { id: 'fastparity', name: 'Fast Parity', players: '960', category: 'Instant Win', isLive: true },
  { id: 'keno', name: 'Keno', players: '780', category: 'Casino Classic', isLive: true },
  { id: 'hilo', name: 'Hi-Lo', players: '1.4K', category: 'Card Games', isLive: true },
  { id: 'blackjack', name: 'Blackjack', players: '2.9K', category: 'Card Games', isLive: true },
  { id: 'tower', name: 'Tower', players: '1.6K', category: 'Instant Win', isLive: true },
  { id: 'stairs', name: 'Stairs', players: '1.3K', category: 'Instant Win', isLive: true },
  { id: 'rps', name: 'Rock Paper Scissors', players: '650', category: 'Multiplayer', isLive: true },
];

const TRENDING = ALL_GAMES.filter(g => ['plinko', 'crash', 'dice', 'mines', 'wheel', 'blackjack'].includes(g.id));
const RECENTLY_PLAYED = ALL_GAMES.slice(0, 4);

const CATEGORIES = [
  { id: 'all', label: 'All Games', icon: Gamepad2 },
  { id: 'casino', label: 'Casino Classics', icon: Star },
  { id: 'instant', label: 'Instant Win', icon: Zap },
  { id: 'cards', label: 'Card Games', icon: Swords },
  { id: 'multi', label: 'Multiplayer', icon: Users },
  { id: 'new', label: 'New', icon: Sparkles },
];

export default function HomePage() {
  const { isAuthenticated } = useAuthStore();

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
      {/* ============================================================
          HERO SECTION
          ============================================================ */}
      <section className="relative mt-6 rounded-2xl overflow-hidden bg-gradient-to-br from-primary/20 via-void to-secondary/10">
        {/* Background ambient glow */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[128px]" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-[128px]" />
        </div>

        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between px-8 py-12 md:py-16 lg:py-20">
          {/* Left: Text content */}
          <div className="max-w-lg">
            <div className="badge-primary mb-4">
              <Zap size={12} /> 18 Premium Games
            </div>
            <h1 className="text-display text-text-primary mb-4">
              Play. Win. <span className="gradient-text">Dominate.</span>
            </h1>
            <p className="text-body-lg text-text-secondary mb-8 max-w-md">
              Experience next-generation casino gaming with provably fair outcomes, instant payouts, and premium multiplayer action.
            </p>
            <div className="flex items-center gap-4">
              <Link to={isAuthenticated ? '/game/plinko' : '/register'} className="btn-primary-pill btn-lg">
                <Play size={18} />
                {isAuthenticated ? 'Play Now' : 'Start Playing'}
              </Link>
              <Link to="/game/dice" className="btn-secondary px-6 py-4 !rounded-pill">
                Try Demo
              </Link>
            </div>

            {/* Live stats */}
            <div className="flex items-center gap-6 mt-8">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-success animate-pulse" />
                <span className="text-label text-secondary">8,421 Online</span>
              </div>
              <div className="flex items-center gap-2">
                <Trophy size={14} className="text-gold" />
                <span className="text-label text-text-muted">$1.2M Won Today</span>
              </div>
            </div>
          </div>

          {/* Right: Featured game card */}
          <div className="mt-8 md:mt-0 md:ml-8">
            <Link to="/game/plinko" className="block group">
              <div className="relative w-72 h-48 rounded-card bg-game-plinko flex items-center justify-center overflow-hidden">
                <span className="text-7xl group-hover:scale-110 transition-transform duration-300">📍</span>
                <div className="absolute inset-0 bg-gradient-to-t from-void/80 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <p className="text-body-lg font-bold text-text-primary">Plinko</p>
                  <p className="text-label text-secondary">3.1K playing</p>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* ============================================================
          TRENDING NOW
          ============================================================ */}
      <section className="mt-12">
        <div className="section-header">
          <div className="flex items-center gap-3">
            <Flame size={20} className="text-error" />
            <h2 className="section-title">Trending Now</h2>
          </div>
          <Link to="/games" className="section-link flex items-center gap-1">
            View All <ChevronRight size={14} />
          </Link>
        </div>

        <div className="flex gap-4 overflow-x-auto scrollbar-hidden pb-2">
          {TRENDING.map(game => (
            <GameCard key={game.id} {...game} size="sm" />
          ))}
        </div>
      </section>

      {/* ============================================================
          CATEGORIES
          ============================================================ */}
      <section className="mt-12">
        <div className="flex items-center gap-3 overflow-x-auto scrollbar-hidden pb-2">
          {CATEGORIES.map((cat, i) => (
            <Link
              key={cat.id}
              to={`/games?category=${cat.id}`}
              className={`flex items-center gap-2 whitespace-nowrap ${i === 0 ? 'pill-active' : 'pill'}`}
            >
              <cat.icon size={14} />
              {cat.label}
            </Link>
          ))}
        </div>
      </section>

      {/* ============================================================
          ALL GAMES GRID
          ============================================================ */}
      <section className="mt-8">
        <div className="section-header">
          <h2 className="section-title">All Games</h2>
          <span className="text-label text-text-muted">{ALL_GAMES.length} games</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {ALL_GAMES.map(game => (
            <GameCard key={game.id} {...game} />
          ))}
        </div>
      </section>

      {/* ============================================================
          RECENTLY PLAYED (if authenticated)
          ============================================================ */}
      {isAuthenticated && (
        <section className="mt-12">
          <div className="section-header">
            <div className="flex items-center gap-3">
              <Clock size={18} className="text-text-muted" />
              <h2 className="section-title">Recently Played</h2>
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {RECENTLY_PLAYED.map(game => (
              <GameCard key={game.id} {...game} />
            ))}
          </div>
        </section>
      )}

      {/* ============================================================
          LIVE STATS BANNER
          ============================================================ */}
      <section className="mt-12 mb-12">
        <Card variant="glass" className="!p-0">
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/5">
            <div className="flex items-center gap-4 p-6 lg:p-8">
              <div className="w-12 h-12 rounded-card bg-success/10 flex items-center justify-center">
                <TrendingUp size={22} className="text-success" />
              </div>
              <div>
                <p className="text-stat text-success tabular-nums">$1.2M</p>
                <p className="text-label text-text-muted">Total Won Today</p>
              </div>
            </div>

            <div className="flex items-center gap-4 p-6 lg:p-8">
              <div className="w-12 h-12 rounded-card bg-secondary/10 flex items-center justify-center">
                <Users size={22} className="text-secondary" />
              </div>
              <div>
                <p className="text-stat text-secondary tabular-nums">8,421</p>
                <p className="text-label text-text-muted">Active Players</p>
              </div>
            </div>

            <div className="flex items-center gap-4 p-6 lg:p-8">
              <div className="w-12 h-12 rounded-card bg-primary/10 flex items-center justify-center">
                <Gamepad2 size={22} className="text-primary-light" />
              </div>
              <div>
                <p className="text-stat text-primary-light tabular-nums">45.2K</p>
                <p className="text-label text-text-muted">Games Played</p>
              </div>
            </div>
          </div>
        </Card>
      </section>

      {/* ============================================================
          FOOTER
          ============================================================ */}
      <footer className="border-t border-white/5 py-8 mt-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded bg-gradient-primary flex items-center justify-center">
              <Gamepad2 size={12} className="text-white" />
            </div>
            <span className="text-body font-semibold text-text-secondary">BetStake</span>
          </div>

          <div className="flex items-center gap-6">
            <Link to="/verifier" className="text-label text-text-muted hover:text-text-primary transition-colors">Provably Fair</Link>
            <a href="#" className="text-label text-text-muted hover:text-text-primary transition-colors">Terms</a>
            <a href="#" className="text-label text-text-muted hover:text-text-primary transition-colors">Privacy</a>
            <a href="#" className="text-label text-text-muted hover:text-text-primary transition-colors">Support</a>
          </div>

          <p className="text-label-xs text-text-muted">
            © 2026 BetStake. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
