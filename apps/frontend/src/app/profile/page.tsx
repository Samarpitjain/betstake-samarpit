import { useState } from 'react';
import { useAuthStore } from '@/store/useAuthStore';
import Card from '@/components/ui/Card';
import Tabs from '@/components/ui/Tabs';
import Button from '@/components/ui/Button';
import {
  User,
  Trophy,
  Target,
  Gamepad2,
  TrendingUp,
  Clock,
  Wallet,
  Settings,
  Shield,
  Star,
  Lock,
  ArrowDownCircle,
  ArrowUpCircle,
} from 'lucide-react';

// Mock game history
const GAME_HISTORY = [
  { id: 1, game: 'Dice', bet: 100, multiplier: '2.00×', payout: 196, won: true, time: '2 min ago' },
  { id: 2, game: 'Plinko', bet: 50, multiplier: '8.50×', payout: 425, won: true, time: '15 min ago' },
  { id: 3, game: 'Mines', bet: 200, multiplier: '0.00×', payout: 0, won: false, time: '22 min ago' },
  { id: 4, game: 'Crash', bet: 75, multiplier: '3.20×', payout: 240, won: true, time: '1 hr ago' },
  { id: 5, game: 'Wheel', bet: 150, multiplier: '0.00×', payout: 0, won: false, time: '1 hr ago' },
  { id: 6, game: 'Dice', bet: 100, multiplier: '1.98×', payout: 198, won: true, time: '2 hr ago' },
  { id: 7, game: 'Limbo', bet: 50, multiplier: '0.00×', payout: 0, won: false, time: '3 hr ago' },
  { id: 8, game: 'Blackjack', bet: 500, multiplier: '2.00×', payout: 1000, won: true, time: '4 hr ago' },
];

// Mock achievements
const ACHIEVEMENTS = [
  { id: 1, name: 'First Win', desc: 'Win your first game', icon: '🏆', unlocked: true },
  { id: 2, name: 'High Roller', desc: 'Bet $10,000 in a single game', icon: '💎', unlocked: true },
  { id: 3, name: 'Lucky Streak', desc: 'Win 5 games in a row', icon: '🔥', unlocked: true },
  { id: 4, name: 'Plinko Master', desc: 'Hit 100× on Plinko', icon: '📍', unlocked: false, progress: 65 },
  { id: 5, name: 'Crash King', desc: 'Cash out above 50×', icon: '👑', unlocked: false, progress: 30 },
  { id: 6, name: 'All-Star', desc: 'Play all 18 games', icon: '⭐', unlocked: false, progress: 72 },
];

export default function ProfilePage() {
  const { user } = useAuthStore();
  const [activeTab, setActiveTab] = useState('history');

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* ============================================================
          PROFILE HEADER
          ============================================================ */}
      <div className="bg-surface-1 rounded-2xl p-8 mb-8">
        <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
          {/* Avatar */}
          <div className="relative">
            <div className="w-20 h-20 rounded-full bg-gradient-primary flex items-center justify-center ring-4 ring-primary/20">
              <User size={32} className="text-white" />
            </div>
            <div className="absolute -bottom-1 -right-1 px-2 py-0.5 rounded-pill bg-gradient-primary text-[10px] font-bold text-white">
              Lv {user?.level || 42}
            </div>
          </div>

          {/* Info */}
          <div className="flex-1">
            <h1 className="text-h1 text-text-primary mb-1">{user?.username || 'CrispyPotato'}</h1>
            <p className="text-label text-text-muted">Joined March 2025 · {user?.isVip ? '⭐ VIP Member' : 'Member'}</p>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3">
            <Button variant="secondary" size="sm" icon={<Settings size={14} />}>
              Edit Profile
            </Button>
          </div>
        </div>
      </div>

      {/* ============================================================
          STATS DASHBOARD
          ============================================================ */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <Card>
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-card bg-primary/10 flex items-center justify-center">
              <TrendingUp size={20} className="text-primary-light" />
            </div>
          </div>
          <p className="text-stat text-primary-light tabular-nums">$245,890</p>
          <p className="text-label text-text-muted mt-1">Total Wagered</p>
        </Card>

        <Card>
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-card bg-success/10 flex items-center justify-center">
              <Trophy size={20} className="text-success" />
            </div>
          </div>
          <p className="text-stat text-success tabular-nums">$198,420</p>
          <p className="text-label text-text-muted mt-1">Total Won</p>
        </Card>

        <Card>
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-card bg-secondary/10 flex items-center justify-center">
              <Target size={20} className="text-secondary" />
            </div>
          </div>
          <p className="text-stat text-secondary tabular-nums">48.2%</p>
          <p className="text-label text-text-muted mt-1">Win Rate</p>
        </Card>

        <Card>
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-card bg-surface-3 flex items-center justify-center">
              <Gamepad2 size={20} className="text-text-secondary" />
            </div>
          </div>
          <p className="text-stat text-text-primary tabular-nums">12,345</p>
          <p className="text-label text-text-muted mt-1">Games Played</p>
        </Card>
      </div>

      {/* ============================================================
          TABS
          ============================================================ */}
      <Tabs
        tabs={[
          { id: 'history', label: 'Game History', icon: <Clock size={14} /> },
          { id: 'achievements', label: 'Achievements', icon: <Star size={14} /> },
          { id: 'settings', label: 'Settings', icon: <Settings size={14} /> },
        ]}
        activeTab={activeTab}
        onChange={setActiveTab}
        className="mb-6"
      />

      {/* ============================================================
          GAME HISTORY TAB
          ============================================================ */}
      {activeTab === 'history' && (
        <Card padding="none" className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-surface-1">
                  <th className="text-left text-label-xs text-text-muted uppercase px-6 py-3">Game</th>
                  <th className="text-left text-label-xs text-text-muted uppercase px-6 py-3">Bet</th>
                  <th className="text-left text-label-xs text-text-muted uppercase px-6 py-3">Multiplier</th>
                  <th className="text-left text-label-xs text-text-muted uppercase px-6 py-3">Payout</th>
                  <th className="text-left text-label-xs text-text-muted uppercase px-6 py-3">Time</th>
                </tr>
              </thead>
              <tbody>
                {GAME_HISTORY.map((g) => (
                  <tr key={g.id} className="border-t border-white/5 hover:bg-surface-3/50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <Gamepad2 size={14} className="text-text-muted" />
                        <span className="text-body font-medium text-text-primary">{g.game}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-body text-text-secondary tabular-nums">${g.bet.toFixed(2)}</td>
                    <td className={`px-6 py-4 text-body font-semibold tabular-nums ${g.won ? 'text-success' : 'text-error'}`}>
                      {g.multiplier}
                    </td>
                    <td className={`px-6 py-4 text-body font-semibold tabular-nums ${g.won ? 'text-success' : 'text-error'}`}>
                      {g.won ? `+$${g.payout.toFixed(2)}` : `-$${g.bet.toFixed(2)}`}
                    </td>
                    <td className="px-6 py-4 text-label text-text-muted">{g.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {/* ============================================================
          ACHIEVEMENTS TAB
          ============================================================ */}
      {activeTab === 'achievements' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {ACHIEVEMENTS.map((a) => (
            <Card key={a.id} className={`${!a.unlocked ? 'opacity-60' : ''}`}>
              <div className="flex items-start gap-4">
                <div className={`w-12 h-12 rounded-card flex items-center justify-center text-2xl ${
                  a.unlocked ? 'bg-primary/10' : 'bg-surface-3'
                }`}>
                  {a.unlocked ? a.icon : <Lock size={20} className="text-text-muted" />}
                </div>
                <div className="flex-1">
                  <h4 className="text-body font-semibold text-text-primary">{a.name}</h4>
                  <p className="text-label text-text-muted mt-0.5">{a.desc}</p>
                  {!a.unlocked && a.progress !== undefined && (
                    <div className="mt-3">
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-label-xs text-text-muted">{a.progress}%</span>
                      </div>
                      <div className="h-1.5 bg-surface-3 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-primary rounded-full transition-all duration-500"
                          style={{ width: `${a.progress}%` }}
                        />
                      </div>
                    </div>
                  )}
                  {a.unlocked && (
                    <span className="badge-live mt-2 inline-flex">Unlocked</span>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* ============================================================
          SETTINGS TAB
          ============================================================ */}
      {activeTab === 'settings' && (
        <div className="grid lg:grid-cols-2 gap-6">
          <Card>
            <h3 className="text-h3 text-text-primary mb-4 flex items-center gap-2">
              <User size={18} /> Account
            </h3>
            <div className="space-y-4">
              <div>
                <label className="text-label text-text-secondary mb-1 block">Username</label>
                <input className="input" value={user?.username || 'CrispyPotato'} readOnly />
              </div>
              <div>
                <label className="text-label text-text-secondary mb-1 block">Email</label>
                <input className="input" value={user?.email || 'player@betstake.com'} readOnly />
              </div>
              <Button variant="primary" size="sm">Save Changes</Button>
            </div>
          </Card>

          <Card>
            <h3 className="text-h3 text-text-primary mb-4 flex items-center gap-2">
              <Shield size={18} /> Security
            </h3>
            <div className="space-y-4">
              <Button variant="secondary" fullWidth>Change Password</Button>
              <Button variant="secondary" fullWidth>Enable 2FA</Button>
              <div className="pt-4 border-t border-white/5">
                <Button variant="danger" fullWidth>Delete Account</Button>
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* ============================================================
          WALLET SUMMARY
          ============================================================ */}
      <div className="mt-10">
        <Card variant="glass" className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <p className="text-label text-text-muted mb-1">Wallet Balance</p>
            <p className="text-stat-lg text-success tabular-nums">$12,450.00</p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="primary" icon={<ArrowDownCircle size={16} />}>Deposit</Button>
            <Button variant="secondary" icon={<ArrowUpCircle size={16} />}>Withdraw</Button>
          </div>
        </Card>
      </div>
    </div>
  );
}
