import { motion } from 'framer-motion';
import { Sparkles, ArrowRight, AlertTriangle, Zap, Activity } from 'lucide-react';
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
        advice: "Severe congestion detected on Western Express Highway. Multiple BEST bus delays reported. AI suggests prioritizing Metro Line 1 or Suburban Trains for all trips through Andheri.",
        numberHighlight: "Estimated time saving: ~24 mins.",
        status: "emergency",
        color: "text-red-500",
        bg: "bg-red-500/10",
        btnColor: "from-red-600 to-red-500 hover:shadow-[0_0_15px_rgba(239,68,68,0.5)]"
      };
    }
    return {
      title: "YATRI AI INSIGHT",
      advice: "Weather conditions are deteriorating. AI predicts ",
      highlight: "15% increase",
      advice2: " in traffic density near Bandra Kurla Complex. Consider initiating early departures or switching to rail-based transit to avoid ",
      highlight2: "peak-surge fares.",
      status: "optimal",
      color: "text-amber-500",
      bg: "bg-amber-500/10",
      btnColor: "from-amber-600 to-amber-500 hover:shadow-[0_0_15px_rgba(245,158,11,0.5)]"
    };
  };

  const insight = getAISuggestion();

  return (
    <GlassCard className={`p-6 border-amber-500/20 relative overflow-hidden group min-h-[220px] flex flex-col justify-between`}>
      {/* Animated Waveform Background */}
      <div className="absolute top-1/2 left-0 w-full h-32 -translate-y-1/2 opacity-20 pointer-events-none flex items-end justify-between px-2">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            animate={{ 
              height: [20, Math.random() * 80 + 40, 20],
              opacity: [0.1, 0.4, 0.1]
            }}
            transition={{
              duration: 2 + Math.random() * 1.5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.1
            }}
            className={`w-2 rounded-t-full ${insight.status === 'emergency' ? 'bg-red-500' : 'bg-amber-500'}`}
          />
        ))}
      </div>

      <div className="flex justify-between items-start mb-6 relative z-10">
        <div className="flex items-center gap-3">
          <div className={`p-2 rounded-lg ${insight.bg}`}>
            {insight.status === 'emergency' ? <AlertTriangle size={20} className={insight.color} /> : <Zap size={20} className={insight.color} />}
          </div>
          <h3 className={`font-display font-black text-xl tracking-tight uppercase ${insight.color}`}>
            {insight.title}
          </h3>
        </div>
        <Activity size={24} className={`${insight.color} opacity-50`} />
      </div>

      <div className="relative z-10 flex-grow">
        <p className="text-base text-yatri-text leading-relaxed font-body">
          {insight.status === 'emergency' ? (
            <>
              {insight.advice} <br/><span className="font-bold text-red-400 block mt-2 px-3 py-1 bg-red-400/10 rounded w-max border border-red-400/20">{insight.numberHighlight}</span>
            </>
          ) : (
            <>
              {insight.advice}
              <span className="font-bold text-amber-400 px-1">{insight.highlight}</span>
              {insight.advice2}
              <span className="font-bold text-red-400 px-1">{insight.highlight2}</span>
            </>
          )}
        </p>
      </div>

      <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 relative z-10 pt-4 border-t border-white/5">
        <div className="flex items-center gap-2">
          <motion.div 
            animate={{ opacity: [0.3, 1, 0.3], scale: [1, 1.2, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className={`w-2.5 h-2.5 rounded-full ${insight.status === 'emergency' ? 'bg-red-500' : 'bg-amber-500'} shadow-[0_0_10px_currentColor]`}
          />
          <span className={`text-[10px] font-mono uppercase font-bold tracking-[0.2em] ${insight.color}`}>Neural Engine Active</span>
        </div>
        
        <button className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs font-black text-void uppercase tracking-widest bg-gradient-to-r ${insight.btnColor} transition-all`}>
          Optimize Journey
          <ArrowRight size={14} />
        </button>
      </div>
    </GlassCard>
  );
};

export default YatriAISuggest;
