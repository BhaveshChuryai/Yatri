import { BADGE_DEFINITIONS } from '../../lib/rewardsEngine';
import { motion } from 'framer-motion';

/**
 * Hexagonal Achievement Grid
 */
const BadgeGrid = ({ earned = [] }) => {
  const allBadges = Object.values(BADGE_DEFINITIONS);

  return (
    <div className="grid grid-cols-4 gap-4 sm:gap-6">
      {allBadges.map((badge, idx) => {
        const isEarned = earned.includes(badge.id);
        
        return (
          <motion.div
            key={badge.id}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: idx * 0.05 }}
            className="flex flex-col items-center group relative"
          >
            <div className={`
              relative w-12 h-12 flex items-center justify-center rounded-2xl transition-all duration-500
              ${isEarned 
                ? 'bg-gradient-to-br from-crimson to-ember text-white shadow-lg shadow-ember/20' 
                : 'bg-white/5 text-white/20 grayscale border border-white/5'}
            `}>
              <span className={`text-2xl ${isEarned ? 'animate-pulse' : ''}`}>{badge.icon}</span>
              
              {isEarned && (
                <div className="absolute inset-0 bg-white/20 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
              )}
            </div>
            
            <span className={`
              text-[8px] font-bold uppercase tracking-tighter mt-2 text-center leading-tight
              ${isEarned ? 'text-yatri-text' : 'text-yatri-muted'}
            `}>
              {badge.label}
            </span>

            {/* Tooltip on Hover */}
            <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-32 glass p-2 rounded-lg opacity-0 group-hover:opacity-100 pointer-events-none transition-all scale-90 group-hover:scale-100 z-50">
              <p className="text-[10px] font-bold text-white uppercase text-center">{badge.label}</p>
              <p className="text-[8px] text-yatri-muted text-center mt-1">{badge.description}</p>
              {!isEarned && (
                <p className="text-[8px] text-ember text-center mt-1 font-bold italic">Locked</p>
              )}
            </div>
          </motion.div>
        );
      })}
    </div>
  );
};

export default BadgeGrid;
