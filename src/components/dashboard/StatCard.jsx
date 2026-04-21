import { motion } from 'framer-motion';
import GlassCard from '../ui/GlassCard';

/**
 * Pro Dashboard Stat Card
 * Individual metric display with high-fidelity glow
 */
const StatCard = ({ label, value, subtext, icon: Icon, color = "ember", suffix = "" }) => {
  const colorMap = {
    ember: { text: "text-ember", glow: "shadow-[0_0_20px_rgba(255,94,0,0.3)]", border: "border-ember/20" },
    jade: { text: "text-jade", glow: "shadow-[0_0_20px_rgba(0,200,83,0.3)]", border: "border-jade/20" },
    gold: { text: "text-gold", glow: "shadow-[0_0_20px_rgba(255,179,0,0.3)]", border: "border-gold/20" },
    white: { text: "text-white", glow: "shadow-[0_0_20px_rgba(255,255,255,0.1)]", border: "border-white/10" }
  };

  const c = colorMap[color] || colorMap.ember;

  const isReverse = color === 'gold-reverse';
  
  if (isReverse) {
    return (
      <GlassCard className={`p-5 bg-gold border border-gold flex flex-col group overflow-hidden relative`}>
        {Icon && (
          <div className="absolute -bottom-2 -right-2 opacity-[0.15]">
            <Icon size={80} className="text-void" />
          </div>
        )}
        <p className="text-[10px] font-bold text-void/80 uppercase tracking-[0.2em] mb-4">{label}</p>
        <div className="flex flex-col">
          <h4 className="text-3xl font-display font-black text-void tracking-tight">
            {value}{suffix}
          </h4>
          {subtext && <p className="text-[10px] text-void/80 font-bold uppercase mt-1 tracking-widest">{subtext}</p>}
        </div>
      </GlassCard>
    );
  }

  return (
    <GlassCard className={`p-5 bg-surface border border-white/[0.06] flex flex-col group overflow-hidden relative`}>
      {/* Background Icon Glow */}
      {Icon && (
        <div className="absolute -bottom-2 -right-2 opacity-[0.03] group-hover:opacity-[0.05] transition-opacity">
          <Icon size={80} />
        </div>
      )}

      <p className="text-[10px] font-bold text-yatri-muted uppercase tracking-[0.2em] mb-4">{label}</p>
      
      <div className="flex flex-col">
        <h4 className={`text-3xl font-display font-bold ${c.text} tracking-tight`}>
          {value}{suffix}
        </h4>
        {subtext && <p className="text-[10px] text-yatri-muted font-bold uppercase mt-1 tracking-widest">{subtext}</p>}
      </div>

      {/* Underline Indicator */}
      <motion.div 
        initial={{ width: 0 }}
        animate={{ width: '40px' }}
        className={`h-0.5 mt-6 rounded-full bg-gradient-to-r ${color === 'jade' ? 'from-jade to-emerald-400' : 'from-gold to-ember'}`}
      />
    </GlassCard>
  );
};

export default StatCard;
