import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { betAPI } from '@/lib/api';
import { useAuthStore } from '@/store/useAuthStore';
import toast from 'react-hot-toast';
import Card from '@/components/ui/Card';
import Modal from '@/components/ui/Modal';
import Button from '@/components/ui/Button';
import { Skeleton } from '@/components/ui/Skeleton';
import {
  Clock,
  TrendingUp,
  Gamepad2,
  Shield,
  ExternalLink,
  Search,
  CheckCircle,
  XCircle,
  AlertTriangle,
  X,
  Copy,
} from 'lucide-react';

export default function HistoryPage() {
  const { user } = useAuthStore();
  const [bets, setBets] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [verifyModal, setVerifyModal] = useState<any>(null);

  useEffect(() => {
    if (user) {
      loadHistory();
    }
  }, [user]);

  const loadHistory = async () => {
    try {
      const response = await betAPI.getHistory(50, 0);
      setBets(response.data.bets);
    } catch (error) {
      toast.error('Failed to load bet history');
    } finally {
      setLoading(false);
    }
  };

  const verifyBet = async (bet: any) => {
    try {
      const response = await betAPI.verify(bet._id);
      setVerifyModal(response.data);
    } catch (error: any) {
      toast.error(error.response?.data?.error || 'Verification failed');
    }
  };

  const openVerifier = (bet: any) => {
    const seedPair = bet.seedPairId;
    if (!seedPair?.revealed) {
      toast.error('Rotate your seed pair first to reveal the server seed');
      return;
    }
    const params = new URLSearchParams({
      serverSeed: seedPair.serverSeed,
      clientSeed: seedPair.clientSeed,
      nonce: (bet.nonce + 1).toString(),
      gameType: bet.gameType,
    });
    window.open(`/verifier?${params.toString()}`, '_blank');
  };

  if (!user) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center">
          <Gamepad2 size={48} className="mx-auto text-text-muted mb-4" />
          <h1 className="text-h2 text-text-primary mb-2">Please Login</h1>
          <p className="text-body text-text-secondary mb-6">Sign in to view your bet history</p>
          <Link to="/login" className="btn-primary">
            Go to Login
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex items-center gap-3 mb-8">
        <Clock size={24} className="text-primary-light" />
        <h1 className="text-h1 text-text-primary">Bet History</h1>
      </div>

      {/* Content */}
      {loading ? (
        <div className="space-y-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <Skeleton key={i} height="64px" />
          ))}
        </div>
      ) : bets.length === 0 ? (
        <div className="text-center py-20">
          <Clock size={48} className="mx-auto text-text-muted mb-4" />
          <p className="text-h3 text-text-secondary mb-2">No bets yet</p>
          <p className="text-body text-text-muted mb-6">Place your first bet to see it here</p>
          <Link to="/" className="btn-primary">
            Start Playing
          </Link>
        </div>
      ) : (
        <Card padding="none" className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-surface-1">
                  <th className="text-left text-label-xs text-text-muted uppercase px-6 py-3">Game</th>
                  <th className="text-left text-label-xs text-text-muted uppercase px-6 py-3">Amount</th>
                  <th className="text-left text-label-xs text-text-muted uppercase px-6 py-3">Multiplier</th>
                  <th className="text-left text-label-xs text-text-muted uppercase px-6 py-3">Payout</th>
                  <th className="text-left text-label-xs text-text-muted uppercase px-6 py-3">Result</th>
                  <th className="text-left text-label-xs text-text-muted uppercase px-6 py-3">Time</th>
                  <th className="text-left text-label-xs text-text-muted uppercase px-6 py-3">Verify</th>
                </tr>
              </thead>
              <tbody>
                {bets.map((bet) => (
                  <tr
                    key={bet._id}
                    className="border-t border-white/5 hover:bg-surface-3/50 transition-colors"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <Gamepad2 size={14} className="text-text-muted" />
                        <div>
                          <span className="text-body font-medium text-text-primary">{bet.gameType}</span>
                          <span className="text-label-xs text-text-muted block">Nonce: {bet.nonce + 1}</span>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-body text-text-secondary tabular-nums">
                      {bet.amount} {bet.currency}
                    </td>
                    <td className={`px-6 py-4 text-body font-semibold tabular-nums ${
                      bet.multiplier >= 2 ? 'text-success' : 'text-text-secondary'
                    }`}>
                      {bet.multiplier.toFixed(2)}×
                    </td>
                    <td className={`px-6 py-4 text-body font-semibold tabular-nums ${
                      bet.status === 'WON' ? 'text-success' : 'text-text-muted'
                    }`}>
                      {bet.payout.toFixed(2)} {bet.currency}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`badge ${
                        bet.status === 'WON' ? 'badge-live' : 'badge-error'
                      }`}>
                        {bet.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-label text-text-muted">
                      {new Date(bet.createdAt).toLocaleString()}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => verifyBet(bet)}
                          className="p-1.5 rounded-btn text-text-muted hover:text-primary-light hover:bg-primary/10 transition-all"
                          title="Quick verify"
                        >
                          <Search size={14} />
                        </button>
                        <button
                          onClick={() => openVerifier(bet)}
                          className="p-1.5 rounded-btn text-text-muted hover:text-secondary hover:bg-secondary/10 transition-all"
                          title="Open in verifier"
                        >
                          <ExternalLink size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {/* Verification Modal */}
      {verifyModal && (
        <Modal onClose={() => setVerifyModal(null)} title="Bet Verification">
          {!verifyModal.canVerify ? (
            <div className="p-4 bg-warning/10 rounded-card border border-warning/20">
              <div className="flex items-center gap-2 mb-2">
                <AlertTriangle size={16} className="text-warning" />
                <span className="text-body font-semibold text-warning">Cannot Verify Yet</span>
              </div>
              <p className="text-label text-text-secondary">{verifyModal.message}</p>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Match Status */}
              <div className={`p-4 rounded-card border ${
                verifyModal.matches
                  ? 'bg-success/10 border-success/20'
                  : 'bg-error/10 border-error/20'
              }`}>
                <div className="flex items-center gap-2 mb-1">
                  {verifyModal.matches
                    ? <CheckCircle size={18} className="text-success" />
                    : <XCircle size={18} className="text-error" />
                  }
                  <span className={`text-body-lg font-bold ${
                    verifyModal.matches ? 'text-success' : 'text-error'
                  }`}>
                    {verifyModal.matches ? 'Verification Passed' : 'Verification Failed'}
                  </span>
                </div>
                <p className="text-label text-text-secondary">
                  {verifyModal.matches
                    ? 'The bet result matches the provably fair calculation'
                    : 'Warning: Result mismatch detected'}
                </p>
              </div>

              {/* Bet Info */}
              <Card>
                <h3 className="text-body font-semibold text-text-primary mb-3">Bet Information</h3>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { label: 'Game', value: verifyModal.bet.gameType },
                    { label: 'Amount', value: verifyModal.bet.amount },
                    { label: 'Multiplier', value: `${verifyModal.bet.multiplier.toFixed(2)}×` },
                    { label: 'Payout', value: verifyModal.bet.payout.toFixed(2) },
                  ].map(({ label, value }) => (
                    <div key={label}>
                      <span className="text-label-xs text-text-muted">{label}</span>
                      <span className="text-body font-semibold text-text-primary block">{value}</span>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Seed Data */}
              <Card>
                <h3 className="text-body font-semibold text-text-primary mb-3">Seed Data</h3>
                <div className="space-y-3">
                  {[
                    { label: 'Server Seed', value: verifyModal.seedData.serverSeed },
                    { label: 'Client Seed', value: verifyModal.seedData.clientSeed },
                    { label: 'Nonce', value: verifyModal.seedData.nonce + 1 },
                  ].map(({ label, value }) => (
                    <div key={label}>
                      <span className="text-label-xs text-text-muted block">{label}</span>
                      <code className="text-label font-mono text-text-secondary break-all bg-void p-2 rounded block mt-1">
                        {value}
                      </code>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Results */}
              <div className="grid grid-cols-2 gap-3">
                <Card className="!bg-void">
                  <span className="text-label-xs text-text-muted block mb-2">Original Result</span>
                  <pre className="text-label-xs font-mono text-text-secondary overflow-auto max-h-32">
                    {JSON.stringify(verifyModal.bet.result, null, 2)}
                  </pre>
                </Card>
                <Card className="!bg-void">
                  <span className="text-label-xs text-text-muted block mb-2">Verified Result</span>
                  <pre className="text-label-xs font-mono text-text-secondary overflow-auto max-h-32">
                    {JSON.stringify(verifyModal.verification.result, null, 2)}
                  </pre>
                </Card>
              </div>

              <Link to="/verifier" className="btn-primary w-full block text-center">
                Open Full Verifier
              </Link>
            </div>
          )}
        </Modal>
      )}
    </div>
  );
}
