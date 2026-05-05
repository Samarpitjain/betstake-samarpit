import { Routes, Route, Outlet, useLocation } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Navbar from '@/components/ui/Navbar';
import BottomNav from '@/components/ui/BottomNav';
import BetPad from '@/app/bettingpad/BetPad';
import { Gamepad2, X } from 'lucide-react';
import { Link } from 'react-router-dom';

// Pages
import HomePage from '@/app/page';
import LoginPage from '@/app/login/page';
import RegisterPage from '@/app/register/page';
import AdminPage from '@/app/admin/page';
import WalletPage from '@/app/wallet/page';
import HistoryPage from '@/app/history/page';
import JackpotsPage from '@/app/jackpots/page';
import VerifierPage from '@/app/verifier/page';
import GamesPage from '@/app/games/page';
import LeaderboardPage from '@/app/leaderboard/page';
import ProfilePage from '@/app/profile/page';

// Game Pages
import DicePage from '@/app/game/dice/page';
import MinesPage from '@/app/game/mines/page';
import PlinkoPage from '@/app/game/plinko/page';
import CoinFlipPage from '@/app/game/coinflip/page';
import LimboPage from '@/app/game/limbo/page';
import BalloonPage from '@/app/game/balloon/page';
import CrashPage from '@/app/game/crash/page';
import SoloCrashPage from '@/app/game/solocrash/page';
import RushPage from '@/app/game/rush/page';
import WheelPage from '@/app/game/wheel/page';
import RoulettePage from '@/app/game/roulette/page';
import FastParityPage from '@/app/game/fastparity/page';
import KenoPage from '@/app/game/keno/page';
import HiLoPage from '@/app/game/hilo/page';
import BlackjackPage from '@/app/game/blackjack/page';
import TowerPage from '@/app/game/tower/page';
import StairsPage from '@/app/game/stairs/page';
import LudoLobbyPage from '@/app/game/ludo/page';
import LudoGamePage from '@/app/game/ludo/LudoGamePage';
import JoinLudoPage from '@/app/game/ludo/JoinLudoPage';
import RPSLobbyPage from '@/app/game/rps/page';
import RPSGamePage from '@/app/game/rps/RPSGamePage';
import JoinRPSPage from '@/app/game/rps/JoinRPSPage';

// Game name map
const GAME_NAMES: Record<string, string> = {
  dice: 'Dice', mines: 'Mines', plinko: 'Plinko', coinflip: 'Coin Flip',
  limbo: 'Limbo', balloon: 'Balloon', crash: 'Crash', solocrash: 'Solo Crash',
  rush: 'Rush', wheel: 'Wheel', roulette: 'Roulette', fastparity: 'Fast Parity',
  keno: 'Keno', hilo: 'Hi-Lo', blackjack: 'Blackjack', tower: 'Tower',
  stairs: 'Stairs', ludo: 'Ludo', rps: 'RPS',
};

// Root Layout — Navbar + content + bottom nav (non-game pages)
function RootLayout() {
  return (
    <div className="min-h-screen bg-void">
      <Navbar />
      <main className="pt-16 pb-16 md:pb-0">
        <Outlet />
      </main>
      <BottomNav />

      {/* Toast with custom styling */}
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: {
            background: 'var(--surface-2)',
            color: 'var(--text-primary)',
            border: '1px solid rgba(255,255,255,0.06)',
            borderRadius: '12px',
            fontSize: '14px',
            fontFamily: 'Inter, sans-serif',
          },
          success: {
            iconTheme: { primary: '#10B981', secondary: '#0D0D0F' },
          },
          error: {
            iconTheme: { primary: '#EF4444', secondary: '#0D0D0F' },
          },
        }}
      />
    </div>
  );
}

// Game Layout — Split panel (Bet sidebar + Game canvas)
function GameLayout() {
  const location = useLocation();
  const slug = location.pathname.split('/')[2] || '';
  const gameName = GAME_NAMES[slug] || slug;

  return (
    <div className="min-h-screen bg-void">
      {/* Game Top Bar */}
      <div className="sticky top-0 z-50 glass-heavy h-14 flex items-center justify-between px-6">
        <div className="flex items-center gap-3">
          <div className="w-7 h-7 rounded-lg bg-gradient-primary flex items-center justify-center">
            <Gamepad2 size={14} className="text-white" />
          </div>
          <span className="text-body-lg font-semibold text-text-primary">{gameName}</span>
        </div>

        <Link
          to="/"
          className="p-2 rounded-btn text-text-muted hover:text-text-primary hover:bg-surface-3 transition-all"
        >
          <X size={18} />
        </Link>
      </div>

      {/* Split Panel */}
      <div className="flex min-h-[calc(100vh-56px)]">
        {/* Left: Bet Controls */}
        <div className="hidden lg:block w-[380px] flex-shrink-0 bg-surface-1 border-r border-white/5 overflow-y-auto">
          <div className="p-5">
            <BetPad />
          </div>
        </div>

        {/* Right: Game Canvas */}
        <div className="flex-1 overflow-y-auto">
          <Outlet />
        </div>
      </div>

      {/* Toast */}
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: 'var(--surface-2)',
            color: 'var(--text-primary)',
            border: '1px solid rgba(255,255,255,0.06)',
            borderRadius: '12px',
          },
        }}
      />
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route element={<RootLayout />}>
        {/* Main pages */}
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/admin" element={<AdminPage />} />
        <Route path="/wallet" element={<WalletPage />} />
        <Route path="/history" element={<HistoryPage />} />
        <Route path="/jackpots" element={<JackpotsPage />} />
        <Route path="/verifier" element={<VerifierPage />} />
        <Route path="/games" element={<GamesPage />} />
        <Route path="/leaderboard" element={<LeaderboardPage />} />
        <Route path="/profile" element={<ProfilePage />} />
      </Route>

      {/* Game pages — wrapped in GameLayout (no Navbar) */}
      <Route path="/game" element={<GameLayout />}>
        <Route path="dice" element={<DicePage />} />
        <Route path="mines" element={<MinesPage />} />
        <Route path="plinko" element={<PlinkoPage />} />
        <Route path="coinflip" element={<CoinFlipPage />} />
        <Route path="limbo" element={<LimboPage />} />
        <Route path="balloon" element={<BalloonPage />} />
        <Route path="crash" element={<CrashPage />} />
        <Route path="solocrash" element={<SoloCrashPage />} />
        <Route path="rush" element={<RushPage />} />
        <Route path="wheel" element={<WheelPage />} />
        <Route path="roulette" element={<RoulettePage />} />
        <Route path="fastparity" element={<FastParityPage />} />
        <Route path="keno" element={<KenoPage />} />
        <Route path="hilo" element={<HiLoPage />} />
        <Route path="blackjack" element={<BlackjackPage />} />
        <Route path="tower" element={<TowerPage />} />
        <Route path="stairs" element={<StairsPage />} />
        <Route path="ludo" element={<LudoLobbyPage />} />
        <Route path="ludo/:gameId" element={<LudoGamePage />} />
        <Route path="ludo/join/:gameId" element={<JoinLudoPage />} />
        <Route path="rps" element={<RPSLobbyPage />} />
        <Route path="rps/:gameId" element={<RPSGamePage />} />
        <Route path="rps/join/:gameId" element={<JoinRPSPage />} />
      </Route>
    </Routes>
  );
}
