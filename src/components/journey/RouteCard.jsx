import { motion } from 'framer-motion';
import { Clock, Banknote, Zap, Train, Bus, Car, Navigation } from 'lucide-react';
import GlassCard from '../ui/GlassCard';

const getModeIcon = (mode) => {
  switch (mode) {
    case 'train': return <Train size={16} />;
    case 'bus': return <Bus size={16} />;
    case 'cab': case 'auto': return <Car size={16} />;
    default: return <Navigation size={16} />;
  }
};

const TagLabel = ({ tag }) => {
  let colorClass = "bg-surface border-white/10 text-yatri-muted";
  
  if (tag.includes('FASTEST')) {
    colorClass = "bg-jade/10 border-jade/30 text-jade";
  } else if (tag.includes('CHEAPEST')) {
    colorClass = "bg-gold/10 border-gold/30 text-gold-bright";
  } else if (tag.includes('BEST VALUE')) {
    colorClass = "bg-ember/10 border-ember/30 text-ember";
  }

  return (
    <span className={`text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border ${colorClass}`}>
      {tag}
    </span>
  );
};

const RouteCard = ({ route, src, dst, isSelected, onClick }) => {
  if (!route) return null;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.01 }}
      whileTap={{ scale: 0.99 }}
      onClick={onClick}
      className={`w-full cursor-pointer transition-all duration-300 ${isSelected ? 'scale-[1.02] shadow-[0_0_20px_rgba(234,88,12,0.15)] z-10 relative' : 'opacity-80 hover:opacity-100 z-0'}`}
    >
      <GlassCard className={`p-5 flex flex-col gap-4 ${isSelected ? 'bg-surface border border-ember/40' : 'bg-surface/50 border border-white/5'}`}>
        
        {/* Top: Tags & Name */}
        <div className="flex justify-between items-start">
          <div className="flex flex-col gap-2">
            <div className="flex flex-wrap gap-2">
              {route.yatriPick && (
                <span className="text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-amber-500/10 border border-amber-500/30 text-amber-500 flex items-center gap-1">
                  <Zap size={10} /> Yatri Pick
                </span>
              )}
              {route.tags?.map(tag => (
                <TagLabel key={tag} tag={tag} />
              ))}
            </div>
            <h3 className="text-xl font-display font-bold text-white tracking-tight">{route.name}</h3>
          </div>
          <div className="flex gap-1 text-yatri-muted">
            {route.segments?.filter(s => s.mode !== 'walk').map((seg, i) => (
              <div key={i} className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center border border-white/5">
                {getModeIcon(seg.mode)}
              </div>
            ))}
          </div>
        </div>

        {/* Bottom: Data */}
        <div className="flex items-end justify-between mt-2 pt-4 border-t border-white/5">
          <div className="flex items-center gap-6">
            <div className="flex flex-col">
              <span className="text-[10px] uppercase font-bold tracking-widest text-yatri-muted flex items-center gap-1 mb-1">
                <Clock size={12} /> Duration
              </span>
              <span className="text-3xl font-display font-black text-white">{route.totalTime} <span className="text-lg text-yatri-muted font-bold">min</span></span>
            </div>
            
            <div className="flex flex-col">
              <span className="text-[10px] uppercase font-bold tracking-widest text-yatri-muted flex items-center gap-1 mb-1">
                <Banknote size={12} /> Est. Fare
              </span>
              <span className="text-3xl font-display font-black text-white"><span className="text-xl">₹</span>{route.totalFare}</span>
            </div>
          </div>
          
          <div className="text-right">
             <span className="text-[10px] text-yatri-muted uppercase tracking-widest font-mono">CO2: {Number(route.totalCo2).toFixed(1)}kg</span>
          </div>
        </div>
        
      </GlassCard>
    </motion.div>
  );
};

export default RouteCard;
