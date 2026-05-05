import { useState } from 'react';
import Card from '@/components/ui/Card';
import {
  Trophy,
  Medal,
  Crown,
  User,
  Gamepad2,
  TrendingUp,
  ChevronDown,
} from 'lucide-react';

// Mock leaderboard data
const TOP_PLAYERS = [
  { rank: 1, username: 'CrispyPotato', avatar: '🥇', games: 4521, winRate: '52.1%', totalWon: '$89,420', profit: '+$12,340' },
  { rank: 2, username: 'NeonBlade', avatar: '🥈', games: 3892, winRate: '51.8%', totalWon: '$76,210', profit: '+$9,870' },
  { rank: 3, username: 'QuantumAce', avatar: '🥉', games: 3654, winRate: '50.9%', totalWon: '$64,580', profit: '+$7,230' },
];

const FULL_RANKINGS = Array.from({ length: 20 }, (_, i) => ({
  rank: i + 4,
  username: ['LuckyDragon', 'ShadowFox', 'BlazeKing', 'CyberWolf', 'NightOwl', 'StormRider', 'IronFist', 'GoldMiner', 'DarkKnight', 'PhoenixRise', 'StarGazer', 'ThunderBolt', 'MysticWizard', 'DiamondHand', 'RocketMan', 'CryptoKing', 'PixelHero', 'SpeedDemon', 'AceHunter', 'WildCard'][i],
  games: Math.floor(Math.random() * 3000 + 500),
  winRate: `${(Math.random() * 5 + 47).toFixed(1)}%`,
  totalWon: `$${Math.floor(Math.random() * 50000 + 5000).toLocaleString()}`,
  profit: Math.random() > 0.4 ? `+$${Math.floor(Math.random() * 5000 + 100).toLocaleString()}` : `-$${Math.floor(Math.random() * 2000 + 100).toLocaleString()}`,
}));

const TIME_FILTERS = [
  { id: 'today', label: 'Today' },
  { id: 'week', label: 'This Week' },
  { id: 'month', label: 'This Month' },
  { id: 'all', label: 'All Time' },
];

export default function LeaderboardPage() {
  const [timeFilter, setTimeFilter] = useState('today');

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div className="flex items-center gap-3">
          <Trophy size={28} className="text-gold" />
          <h1 className="text-h1 text-text-primary">Leaderboard</h1>
        </div>

        <div className="flex items-center gap-2">
          {TIME_FILTERS.map(f => (
            <button
              key={f.id}
              onClick={() => setTimeFilter(f.id)}
              className={timeFilter === f.id ? 'pill-active' : 'pill'}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Top 3 Podium */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
        {TOP_PLAYERS.map((player) => {
          const isFirst = player.rank === 1;
          const borderColor = player.rank === 1 ? 'border-gold/20' : player.rank === 2 ? 'border-gray-400/20' : 'border-amber-700/20';
          const glowClass = player.rank === 1 ? 'shadow-glow-gold' : '';

          return (
            <Card
              key={player.rank}
              variant="glass"
              className={`text-center ${borderColor} ${glowClass} ${isFirst ? 'md:-translate-y-4' : ''}`}
            >
              {/* Crown for #1 */}
              {player.rank === 1 && (
                <Crown size={32} className="mx-auto text-gold mb-2" />
              )}

              {/* Avatar */}
              <div className="text-5xl mb-3">{player.avatar}</div>

              {/* Rank badge */}
              <div className={`inline-flex items-center gap-1 px-3 py-1 rounded-pill text-label font-bold mb-3 ${
                player.rank === 1 ? 'bg-gold/15 text-gold' :
                player.rank === 2 ? 'bg-gray-400/15 text-gray-300' :
                'bg-amber-700/15 text-amber-500'
              }`}>
                #{player.rank}
              </div>

              <h3 className="text-h3 text-text-primary mb-1">{player.username}</h3>
              <p className="text-stat text-success font-bold tabular-nums mb-3">{player.totalWon}</p>

              <div className="flex justify-center gap-4 text-label text-text-muted">
                <span>{player.games} games</span>
                <span>{player.winRate} win</span>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Full Rankings Table */}
      <Card padding="none" className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-surface-1">
                <th className="text-left text-label-xs text-text-muted uppercase px-6 py-3 w-16">Rank</th>
                <th className="text-left text-label-xs text-text-muted uppercase px-6 py-3">Player</th>
                <th className="text-left text-label-xs text-text-muted uppercase px-6 py-3 hidden md:table-cell">Games</th>
                <th className="text-left text-label-xs text-text-muted uppercase px-6 py-3 hidden md:table-cell">Win Rate</th>
                <th className="text-left text-label-xs text-text-muted uppercase px-6 py-3">Total Won</th>
                <th className="text-left text-label-xs text-text-muted uppercase px-6 py-3">Profit</th>
              </tr>
            </thead>
            <tbody>
              {FULL_RANKINGS.map((player) => (
                <tr key={player.rank} className="border-t border-white/5 hover:bg-surface-3/50 transition-colors">
                  <td className="px-6 py-4 text-body font-semibold text-text-secondary">#{player.rank}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-gradient-primary flex items-center justify-center">
                        <User size={14} className="text-white" />
                      </div>
                      <span className="text-body font-medium text-text-primary">{player.username}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-body text-text-secondary tabular-nums hidden md:table-cell">{player.games.toLocaleString()}</td>
                  <td className="px-6 py-4 text-body text-secondary tabular-nums hidden md:table-cell">{player.winRate}</td>
                  <td className="px-6 py-4 text-body font-semibold text-success tabular-nums">{player.totalWon}</td>
                  <td className={`px-6 py-4 text-body font-semibold tabular-nums ${
                    player.profit.startsWith('+') ? 'text-success' : 'text-error'
                  }`}>
                    {player.profit}
                  </td>
                </tr>
              ))}

              {/* Current user row */}
              <tr className="border-t-2 border-primary/20 bg-primary/5">
                <td className="px-6 py-4 text-body font-bold text-primary-light">#127</td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-gradient-primary flex items-center justify-center ring-2 ring-primary/30">
                      <User size={14} className="text-white" />
                    </div>
                    <span className="text-body font-semibold text-text-primary">You</span>
                    <span className="badge-primary">You</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-body text-text-secondary tabular-nums hidden md:table-cell">1,245</td>
                <td className="px-6 py-4 text-body text-secondary tabular-nums hidden md:table-cell">48.2%</td>
                <td className="px-6 py-4 text-body font-semibold text-success tabular-nums">$12,450</td>
                <td className="px-6 py-4 text-body font-semibold text-success tabular-nums">+$2,340</td>
              </tr>
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
