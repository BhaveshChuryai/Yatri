import { motion } from 'framer-motion';
import { Train, Bus, Car, Footprints, Navigation } from 'lucide-react';

/**
 * Visual Journey Segment Strip
 */
const RouteTimeline = ({ segments, animated = true }) => {
  const getIcon = (mode) => {
    switch (mode) {
      case 'train': return <Train size={14} />;
      case 'metro': return <Navigation size={14} className="rotate-45" />;
      case 'bus': return <Bus size={14} />;
      case 'cab': return <Car size={14} />;
      case 'auto': return <Car size={14} className="text-ember" />;
      case 'walk': return <Footprints size={14} />;
      default: return <Navigation size={14} />;
    }
  };

  const getModeColor = (mode) => {
    switch (mode) {
      case 'train': return 'bg-crimson';
      case 'metro': return 'bg-blue-600';
      case 'bus': return 'bg-jade';
      case 'cab': return 'bg-ember';
      case 'auto': return 'bg-gold';
      default: return 'bg-yatri-muted';
    }
  };

  return (
    <div className="flex items-center w-full gap-1 overflow-x-auto no-scrollbar py-2">
      {segments.map((seg, idx) => (
        <div key={idx} className="flex items-center gap-1 shrink-0">
          <motion.div
            initial={animated ? { width: 0, opacity: 0 } : {}}
            animate={animated ? { width: 'auto', opacity: 1 } : {}}
            transition={{ delay: idx * 0.2, duration: 0.5 }}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-white text-[10px] font-bold uppercase tracking-wider ${getModeColor(seg.mode)}`}
          >
            {getIcon(seg.mode)}
            <span className="whitespace-nowrap">{seg.mode === 'walk' ? `${seg.duration}m` : seg.line || seg.route || seg.mode}</span>
          </motion.div>
          
          {idx < segments.length - 1 && (
            <motion.div 
              initial={animated ? { scale: 0 } : {}}
              animate={animated ? { scale: 1 } : {}}
              transition={{ delay: idx * 0.2 + 0.1 }}
              className="w-1.5 h-1.5 rounded-full bg-white/20 shrink-0"
            />
          )}
        </div>
      ))}
    </div>
  );
};

export default RouteTimeline;
