import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Lock, LogIn, AlertCircle, ArrowRight, CheckCircle2 } from 'lucide-react';
import Logo from '../components/ui/Logo';
import GlassCard from '../components/ui/GlassCard';

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const testimonials = [
    { text: "Saved 40 min on my Andheri–BKC commute", author: "Rohan M." },
    { text: "Finally an app that knows Mumbai traffic", author: "Priya K." },
    { text: "Yatri Points got me free movie tickets!", author: "Aarav S." }
  ];
  const [testimonialIdx, setTestimonialIdx] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setTestimonialIdx(prev => (prev + 1) % testimonials.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const result = await login(email, password);
    
    if (result.success) {
      setSuccess(true);
      setTimeout(() => navigate('/home'), 1000);
    } else {
      setError(result.error);
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-void flex overflow-hidden">
      {/* Left Panel: Branding (Hidden on Mobile) */}
      <div className="hidden lg:flex w-1/2 flex-col justify-center items-center p-12 bg-void border-r border-gold/10 relative">
        <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
          <div className="absolute inset-0 bg-void" />
        </div>

        <div className="relative z-10 max-w-lg text-center">
          <Logo size="lg" />
          <div className="mt-24 h-32">
            <AnimatePresence mode="wait">
              <motion.div
                key={testimonialIdx}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="flex flex-col items-center"
              >
                <div className="w-12 h-1 bg-ember mb-6" />
                <h4 className="text-2xl font-display font-medium text-white italic leading-relaxed">
                  "{testimonials[testimonialIdx].text}"
                </h4>
                <p className="mt-4 text-ember-light font-mono text-sm uppercase tracking-widest">
                  — {testimonials[testimonialIdx].author}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
          
          <div className="mt-32 p-6 glass rounded-2xl border-white/10 flex items-center justify-between">
            <div className="text-left">
              <p className="text-3xl font-display font-bold text-white">12,400+</p>
              <p className="text-[10px] text-yatri-muted uppercase tracking-widest">Active Commuters</p>
            </div>
            <div className="h-10 w-[1px] bg-white/10" />
            <div className="text-left">
              <p className="text-3xl font-display font-bold text-white">3.2 Hrs</p>
              <p className="text-[10px] text-yatri-muted uppercase tracking-widest">Avg. Weekly Savings</p>
            </div>
          </div>
        </div>
      </div>

      {/* Right Panel: Login Form */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center items-center p-6 relative">
        <div className="lg:hidden absolute top-12">
          <Logo size="md" />
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-md"
        >
          <GlassCard className="p-10">
            <h2 className="text-3xl font-display font-bold text-white mb-2">Welcome Back</h2>
            <p className="text-yatri-muted text-sm mb-8">Access your personalized journey dashboard.</p>

            {error && (
              <motion.div 
                initial={{ x: -10 }} animate={{ x: 0 }}
                className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-xl flex items-center gap-3 text-red-400 text-sm"
              >
                <AlertCircle size={18} /> {error}
              </motion.div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-1 group">
                <label className="text-[10px] font-bold text-yatri-muted uppercase tracking-widest ml-1">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-ember transition-colors" size={18} />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full h-14 bg-white/5 border border-white/10 rounded-xl pl-12 pr-4 text-white placeholder-white/20 focus:outline-none focus:border-ember focus:bg-white/10 transition-all font-body"
                    placeholder="name@company.com"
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
                    className="w-full h-14 bg-white/5 border border-white/10 rounded-xl pl-12 pr-4 text-white placeholder-white/20 focus:outline-none focus:border-ember focus:bg-white/10 transition-all font-body"
                    placeholder="••••••••"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className={`w-full h-14 rounded-xl font-display font-black text-lg flex items-center justify-center gap-2 transition-all shadow-lg ${
                  success 
                  ? 'bg-jade text-void' 
                  : 'gold-gradient text-void hover:opacity-90 shadow-gold/20 active:scale-[0.98]'
                }`}
              >
                {loading ? (
                  <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : success ? (
                  <>Success <CheckCircle2 size={20} /></>
                ) : (
                  <>Sign In <ArrowRight size={20} /></>
                )}
              </button>
            </form>

            <div className="mt-8 pt-8 border-t border-white/5 text-center">
              <p className="text-sm text-yatri-muted">
                First time at Yatri? 
                <Link to="/signup" className="ml-2 text-ember font-bold hover:underline">Create Account</Link>
              </p>
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </div>
  );
};

export default Login;
