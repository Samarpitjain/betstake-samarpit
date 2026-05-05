import { useEffect, useState } from 'react';
import { walletAPI } from '@/lib/api';
import toast from 'react-hot-toast';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Tabs from '@/components/ui/Tabs';
import { Skeleton } from '@/components/ui/Skeleton';
import {
  Wallet,
  ArrowDownCircle,
  ArrowUpCircle,
  DollarSign,
  Bitcoin,
  Copy,
  Check,
  Plus,
  Clock,
  TrendingUp,
  AlertCircle,
} from 'lucide-react';

const CURRENCY_ICONS: Record<string, React.ReactNode> = {
  USD: <DollarSign size={20} className="text-success" />,
  BTC: <Bitcoin size={20} className="text-warning" />,
  USDT: <span className="text-secondary font-bold text-body-lg">₮</span>,
};

const CURRENCY_COLORS: Record<string, string> = {
  USD: 'text-success',
  BTC: 'text-warning',
  USDT: 'text-secondary',
};

// Mock transactions
const MOCK_TRANSACTIONS = [
  { id: 1, type: 'deposit', amount: 500, currency: 'USD', status: 'completed', date: '2 hours ago' },
  { id: 2, type: 'bet', amount: -100, currency: 'USD', status: 'completed', date: '3 hours ago', game: 'Dice' },
  { id: 3, type: 'win', amount: 196, currency: 'USD', status: 'completed', date: '3 hours ago', game: 'Dice' },
  { id: 4, type: 'withdrawal', amount: -200, currency: 'USD', status: 'pending', date: '5 hours ago' },
  { id: 5, type: 'bet', amount: -50, currency: 'USD', status: 'completed', date: '6 hours ago', game: 'Plinko' },
  { id: 6, type: 'win', amount: 425, currency: 'USD', status: 'completed', date: '6 hours ago', game: 'Plinko' },
];

export default function WalletPage() {
  const [wallets, setWallets] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [depositTab, setDepositTab] = useState('crypto');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    loadWallets();
  }, []);

  const loadWallets = async () => {
    try {
      const response = await walletAPI.getAll();
      setWallets(response.data);
    } catch (error) {
      toast.error('Failed to load wallets');
    } finally {
      setLoading(false);
    }
  };

  const addDemoBalance = async (currency: string) => {
    try {
      await walletAPI.addBalance(currency, 10000);
      toast.success(`Added 10,000 ${currency} demo balance!`);
      loadWallets();
    } catch (error) {
      toast.error('Failed to add balance');
    }
  };

  const copyAddress = () => {
    navigator.clipboard.writeText('0x742d35Cc6634C0532925a3b844Bc9e7595f');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const totalBalance = wallets.reduce((acc, w) => {
    if (w.currency === 'USD' || w.currency === 'USDT') return acc + w.balance;
    if (w.currency === 'BTC') return acc + w.balance * 67000;
    return acc;
  }, 0);

  if (loading) {
    return (
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        <Skeleton height="160px" />
        <div className="grid md:grid-cols-3 gap-4">
          <Skeleton height="120px" />
          <Skeleton height="120px" />
          <Skeleton height="120px" />
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* ============================================================
          BALANCE HERO
          ============================================================ */}
      <div className="flex justify-center mb-8">
        <Card variant="glass" className="max-w-xl w-full text-center">
          <p className="text-label text-text-muted mb-2">Available Balance</p>
          <p className="text-[40px] font-bold text-success tabular-nums mb-1">
            ${totalBalance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </p>
          {wallets.some(w => w.lockedBalance > 0) && (
            <p className="text-label-xs text-text-muted mb-4">
              Locked: ${wallets.reduce((a, w) => a + (w.lockedBalance || 0), 0).toFixed(2)}
            </p>
          )}
          <div className="flex items-center justify-center gap-3 mt-4">
            <Button variant="primary" pill>
              <ArrowDownCircle size={16} /> Deposit
            </Button>
            <Button variant="secondary" className="!rounded-pill">
              <ArrowUpCircle size={16} /> Withdraw
            </Button>
          </div>
        </Card>
      </div>

      {/* ============================================================
          CURRENCY WALLETS
          ============================================================ */}
      <div className="grid md:grid-cols-3 gap-4 mb-10">
        {wallets.length > 0 ? wallets.map((wallet) => (
          <Card key={wallet.id} className="flex items-start justify-between">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-10 h-10 rounded-card bg-surface-3 flex items-center justify-center">
                  {CURRENCY_ICONS[wallet.currency] || <DollarSign size={20} />}
                </div>
                <span className="text-body font-semibold text-text-primary">{wallet.currency}</span>
              </div>
              <p className={`text-stat font-bold tabular-nums ${CURRENCY_COLORS[wallet.currency] || 'text-text-primary'}`}>
                {wallet.balance.toFixed(wallet.currency === 'BTC' ? 8 : 2)}
              </p>
              {wallet.lockedBalance > 0 && (
                <p className="text-label-xs text-text-muted mt-1">
                  Locked: {wallet.lockedBalance.toFixed(2)}
                </p>
              )}
            </div>
            <button
              onClick={() => addDemoBalance(wallet.currency)}
              className="p-2 rounded-btn text-text-muted hover:text-success hover:bg-success/10 transition-all"
              title="Add demo funds"
            >
              <Plus size={16} />
            </button>
          </Card>
        )) : (
          <>
            {['USD', 'BTC', 'USDT'].map(currency => (
              <Card key={currency} className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-10 h-10 rounded-card bg-surface-3 flex items-center justify-center">
                      {CURRENCY_ICONS[currency]}
                    </div>
                    <span className="text-body font-semibold text-text-primary">{currency}</span>
                  </div>
                  <p className="text-stat font-bold text-text-muted tabular-nums">0.00</p>
                </div>
                <button
                  onClick={() => addDemoBalance(currency)}
                  className="p-2 rounded-btn text-text-muted hover:text-success hover:bg-success/10 transition-all"
                >
                  <Plus size={16} />
                </button>
              </Card>
            ))}
          </>
        )}
      </div>

      {/* ============================================================
          DEPOSIT SECTION
          ============================================================ */}
      <div className="grid lg:grid-cols-2 gap-8 mb-10">
        <Card>
          <h3 className="text-h3 text-text-primary mb-4">Deposit Funds</h3>
          <Tabs
            tabs={[
              { id: 'crypto', label: 'Crypto' },
              { id: 'bank', label: 'Bank Transfer' },
              { id: 'upi', label: 'UPI' },
            ]}
            activeTab={depositTab}
            onChange={setDepositTab}
            className="mb-6"
          />

          {depositTab === 'crypto' && (
            <div className="space-y-4">
              <div>
                <label className="text-label text-text-secondary mb-2 block">Select Currency</label>
                <select className="input w-full">
                  <option>BTC — Bitcoin</option>
                  <option>ETH — Ethereum</option>
                  <option>USDT — Tether</option>
                  <option>SOL — Solana</option>
                </select>
              </div>

              {/* QR Code placeholder */}
              <div className="bg-white p-4 rounded-card w-fit mx-auto">
                <div className="w-40 h-40 bg-surface-3 rounded flex items-center justify-center">
                  <span className="text-4xl">📱</span>
                </div>
              </div>

              {/* Wallet address */}
              <div className="flex items-center gap-2">
                <input
                  className="input flex-1 text-label-xs"
                  value="0x742d35Cc6634C0532925a3b844Bc9e7595f"
                  readOnly
                />
                <button onClick={copyAddress} className="btn-secondary btn-sm flex-shrink-0">
                  {copied ? <Check size={14} className="text-success" /> : <Copy size={14} />}
                </button>
              </div>
              <p className="text-label-xs text-text-muted">Min deposit: $10</p>
            </div>
          )}

          {depositTab === 'bank' && (
            <div className="text-center py-8">
              <p className="text-body text-text-secondary">Bank transfer coming soon</p>
            </div>
          )}

          {depositTab === 'upi' && (
            <div className="text-center py-8">
              <p className="text-body text-text-secondary">UPI integration coming soon</p>
            </div>
          )}

          {/* Quick amounts */}
          <div className="flex items-center gap-2 mt-6">
            {['$50', '$100', '$500', '$1000'].map(amount => (
              <button key={amount} className="pill flex-1 text-center justify-center">
                {amount}
              </button>
            ))}
          </div>
        </Card>

        {/* Demo balance quickadd */}
        <Card>
          <h3 className="text-h3 text-text-primary mb-4">Quick Demo Balance</h3>
          <p className="text-body text-text-secondary mb-6">
            Add demo balance instantly to test games. No real money required.
          </p>
          <div className="space-y-3">
            <button
              onClick={() => addDemoBalance('USD')}
              className="w-full btn-secondary justify-between"
            >
              <span className="flex items-center gap-2">
                <DollarSign size={16} className="text-success" /> Add $10,000 USD
              </span>
              <Plus size={16} />
            </button>
            <button
              onClick={() => addDemoBalance('BTC')}
              className="w-full btn-secondary justify-between"
            >
              <span className="flex items-center gap-2">
                <Bitcoin size={16} className="text-warning" /> Add 1 BTC
              </span>
              <Plus size={16} />
            </button>
          </div>
        </Card>
      </div>

      {/* ============================================================
          TRANSACTION HISTORY
          ============================================================ */}
      <section>
        <div className="section-header">
          <h2 className="section-title">Recent Transactions</h2>
          <button className="section-link flex items-center gap-1">
            <Clock size={14} /> View All
          </button>
        </div>

        <Card padding="none" className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-surface-1">
                  <th className="text-left text-label-xs text-text-muted uppercase px-6 py-3">Type</th>
                  <th className="text-left text-label-xs text-text-muted uppercase px-6 py-3">Amount</th>
                  <th className="text-left text-label-xs text-text-muted uppercase px-6 py-3">Status</th>
                  <th className="text-left text-label-xs text-text-muted uppercase px-6 py-3">Date</th>
                </tr>
              </thead>
              <tbody>
                {MOCK_TRANSACTIONS.map((tx) => (
                  <tr key={tx.id} className="border-t border-white/5 hover:bg-surface-3/50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                          tx.type === 'deposit' || tx.type === 'win'
                            ? 'bg-success/10'
                            : tx.type === 'withdrawal'
                            ? 'bg-error/10'
                            : 'bg-primary/10'
                        }`}>
                          {tx.type === 'deposit' && <ArrowDownCircle size={14} className="text-success" />}
                          {tx.type === 'withdrawal' && <ArrowUpCircle size={14} className="text-error" />}
                          {tx.type === 'bet' && <TrendingUp size={14} className="text-primary-light" />}
                          {tx.type === 'win' && <TrendingUp size={14} className="text-success" />}
                        </div>
                        <div>
                          <p className="text-body font-medium text-text-primary capitalize">{tx.type}</p>
                          {tx.game && <p className="text-label-xs text-text-muted">{tx.game}</p>}
                        </div>
                      </div>
                    </td>
                    <td className={`px-6 py-4 text-body font-semibold tabular-nums ${
                      tx.amount >= 0 ? 'text-success' : 'text-error'
                    }`}>
                      {tx.amount >= 0 ? '+' : ''}{tx.amount.toFixed(2)} {tx.currency}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`badge ${
                        tx.status === 'completed' ? 'badge-live' :
                        tx.status === 'pending' ? 'badge-warning' : 'badge-error'
                      }`}>
                        {tx.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-label text-text-muted">{tx.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </section>
    </div>
  );
}
