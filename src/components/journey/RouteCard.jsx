import { motion, AnimatePresence } from 'framer-motion';
import { Clock, Banknote, Zap, Train, Bus, Car, Navigation, Users, Leaf } from 'lucide-react';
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
  let icon = null;
  
  if (tag.includes('FASTEST')) {
    colorClass = "bg-jade/10 border-jade/30 text-jade";
    icon = "🔥 ";
  } else if (tag.includes('CHEAPEST')) {
    colorClass = "bg-gold/10 border-gold/30 text-gold-bright";
    icon = "💸 ";
  } else if (tag.includes('ECO FRIENDLY')) {
    colorClass = "bg-emerald-500/10 border-emerald-500/40 text-emerald-400";
    icon = "🌿 ";
  }

  return (
    <span className={`flex items-center gap-1 text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border ${colorClass}`}>
      {icon && <span>{icon}</span>}
      {tag}
    </span>
  );
};

const RouteCard = ({ route, src, dst, isSelected, onClick }) => {
  if (!route) return null;

  // Simple hardcoded crowd assignment for mockup
  const crowdLevel = route.id.charCodeAt(0) % 2 === 0 ? 'Low' : 'High';
  const crowdColor = crowdLevel === 'Low' ? 'text-jade bg-jade/10' : 'text-crimson bg-crimson/10';

  return (
    <motion.div 
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ scale: 1.02 }}
      onClick={onClick}
      className={`relative snap-center shrink-0 w-[300px] md:w-[340px] cursor-pointer transition-all duration-300 ${isSelected ? 'scale-[1.03] z-10' : 'opacity-60 hover:opacity-100 z-0 hover:-translate-y-1'}`}
    >
      <GlassCard className={`p-5 flex flex-col gap-4 h-full ${isSelected ? 'bg-gradient-to-br from-[#141428] to-void border border-ember/50 shadow-[0_0_25px_rgba(255,106,0,0.15)]' : 'bg-surface/50 border border-white/5'}`}>
        
        {/* Glow edge for selected */}
        {isSelected && (
          <div className="absolute inset-0 border border-ember/20 rounded-[28px] animate-pulse pointer-events-none" />
        )}

        {/* Top: Tags & Name */}
        <div className="flex flex-col gap-3">
          <div className="flex flex-wrap gap-2">
            {route.yatriPick && (
              <span className="text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-gradient-to-r from-ember/20 to-orange-500/20 border border-ember/40 text-ember flex items-center gap-1 shadow-[0_0_10px_rgba(255,106,0,0.3)]">
                <Zap size={10} className="fill-ember" /> 🧠 AI RECOMMENDED
              </span>
            )}
            {route.tags?.map(tag => (
              <TagLabel key={tag} tag={tag} />
            ))}
          </div>
          <div className="flex justify-between items-start mt-1">
            <h3 className="text-xl font-display font-bold text-white tracking-tight leading-tight w-2/3">{route.name}</h3>
            <div className="flex gap-1 text-yatri-muted">
              {route.segments?.filter(s => s.mode !== 'walk').slice(0, 3).map((seg, i) => (
                <div key={i} className="w-7 h-7 rounded-full bg-white/5 flex items-center justify-center border border-white/5">
                  {getModeIcon(seg.mode)}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Middle Details (Expanded) */}
        <AnimatePresence>
          {isSelected && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden flex items-center gap-3 mt-1"
            >
               <span className={`text-[10px] font-bold px-2 py-1 flex items-center gap-1 rounded uppercase tracking-wider ${crowdColor}`}>
                  <Users size={12} /> {crowdLevel} Crowd
               </span>
               <span className="text-[10px] text-emerald-400 bg-emerald-500/10 px-2 py-1 rounded font-bold uppercase flex items-center gap-1">
                 <Leaf size={12} /> CO2: {Number(route.totalCo2).toFixed(1)}kg
               </span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Bottom: Data */}
        <div className="flex items-end justify-between mt-auto pt-4 border-t border-white/5">
          <div className="flex items-center gap-6">
            <div className="flex flex-col">
              <span className="text-[10px] uppercase font-bold tracking-widest text-yatri-muted flex items-center gap-1 mb-1">
                <Clock size={12} /> Duration
              </span>
              <span className="text-3xl font-display font-black text-white">{route.totalTime} <span className="text-sm text-yatri-muted font-bold ml-0.5">min</span></span>
            </div>
            
            <div className="flex flex-col">
              <span className="text-[10px] uppercase font-bold tracking-widest text-yatri-muted flex items-center gap-1 mb-1">
                <Banknote size={12} /> Est. Fare
              </span>
              <span className="text-3xl font-display font-black text-white"><span className="text-lg text-yatri-muted mr-0.5">₹</span>{route.totalFare}</span>
            </div>
          </div>
        </div>
        
      </GlassCard>
    </motion.div>
  );
};

export default RouteCard;
