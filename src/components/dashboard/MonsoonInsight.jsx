import { motion } from 'framer-motion';
import { CloudRain, Info } from 'lucide-react';
import GlassCard from '../ui/GlassCard';

/**
 * Pro Dashboard Monsoon Window Component
 */
const MonsoonInsight = ({ confidence = 82, text }) => {
  return (
    <GlassCard className="p-6 bg-surface/50 border-white/5 relative overflow-hidden">
      <div className="flex justify-between items-start mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-ember/10 rounded-xl">
            <CloudRain size={20} className="text-ember" />
          </div>
          <h3 className="font-display font-bold text-xl text-white tracking-tight">Monsoon Window</h3>
        </div>
        <Info size={16} className="text-white/20" />
      </div>

      <p className="text-sm text-yatri-muted leading-relaxed mb-8">
        {text || "Light rain expected near Dadar at 6:30 PM. BEST buses on routes 321 and 507 may run 10 to 20 min late."}
      </p>

      <div className="space-y-3">
        <div className="flex justify-between items-end text-[10px] font-bold uppercase tracking-widest">
          <span className="text-yatri-muted">Confidence</span>
          <span className="text-ember">{confidence}%</span>
        </div>
        <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${confidence}%` }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="h-full bg-gradient-to-r from-ember to-crimson rounded-full"
          />
        </div>
      </div>
    </GlassCard>
  );
};

export default MonsoonInsight;
