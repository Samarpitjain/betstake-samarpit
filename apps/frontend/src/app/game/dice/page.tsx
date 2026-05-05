import { useState, useEffect, useRef } from 'react';
import { betAPI, walletAPI } from '@/lib/api';
import { useActiveGameGuard } from '@/hooks/useActiveGameGuard';
import ActiveGameBlocker from '@/components/games/ActiveGameBlocker';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAutoBetSocket } from '@/hooks/useAutoBetSocket';
import BetModeSelector from '@/components/betting/BetModeSelector';
import ManualBetControls from '@/components/betting/ManualBetControls';
import AutoBetControls, { AutoBetConfig } from '@/components/betting/AutoBetControls';
import StrategySelector from '@/components/betting/StrategySelector';
import DiceGameControls, { DiceGameParams } from '@/components/games/dice/DiceGameControls';
import FairnessModal from '@/components/games/FairnessModal';

type BetMode = 'manual' | 'auto' | 'strategy';

export default function DicePage() {
  const [betMode, setBetMode] = useState<BetMode>('manual');
  const [amount, setAmount] = useState(10);
  const [gameParams, setGameParams] = useState<DiceGameParams>({
    mode: 'classic',
    multiplier: 2.0,
    winChance: 49.5,
    target: 50.5,
    isOver: true,
    rangeType: 'over',
  });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [balance, setBalance] = useState(0);
  const [stats, setStats] = useState({ profit: 0, wins: 0, losses: 0, wagered: 0 });
  const [autoBetActive, setAutoBetActive] = useState(false);
  const { isBlocked, blockedByGame } = useActiveGameGuard({ currentGameType: 'DICE', autoBetActive });
  const [fairnessModalOpen, setFairnessModalOpen] = useState(false);
  const [lastBetInfo, setLastBetInfo] = useState<{ amount: number; profit: number; payout: number; multiplier: number } | null>(null);
  const [userId, setUserId] = useState<string>();

  useEffect(() => {
    loadBalance();
    const token = localStorage.getItem('token');
    if (token) {
      const payload = JSON.parse(atob(token.split('.')[1]));
      setUserId(payload.id);
    }
  }, []);

  // Socket.IO for AutoBet
  useAutoBetSocket(userId, (data) => {
    console.log('AutoBet result:', data);
    setResult(data.bet.result);
    if (data.wallet) setBalance(data.wallet.balance);

    // Track the actual bet amount from this round (strategy may have adjusted it)
    setLastBetInfo({
      amount: data.bet.amount,
      profit: data.bet.profit,
      payout: data.bet.payout,
      multiplier: data.bet.multiplier,
    });
    // Update the displayed amount to match what the strategy is using
    setAmount(data.bet.amount);

    if (data.bet.won) {
      setStats(s => ({
        ...s,
        wins: s.wins + 1,
        profit: s.profit + data.bet.profit,
        wagered: s.wagered + data.bet.amount
      }));
    } else {
      setStats(s => ({
        ...s,
        losses: s.losses + 1,
        profit: s.profit + data.bet.profit,
        wagered: s.wagered + data.bet.amount
      }));
    }
  }, () => {
    // Server confirmed autobet stopped — force UI sync
    setAutoBetActive(false);
    loadBalance();
  });

  const loadBalance = async () => {
    try {
      const response = await walletAPI.getAll();
      const usdWallet = response.data.find((w: any) => w.currency === 'USD');
      setBalance(usdWallet?.balance || 0);
    } catch (error) {
      console.error('Failed to load balance');
    }
  };

  const placeBet = async () => {
    if (amount > balance) {
      toast.error('Insufficient balance');
      return;
    }

    setLoading(true);
    setLastBetInfo(null); // Clear autobet info for manual bets
    try {
      const betParams = gameParams.mode === 'classic'
        ? { mode: 'classic', target: gameParams.target, isOver: gameParams.isOver }
        : { mode: 'ultimate', rangeStart: gameParams.rangeStart, rangeEnd: gameParams.rangeEnd, rollInside: gameParams.rollInside };

      const response = await betAPI.place({
        gameType: 'DICE',
        currency: 'USD',
        amount,
        gameParams: betParams,
      });

      const { bet, result: gameResult } = response.data;
      setResult(gameResult.result || gameResult);

      if (gameResult.won) {
        toast.success(`Won $${gameResult.profit.toFixed(2)}!`);
        setStats(s => ({ ...s, wins: s.wins + 1, profit: s.profit + gameResult.profit, wagered: s.wagered + amount }));
      } else {
        toast.error(`Lost $${amount}`);
        setStats(s => ({ ...s, losses: s.losses + 1, profit: s.profit - amount, wagered: s.wagered + amount }));
      }

      await loadBalance();
    } catch (error: any) {
      toast.error(error.response?.data?.error || 'Bet failed');
    } finally {
      setLoading(false);
    }
  };

  const handleStartAutoBet = async (config: AutoBetConfig) => {
    try {
      const betParams = gameParams.mode === 'classic'
        ? { mode: 'classic', target: gameParams.target, isOver: gameParams.isOver }
        : { mode: 'ultimate', rangeStart: gameParams.rangeStart, rangeEnd: gameParams.rangeEnd, rollInside: gameParams.rollInside };

      await betAPI.startAutobet({
        gameType: 'DICE',
        currency: 'USD',
        amount,
        gameParams: betParams,
        config,
      });
      setAutoBetActive(true);
      toast.success('Auto-bet started - Real-time updates enabled');
    } catch (error: any) {
      toast.error(error.response?.data?.error || 'Failed to start auto-bet');
    }
  };

  const handleStopAutoBet = async () => {
    try {
      await betAPI.stopAutobet();
      setAutoBetActive(false);
      toast.success('Auto-bet stopped');
      await loadBalance();
    } catch (error: any) {
      toast.error('Failed to stop auto-bet');
    }
  };

  return (
    <div className="min-h-[calc(100vh-56px)]">
      {/* Inline game header bar */}
      <div className="flex items-center justify-between px-6 py-3 bg-surface-2/50 border-b border-white/5">
        <div className="flex items-center gap-3">
          <Link to="/" className="text-text-muted hover:text-text-primary transition-colors">← Back</Link>
          <span className="text-body-lg font-bold text-text-primary">🎲 Dice</span>
        </div>
        <div className="flex items-center gap-4">
          <button
            onClick={() => setFairnessModalOpen(true)}
            className="btn-ghost text-label"
          >
            🔒 Fairness
          </button>
          <div className="text-right">
            <div className="text-label-xs text-text-muted">Balance</div>
            <div className="text-body font-bold text-primary-light tabular-nums">${balance.toFixed(2)}</div>
          </div>
        </div>
      </div>

      <div className="p-6">
        {isBlocked && blockedByGame && (
          <ActiveGameBlocker gameType={blockedByGame.gameType} betAmount={blockedByGame.betAmount} />
        )}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Game Area */}
          <div className="lg:col-span-2">
            <div className="bg-surface-2 rounded-card p-6 border border-white/[0.04]">
              <h2 className="text-h3 font-bold mb-6 text-text-primary">Roll the Dice</h2>

              {/* Result Display */}
              {result && (
                <div className={`mb-6 p-6 rounded-card ${result.won ? 'bg-success/10 border border-success/20' : 'bg-error/10 border border-error/20'}`}>
                  <div className="text-center">
                    <div className="text-6xl font-bold mb-2 tabular-nums text-text-primary">{result.roll?.toFixed(2)}</div>
                    <div className={`text-h3 mb-2 font-bold ${result.won ? 'text-success' : 'text-error'}`}>{result.won ? '🎉 WIN!' : '😢 LOST'}</div>
                    <div className={`text-body-lg font-semibold tabular-nums ${result.won ? 'text-success' : 'text-error'}`}>
                      {result.won
                        ? `+$${(lastBetInfo ? lastBetInfo.payout - lastBetInfo.amount : amount * gameParams.multiplier - amount).toFixed(2)}`
                        : `-$${(lastBetInfo ? lastBetInfo.amount : amount).toFixed(2)}`}
                    </div>
                  </div>

                  {/* Visual Result Bar */}
                  <div className="mt-4 relative h-12 bg-surface-3 rounded-card overflow-hidden">
                    {gameParams.rangeType === 'under' && (
                      <>
                        <div className="absolute h-full bg-green-500/30" style={{ left: 0, width: `${gameParams.target}%` }} />
                        <div className="absolute h-full bg-orange-500/30" style={{ left: `${gameParams.target}%`, width: `${100 - (gameParams.target || 0)}%` }} />
                        <div className="absolute top-0 w-0.5 h-full bg-white" style={{ left: `${gameParams.target}%` }} />
                      </>
                    )}
                    {gameParams.rangeType === 'over' && (
                      <>
                        <div className="absolute h-full bg-orange-500/30" style={{ left: 0, width: `${gameParams.target}%` }} />
                        <div className="absolute h-full bg-green-500/30" style={{ left: `${gameParams.target}%`, width: `${100 - (gameParams.target || 0)}%` }} />
                        <div className="absolute top-0 w-0.5 h-full bg-white" style={{ left: `${gameParams.target}%` }} />
                      </>
                    )}
                    {gameParams.rangeType === 'inside' && (
                      <>
                        <div className="absolute h-full bg-orange-500/30" style={{ left: 0, width: `${gameParams.rangeStart}%` }} />
                        <div className="absolute h-full bg-green-500/30" style={{ left: `${gameParams.rangeStart}%`, width: `${(gameParams.rangeEnd || 0) - (gameParams.rangeStart || 0)}%` }} />
                        <div className="absolute h-full bg-orange-500/30" style={{ left: `${gameParams.rangeEnd}%`, width: `${100 - (gameParams.rangeEnd || 0)}%` }} />
                        <div className="absolute top-0 w-0.5 h-full bg-white" style={{ left: `${gameParams.rangeStart}%` }} />
                        <div className="absolute top-0 w-0.5 h-full bg-white" style={{ left: `${gameParams.rangeEnd}%` }} />
                      </>
                    )}
                    {gameParams.rangeType === 'outside' && (
                      <>
                        <div className="absolute h-full bg-green-500/30" style={{ left: 0, width: `${gameParams.rangeStart}%` }} />
                        <div className="absolute h-full bg-orange-500/30" style={{ left: `${gameParams.rangeStart}%`, width: `${(gameParams.rangeEnd || 0) - (gameParams.rangeStart || 0)}%` }} />
                        <div className="absolute h-full bg-green-500/30" style={{ left: `${gameParams.rangeEnd}%`, width: `${100 - (gameParams.rangeEnd || 0)}%` }} />
                        <div className="absolute top-0 w-0.5 h-full bg-white" style={{ left: `${gameParams.rangeStart}%` }} />
                        <div className="absolute top-0 w-0.5 h-full bg-white" style={{ left: `${gameParams.rangeEnd}%` }} />
                      </>
                    )}
                    <div className="absolute top-0 w-1 h-full bg-yellow-400 shadow-lg z-10" style={{ left: `${result.roll}%` }}>
                      <div className="absolute -top-8 left-1/2 -translate-x-1/2 text-yellow-400 font-bold text-sm whitespace-nowrap">
                        ▼ {result.roll?.toFixed(2)}
                      </div>
                    </div>
                    <div className="absolute inset-0 flex items-center justify-between px-2 text-xs text-white font-bold pointer-events-none">
                      <span>0</span>
                      <span>50</span>
                      <span>100</span>
                    </div>
                  </div>
                </div>
              )}

              {/* Dice Game Controls */}
              <DiceGameControls
                onChange={setGameParams}
                disabled={loading || autoBetActive}
              />
            </div>
          </div>

          {/* Bet Controls */}
          <div className="space-y-6">
            {/* Bet Mode Selector */}
            <div className="bg-surface-2 rounded-card p-6 border border-white/[0.04]">
              <BetModeSelector
                mode={betMode}
                onChange={setBetMode}
                showStrategy={true}
              />

              {/* Manual Bet */}
              {betMode === 'manual' && (
                <ManualBetControls
                  amount={amount}
                  balance={balance}
                  onAmountChange={setAmount}
                  onBet={placeBet}
                  disabled={autoBetActive}
                  loading={loading}
                  multiplier={gameParams.multiplier}
                />
              )}

              {/* Auto Bet */}
              {betMode === 'auto' && (
                <AutoBetControls
                  amount={amount}
                  balance={balance}
                  onAmountChange={setAmount}
                  onStart={handleStartAutoBet}
                  onStop={handleStopAutoBet}
                  isActive={autoBetActive}
                  disabled={loading || amount <= 0 || amount > balance}
                />
              )}

              {/* Strategy */}
              {betMode === 'strategy' && (
                <StrategySelector
                  amount={amount}
                  balance={balance}
                  onAmountChange={setAmount}
                  onStart={handleStartAutoBet}
                  onStop={handleStopAutoBet}
                  isActive={autoBetActive}
                  disabled={loading || amount <= 0 || amount > balance}
                />
              )}
            </div>

            {/* Auto-Bet Status */}
            {autoBetActive && (
              <div className="bg-primary/10 rounded-card p-4 border border-primary/20">
                <div className="text-center">
                  <div className="text-label text-text-muted mb-1">Auto-Bet Active</div>
                  <div className="text-body-lg font-bold text-primary-light animate-pulse">Running...</div>
                </div>
              </div>
            )}

            {/* Live Stats */}
            <div className="bg-surface-2 rounded-card p-6 border border-white/[0.04]">
              <h3 className="text-body-lg font-bold mb-4 text-text-primary">Live Stats</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-label text-text-muted">Profit/Loss</span>
                  <span className={`text-body font-semibold tabular-nums ${stats.profit >= 0 ? 'text-success' : 'text-error'}`}>
                    ${stats.profit.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-label text-text-muted">Wins</span>
                  <span className="text-body font-semibold text-success tabular-nums">{stats.wins}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-label text-text-muted">Losses</span>
                  <span className="text-body font-semibold text-error tabular-nums">{stats.losses}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-label text-text-muted">Wagered</span>
                  <span className="text-body font-semibold text-text-primary tabular-nums">${stats.wagered.toFixed(2)}</span>
                </div>
                <button onClick={() => setStats({ profit: 0, wins: 0, losses: 0, wagered: 0 })} className="btn-ghost w-full mt-3 text-label">
                  Reset Stats
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <FairnessModal
        isOpen={fairnessModalOpen}
        onClose={() => setFairnessModalOpen(false)}
      />
    </div>
  );
}
