import { useState } from 'react';
import { useAuthStore } from '@/store/useAuthStore';
import { useNavigate, Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import { Mail, Lock, User, Eye, EyeOff, Gamepad2, Zap, Users, Trophy } from 'lucide-react';

export default function RegisterPage() {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const { register } = useAuthStore();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      await register(username, email, password);
      toast.success('Account created! Welcome to BetStake!');
      navigate('/');
    } catch (error: any) {
      toast.error(error.response?.data?.error || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-64px)] flex">
      {/* ============================================================
          LEFT — Register Form
          ============================================================ */}
      <div className="flex-1 flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-[420px]">
          {/* Tabs */}
          <div className="flex items-center gap-1 mb-8 border-b border-white/5">
            <Link
              to="/login"
              className="px-5 py-3 text-body font-medium text-text-muted hover:text-text-primary transition-colors"
            >
              Login
            </Link>
            <div className="relative px-5 py-3 text-body font-semibold text-text-primary">
              Sign Up
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-primary rounded-full" />
            </div>
          </div>

          <h1 className="text-h1 text-text-primary mb-2">Create Account</h1>
          <p className="text-body text-text-secondary mb-8">Join 50K+ players on BetStake</p>

          <form onSubmit={handleSubmit} className="space-y-5">
            <Input
              label="Username"
              type="text"
              placeholder="CrispyPotato"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              icon={<User size={16} />}
              required
              minLength={3}
            />

            <Input
              label="Email"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              icon={<Mail size={16} />}
              required
            />

            <Input
              label="Password"
              type={showPassword ? 'text' : 'password'}
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              icon={<Lock size={16} />}
              suffix={
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="hover:text-text-primary transition-colors"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              }
              required
              minLength={8}
            />

            <div className="flex items-center gap-2">
              <input type="checkbox" className="w-4 h-4 rounded bg-void border-white/10 accent-primary" required />
              <span className="text-label text-text-secondary">
                I agree to the{' '}
                <a href="#" className="text-primary-light hover:text-primary-glow">Terms of Service</a>
                {' '}and{' '}
                <a href="#" className="text-primary-light hover:text-primary-glow">Privacy Policy</a>
              </span>
            </div>

            <Button type="submit" fullWidth size="lg" loading={loading}>
              Create Account
            </Button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-4 my-8">
            <div className="flex-1 h-px bg-white/5" />
            <span className="text-label-xs text-text-muted uppercase">or continue with</span>
            <div className="flex-1 h-px bg-white/5" />
          </div>

          {/* Social */}
          <div className="grid grid-cols-3 gap-3">
            <button className="btn-secondary btn-sm justify-center gap-2 !rounded-card">
              <span className="text-body-lg">G</span>
            </button>
            <button className="btn-secondary btn-sm justify-center gap-2 !rounded-card">
              <span className="text-body-lg">🎮</span>
            </button>
            <button className="btn-secondary btn-sm justify-center gap-2 !rounded-card">
              <span className="text-body-lg">𝕏</span>
            </button>
          </div>

          <p className="text-center mt-8 text-body text-text-secondary">
            Already have an account?{' '}
            <Link to="/login" className="text-primary-light hover:text-primary-glow font-medium transition-colors">
              Sign In
            </Link>
          </p>
        </div>
      </div>

      {/* ============================================================
          RIGHT — Ambient Visual
          ============================================================ */}
      <div className="hidden lg:flex flex-1 items-center justify-center relative bg-surface-1 overflow-hidden">
        <div className="absolute top-1/4 left-1/3 w-80 h-80 bg-primary/15 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/3 w-80 h-80 bg-secondary/15 rounded-full blur-[120px]" />

        <div className="relative z-10 text-center max-w-md px-8">
          <div className="w-16 h-16 rounded-2xl bg-gradient-primary flex items-center justify-center mx-auto mb-6 shadow-glow-primary">
            <Gamepad2 size={28} className="text-white" />
          </div>
          <h2 className="text-display gradient-text mb-4">BetStake</h2>
          <p className="text-body-lg text-text-secondary mb-10">
            18 Premium Games. One Platform.
          </p>

          <div className="flex flex-wrap justify-center gap-3">
            <div className="card-glass !p-3 flex items-center gap-2">
              <Users size={14} className="text-secondary" />
              <span className="text-label font-medium text-text-primary">50K+ Players</span>
            </div>
            <div className="card-glass !p-3 flex items-center gap-2">
              <Zap size={14} className="text-warning" />
              <span className="text-label font-medium text-text-primary">24/7 Live</span>
            </div>
            <div className="card-glass !p-3 flex items-center gap-2">
              <Trophy size={14} className="text-success" />
              <span className="text-label font-medium text-text-primary">$10M+ Won</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
