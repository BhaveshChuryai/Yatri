import { motion } from 'framer-motion';
import { Sparkles, ArrowRight, AlertTriangle, Zap } from 'lucide-react';
import { useSimulation } from '../../context/SimulationContext';
import GlassCard from '../ui/GlassCard';

/**
 * YATRI AI Suggest Component
 * Generates dynamic, context-aware transit insights
 */
const YatriAISuggest = () => {
  const { networkHealth } = useSimulation();

  const getAISuggestion = () => {
    if (networkHealth === 'critical') {
      return {
        title: "AI STRATEGIC OVERRIDE",
        advice: "Severe congestion detected on Western Express Highway. Multiple BEST bus delays reported. AI suggests prioritizing Metro Line 1 or Suburban Trains for all trips through Andheri. Estimated time saving: ~24 mins.",
        status: "emergency",
        color: "text-red-500",
        bg: "bg-red-500/10"
      };
    }
    return {
      title: "YATRI AI INSIGHT",
      advice: "Weather conditions are deteriorating. AI predicts 15% increase in traffic density near Bandra Kurla Complex. Consider initiating early departures or switching to rail-based transit to avoid peak-surge fares.",
      status: "optimal",
      color: "text-gold",
      bg: "bg-gold/10"
    };
  };

  const insight = getAISuggestion();

  return (
    <GlassCard className={`p-6 border-gold/10 relative overflow-hidden group`}>
      {/* Background Pulse */}
      <div className={`absolute top-0 right-0 p-8 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity`}>
        <Sparkles size={120} className={insight.color} />
      </div>

      <div className="flex items-center gap-3 mb-6">
        <div className={`p-2 rounded-lg ${insight.bg}`}>
          {insight.status === 'emergency' ? <AlertTriangle size={20} className={insight.color} /> : <Zap size={20} className={insight.color} />}
        </div>
        <h3 className={`font-display font-bold text-xl tracking-tight ${insight.color}`}>
          {insight.title}
        </h3>
      </div>

      <div className="relative z-10">
        <p className="text-sm text-yatri-muted leading-relaxed font-body">
          {insight.advice}
        </p>
        
        <div className="mt-8 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <motion.div 
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-2 h-2 rounded-full bg-gold shadow-[0_0_8px_rgba(212,175,55,0.6)]"
            />
            <span className="text-[10px] font-mono text-gold uppercase tracking-[0.2em]">Neural Engine Active</span>
          </div>
          
          <button className="flex items-center gap-2 text-[10px] font-bold text-white uppercase tracking-widest hover:text-gold transition-colors">
            View Analytics
            <ArrowRight size={12} />
          </button>
        </div>
      </div>

      {/* Decorative Scanline */}
      <div className="absolute inset-x-0 bottom-0 h-0.5 bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
    </GlassCard>
  );
};

export default YatriAISuggest;
