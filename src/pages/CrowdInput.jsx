import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRewards } from '../context/RewardsContext';
import { useToast } from '../context/ToastContext';
import GlassCard from '../components/ui/GlassCard';
import { STATIONS } from '../data/dummyData';
import { 
  Users, 
  MapPin, 
  Train, 
  Bus, 
  Navigation, 
  Send, 
  Award,
  Zap,
  CheckCircle2
} from 'lucide-react';

const CrowdInput = () => {
  const { reportCrowd } = useRewards();
  const { addToast } = useToast();
  
  const [transport, setTransport] = useState('metro');
  const [line, setLine] = useState('');
  const [crowdLevel, setCrowdLevel] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const transportModes = [
    { id: 'train', icon: Train, label: 'Train', color: 'bg-crimson' },
    { id: 'metro', icon: Navigation, label: 'Metro', color: 'bg-blue-600', rotate: true },
    { id: 'bus', icon: Bus, label: 'Bus', color: 'bg-jade' }
  ];

  const crowdLevels = [
    { label: 'Sparse', value: 'low', icon: '👤', color: 'bg-green-500/20 text-green-500 border-green-500/50' },
    { label: 'Moderate', value: 'medium', icon: '👥', color: 'bg-yellow-500/20 text-yellow-500 border-yellow-500/50' },
    { label: 'Crowded', value: 'high', icon: '👨‍👩‍👧‍👦', color: 'bg-red-500/20 text-red-500 border-red-500/50' }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!crowdLevel) return;

    setSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      const pts = reportCrowd();
      addToast({
        type: 'reward',
        title: 'Crowd Hero!',
        message: `+${pts} Yatri Points earned for your report.`,
        duration: 4000
      });
      setSubmitting(false);
      setSubmitted(true);
      
      // Reset after success
      setTimeout(() => {
        setSubmitted(false);
        setCrowdLevel(null);
        setLine('');
      }, 3000);
    }, 1500);
  };

  return (
    <div className="min-h-screen pb-32 pt-8 px-6">
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h2 className="font-display font-bold text-3xl text-white">Report Crowd</h2>
        <p className="text-yatri-muted text-sm mt-1">Help fellow commuters by sharing live status.</p>
      </motion.div>

      <GlassCard className="mb-8">
        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Transport Mode */}
          <div className="space-y-4">
            <label className="text-[10px] font-bold text-yatri-muted uppercase tracking-widest ml-1 block">Transport Type</label>
            <div className="grid grid-cols-3 gap-3">
              {transportModes.map((mode) => (
                <button
                  key={mode.id}
                  type="button"
                  onClick={() => setTransport(mode.id)}
                  className={`flex flex-col items-center gap-2 p-4 rounded-2xl border transition-all ${
                    transport === mode.id 
                    ? `glass border-white/20 shadow-xl shadow-void` 
                    : 'bg-transparent border-transparent opacity-40 hover:opacity-100'
                  }`}
                >
                  <div className={`p-3 rounded-xl ${transport === mode.id ? mode.color : 'bg-white/5'}`}>
                    <mode.icon size={20} className={mode.rotate ? 'rotate-45' : ''} />
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-wider">{mode.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Line Selection */}
          <div className="space-y-3 group">
            <label className="text-[10px] font-bold text-yatri-muted uppercase tracking-widest ml-1 block">Select Line / Route</label>
            <div className="relative">
              <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-ember" size={18} />
              <input 
                type="text"
                value={line}
                onChange={(e) => setLine(e.target.value)}
                placeholder={transport === 'metro' ? 'Line 1 (Versova–Ghatkopar)' : transport === 'train' ? 'Western Line (Fast)' : 'BEST 302 Ltd'}
                className="w-full h-14 bg-white/5 border border-white/10 rounded-xl pl-12 pr-4 text-white placeholder-white/20 focus:outline-none focus:border-ember transition-all"
                required
              />
            </div>
          </div>

          {/* Crowd Selector */}
          <div className="space-y-4">
            <label className="text-[10px] font-bold text-yatri-muted uppercase tracking-widest ml-1 block">Current Occupancy</label>
            <div className="grid grid-cols-3 gap-3">
              {crowdLevels.map((lvl) => (
                <button
                  key={lvl.value}
                  type="button"
                  onClick={() => setCrowdLevel(lvl.value)}
                  className={`flex flex-col items-center gap-3 p-5 rounded-2xl border transition-all ${
                    crowdLevel === lvl.value 
                    ? `${lvl.color} shadow-lg` 
                    : 'bg-white/5 border-transparent opacity-40 hover:opacity-100'
                  }`}
                >
                  <span className="text-3xl">{lvl.icon}</span>
                  <span className="text-[10px] font-bold uppercase tracking-wider">{lvl.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="pt-4">
            <button
              type="submit"
              disabled={submitting || !crowdLevel || submitted}
              className={`w-full h-14 rounded-xl font-display font-bold text-lg flex items-center justify-center gap-3 transition-all ${
                submitted 
                ? 'bg-jade text-white shadow-jade/20' 
                : 'bg-gradient-to-r from-crimson to-ember text-white shadow-ember/20 active:scale-95'
              }`}
            >
              {submitting ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : submitted ? (
                <>Report Submitted <CheckCircle2 size={24} /></>
              ) : (
                <>Submit Report <Send size={20} /></>
              )}
            </button>
          </div>
        </form>

        <div className="mt-8 pt-8 border-t border-white/5 flex items-center justify-center gap-3">
          <div className="p-2 rounded-lg bg-gold/10 text-gold shadow-[0_0_15px_rgba(245,158,11,0.2)]">
            <Award size={20} />
          </div>
          <p className="text-[11px] font-bold text-gold uppercase tracking-widest">
            +10 Yatri Points per report
          </p>
        </div>
      </GlassCard>

      {/* Gamification Stats */}
      <div className="grid grid-cols-1 gap-4">
        <GlassCard className="bg-void border-ember/20 py-4 flex items-center justify-center gap-4">
          <Zap size={20} className="text-ember fill-ember/20 animate-pulse" />
          <p className="text-xs text-white">
            <span className="text-ember font-bold">Today:</span> 127 reports shared by commuters like you.
          </p>
        </GlassCard>
      </div>
    </div>
  );
};

export default CrowdInput;
