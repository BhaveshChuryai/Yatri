import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Lock, User, UserPlus, AlertCircle, ArrowRight, CheckCircle2 } from 'lucide-react';
import Logo from '../components/ui/Logo';
import GlassCard from '../components/ui/GlassCard';

const Signup = () => {
  const navigate = useNavigate();
  const { signup } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const result = await signup(name, email, password);
    
    if (result.success) {
      setSuccess(true);
      setTimeout(() => navigate('/home'), 1500);
    } else {
      setError(result.error);
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-void flex overflow-hidden">
      {/* Left Panel: Branding (Hidden on Mobile) */}
      <div className="hidden lg:flex w-1/2 flex-col justify-center items-center p-12 bg-surface border-r border-white/5 relative">
        <div className="absolute inset-0 opacity-10 pointer-events-none overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-crimson rounded-full blur-[100px] animate-drift" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-ember rounded-full blur-[100px] animate-drift [animation-delay:2s]" />
        </div>

        <div className="relative z-10 text-center">
          <Logo size="lg" />
          <h2 className="mt-12 text-5xl font-display font-medium text-white tracking-tight">Join the smart way to commute.</h2>
          <p className="mt-6 text-xl text-yatri-muted font-body leading-relaxed max-w-md mx-auto">
            Get AI-powered route optimization and earn rewards on every journey.
          </p>
          
          <div className="mt-20 grid grid-cols-2 gap-4">
            <div className="p-6 glass rounded-2xl text-left border-jade/20">
              <p className="text-jade font-bold text-2xl">🌿 98%</p>
              <p className="text-[10px] text-yatri-muted uppercase mt-1">Accuracy in Crowd Data</p>
            </div>
            <div className="p-6 glass rounded-2xl text-left border-ember/20">
              <p className="text-ember font-bold text-2xl">⚡ 150k</p>
              <p className="text-[10px] text-yatri-muted uppercase mt-1">Yatri Points Awarded</p>
            </div>
          </div>
        </div>
      </div>

      {/* Right Panel: Signup Form */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center items-center p-6 relative">
        <div className="lg:hidden absolute top-8">
          <Logo size="md" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md"
        >
          <GlassCard className="p-10">
            <h2 className="text-3xl font-display font-bold text-white mb-2">Create Account</h2>
            <p className="text-yatri-muted text-sm mb-8">Join the community of 12,400+ smart commuters.</p>

            {error && (
              <motion.div 
                initial={{ x: -10 }} animate={{ x: 0 }}
                className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-xl flex items-center gap-3 text-red-400 text-sm"
              >
                <AlertCircle size={18} /> {error}
              </motion.div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-1 group">
                <label className="text-[10px] font-bold text-yatri-muted uppercase tracking-widest ml-1">Full Name</label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-ember transition-colors" size={18} />
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full h-14 bg-white/5 border border-white/10 rounded-xl pl-12 pr-4 text-white focus:outline-none focus:border-ember transition-all"
                    placeholder="John Doe"
                    required
                  />
                </div>
              </div>

              <div className="space-y-1 group">
                <label className="text-[10px] font-bold text-yatri-muted uppercase tracking-widest ml-1">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-ember transition-colors" size={18} />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full h-14 bg-white/5 border border-white/10 rounded-xl pl-12 pr-4 text-white focus:outline-none focus:border-ember transition-all"
                    placeholder="name@example.com"
                    required
                  />
                </div>
              </div>

              <div className="space-y-1 group">
                <label className="text-[10px] font-bold text-yatri-muted uppercase tracking-widest ml-1">Password</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-ember transition-colors" size={18} />
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full h-14 bg-white/5 border border-white/10 rounded-xl pl-12 pr-4 text-white focus:outline-none focus:border-ember transition-all"
                    placeholder="••••••••"
                    required
                    minLength="6"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className={`w-full h-14 mt-4 rounded-xl font-display font-bold text-lg flex items-center justify-center gap-2 transition-all shadow-lg ${
                  success 
                  ? 'bg-jade text-white' 
                  : 'bg-gradient-to-r from-crimson to-ember text-white hover:opacity-90 shadow-ember/20 active:scale-95'
                }`}
              >
                {loading ? (
                  <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : success ? (
                  <>Success <CheckCircle2 size={20} /></>
                ) : (
                  <>Get Started <UserPlus size={20} /></>
                )}
              </button>
            </form>

            <div className="mt-8 pt-8 border-t border-white/5 text-center">
              <p className="text-sm text-yatri-muted">
                Already have an account? 
                <Link to="/login" className="ml-2 text-ember font-bold hover:underline">Sign In</Link>
              </p>
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </div>
  );
};

export default Signup;
