import { calculateRank } from '../../lib/rewardsEngine';

/**
 * Visual Tier/Rank Badge
 */
const RankBadge = ({ rank, size = 'md' }) => {
  const sizes = {
    sm: 'px-2 py-0.5 text-[8px]',
    md: 'px-3 py-1 text-[10px]',
    lg: 'px-6 py-2 text-sm'
  };

  const badgeSize = sizes[size] || sizes.md;

  const getRankGlow = (label) => {
    switch (label) {
      case 'Legend': return 'shadow-[0_0_15px_rgba(245,158,11,0.5)] border-gold/40 text-gold';
      case 'Pathfinder': return 'shadow-[0_0_15px_rgba(234,88,12,0.4)] border-ember/40 text-ember-light';
      case 'Explorer': return 'shadow-[0_0_15px_rgba(5,150,105,0.3)] border-jade/40 text-jade';
      default: return 'border-white/10 text-yatri-muted';
    }
  };

  return (
    <div className={`
      relative rounded-full font-display font-black uppercase tracking-widest border bg-void/50 backdrop-blur-md
      flex items-center justify-center
      ${badgeSize} ${getRankGlow(rank.label)}
    `}>
      {rank.label === 'Legend' && (
        <div className="absolute inset-0 rounded-full animate-pulse-glow opacity-50" />
      )}
      <span className="relative z-10">{rank.label}</span>
    </div>
  );
};

export default RankBadge;
export { calculateRank }; // Re-export for convenience
