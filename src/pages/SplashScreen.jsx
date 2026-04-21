import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import Logo from '../components/ui/Logo';
import { ArrowRight, Globe, Shield, Zap } from 'lucide-react';
import GlassCard from '../components/ui/GlassCard';

/*
 * Luxury Splash Screen
 */
const SplashScreen = () => {
  const navigate = useNavigate();

  return (
    <div className="fixed inset-0 z-[200] bg-void flex flex-col items-center justify-center p-8 matrix-bg h-screen overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-gold/10 blur-[150px] rounded-full" />
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
        className="flex flex-col items-center max-w-lg w-full text-center"
      >
        <Logo size="xl" />
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-12 space-y-4"
        >
          <h2 className="text-4xl font-display font-medium text-white tracking-tight uppercase">
            Safar <span className="gold-text font-black">Simplified</span>
          </h2>
          <p className="text-yatri-muted text-sm max-w-sm mx-auto leading-relaxed font-body">
            Experience Mumbai's most advanced transit intelligence network. Real-time satellite analysis. AI-driven efficiency. Ultra-low latency routing.
          </p>
        </motion.div>

        {/* Features Preview */}
        <div className="grid grid-cols-3 gap-4 w-full mt-12">
          {[
            { icon: <Globe size={16} />, label: "Global Sync" },
            { icon: <Shield size={16} />, label: "Grid Secure" },
            { icon: <Zap size={16} />, label: "Pulse AI" }
          ].map((f, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 + i * 0.1 }}
              className="glass p-3 flex flex-col items-center gap-2 border-white/5"
            >
              <div className="text-gold">{f.icon}</div>
              <span className="text-[8px] font-bold text-white uppercase tracking-widest">{f.label}</span>
            </motion.div>
          ))}
        </div>

        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => navigate('/login')}
          className="mt-12 group flex items-center gap-4 px-12 py-5 gold-gradient rounded-full shadow-[0_0_40px_rgba(212,175,55,0.3)] relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-white/10 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
          <span className="font-display font-black text-xl text-void uppercase tracking-tight">Access Dashboard</span>
          <ArrowRight className="text-void group-hover:translate-x-1 transition-transform" />
        </motion.button>
      </motion.div>

      {/* Decorative corners */}
      <div className="absolute top-10 left-10 w-20 h-20 border-t-2 border-l-2 border-gold/10" />
      <div className="absolute bottom-10 right-10 w-20 h-20 border-b-2 border-r-2 border-gold/10" />
    </div>
  );
};

export default SplashScreen;
