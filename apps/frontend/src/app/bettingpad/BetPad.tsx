import React, { useState } from 'react';
import { useGameStore } from '@/store/useGameStore';
import {
  DollarSign,
  Zap,
  ChevronDown,
  Infinity,
  TrendingUp,
  RotateCcw,
  Play,
  Square,
} from 'lucide-react';

type BetMode = 'manual' | 'auto';
type OnAction = 'reset' | 'increase';

export default function BetPad() {
  const [mode, setMode] = useState<BetMode>('manual');
  const [betAmount, setBetAmount] = useState('100.00');
  const [numberOfBets, setNumberOfBets] = useState('0');
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [onWinAction, setOnWinAction] = useState<OnAction>('reset');
  const [onLossAction, setOnLossAction] = useState<OnAction>('reset');
  const [onWinValue, setOnWinValue] = useState('0');
  const [onLossValue, setOnLossValue] = useState('0');
  const [isRunning, setIsRunning] = useState(false);
  const [currency] = useState('USD');

  // Quick amount presets
  const quickAmounts = ['10', '50', '100', '500'];

  const handleHalf = () => {
    setBetAmount((prev) => (parseFloat(prev) / 2).toFixed(2));
  };

  const handleDouble = () => {
    setBetAmount((prev) => (parseFloat(prev) * 2).toFixed(2));
  };

  return (
    <div className="space-y-4">
      {/* ============================================================
          MODE TOGGLE
          ============================================================ */}
      <div className="flex items-center rounded-card bg-surface-3 p-1">
        <button
          onClick={() => setMode('manual')}
          className={`flex-1 py-2.5 text-label font-semibold rounded-btn transition-all duration-200 ${
            mode === 'manual'
              ? 'bg-gradient-primary text-white shadow-glow-primary'
              : 'text-text-muted hover:text-text-primary'
          }`}
        >
          Manual
        </button>
        <button
          onClick={() => setMode('auto')}
          className={`flex-1 py-2.5 text-label font-semibold rounded-btn transition-all duration-200 ${
            mode === 'auto'
              ? 'bg-gradient-primary text-white shadow-glow-primary'
              : 'text-text-muted hover:text-text-primary'
          }`}
        >
          Auto
        </button>
      </div>

      {/* ============================================================
          BET AMOUNT
          ============================================================ */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <label className="text-label text-text-secondary">Bet Amount</label>
          <span className="text-label-xs text-text-muted">
            ≈ ₹{(parseFloat(betAmount || '0') * 83.5).toFixed(0)} INR
          </span>
        </div>

        <div className="flex items-center gap-2 p-2 bg-void rounded-card border border-white/5 focus-within:border-primary/30 transition-colors">
          <div className="flex items-center gap-2 flex-1">
            <div className="w-7 h-7 rounded-full bg-success/10 flex items-center justify-center flex-shrink-0">
              <DollarSign size={14} className="text-success" />
            </div>
            <input
              type="number"
              value={betAmount}
              onChange={(e) => setBetAmount(e.target.value)}
              className="flex-1 bg-transparent text-body font-semibold text-text-primary outline-none tabular-nums"
              step="0.01"
              min="0"
            />
          </div>

          <div className="flex items-center gap-1">
            <button
              onClick={handleHalf}
              className="px-2 py-1 text-label-xs font-semibold text-text-muted bg-surface-3 rounded-btn hover:text-text-primary hover:bg-surface-2 transition-all"
            >
              ½
            </button>
            <button
              onClick={handleDouble}
              className="px-2 py-1 text-label-xs font-semibold text-text-muted bg-surface-3 rounded-btn hover:text-text-primary hover:bg-surface-2 transition-all"
            >
              2×
            </button>
            <button
              className="px-2 py-1 text-label-xs font-bold text-error/80 bg-error/10 rounded-btn hover:bg-error/20 transition-all"
            >
              MAX
            </button>
          </div>
        </div>

        {/* Quick amounts */}
        <div className="flex gap-1.5 mt-2">
          {quickAmounts.map((amt) => (
            <button
              key={amt}
              onClick={() => setBetAmount(amt)}
              className={`flex-1 py-1.5 text-label-xs font-medium rounded-btn transition-all ${
                betAmount === amt
                  ? 'bg-primary/15 text-primary-light border border-primary/20'
                  : 'bg-surface-3 text-text-muted hover:text-text-primary hover:bg-surface-2'
              }`}
            >
              ${amt}
            </button>
          ))}
        </div>
      </div>

      {/* ============================================================
          AUTO-BET CONTROLS
          ============================================================ */}
      {mode === 'auto' && (
        <>
          {/* Number of bets */}
          <div>
            <label className="text-label text-text-secondary mb-2 block">Number of Bets</label>
            <div className="flex items-center gap-2 p-2 bg-void rounded-card border border-white/5">
              <input
                type="number"
                value={numberOfBets}
                onChange={(e) => setNumberOfBets(e.target.value)}
                className="flex-1 bg-transparent text-body font-semibold text-text-primary outline-none tabular-nums"
                min="0"
                placeholder="0"
              />
              <button
                onClick={() => setNumberOfBets('0')}
                className="px-2 py-1 text-label-xs text-text-muted bg-surface-3 rounded-btn hover:text-text-primary transition-all"
                title="Infinite"
              >
                <Infinity size={14} />
              </button>
            </div>
          </div>

          {/* Advanced toggle */}
          <button
            onClick={() => setShowAdvanced(!showAdvanced)}
            className="flex items-center gap-2 w-full text-label text-text-secondary hover:text-text-primary transition-colors"
          >
            <div className={`w-8 h-[18px] rounded-full flex items-center px-0.5 transition-colors ${
              showAdvanced ? 'bg-primary' : 'bg-surface-3'
            }`}>
              <div className={`w-3.5 h-3.5 rounded-full bg-white transition-transform ${
                showAdvanced ? 'translate-x-3.5' : 'translate-x-0'
              }`} />
            </div>
            <span className="border-b border-dashed border-white/20">Advanced</span>
          </button>

          {/* Advanced options */}
          {showAdvanced && (
            <div className="p-4 bg-void/50 rounded-card border border-white/5 space-y-4">
              {/* On Win */}
              <div>
                <label className="text-label text-text-secondary mb-2 block">On Win</label>
                <div className="flex gap-2">
                  <div className="flex items-center bg-surface-3 rounded-btn p-0.5">
                    <button
                      onClick={() => setOnWinAction('reset')}
                      className={`px-3 py-1.5 text-label-xs font-medium rounded-btn transition-all ${
                        onWinAction === 'reset'
                          ? 'bg-surface-2 text-text-primary'
                          : 'text-text-muted'
                      }`}
                    >
                      Reset
                    </button>
                    <button
                      onClick={() => setOnWinAction('increase')}
                      className={`px-3 py-1.5 text-label-xs font-medium rounded-btn transition-all whitespace-nowrap ${
                        onWinAction === 'increase'
                          ? 'bg-surface-2 text-text-primary'
                          : 'text-text-muted'
                      }`}
                    >
                      Increase
                    </button>
                  </div>
                  <div className="flex-1 flex items-center gap-1 p-2 bg-void rounded-btn border border-white/5">
                    <input
                      type="number"
                      value={onWinValue}
                      onChange={(e) => setOnWinValue(e.target.value)}
                      className="flex-1 bg-transparent text-label font-medium text-text-primary outline-none tabular-nums"
                      disabled={onWinAction === 'reset'}
                    />
                    <span className="text-label-xs text-text-muted">%</span>
                  </div>
                </div>
              </div>

              {/* On Loss */}
              <div>
                <label className="text-label text-text-secondary mb-2 block">On Loss</label>
                <div className="flex gap-2">
                  <div className="flex items-center bg-surface-3 rounded-btn p-0.5">
                    <button
                      onClick={() => setOnLossAction('reset')}
                      className={`px-3 py-1.5 text-label-xs font-medium rounded-btn transition-all ${
                        onLossAction === 'reset'
                          ? 'bg-surface-2 text-text-primary'
                          : 'text-text-muted'
                      }`}
                    >
                      Reset
                    </button>
                    <button
                      onClick={() => setOnLossAction('increase')}
                      className={`px-3 py-1.5 text-label-xs font-medium rounded-btn transition-all whitespace-nowrap ${
                        onLossAction === 'increase'
                          ? 'bg-surface-2 text-text-primary'
                          : 'text-text-muted'
                      }`}
                    >
                      Increase
                    </button>
                  </div>
                  <div className="flex-1 flex items-center gap-1 p-2 bg-void rounded-btn border border-white/5">
                    <input
                      type="number"
                      value={onLossValue}
                      onChange={(e) => setOnLossValue(e.target.value)}
                      className="flex-1 bg-transparent text-label font-medium text-text-primary outline-none tabular-nums"
                      disabled={onLossAction === 'reset'}
                    />
                    <span className="text-label-xs text-text-muted">%</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </>
      )}

      {/* ============================================================
          ACTION BUTTONS
          ============================================================ */}
      <div className="flex gap-2 pt-2">
        {mode === 'manual' ? (
          <button className="flex-1 btn-primary btn-lg justify-center gap-2 font-bold">
            <Play size={16} /> Place Bet
          </button>
        ) : (
          <button
            onClick={() => setIsRunning(!isRunning)}
            className={`flex-1 btn-lg justify-center gap-2 font-bold ${
              isRunning
                ? 'btn-danger'
                : 'btn-primary'
            }`}
          >
            {isRunning ? (
              <><Square size={14} /> Stop</>
            ) : (
              <><Play size={14} /> Start Auto Bet</>
            )}
          </button>
        )}

        <button className="btn-secondary btn-lg !px-4" title="Turbo Mode">
          <Zap size={16} />
        </button>
      </div>

      {/* ============================================================
          PROFIT DISPLAY
          ============================================================ */}
      <div className="flex items-center justify-between px-4 py-3 bg-success/5 rounded-card border border-success/10">
        <div className="flex items-center gap-2">
          <TrendingUp size={14} className="text-success" />
          <span className="text-body font-semibold text-success tabular-nums">
            ${(parseFloat(betAmount || '0') * 0.98).toFixed(2)}
          </span>
        </div>
        <span className="text-label text-text-muted">Profit on Win</span>
      </div>
    </div>
  );
}
