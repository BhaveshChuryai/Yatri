import { motion, AnimatePresence } from 'framer-motion';
import { useRewards } from '../../context/RewardsContext';
import AnimatedNumber from '../ui/AnimatedNumber';
import { useEffect, useState } from 'react';

/**
 * Animated Navbar Points Display
 */
const PointsCounter = () => {
  const { points } = useRewards();
  const [prevPoints, setPrevPoints] = useState(points);
  const [diff, setDiff] = useState(0);

  useEffect(() => {
    if (points > prevPoints) {
      setDiff(points - prevPoints);
      setTimeout(() => setDiff(0), 2000);
    }
    setPrevPoints(points);
  }, [points]);

  return (
    <div className="relative flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 border border-white/10">
      <span className="text-gold font-bold">✦</span>
      <span className="font-mono font-bold text-sm text-white">
        <AnimatedNumber value={points} />
      </span>
      <span className="text-[10px] text-yatri-muted uppercase font-bold tracking-widest ml-1">Pts</span>

      <AnimatePresence>
        {diff > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 0 }}
            animate={{ opacity: 1, y: -20 }}
            exit={{ opacity: 0 }}
            className="absolute -top-4 right-0 font-display font-bold text-gold text-sm whitespace-nowrap"
          >
            +{diff} ✦
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default PointsCounter;
