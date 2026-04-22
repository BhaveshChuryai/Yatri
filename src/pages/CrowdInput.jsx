import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRewards } from '../context/RewardsContext';
import { useToast } from '../context/ToastContext';
import GlassCard from '../components/ui/GlassCard';
import { 
  Users, 
  MapPin, 
  Train, 
  Bus, 
  Navigation, 
  Send, 
  Award,
  Zap,
  CheckCircle2,
  Flame
} from 'lucide-react';

const CrowdInput = () => {
  const { reportCrowd } = useRewards();
  const { addToast } = useToast();
  
  const [transport, setTransport] = useState('metro');
  const [line, setLine] = useState('');
  const [crowdLevel, setCrowdLevel] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [pointsAnim, setPointsAnim] = useState(false);

  const transportModes = [
    { id: 'train', icon: Train, label: 'Train', color: 'bg-crimson', border: 'border-crimson', shadow: 'shadow-[0_0_15px_rgba(255,61,0,0.5)]' },
    { id: 'metro', icon: Navigation, label: 'Metro', color: 'bg-blue-500', border: 'border-blue-500', shadow: 'shadow-[0_0_15px_rgba(59,130,246,0.5)]', rotate: true },
    { id: 'bus', icon: Bus, label: 'Bus', color: 'bg-jade', border: 'border-jade', shadow: 'shadow-[0_0_15px_rgba(0,230,118,0.5)]' }
  ];

  const crowdLevels = [
    { 
      label: 'Sparse', 
      value: 'low', 
      icon: '🟢', 
      color: 'bg-green-500/20 text-green-500 border-green-500/50',
      activeShadow: 'shadow-[0_0_20px_rgba(34,197,94,0.4)]',
      animation: { scale: [1, 1.05, 1], transition: { duration: 2, repeat: Infinity } }
    },
    { 
      label: 'Moderate', 
      value: 'medium', 
      icon: '🟡', 
      color: 'bg-yellow-500/20 text-yellow-500 border-yellow-500/50',
      activeShadow: 'shadow-[0_0_20px_rgba(234,179,8,0.4)]',
      animation: { y: [0, -4, 0], transition: { duration: 1, repeat: Infinity } }
    },
    { 
      label: 'Crowded', 
      value: 'high', 
      icon: '🔴', 
      color: 'bg-red-500/20 text-red-500 border-red-500/50',
      activeShadow: 'shadow-[0_0_20px_rgba(239,68,68,0.4)]',
      animation: { x: [-3, 3, -3, 3, 0], transition: { duration: 0.5, repeat: Infinity, repeatDelay: 2 } }
    }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!crowdLevel) return;

    setSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      const pts = reportCrowd();
      setSubmitting(false);
      setSubmitted(true);
      setPointsAnim(true);
      
      // Floating points text runs for 1.5s
      setTimeout(() => setPointsAnim(false), 1500);
      
      // Reset after success
      setTimeout(() => {
        setSubmitted(false);
        setCrowdLevel(null);
        setLine('');
      }, 3000);
    }, 1500);
  };

  return (
    <div className="min-h-screen pb-32 pt-8 px-6 relative">
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h2 className="font-display font-black text-3xl md:text-4xl text-white tracking-tight">Report Crowd</h2>
        <p className="text-yatri-muted text-sm mt-1">Help fellow commuters by sharing live status.</p>
      </motion.div>

      <GlassCard className="mb-8 relative z-10">
        
        {/* Points Animation Overlay */}
        <AnimatePresence>
          {pointsAnim && (
            <motion.div 
              initial={{ opacity: 0, y: 0, scale: 0.8 }}
              animate={{ opacity: 1, y: -100, scale: 1.2 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-50 pointer-events-none flex flex-col items-center"
            >
              <span className="text-4xl font-display font-black text-gold drop-shadow-[0_0_15px_rgba(212,175,55,0.8)]">+10 PTS</span>
              <span className="text-xs font-bold text-white bg-black/50 px-3 py-1 rounded-full mt-2 backdrop-blur-md">Thanks for helping commuters 🙌</span>
            </motion.div>
          )}
        </AnimatePresence>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Transport Mode */}
          <div className="space-y-4">
            <label className="text-[10px] font-bold text-yatri-muted uppercase tracking-widest ml-1 block">Transport Type</label>
            <div className="grid grid-cols-3 gap-3">
              {transportModes.map((mode) => {
                const isSelected = transport === mode.id;
                return (
                  <motion.button
                    key={mode.id}
                    type="button"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setTransport(mode.id)}
                    className={`flex flex-col items-center gap-2 p-4 rounded-2xl border transition-all duration-300 relative overflow-hidden ${
                      isSelected 
                      ? `${mode.border} ${mode.shadow} bg-surface` 
                      : 'bg-white/5 border-transparent opacity-50 hover:opacity-100 hover:bg-white/10'
                    }`}
                  >
                    {isSelected && <div className={`absolute inset-0 opacity-10 ${mode.color}`} />}
                    <div className={`p-3 rounded-xl transition-colors ${isSelected ? mode.color + ' text-white' : 'bg-white/5 text-yatri-muted'}`}>
                      <mode.icon size={20} className={mode.rotate ? 'rotate-45' : ''} />
                    </div>
                    <span className={`text-[10px] font-bold uppercase tracking-wider z-10 ${isSelected ? 'text-white' : 'text-yatri-muted'}`}>{mode.label}</span>
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* Line Selection */}
          <div className="space-y-3 group">
            <label className="text-[10px] font-bold text-yatri-muted uppercase tracking-widest ml-1 block">Select Line / Route</label>
            <div className="relative">
              <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-ember transition-colors" size={18} />
              <input 
                type="text"
                value={line}
                onChange={(e) => setLine(e.target.value)}
                placeholder={transport === 'metro' ? 'Line 1 (Versova–Ghatkopar)' : transport === 'train' ? 'Western Line (Fast)' : 'BEST 302 Ltd'}
                className="w-full h-14 bg-white/5 border border-white/10 rounded-xl pl-12 pr-4 text-white placeholder-white/20 focus:outline-none focus:border-ember focus:bg-surface transition-all shadow-inner"
                required
              />
            </div>
          </div>

          {/* Crowd Selector */}
          <div className="space-y-4">
            <label className="text-[10px] font-bold text-yatri-muted uppercase tracking-widest ml-1 block">Current Occupancy</label>
            <div className="grid grid-cols-3 gap-3">
              {crowdLevels.map((lvl) => {
                const isSelected = crowdLevel === lvl.value;
                return (
                  <button
                    key={lvl.value}
                    type="button"
                    onClick={() => setCrowdLevel(lvl.value)}
                    className={`flex flex-col items-center gap-3 p-5 rounded-2xl border transition-all duration-300 relative ${
                      isSelected 
                      ? `${lvl.color} ${lvl.activeShadow}` 
                      : 'bg-white/5 border-transparent bg-opacity-20 hover:bg-white/10 opacity-70 hover:opacity-100'
                    }`}
                  >
                    <motion.div 
                      animate={isSelected ? lvl.animation.animate || lvl.animation : {}}
                      transition={isSelected ? lvl.animation.transition : {}}
                      className="text-3xl filter drop-shadow-md"
                    >
                      {lvl.icon}
                    </motion.div>
                    <span className="text-[10px] font-bold uppercase tracking-wider">{lvl.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="pt-4">
            <button
              type="submit"
              disabled={submitting || !crowdLevel || submitted}
              className={`w-full h-14 rounded-xl font-display font-bold text-lg flex items-center justify-center gap-3 transition-all ${
                submitted 
                ? 'bg-jade text-void shadow-[0_0_20px_rgba(0,230,118,0.4)]' 
                : 'btn-primary'
              } disabled:opacity-50 disabled:cursor-not-allowed`}
            >
              {submitting ? (
                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>TRANSMITTING...</span>
                </div>
              ) : submitted ? (
                <>REPORT SECURED <CheckCircle2 size={24} /></>
              ) : (
                <>SUBMIT REPORT <Send size={20} /></>
              )}
            </button>
          </div>
        </form>
      </GlassCard>

      {/* Gamification Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        
        {/* Streak Component */}
        <GlassCard className="py-4 px-5 flex items-center gap-4 bg-gradient-to-r from-orange-500/10 to-transparent border-orange-500/30">
          <div className="p-3 bg-orange-500/20 rounded-full shadow-[0_0_15px_rgba(249,115,22,0.4)]">
            <Flame size={24} className="text-orange-500" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">3 Day Streak!</h4>
            <p className="text-[10px] text-yatri-muted uppercase tracking-widest mt-0.5">You've reported 3 days in a row 🔥</p>
          </div>
        </GlassCard>

        {/* Global Stats */}
        <GlassCard className="py-4 px-5 bg-surface/50 flex flex-col justify-center">
          <div className="flex items-center gap-2 mb-1">
            <Zap size={14} className="text-ember fill-ember/20 animate-pulse" />
            <span className="text-[10px] font-bold text-yatri-muted uppercase tracking-widest">Live Network Input</span>
          </div>
          <p className="text-xs text-white">
            <span className="text-ember font-bold text-lg">1,204</span> reports shared today.
          </p>
        </GlassCard>

      </div>
    </div>
  );
};

export default CrowdInput;
